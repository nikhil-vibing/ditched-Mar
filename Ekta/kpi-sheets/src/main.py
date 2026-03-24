"""Entry point: CLI args, orchestration of workbook creation."""

import argparse
import sys
import time

from src.workbook import WorkbookBuilder
from src.tabs.config_tab import ConfigTab
from src.tabs.data_entry import (
    TeamRosterTab, ProjectsTab, TimeEntriesTab,
    ExpensesTab, InvoicesTab, SalesPipelineTab, ClientFeedbackTab,
)
from src.tabs.calculated import ProjectPnLTab, UtilizationCalcTab, SalesMetricsTab
from src.tabs.rollup import FinancialMonthlyTab, TeamPerformanceTab, HRPeopleTab
from src.tabs.dashboard import DashboardTab, WeeklyOpsTab


# Ordered list of all tab classes (order determines tab order in the workbook)
TAB_CLASSES = [
    DashboardTab,
    WeeklyOpsTab,
    # Data entry
    TimeEntriesTab,
    ExpensesTab,
    InvoicesTab,
    SalesPipelineTab,
    TeamRosterTab,
    ProjectsTab,
    ClientFeedbackTab,
    # Reference
    ConfigTab,
    # Calculated
    ProjectPnLTab,
    UtilizationCalcTab,
    SalesMetricsTab,
    # Rollup
    FinancialMonthlyTab,
    TeamPerformanceTab,
    HRPeopleTab,
]


def main():
    parser = argparse.ArgumentParser(
        description="Generate a KPI Tracking Workbook in Google Sheets"
    )
    parser.add_argument(
        "--credentials", required=True,
        help="Path to service account JSON key file"
    )
    parser.add_argument(
        "--title", default="Studio KPI Tracker 2026",
        help="Spreadsheet title"
    )
    parser.add_argument(
        "--share-with",
        help="Email address to share the spreadsheet with"
    )
    parser.add_argument(
        "--seed-data", action="store_true",
        help="Populate with sample data for demo"
    )
    args = parser.parse_args()

    print(f"Creating workbook: {args.title}")
    wb = WorkbookBuilder(args.credentials, args.title)

    print("  Creating spreadsheet...")
    wb.create_spreadsheet()

    # Register all tabs
    tabs = []
    for cls in TAB_CLASSES:
        tab = cls(wb)
        wb.add_tab(tab)
        tabs.append(tab)

    print(f"  Building {len(tabs)} tabs (headers, formulas, formatting)...")
    wb.build_all_tabs()
    time.sleep(2)  # brief pause for API quota

    if args.seed_data:
        print("  Writing seed data...")
        wb.write_seed_data()
        time.sleep(1)

    print("  Adding charts...")
    wb.add_charts()

    if args.share_with:
        print(f"  Sharing with {args.share_with}...")
        wb.share(args.share_with)

    url = wb.get_url()
    print(f"\nDone! Open your workbook at:\n  {url}")
    return url


if __name__ == "__main__":
    main()
