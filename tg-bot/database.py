"""SQLite database for funnel state and analytics."""

import json
import aiosqlite
from datetime import datetime, timezone

from config import DB_PATH

_db: aiosqlite.Connection | None = None


async def get_db() -> aiosqlite.Connection:
    global _db
    if _db is None:
        _db = await aiosqlite.connect(DB_PATH)
        _db.row_factory = aiosqlite.Row
    return _db


async def init_db():
    db = await get_db()
    await db.executescript("""
        CREATE TABLE IF NOT EXISTS users (
            telegram_id INTEGER PRIMARY KEY,
            username TEXT,
            first_name TEXT,
            funnel_step INTEGER DEFAULT 0,
            interested INTEGER DEFAULT NULL,
            survey_data TEXT,
            created_at TEXT,
            updated_at TEXT
        );

        CREATE TABLE IF NOT EXISTS events (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            telegram_id INTEGER,
            event TEXT,
            data TEXT,
            created_at TEXT
        );
    """)
    await db.commit()


async def get_user(telegram_id: int) -> dict | None:
    db = await get_db()
    cursor = await db.execute(
        "SELECT * FROM users WHERE telegram_id = ?", (telegram_id,)
    )
    row = await cursor.fetchone()
    if row is None:
        return None
    return dict(row)


async def create_user(telegram_id: int, username: str | None, first_name: str | None) -> dict:
    db = await get_db()
    now = datetime.now(timezone.utc).isoformat()
    await db.execute(
        """INSERT INTO users (telegram_id, username, first_name, funnel_step, created_at, updated_at)
           VALUES (?, ?, ?, 0, ?, ?)
           ON CONFLICT(telegram_id) DO UPDATE SET
               username = excluded.username,
               first_name = excluded.first_name,
               funnel_step = 0,
               interested = NULL,
               survey_data = NULL,
               updated_at = excluded.updated_at""",
        (telegram_id, username, first_name, now, now),
    )
    await db.commit()
    return await get_user(telegram_id)


async def update_user(telegram_id: int, **kwargs):
    if not kwargs:
        return
    db = await get_db()
    kwargs["updated_at"] = datetime.now(timezone.utc).isoformat()
    sets = ", ".join(f"{k} = ?" for k in kwargs)
    vals = list(kwargs.values()) + [telegram_id]
    await db.execute(f"UPDATE users SET {sets} WHERE telegram_id = ?", vals)
    await db.commit()


async def save_survey(telegram_id: int, survey: dict):
    await update_user(telegram_id, survey_data=json.dumps(survey, ensure_ascii=False), funnel_step=8)


async def log_event(telegram_id: int, event: str, data: str = ""):
    db = await get_db()
    now = datetime.now(timezone.utc).isoformat()
    await db.execute(
        "INSERT INTO events (telegram_id, event, data, created_at) VALUES (?, ?, ?, ?)",
        (telegram_id, event, data, now),
    )
    await db.commit()


async def get_funnel_stats() -> dict:
    db = await get_db()
    total = (await (await db.execute("SELECT COUNT(*) FROM users")).fetchone())[0]
    interested = (await (await db.execute("SELECT COUNT(*) FROM users WHERE interested = 1")).fetchone())[0]
    not_interested = (await (await db.execute("SELECT COUNT(*) FROM users WHERE interested = 0")).fetchone())[0]

    step_counts = {}
    for step in range(9):
        count = (await (await db.execute(
            "SELECT COUNT(*) FROM users WHERE funnel_step >= ? AND interested = 1", (step,)
        )).fetchone())[0]
        step_counts[step] = count

    survey_done = (await (await db.execute("SELECT COUNT(*) FROM users WHERE funnel_step = 8")).fetchone())[0]

    return {
        "total": total,
        "interested": interested,
        "not_interested": not_interested,
        "step_counts": step_counts,
        "survey_done": survey_done,
    }


async def get_users_without_survey() -> list[dict]:
    """Users who reached step 5+ but didn't complete the survey."""
    db = await get_db()
    cursor = await db.execute(
        "SELECT * FROM users WHERE interested = 1 AND funnel_step >= 5 AND funnel_step < 8"
    )
    rows = await cursor.fetchall()
    return [dict(r) for r in rows]


async def get_interested_users() -> list[dict]:
    db = await get_db()
    cursor = await db.execute("SELECT * FROM users WHERE interested = 1")
    rows = await cursor.fetchall()
    return [dict(r) for r in rows]
