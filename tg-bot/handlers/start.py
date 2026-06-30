"""Handler for /start — Step 0 of the funnel."""

import asyncio
import logging
import os

from aiogram import Router, F
from aiogram.filters import CommandStart
from aiogram.types import (
    Message, CallbackQuery,
    InlineKeyboardMarkup, InlineKeyboardButton, FSInputFile,
)

from config import MEDIA_DIR, KRUZHOK_TEXT_DELAY
from database import create_user, update_user, log_event
from texts.messages import STEP_0_TEXT, NOT_INTERESTED_TEXT, KRUZHOK_PLACEHOLDER
from services.scheduler import schedule_funnel, cancel_funnel

router = Router()
logger = logging.getLogger(__name__)


@router.message(CommandStart())
async def cmd_start(message: Message):
    telegram_id = message.from_user.id
    username = message.from_user.username or ""
    first_name = message.from_user.first_name or ""

    # Create or reset user
    await create_user(telegram_id, username, first_name)
    await log_event(telegram_id, "start")

    # Cancel any existing funnel jobs (in case of /start restart)
    from bot import scheduler, bot
    cancel_funnel(scheduler, telegram_id)

    # Send kruzhok 1
    kruzhok_path = os.path.join(MEDIA_DIR, "kruzhok_1.mp4")
    if os.path.exists(kruzhok_path):
        try:
            video_note = FSInputFile(kruzhok_path)
            await message.answer_video_note(video_note=video_note)
        except Exception as e:
            logger.error(f"Failed to send kruzhok_1: {e}")
            await message.answer(KRUZHOK_PLACEHOLDER)
    else:
        await message.answer(KRUZHOK_PLACEHOLDER)

    await asyncio.sleep(KRUZHOK_TEXT_DELAY)

    # Send text + buttons
    kb = InlineKeyboardMarkup(inline_keyboard=[
        [InlineKeyboardButton(text="\U0001F4CA Хочу узнать больше", callback_data="interested_yes")],
        [InlineKeyboardButton(text="\u274C Не интересно", callback_data="interested_no")],
    ])
    await message.answer(STEP_0_TEXT, reply_markup=kb)


@router.callback_query(F.data == "interested_yes")
async def on_interested(callback: CallbackQuery):
    telegram_id = callback.from_user.id
    await callback.answer()

    await update_user(telegram_id, interested=1)
    await log_event(telegram_id, "interested")

    from bot import scheduler, bot
    schedule_funnel(scheduler, bot, telegram_id)

    await callback.message.edit_reply_markup(reply_markup=None)
    await callback.message.answer(
        "Отлично! Через несколько часов отправлю первый кейс. "
        "Оставайтесь на связи \U0001F4AC"
    )


@router.callback_query(F.data == "interested_no")
async def on_not_interested(callback: CallbackQuery):
    telegram_id = callback.from_user.id
    await callback.answer()

    await update_user(telegram_id, interested=0)
    await log_event(telegram_id, "not_interested")

    from bot import scheduler
    cancel_funnel(scheduler, telegram_id)

    await callback.message.edit_reply_markup(reply_markup=None)
    await callback.message.answer(NOT_INTERESTED_TEXT)
