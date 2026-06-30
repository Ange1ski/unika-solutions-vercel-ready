"""Common handlers: /help, unknown messages."""

from aiogram import Router
from aiogram.filters import Command
from aiogram.types import Message

from texts.messages import HELP_TEXT

router = Router()


@router.message(Command("help"))
async def cmd_help(message: Message):
    await message.answer(HELP_TEXT)
