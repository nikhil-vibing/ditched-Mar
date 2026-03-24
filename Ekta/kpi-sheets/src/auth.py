"""Google Sheets API authentication via service account."""

from google.oauth2.service_account import Credentials
import gspread


SCOPES = [
    "https://www.googleapis.com/auth/spreadsheets",
    "https://www.googleapis.com/auth/drive",
]


def get_credentials(credentials_path: str) -> Credentials:
    """Load service account credentials from JSON file."""
    return Credentials.from_service_account_file(credentials_path, scopes=SCOPES)


def get_gspread_client(credentials_path: str) -> gspread.Client:
    """Return an authenticated gspread client."""
    creds = get_credentials(credentials_path)
    return gspread.authorize(creds)


def get_sheets_service(credentials_path: str):
    """Return a raw Google Sheets API service for batch operations."""
    from googleapiclient.discovery import build
    creds = get_credentials(credentials_path)
    return build("sheets", "v4", credentials=creds)


def get_drive_service(credentials_path: str):
    """Return a Google Drive API service for sharing."""
    from googleapiclient.discovery import build
    creds = get_credentials(credentials_path)
    return build("drive", "v3", credentials=creds)
