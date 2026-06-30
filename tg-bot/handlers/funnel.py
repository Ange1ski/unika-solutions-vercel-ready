"""Funnel steps 1-5 are delivered by the scheduler (services/scheduler.py).

This module exists for the router import in bot.py but has no handlers.
All step delivery is done via scheduler callbacks.
"""

from aiogram import Router

router = Router()
