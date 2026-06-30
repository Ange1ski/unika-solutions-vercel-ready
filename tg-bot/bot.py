"""UNIKA Solutions — Telegram Sales Funnel Bot."""

import asyncio
import logging

from aiogram import Bot, Dispatcher
from aiogram.client.default import DefaultBotProperties
from aiogram.enums import ParseMode
from apscheduler.schedulers.asyncio import AsyncIOScheduler

from config import BOT_TOKEN
from database import init_db

logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s [%(levelname)s] %(name)s: %(message)s",
)
logger = logging.getLogger(__name__)

bot = Bot(token=BOT_TOKEN, default=DefaultBotProperties(parse_mode=ParseMode.HTML))
dp = Dispatcher()
scheduler = AsyncIOScheduler(timezone="UTC")


async def main():
    logger.info("Initializing database...")
    await init_db()

    logger.info("Registering routers...")
    from handlers import start, funnel, survey, admin, common
    dp.include_router(start.router)
    dp.include_router(survey.router)
    dp.include_router(admin.router)
    dp.include_router(common.router)
    # funnel.router has no handlers — steps are sent by scheduler callbacks

    logger.info("Starting scheduler...")
    scheduler.start()

    logger.info("Starting bot polling...")
    await dp.start_polling(bot)


if __name__ == "__main__":
    asyncio.run(main())
