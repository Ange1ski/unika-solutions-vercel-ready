"""APScheduler job management for funnel steps."""

import asyncio
import logging
import os
from datetime import datetime, timedelta, timezone

from aiogram import Bot
from aiogram.types import FSInputFile, InlineKeyboardMarkup, InlineKeyboardButton
from apscheduler.schedulers.asyncio import AsyncIOScheduler

from config import (
    STEP_1_DELAY, STEP_2_DELAY, STEP_3_DELAY,
    STEP_4_DELAY, STEP_5_DELAY, STEP_6_DELAY, FOLLOWUP_DELAY,
    KRUZHOK_TEXT_DELAY, MEDIA_DIR, CAL_COM_URL,
)
from database import get_user, update_user, log_event
from texts.messages import (
    STEP_1_TEXT, STEP_2_TEXT, STEP_3_TEXT, STEP_4_TEXT, STEP_5_TEXT, STEP_6_TEXT,
    FOLLOWUP_TEXT, KRUZHOK_PLACEHOLDER,
)

logger = logging.getLogger(__name__)

STEP_CONFIG = [
    # (step_num, delay_seconds, kruzhok_file, text, has_survey_trigger)
    (1, STEP_1_DELAY, "kruzhok_2.mp4", STEP_1_TEXT, False),    # проблема
    (2, STEP_2_DELAY, "kruzhok_3.mp4", STEP_2_TEXT, False),    # кейс: контент
    (3, STEP_3_DELAY, "kruzhok_4.mp4", STEP_3_TEXT, False),    # кейс: недвижимость
    (4, STEP_4_DELAY, "kruzhok_5.mp4", STEP_4_TEXT, False),    # кейс: малый бизнес
    (5, STEP_5_DELAY, "kruzhok_6.mp4", STEP_5_TEXT, False),    # процесс + цены
    (6, STEP_6_DELAY, "kruzhok_7.mp4", STEP_6_TEXT, True),     # оффер + анкета
]


async def _send_kruzhok(bot: Bot, chat_id: int, filename: str) -> bool:
    """Send a video_note (kruzhok). Returns True if sent."""
    path = os.path.join(MEDIA_DIR, filename)
    if not os.path.exists(path):
        await bot.send_message(chat_id, KRUZHOK_PLACEHOLDER)
        return False
    try:
        video_note = FSInputFile(path)
        await bot.send_video_note(chat_id, video_note=video_note)
        return True
    except Exception as e:
        logger.error(f"Failed to send kruzhok {filename} to {chat_id}: {e}")
        await bot.send_message(chat_id, KRUZHOK_PLACEHOLDER)
        return False


async def send_step(bot: Bot, telegram_id: int, step_num: int):
    """Send a funnel step (kruzhok + text). Called by scheduler."""
    user = await get_user(telegram_id)
    if not user or not user["interested"]:
        return

    # Don't send if user already completed survey
    if user["funnel_step"] >= 8:
        return

    config = STEP_CONFIG[step_num - 1]
    _, _, kruzhok_file, text, has_survey_trigger = config

    try:
        await _send_kruzhok(bot, telegram_id, kruzhok_file)
        await asyncio.sleep(KRUZHOK_TEXT_DELAY)

        if has_survey_trigger:
            from handlers.survey import start_survey
            await bot.send_message(telegram_id, text)
            await update_user(telegram_id, funnel_step=step_num)
            await log_event(telegram_id, f"step_{step_num}")
            await start_survey(bot, telegram_id)
        else:
            await bot.send_message(telegram_id, text)
            await update_user(telegram_id, funnel_step=step_num)
            await log_event(telegram_id, f"step_{step_num}")

    except Exception as e:
        logger.error(f"Failed to send step {step_num} to {telegram_id}: {e}")


async def send_followup(bot: Bot, telegram_id: int):
    """Send follow-up message if user hasn't completed survey."""
    user = await get_user(telegram_id)
    if not user or not user["interested"]:
        return

    # Already completed survey — skip
    if user["funnel_step"] >= 8:
        return

    try:
        kb = InlineKeyboardMarkup(inline_keyboard=[
            [InlineKeyboardButton(text="\U0001F4C5 Записаться на аудит", url=CAL_COM_URL)],
        ])
        await bot.send_message(telegram_id, FOLLOWUP_TEXT, reply_markup=kb)
        await log_event(telegram_id, "followup")
    except Exception as e:
        logger.error(f"Failed to send followup to {telegram_id}: {e}")


def schedule_funnel(scheduler: AsyncIOScheduler, bot: Bot, telegram_id: int):
    """Schedule all funnel steps for a user."""
    now = datetime.now(timezone.utc)

    for step_num, delay, _, _, _ in STEP_CONFIG:
        job_id = f"step_{step_num}_{telegram_id}"
        if scheduler.get_job(job_id):
            scheduler.remove_job(job_id)

        run_time = now + timedelta(seconds=delay)
        scheduler.add_job(
            send_step,
            "date",
            run_date=run_time,
            args=[bot, telegram_id, step_num],
            id=job_id,
        )

    # Schedule follow-up
    followup_id = f"followup_{telegram_id}"
    if scheduler.get_job(followup_id):
        scheduler.remove_job(followup_id)
    scheduler.add_job(
        send_followup,
        "date",
        run_date=now + timedelta(seconds=FOLLOWUP_DELAY),
        args=[bot, telegram_id],
        id=followup_id,
    )

    logger.info(f"Scheduled funnel for user {telegram_id}: 6 steps + followup")


def cancel_funnel(scheduler: AsyncIOScheduler, telegram_id: int):
    """Cancel all scheduled funnel jobs for a user."""
    for step_num in range(1, 7):
        job_id = f"step_{step_num}_{telegram_id}"
        if scheduler.get_job(job_id):
            scheduler.remove_job(job_id)

    followup_id = f"followup_{telegram_id}"
    if scheduler.get_job(followup_id):
        scheduler.remove_job(followup_id)

    logger.info(f"Cancelled funnel for user {telegram_id}")
