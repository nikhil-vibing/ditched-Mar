"""Optional seed data module.

Seed data is built into each tab class via get_seed_data().
This module provides a standalone entry point to add seed data
to an existing workbook, or can be used to regenerate sample data.

Usage:
    python -m src.seed --credentials credentials/service_account.json --spreadsheet-id <ID>
"""

import argparse
from src.auth import get_sheets_service
from src.tabs.data_entry import (
    TeamRosterTab, ProjectsTab, TimeEntriesTab,
    ExpensesTab, InvoicesTab, SalesPipelineTab, ClientFeedbackTab,
)


SEED_TABS = [
    TeamRosterTab,
    ProjectsTab,
    TimeEntriesTab,
    ExpensesTab,
    InvoicesTab,
    SalesPipelineTab,
    ClientFeedbackTab,
]


def seed_existing_workbook(credentials_path: str, spreadsheet_id: str):
    """Write seed data to an existing workbook."""
    service = get_sheets_service(credentials_path)

    value_ranges = []
    for cls in SEED_TABS:
        tab = cls(None)  # No workbook reference needed for seed data
        data = tab.get_seed_data()
        if data:
            value_ranges.append({
                "range": f"'{tab.SHEET_NAME}'!A2",
                "values": data,
            })

    if value_ranges:
        body = {
            "valueInputOption": "USER_ENTERED",
            "data": value_ranges,
        }
        service.spreadsheets().values().batchUpdate(
            spreadsheetId=spreadsheet_id, body=body
        ).execute()
        print(f"Seeded {len(value_ranges)} tabs with sample data.")


def main():
    parser = argparse.ArgumentParser(description="Seed sample data into KPI workbook")
    parser.add_argument("--credentials", required=True, help="Service account JSON key")
    parser.add_argument("--spreadsheet-id", required=True, help="Spreadsheet ID to seed")
    args = parser.parse_args()

    seed_existing_workbook(args.credentials, args.spreadsheet_id)


if __name__ == "__main__":
    main()
