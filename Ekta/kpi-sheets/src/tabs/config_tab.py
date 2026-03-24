"""Config tab: dropdown lists, pipeline probabilities, rate cards, constants."""

from src.tabs.base_tab import BaseTab
from src.formatting.styles import (
    TAB_REFERENCE, SUBHEADER_FORMAT, number_format_request, PERCENT_FORMAT,
    CURRENCY_FORMAT, NUMBER_FORMAT,
)


class ConfigTab(BaseTab):
    SHEET_NAME = "Config"
    TAB_COLOR = TAB_REFERENCE
    FROZEN_ROWS = 1

    # Column layout:
    # A: Engagement Types    B: Project Statuses   C: Roles
    # D: Pipeline Stages     E: Stage Probability  F: Invoice Statuses
    # G: Expense Categories  H: Feedback Types
    # J: Constants Label     K: Constants Value

    HEADERS = [
        "Engagement Types", "Project Statuses", "Roles",
        "Pipeline Stages", "Stage Probability", "Invoice Statuses",
        "Expense Categories", "Feedback Types",
        "",  # spacer
        "Constant", "Value",
    ]

    ENGAGEMENT_TYPES = ["Fixed Price", "Time & Materials", "Retainer", "Internal"]
    PROJECT_STATUSES = ["Active", "Completed", "On Hold", "Cancelled"]
    ROLES = ["Developer", "Senior Developer", "Tech Lead", "Designer",
             "Project Manager", "QA Engineer", "DevOps", "Principal"]
    PIPELINE_STAGES = ["Lead", "Qualified", "Proposal", "Negotiation", "Won", "Lost"]
    STAGE_PROBABILITIES = [0.10, 0.25, 0.50, 0.75, 1.00, 0.00]
    INVOICE_STATUSES = ["Draft", "Sent", "Paid", "Overdue", "Void"]
    EXPENSE_CATEGORIES = ["Software/Tools", "Cloud/Hosting", "Travel",
                          "Subcontractor", "Hardware", "Training", "Other"]
    FEEDBACK_TYPES = ["NPS", "CSAT", "Referral", "General"]

    CONSTANTS = [
        ("Working Days per Month", 22),
        ("Working Hours per Day", 8),
        ("Target Gross Margin", 0.50),
        ("Target Utilization", 0.75),
        ("Target Net Margin", 0.20),
        ("Overhead Rate", 0.15),
        ("Default Bill Rate", 175),
        ("Months for ARR", 12),
        ("Green Margin Threshold", 0.50),
        ("Yellow Margin Threshold", 0.20),
        ("Green Utilization Threshold", 0.75),
        ("Yellow Utilization Threshold", 0.50),
    ]

    def get_headers(self) -> list[str]:
        return self.HEADERS

    def get_column_widths(self) -> list[int]:
        return [140, 130, 140, 130, 120, 120, 140, 120, 20, 200, 100]

    def get_formulas(self) -> list[list[str]]:
        """Populate the config data (not formulas, but static reference data)."""
        max_rows = max(
            len(self.ENGAGEMENT_TYPES), len(self.PROJECT_STATUSES),
            len(self.ROLES), len(self.PIPELINE_STAGES),
            len(self.INVOICE_STATUSES), len(self.EXPENSE_CATEGORIES),
            len(self.FEEDBACK_TYPES), len(self.CONSTANTS),
        )
        rows = []
        for i in range(max_rows):
            row = [
                self.ENGAGEMENT_TYPES[i] if i < len(self.ENGAGEMENT_TYPES) else "",
                self.PROJECT_STATUSES[i] if i < len(self.PROJECT_STATUSES) else "",
                self.ROLES[i] if i < len(self.ROLES) else "",
                self.PIPELINE_STAGES[i] if i < len(self.PIPELINE_STAGES) else "",
                self.STAGE_PROBABILITIES[i] if i < len(self.STAGE_PROBABILITIES) else "",
                self.INVOICE_STATUSES[i] if i < len(self.INVOICE_STATUSES) else "",
                self.EXPENSE_CATEGORIES[i] if i < len(self.EXPENSE_CATEGORIES) else "",
                self.FEEDBACK_TYPES[i] if i < len(self.FEEDBACK_TYPES) else "",
                "",  # spacer
                self.CONSTANTS[i][0] if i < len(self.CONSTANTS) else "",
                self.CONSTANTS[i][1] if i < len(self.CONSTANTS) else "",
            ]
            rows.append(row)
        return rows

    def get_data_validations(self) -> list[dict]:
        return []

    def get_conditional_formats(self) -> list[dict]:
        return []
