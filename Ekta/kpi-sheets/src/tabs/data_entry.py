"""Data entry tabs: Time_Entries, Expenses, Invoices, Sales_Pipeline,
Team_Roster, Projects, Client_Feedback."""

from src.tabs.base_tab import BaseTab
from src.formatting.styles import (
    TAB_DATA_ENTRY, DATE_FORMAT, CURRENCY_FORMAT, CURRENCY_DECIMAL_FORMAT,
    PERCENT_FORMAT, NUMBER_FORMAT, number_format_request,
)
from src.formatting.validation import (
    dropdown_validation, dropdown_from_range, date_validation,
    number_range_validation, checkbox_validation,
)
from src.formatting.conditional import (
    invoice_status_colors, pipeline_stage_colors, overdue_highlight,
)
from src.tabs.config_tab import ConfigTab


class TeamRosterTab(BaseTab):
    SHEET_NAME = "Team_Roster"
    TAB_COLOR = TAB_DATA_ENTRY
    FROZEN_COLS = 2

    def get_headers(self) -> list[str]:
        return [
            "person_id", "Name", "Role", "Employment Type", "Start Date",
            "End Date", "Status", "Hourly Cost", "Hourly Bill Rate",
            "Monthly Salary", "Weekly Capacity (hrs)", "Target Utilization",
            "Email", "Notes",
        ]

    def get_column_widths(self) -> list[int]:
        return [90, 150, 140, 130, 110, 110, 90, 110, 120, 120, 140, 130, 200, 200]

    def get_data_validations(self) -> list[dict]:
        return [
            dropdown_from_range(self.sheet_id, 2, "'Config'!C2:C20"),   # Role
            dropdown_validation(self.sheet_id, 3, ["Full-time", "Part-time", "Contractor"]),
            date_validation(self.sheet_id, 4),    # Start Date
            date_validation(self.sheet_id, 5),    # End Date
            dropdown_validation(self.sheet_id, 6, ["Active", "Inactive"]),
            number_range_validation(self.sheet_id, 7, min_val=0, max_val=500),   # Cost
            number_range_validation(self.sheet_id, 8, min_val=0, max_val=500),   # Bill Rate
            number_range_validation(self.sheet_id, 10, min_val=0, max_val=60),   # Capacity
        ]

    def get_conditional_formats(self) -> list[dict]:
        return []

    def get_seed_data(self) -> list[list]:
        return [
            ["P001", "Alice Chen", "Tech Lead", "Full-time", "2023-01-15", "", "Active", 85, 200, 14167, 40, 0.80, "alice@studio.com", ""],
            ["P002", "Bob Martinez", "Senior Developer", "Full-time", "2023-03-01", "", "Active", 70, 175, 11667, 40, 0.80, "bob@studio.com", ""],
            ["P003", "Carol Williams", "Developer", "Full-time", "2023-06-01", "", "Active", 55, 150, 9167, 40, 0.75, "carol@studio.com", ""],
            ["P004", "David Kim", "Developer", "Full-time", "2024-01-15", "", "Active", 55, 150, 9167, 40, 0.75, "david@studio.com", ""],
            ["P005", "Eva Brown", "Designer", "Full-time", "2023-04-01", "", "Active", 60, 160, 10000, 40, 0.70, "eva@studio.com", ""],
            ["P006", "Frank Jones", "Project Manager", "Full-time", "2023-02-01", "", "Active", 65, 175, 10833, 40, 0.60, "frank@studio.com", ""],
            ["P007", "Grace Lee", "QA Engineer", "Full-time", "2024-03-01", "", "Active", 50, 140, 8333, 40, 0.75, "grace@studio.com", ""],
            ["P008", "Henry Davis", "DevOps", "Contractor", "2024-06-01", "", "Active", 75, 185, 0, 32, 0.80, "henry@contractor.com", "Part-time contractor"],
        ]


