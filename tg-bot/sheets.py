"""Google Sheets CRM integration."""

from datetime import datetime
import gspread
from google.oauth2.service_account import Credentials
from config import GOOGLE_CREDENTIALS_FILE, SPREADSHEET_ID, SHEET_NAME

SCOPES = [
    "https://www.googleapis.com/auth/spreadsheets",
    "https://www.googleapis.com/auth/drive",
]

_client = None
_sheet = None


def _get_sheet():
    global _client, _sheet
    if _sheet is None:
        creds = Credentials.from_service_account_file(GOOGLE_CREDENTIALS_FILE, scopes=SCOPES)
        _client = gspread.authorize(creds)
        spreadsheet = _client.open_by_key(SPREADSHEET_ID)
        try:
            _sheet = spreadsheet.worksheet(SHEET_NAME)
        except gspread.exceptions.WorksheetNotFound:
            _sheet = spreadsheet.add_worksheet(title=SHEET_NAME, rows=1000, cols=10)
            _sheet.append_row([
                "Date", "Telegram", "Name", "Company",
                "Employees", "Department", "Budget", "Contact",
                "Status", "Follow-up",
            ])
    return _sheet


def save_lead(data: dict) -> int:
    sheet = _get_sheet()
    row = [
        datetime.now().strftime("%Y-%m-%d %H:%M"),
        data.get("telegram", ""),
        data.get("name", ""),
        data.get("company", ""),
        data.get("employees", ""),
        data.get("department", ""),
        data.get("budget", ""),
        data.get("contact", ""),
        "new",
        "",
    ]
    sheet.append_row(row)
    return sheet.row_count


def get_leads(status: str = "") -> list[dict]:
    sheet = _get_sheet()
    records = sheet.get_all_records()
    if status:
        records = [r for r in records if r.get("Status", "").lower() == status.lower()]
    return records


def update_lead_status(row_num: int, status: str):
    sheet = _get_sheet()
    sheet.update_cell(row_num, 9, status)  # Column I = Status


def get_leads_for_followup() -> list[dict]:
    sheet = _get_sheet()
    records = sheet.get_all_records()
    return [r for r in records if r.get("Status", "").lower() == "new"]


def get_stats() -> dict:
    sheet = _get_sheet()
    records = sheet.get_all_records()
    total = len(records)
    new = sum(1 for r in records if r.get("Status", "").lower() == "new")
    contacted = sum(1 for r in records if r.get("Status", "").lower() == "contacted")
    qualified = sum(1 for r in records if r.get("Status", "").lower() == "qualified")
    closed = sum(1 for r in records if r.get("Status", "").lower() == "closed")
    return {
        "total": total,
        "new": new,
        "contacted": contacted,
        "qualified": qualified,
        "closed": closed,
    }
