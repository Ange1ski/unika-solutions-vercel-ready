"""Mini-survey FSM: Name -> Company -> Employees -> Contact."""

import json
import logging

from aiogram import Router, F, Bot
from aiogram.fsm.context import FSMContext
from aiogram.fsm.state import State, StatesGroup
from aiogram.types import (
    Message, CallbackQuery,
    InlineKeyboardMarkup, InlineKeyboardButton,
)

from config import ADMIN_CHAT_ID, CAL_COM_URL
from database import get_user, save_survey, log_event
from sheets import save_lead
from texts.messages import (
    SURVEY_NAME, SURVEY_COMPANY, SURVEY_EMPLOYEES,
    SURVEY_CONTACT, SURVEY_DONE, ADMIN_NEW_LEAD,
)

router = Router()
logger = logging.getLogger(__name__)


class SurveyForm(StatesGroup):
    name = State()
    company = State()
    employees = State()
    contact = State()


async def start_survey(bot: Bot, telegram_id: int):
    """Initiate the survey by sending the first question. Called from scheduler."""
    await bot.send_message(telegram_id, SURVEY_NAME)
    # We need to set FSM state for this user.
    # Since we're outside of a handler, we access storage directly.
    from bot import dp
    state = dp.fsm.get_context(
        bot=bot,
        chat_id=telegram_id,
        user_id=telegram_id,
    )
    await state.set_state(SurveyForm.name)


@router.message(SurveyForm.name)
async def process_name(message: Message, state: FSMContext):
    await state.update_data(name=message.text)
    await message.answer(SURVEY_COMPANY)
    await state.set_state(SurveyForm.company)


@router.message(SurveyForm.company)
async def process_company(message: Message, state: FSMContext):
    await state.update_data(company=message.text)
    kb = InlineKeyboardMarkup(inline_keyboard=[
        [InlineKeyboardButton(text="1-10", callback_data="survey_emp_1-10"),
         InlineKeyboardButton(text="11-50", callback_data="survey_emp_11-50")],
        [InlineKeyboardButton(text="51-200", callback_data="survey_emp_51-200"),
         InlineKeyboardButton(text="200+", callback_data="survey_emp_200+")],
    ])
    await message.answer(SURVEY_EMPLOYEES, reply_markup=kb)
    await state.set_state(SurveyForm.employees)


@router.callback_query(SurveyForm.employees, F.data.startswith("survey_emp_"))
async def process_employees(callback: CallbackQuery, state: FSMContext):
    value = callback.data.replace("survey_emp_", "")
    await state.update_data(employees=value)
    await callback.answer()
    await callback.message.edit_reply_markup(reply_markup=None)
    await callback.message.answer(SURVEY_CONTACT)
    await state.set_state(SurveyForm.contact)


@router.message(SurveyForm.contact)
async def process_contact(message: Message, state: FSMContext):
    telegram_id = message.from_user.id
    username = message.from_user.username or str(telegram_id)
    await state.update_data(contact=message.text)
    data = await state.get_data()
    await state.clear()

    survey = {
        "name": data["name"],
        "company": data["company"],
        "employees": data["employees"],
        "contact": data["contact"],
    }

    # Save to SQLite
    await save_survey(telegram_id, survey)
    await log_event(telegram_id, "survey_done", json.dumps(survey, ensure_ascii=False))

    # Cancel follow-up since survey is done
    from bot import scheduler
    followup_id = f"followup_{telegram_id}"
    if scheduler.get_job(followup_id):
        scheduler.remove_job(followup_id)

    # Save to Google Sheets
    try:
        save_lead({
            "telegram": f"@{username}",
            "name": data["name"],
            "company": data["company"],
            "employees": data["employees"],
            "department": "",
            "budget": "",
            "contact": data["contact"],
        })
    except Exception as e:
        logger.error(f"Failed to save lead to Sheets: {e}")

    # Send confirmation + CTA
    kb = InlineKeyboardMarkup(inline_keyboard=[
        [InlineKeyboardButton(text="\U0001F4C5 Записаться на аудит", url=CAL_COM_URL)],
        [InlineKeyboardButton(text="\U0001F310 Посетить сайт", url="https://unika.solutions")],
    ])
    await message.answer(
        SURVEY_DONE.format(**survey),
        reply_markup=kb,
    )

    # Notify admin
    if ADMIN_CHAT_ID:
        from bot import bot
        try:
            await bot.send_message(
                ADMIN_CHAT_ID,
                ADMIN_NEW_LEAD.format(
                    **survey,
                    username=username,
                    telegram_id=telegram_id,
                ),
            )
        except Exception as e:
            logger.error(f"Failed to notify admin: {e}")