class ProjectsTab(BaseTab):
    SHEET_NAME = "Projects"
    TAB_COLOR = TAB_DATA_ENTRY
    FROZEN_COLS = 2

    def get_headers(self) -> list[str]:
        return [
            "project_id", "Project Name", "Client", "Engagement Type",
            "Status", "Start Date", "End Date", "Budget Hours",
            "Budget Amount", "Hourly Rate (if T&M)", "Monthly Retainer",
            "PM (person_id)", "Tech Lead (person_id)", "Scope Changes",
            "Notes",
        ]

    def get_column_widths(self) -> list[int]:
        return [90, 180, 150, 140, 100, 110, 110, 110, 120, 130, 120, 120, 140, 110, 200]

    def get_data_validations(self) -> list[dict]:
        return [
            dropdown_from_range(self.sheet_id, 3, "'Config'!A2:A10"),   # Engagement Type
            dropdown_from_range(self.sheet_id, 4, "'Config'!B2:B10"),   # Status
            date_validation(self.sheet_id, 5),    # Start Date
            date_validation(self.sheet_id, 6),    # End Date
            number_range_validation(self.sheet_id, 7, min_val=0, max_val=100000),
        ]

    def get_conditional_formats(self) -> list[dict]:
        return []

    def get_seed_data(self) -> list[list]:
        return [
            ["PRJ001", "Acme Web Portal", "Acme Corp", "Fixed Price", "Active",
             "2025-10-01", "2026-03-31", 800, 140000, "", "", "P006", "P001", 2, ""],
            ["PRJ002", "Beta Mobile App", "Beta Inc", "Time & Materials", "Active",
             "2025-11-01", "2026-06-30", 1200, 180000, 165, "", "P006", "P002", 1, ""],
            ["PRJ003", "Gamma Platform", "Gamma LLC", "Retainer", "Active",
             "2025-07-01", "", "", "", "", 15000, "P006", "P001", 0, "Monthly retainer"],
            ["PRJ004", "Delta API", "Delta Systems", "Fixed Price", "Active",
             "2026-01-15", "2026-04-30", 400, 60000, "", "", "P006", "P002", 0, ""],
            ["PRJ005", "Internal Tools", "Internal", "Internal", "Active",
             "2025-01-01", "", 200, 0, "", "", "P006", "P001", 0, "Internal tooling"],
        ]


