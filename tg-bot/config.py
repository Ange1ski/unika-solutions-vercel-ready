import os
from dotenv import load_dotenv

load_dotenv()

BOT_TOKEN = os.getenv("BOT_TOKEN", "")
ADMIN_CHAT_ID = int(os.getenv("ADMIN_CHAT_ID", "0"))
GOOGLE_CREDENTIALS_FILE = os.getenv("GOOGLE_CREDENTIALS_FILE", "credentials.json")
SPREADSHEET_ID = os.getenv("SPREADSHEET_ID", "")
SHEET_NAME = os.getenv("SHEET_NAME", "TG Bot Leads")
CAL_COM_URL = os.getenv("CAL_COM_URL", "https://cal.com/unika")

# Database
DB_PATH = "data/funnel.db"

# Media
MEDIA_DIR = "media/"

# Funnel timing (seconds) — 7 steps over ~2.5 days
STEP_1_DELAY = 4 * 3600      # +4h  — проблема
STEP_2_DELAY = 8 * 3600      # +8h  — кейс: контент
STEP_3_DELAY = 20 * 3600     # +20h — кейс: недвижимость
STEP_4_DELAY = 28 * 3600     # +28h — кейс: малый бизнес
STEP_5_DELAY = 36 * 3600     # +36h — процесс + цены
STEP_6_DELAY = 44 * 3600     # +44h — оффер + анкета
FOLLOWUP_DELAY = 60 * 3600   # +60h — follow-up

# Delay between video_note and text (seconds)
KRUZHOK_TEXT_DELAY = 3
