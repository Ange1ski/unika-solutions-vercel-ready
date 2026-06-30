"""Admin commands: /leads, /stats, /follow_up, /broadcast."""

import logging

from aiogram import Router
from aiogram.filters import Command
from aiogram.types import Message

from config import ADMIN_CHAT_ID
from database import get_funnel_stats, get_users_without_survey, get_interested_users
from sheets import get_leads, get_leads_for_followup

router = Router()
logger = logging.getLogger(__name__)


def _is_admin(message: Message) -> bool:
    return message.from_user.id == ADMIN_CHAT_ID


@router.message(Command("leads"))
async def cmd_leads(message: Message):
    if not _is_admin(message):
        return

    try:
        leads = get_leads()
    except Exception as e:
        await message.answer(f"Ошибка: {e}")
        return

    if not leads:
        await message.answer("Лидов пока нет.")
        return

    text = "\U0001F4CB Последние лиды:\n\n"
    for lead in leads[-10:]:
        status_emoji = {
            "new": "\U0001F7E1",
            "contacted": "\U0001F535",
            "qualified": "\U0001F7E2",
            "closed": "\u2705",
        }.get(lead.get("Status", "").lower(), "\u26AA")
        text += (
            f"{status_emoji} {lead.get('Name', '?')} — {lead.get('Company', '?')}\n"
            f"   {lead.get('Employees', '?')} чел. | {lead.get('Contact', '?')}\n"
            f"   \U0001F4C5 {lead.get('Date', '?')}\n\n"
        )

    await message.answer(text[:4000])


@router.message(Command("stats"))
async def cmd_stats(message: Message):
    if not _is_admin(message):
        return

    try:
        s = await get_funnel_stats()
    except Exception as e:
        await message.answer(f"Ошибка: {e}")
        return

    sc = s["step_counts"]
    text = (
        "\U0001F4CA Статистика воронки:\n\n"
        f"Всего пользователей: {s['total']}\n"
        f"\U0001F7E2 Заинтересовались: {s['interested']}\n"
        f"\U0001F534 Не интересно: {s['not_interested']}\n"
        f"\U0001F4DD Заполнили анкету: {s['survey_done']}\n\n"
        f"<b>Конверсия по шагам:</b>\n"
    )

    step_names = {
        0: "Start",
        1: "Проблема",
        2: "Кейс 1",
        3: "Кейс 2",
        4: "Цены",
        5: "Оффер",
        8: "Анкета",
    }
    for step, name in step_names.items():
        count = sc.get(step, 0)
        pct = f" ({count * 100 // s['interested']}%)" if s["interested"] else ""
        text += f"  Шаг {step}: {name} — {count}{pct}\n"

    await message.answer(text)


@router.message(Command("follow_up"))
async def cmd_follow_up(message: Message):
    if not _is_admin(message):
        return

    users = await get_users_without_survey()

    if not users:
        await message.answer("Нет пользователей для follow-up. \U0001F389")
        return

    text = "\u23F0 Не заполнили анкету:\n\n"
    for u in users:
        text += (
            f"\u2022 {u['first_name'] or '?'} (@{u['username'] or '?'}) "
            f"— шаг {u['funnel_step']}\n"
        )

    await message.answer(text[:4000])


@router.message(Command("broadcast"))
async def cmd_broadcast(message: Message):
    if not _is_admin(message):
        return

    text = message.text.replace("/broadcast", "", 1).strip()
    if not text:
        await message.answer("Использование: /broadcast <текст>")
        return

    users = await get_interested_users()
    sent = 0
    failed = 0

    from bot import bot

    for u in users:
        try:
            await bot.send_message(u["telegram_id"], text)
            sent += 1
        except Exception:
            failed += 1

    await message.answer(f"Рассылка завершена.\n\u2705 Отправлено: {sent}\n\u274C Ошибок: {failed}")