class TimeEntriesTab(BaseTab):
    SHEET_NAME = "Time_Entries"
    TAB_COLOR = TAB_DATA_ENTRY
    FROZEN_COLS = 1

    def get_headers(self) -> list[str]:
        return [
            "date", "person_id", "Person Name", "project_id", "Project Name",
            "hours", "billable", "task_description", "category",
            "bill_rate", "billable_amount", "cost_rate", "labor_cost",
            "source",
        ]

    def get_column_widths(self) -> list[int]:
        return [100, 90, 140, 90, 160, 70, 80, 250, 120, 100, 120, 100, 110, 80]

    def get_formulas(self) -> list[list[str]]:
        """Row 2 formulas that auto-fill using ARRAYFORMULA isn't practical for VLOOKUPs
        with user-entered rows, so we provide per-row formulas for the first 500 rows."""
        rows = []
        for r in range(2, 502):
            row = [
                "",  # date (manual)
                "",  # person_id (manual)
                f"=IFERROR(VLOOKUP(B{r},'Team_Roster'!A:B,2,FALSE),\"\")",  # Person Name
                "",  # project_id (manual)
                f"=IFERROR(VLOOKUP(D{r},Projects!A:B,2,FALSE),\"\")",  # Project Name
                "",  # hours (manual)
                "",  # billable (manual: TRUE/FALSE)
                "",  # task_description (manual)
                "",  # category (manual)
                f"=IFERROR(VLOOKUP(B{r},'Team_Roster'!A:I,9,FALSE),0)",  # bill_rate from roster (col I)
                f'=IF(AND(F{r}<>"",G{r}=TRUE),F{r}*J{r},0)',  # billable_amount
                f"=IFERROR(VLOOKUP(B{r},'Team_Roster'!A:H,8,FALSE),0)",  # cost_rate (col H)
                f'=IF(F{r}<>"",F{r}*L{r},0)',  # labor_cost
                "",  # source (manual)
            ]
            rows.append(row)
        return rows

    def get_data_validations(self) -> list[dict]:
        return [
            date_validation(self.sheet_id, 0),    # date
            dropdown_from_range(self.sheet_id, 1, "'Team_Roster'!A2:A50"),   # person_id
            dropdown_from_range(self.sheet_id, 3, "Projects!A2:A50"),        # project_id
            checkbox_validation(self.sheet_id, 6),  # billable
            dropdown_validation(self.sheet_id, 8, [
                "Development", "Design", "QA", "Project Management",
                "DevOps", "Meeting", "Admin", "Other",
            ]),
        ]

    def get_conditional_formats(self) -> list[dict]:
        return []

    def get_seed_data(self) -> list[list]:
        """Seed 3 months of time entries (Dec 2025, Jan 2026, Feb 2026)."""
        import itertools
        entries = []
        projects = ["PRJ001", "PRJ002", "PRJ003", "PRJ004", "PRJ005"]
        people = ["P001", "P002", "P003", "P004", "P005", "P006", "P007", "P008"]

        # Assignment map: person -> primary project
        assignments = {
            "P001": ["PRJ001", "PRJ003"],
            "P002": ["PRJ002", "PRJ004"],
            "P003": ["PRJ001", "PRJ005"],
            "P004": ["PRJ002", "PRJ004"],
            "P005": ["PRJ001", "PRJ002"],
            "P006": ["PRJ001", "PRJ002", "PRJ003", "PRJ004"],
            "P007": ["PRJ001", "PRJ002"],
            "P008": ["PRJ003", "PRJ005"],
        }

        months = [
            ("2025-12", range(1, 23)),  # ~22 working days
            ("2026-01", range(2, 24)),
            ("2026-02", range(2, 21)),
        ]

        for month_prefix, days in months:
            for day in days:
                date = f"{month_prefix}-{day:02d}"
                for person in people:
                    proj_list = assignments[person]
                    # Main project: 6 hrs billable
                    main_proj = proj_list[0]
                    is_billable = main_proj != "PRJ005"
                    entries.append([
                        date, person, "", main_proj, "",
                        6, is_billable, "Feature work", "Development",
                        "", "", "", "", "manual",
                    ])
                    # Secondary project or admin: 2 hrs
                    if len(proj_list) > 1:
                        sec_proj = proj_list[1]
                        is_billable2 = sec_proj != "PRJ005"
                        cat = "Project Management" if person == "P006" else "Development"
                        entries.append([
                            date, person, "", sec_proj, "",
                            2, is_billable2, "Support/review", cat,
                            "", "", "", "", "manual",
                        ])

        return entries


class ExpensesTab(BaseTab):
    SHEET_NAME = "Expenses"
    TAB_COLOR = TAB_DATA_ENTRY

    def get_headers(self) -> list[str]:
        return [
            "expense_id", "date", "project_id", "Project Name", "category",
            "description", "amount", "vendor", "is_billable",
            "approved_by", "notes",
        ]

    def get_column_widths(self) -> list[int]:
        return [100, 100, 90, 160, 140, 250, 100, 150, 90, 120, 200]

    def get_formulas(self) -> list[list[str]]:
        rows = []
        for r in range(2, 502):
            row = [
                "",  # expense_id
                "",  # date
                "",  # project_id
                f"=IFERROR(VLOOKUP(C{r},Projects!A:B,2,FALSE),\"\")",  # Project Name
                "",  # category
                "",  # description
                "",  # amount
                "",  # vendor
                "",  # is_billable
                "",  # approved_by
                "",  # notes
            ]
            rows.append(row)
        return rows

    def get_data_validations(self) -> list[dict]:
        return [
            date_validation(self.sheet_id, 1),
            dropdown_from_range(self.sheet_id, 2, "Projects!A2:A50"),
            dropdown_from_range(self.sheet_id, 4, "'Config'!G2:G20"),
            checkbox_validation(self.sheet_id, 8),
        ]

    def get_conditional_formats(self) -> list[dict]:
        return []

    def get_seed_data(self) -> list[list]:
        return [
            ["EXP001", "2025-12-05", "PRJ001", "", "Cloud/Hosting", "AWS hosting", 450, "AWS", True, "P006", ""],
            ["EXP002", "2025-12-15", "PRJ001", "", "Software/Tools", "Figma license", 75, "Figma", False, "P006", ""],
            ["EXP003", "2026-01-10", "PRJ002", "", "Cloud/Hosting", "GCP instances", 380, "Google Cloud", True, "P006", ""],
            ["EXP004", "2026-01-20", "PRJ003", "", "Software/Tools", "Monitoring tool", 200, "Datadog", True, "P006", ""],
            ["EXP005", "2026-02-01", "PRJ001", "", "Subcontractor", "Security audit", 2500, "SecureCo", True, "P006", ""],
            ["EXP006", "2026-02-10", "PRJ002", "", "Cloud/Hosting", "AWS hosting", 520, "AWS", True, "P006", ""],
            ["EXP007", "2026-02-15", "", "", "Software/Tools", "Slack subscription", 150, "Slack", False, "P006", "Overhead"],
            ["EXP008", "2026-02-20", "PRJ004", "", "Software/Tools", "API testing tool", 99, "Postman", False, "P006", ""],
        ]


class InvoicesTab(BaseTab):
    SHEET_NAME = "Invoices"
    TAB_COLOR = TAB_DATA_ENTRY

    def get_headers(self) -> list[str]:
        return [
            "invoice_id", "project_id", "Project Name", "client",
            "invoice_date", "due_date", "amount", "status",
            "payment_date", "days_outstanding", "notes",
        ]

    def get_column_widths(self) -> list[int]:
        return [100, 90, 160, 150, 110, 110, 120, 100, 110, 130, 200]

    def get_formulas(self) -> list[list[str]]:
        rows = []
        for r in range(2, 502):
            row = [
                "",  # invoice_id
                "",  # project_id
                f"=IFERROR(VLOOKUP(B{r},Projects!A:B,2,FALSE),\"\")",  # Project Name
                f"=IFERROR(VLOOKUP(B{r},Projects!A:C,3,FALSE),\"\")",  # client
                "",  # invoice_date
                "",  # due_date
                "",  # amount
                "",  # status
                "",  # payment_date
                f'=IF(H{r}="Paid",IF(I{r}<>"",I{r}-E{r},""),IF(E{r}<>"",TODAY()-E{r},""))',  # days_outstanding
                "",  # notes
            ]
            rows.append(row)
        return rows

    def get_data_validations(self) -> list[dict]:
        return [
            dropdown_from_range(self.sheet_id, 1, "Projects!A2:A50"),
            date_validation(self.sheet_id, 4),  # invoice_date
            date_validation(self.sheet_id, 5),  # due_date
            dropdown_from_range(self.sheet_id, 7, "'Config'!F2:F10"),  # status
            date_validation(self.sheet_id, 8),  # payment_date
        ]

    def get_conditional_formats(self) -> list[dict]:
        rules = []
        rules.extend(invoice_status_colors(self.sheet_id, 7))  # status column
        rules.extend(overdue_highlight(self.sheet_id, 5, 7, 11))  # due_date col, status col
        return rules

    def get_seed_data(self) -> list[list]:
        return [
            ["INV001", "PRJ001", "", "", "2025-12-15", "2026-01-14", 35000, "Paid", "2026-01-10", "", "Milestone 1"],
            ["INV002", "PRJ002", "", "", "2025-12-31", "2026-01-30", 28000, "Paid", "2026-01-25", "", "December hours"],
            ["INV003", "PRJ003", "", "", "2026-01-01", "2026-01-31", 15000, "Paid", "2026-01-28", "", "January retainer"],
            ["INV004", "PRJ001", "", "", "2026-01-31", "2026-03-01", 35000, "Paid", "2026-02-20", "", "Milestone 2"],
            ["INV005", "PRJ002", "", "", "2026-01-31", "2026-03-01", 30000, "Sent", "", "", "January hours"],
            ["INV006", "PRJ003", "", "", "2026-02-01", "2026-02-28", 15000, "Paid", "2026-02-25", "", "February retainer"],
            ["INV007", "PRJ004", "", "", "2026-02-15", "2026-03-15", 20000, "Sent", "", "", "Phase 1"],
            ["INV008", "PRJ001", "", "", "2026-02-28", "2026-03-30", 35000, "Draft", "", "", "Milestone 3"],
            ["INV009", "PRJ002", "", "", "2026-02-28", "2026-03-30", 32000, "Draft", "", "", "February hours"],
        ]


class SalesPipelineTab(BaseTab):
    SHEET_NAME = "Sales_Pipeline"
    TAB_COLOR = TAB_DATA_ENTRY

    def get_headers(self) -> list[str]:
        return [
            "deal_id", "lead_name", "client", "contact_email",
            "stage", "probability", "deal_size", "weighted_value",
            "engagement_type", "lead_date", "qualified_date",
            "proposal_date", "close_date", "expected_close",
            "sales_cycle_days", "source", "assigned_to", "notes",
        ]

    def get_column_widths(self) -> list[int]:
        return [80, 180, 150, 180, 100, 90, 110, 120, 130, 100,
                110, 110, 100, 120, 120, 120, 110, 200]

    def get_formulas(self) -> list[list[str]]:
        rows = []
        for r in range(2, 502):
            row = [
                "",  # deal_id
                "",  # lead_name
                "",  # client
                "",  # contact_email
                "",  # stage
                f"=IFERROR(VLOOKUP(E{r},'Config'!D:E,2,FALSE),\"\")",  # probability
                "",  # deal_size
                f'=IF(G{r}<>"",G{r}*F{r},"")',  # weighted_value
                "",  # engagement_type
                "",  # lead_date
                "",  # qualified_date
                "",  # proposal_date
                "",  # close_date
                "",  # expected_close
                f'=IF(AND(J{r}<>"",M{r}<>""),M{r}-J{r},IF(J{r}<>"",TODAY()-J{r},""))',  # sales_cycle_days
                "",  # source
                "",  # assigned_to
                "",  # notes
            ]
            rows.append(row)
        return rows

    def get_data_validations(self) -> list[dict]:
        return [
            dropdown_from_range(self.sheet_id, 4, "'Config'!D2:D10"),   # stage
            dropdown_from_range(self.sheet_id, 8, "'Config'!A2:A10"),   # engagement_type
            date_validation(self.sheet_id, 9),   # lead_date
            date_validation(self.sheet_id, 10),  # qualified_date
            date_validation(self.sheet_id, 11),  # proposal_date
            date_validation(self.sheet_id, 12),  # close_date
            date_validation(self.sheet_id, 13),  # expected_close
        ]

    def get_conditional_formats(self) -> list[dict]:
        return pipeline_stage_colors(self.sheet_id, 4)

    def get_seed_data(self) -> list[list]:
        return [
            ["D001", "E-commerce Platform", "ShopMax", "cto@shopmax.com", "Proposal", "", 85000, "", "Fixed Price", "2025-11-01", "2025-11-15", "2025-12-10", "", "2026-03-15", "", "Referral", "P006", ""],
            ["D002", "Data Analytics Dashboard", "DataViz Co", "pm@dataviz.com", "Qualified", "", 120000, "", "Time & Materials", "2025-12-01", "2025-12-20", "", "", "2026-04-01", "", "Website", "P006", ""],
            ["D003", "Mobile Loyalty App", "RetailPlus", "vp@retailplus.com", "Lead", "", 95000, "", "Fixed Price", "2026-01-10", "", "", "", "2026-05-01", "", "Conference", "P006", ""],
            ["D004", "API Integration Suite", "ConnectHub", "eng@connecthub.com", "Negotiation", "", 60000, "", "Time & Materials", "2025-10-15", "2025-11-01", "2025-12-01", "", "2026-03-01", "", "Referral", "P006", ""],
            ["D005", "Legacy Migration", "OldTech Inc", "cio@oldtech.com", "Won", "", 200000, "", "Fixed Price", "2025-09-01", "2025-09-20", "2025-10-15", "2025-12-01", "", "", "Cold outreach", "P006", "Became PRJ004 scope expansion"],
            ["D006", "Chatbot Platform", "ServiceNow", "pm@servicenow.com", "Lost", "", 75000, "", "Retainer", "2025-10-01", "2025-10-20", "2025-11-15", "2025-12-15", "", "", "Website", "P006", "Lost to competitor"],
            ["D007", "Cloud Migration", "TechStart", "founder@techstart.com", "Lead", "", 45000, "", "Time & Materials", "2026-02-01", "", "", "", "2026-06-01", "", "Referral", "P006", ""],
            ["D008", "DevOps Setup", "GrowFast", "cto@growfast.com", "Proposal", "", 35000, "", "Fixed Price", "2026-01-15", "2026-01-25", "2026-02-10", "", "2026-03-20", "", "LinkedIn", "P006", ""],
        ]


class ClientFeedbackTab(BaseTab):
    SHEET_NAME = "Client_Feedback"
    TAB_COLOR = TAB_DATA_ENTRY

    def get_headers(self) -> list[str]:
        return [
            "feedback_id", "date", "project_id", "Project Name", "client",
            "feedback_type", "score", "would_refer", "comments",
            "follow_up_needed", "follow_up_notes",
        ]

    def get_column_widths(self) -> list[int]:
        return [100, 100, 90, 160, 150, 120, 70, 100, 300, 120, 200]

    def get_formulas(self) -> list[list[str]]:
        rows = []
        for r in range(2, 502):
            row = [
                "",  # feedback_id
                "",  # date
                "",  # project_id
                f"=IFERROR(VLOOKUP(C{r},Projects!A:B,2,FALSE),\"\")",  # Project Name
                f"=IFERROR(VLOOKUP(C{r},Projects!A:C,3,FALSE),\"\")",  # client
                "",  # feedback_type
                "",  # score
                "",  # would_refer
                "",  # comments
                "",  # follow_up_needed
                "",  # follow_up_notes
            ]
            rows.append(row)
        return rows

    def get_data_validations(self) -> list[dict]:
        return [
            date_validation(self.sheet_id, 1),
            dropdown_from_range(self.sheet_id, 2, "Projects!A2:A50"),
            dropdown_from_range(self.sheet_id, 5, "'Config'!H2:H10"),
            number_range_validation(self.sheet_id, 6, min_val=0, max_val=10),
            checkbox_validation(self.sheet_id, 7),   # would_refer
            checkbox_validation(self.sheet_id, 9),   # follow_up_needed
        ]

    def get_conditional_formats(self) -> list[dict]:
        return []

    def get_seed_data(self) -> list[list]:
        return [
            ["FB001", "2026-01-15", "PRJ001", "", "", "NPS", 8, True, "Great progress on the portal", False, ""],
            ["FB002", "2026-01-15", "PRJ002", "", "", "NPS", 9, True, "Love the app so far", False, ""],
            ["FB003", "2026-01-15", "PRJ003", "", "", "CSAT", 7, True, "Solid monthly support", False, ""],
            ["FB004", "2026-02-15", "PRJ001", "", "", "NPS", 8, True, "On track for launch", False, ""],
            ["FB005", "2026-02-15", "PRJ002", "", "", "NPS", 9, True, "Excellent velocity", False, ""],
            ["FB006", "2026-02-15", "PRJ004", "", "", "CSAT", 8, True, "API design is clean", False, ""],
        ]
