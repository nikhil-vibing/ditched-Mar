"""Rollup tabs: Financial_Monthly, Team_Performance, HR_People.
All formulas, no manual data entry."""

from src.tabs.base_tab import BaseTab
from src.formatting.styles import TAB_ROLLUP
from src.formatting.conditional import margin_rag, negative_red, utilization_rag


class FinancialMonthlyTab(BaseTab):
    SHEET_NAME = "Financial_Monthly"
    TAB_COLOR = TAB_ROLLUP
    FROZEN_COLS = 1

    def get_headers(self) -> list[str]:
        return [
            "Month",
            # Revenue
            "Revenue Invoiced", "Revenue Collected", "MRR", "ARR",
            # Costs
            "Labor Cost", "Direct Project Expenses", "COGS",
            "Gross Profit", "Gross Margin",
            # Overhead & Net
            "Overhead Expenses", "Net Profit", "Net Margin",
            # People
            "Total Payroll", "Revenue per Head", "Profit per Head",
            # Cash
            "Burn Rate", "Accounts Receivable", "Collections Rate",
            # Project
            "Avg Project Margin",
        ]

    def get_column_widths(self) -> list[int]:
        return [100,
                130, 140, 100, 100,
                110, 150, 100,
                110, 110,
                140, 110, 110,
                120, 130, 120,
                110, 150, 130,
                140]

    def get_formulas(self) -> list[list[str]]:
        months = ["2025-12", "2026-01", "2026-02"]
        rows = []
        for month in months:
            r = len(rows) + 2
            ms = f'"{month}-01"'
            me = f'EOMONTH({ms},0)'
            row = [
                month,
                # Revenue Invoiced
                f'=SUMIFS(Invoices!G:G,Invoices!E:E,">="&{ms},Invoices!E:E,"<="&{me})',
                # Revenue Collected
                f'=SUMIFS(Invoices!G:G,Invoices!I:I,">="&{ms},Invoices!I:I,"<="&{me})',
                # MRR (retainer revenue)
                f'=SUMIFS(Projects!K:K,Projects!D:D,"Retainer",Projects!E:E,"Active")',
                # ARR
                f"=D{r}*12",
                # Labor Cost
                f'=SUMIFS(\'Time_Entries\'!M:M,\'Time_Entries\'!A:A,">="&{ms},\'Time_Entries\'!A:A,"<="&{me})',
                # Direct Project Expenses
                f'=SUMIFS(Expenses!G:G,Expenses!B:B,">="&{ms},Expenses!B:B,"<="&{me},Expenses!C:C,"<>"&"")',
                # COGS
                f"=F{r}+G{r}",
                # Gross Profit
                f"=B{r}-H{r}",
                # Gross Margin
                f"=IFERROR(I{r}/B{r},0)",
                # Overhead Expenses (non-project expenses)
                f'=SUMIFS(Expenses!G:G,Expenses!B:B,">="&{ms},Expenses!B:B,"<="&{me},Expenses!C:C,"")',
                # Net Profit
                f"=I{r}-K{r}",
                # Net Margin
                f"=IFERROR(L{r}/B{r},0)",
                # Total Payroll
                f'=SUMIFS(\'Team_Roster\'!J:J,\'Team_Roster\'!G:G,"Active")',
                # Revenue per Head
                f'=IFERROR(B{r}/COUNTIFS(\'Team_Roster\'!G:G,"Active"),0)',
                # Profit per Head
                f'=IFERROR(L{r}/COUNTIFS(\'Team_Roster\'!G:G,"Active"),0)',
                # Burn Rate (total costs per month)
                f"=H{r}+K{r}+N{r}",
                # Accounts Receivable (sent but unpaid invoices)
                f'=SUMIFS(Invoices!G:G,Invoices!H:H,"Sent")+SUMIFS(Invoices!G:G,Invoices!H:H,"Overdue")',
                # Collections Rate
                f"=IFERROR(C{r}/B{r},0)",
                # Avg Project Margin
                f'=IFERROR(AVERAGEIFS(\'Project_PnL\'!Q:Q,\'Project_PnL\'!E:E,"Active"),0)',
            ]
            rows.append(row)
        return rows

    def get_data_validations(self) -> list[dict]:
        return []

    def get_conditional_formats(self) -> list[dict]:
        rules = []
        rules.extend(margin_rag(self.sheet_id, 9))   # Gross Margin
        rules.extend(margin_rag(self.sheet_id, 12))  # Net Margin
        rules.extend(negative_red(self.sheet_id, 11)) # Net Profit
        return rules


class TeamPerformanceTab(BaseTab):
    SHEET_NAME = "Team_Performance"
    TAB_COLOR = TAB_ROLLUP
    FROZEN_COLS = 2

    def get_headers(self) -> list[str]:
        return [
            "person_id", "Name", "Role",
            "Avg Utilization", "Target Utilization", "Utilization Gap",
            "Total Revenue Generated", "Total Labor Cost", "Total Margin",
            "Active Projects", "Avg Delivery Rating",
        ]

    def get_column_widths(self) -> list[int]:
        return [90, 150, 130,
                120, 130, 120,
                160, 130, 120,
                120, 140]

    def get_formulas(self) -> list[list[str]]:
        rows = []
        for r in range(2, 22):  # up to 20 people
            pid = f"'Team_Roster'!A{r}"
            row = [
                f"={pid}",
                f"=IFERROR(VLOOKUP(A{r},'Team_Roster'!A:B,2,FALSE),\"\")",
                f"=IFERROR(VLOOKUP(A{r},'Team_Roster'!A:C,3,FALSE),\"\")",
                # Avg Utilization (across all months in Utilization_Calc)
                f"=IFERROR(AVERAGEIFS('Utilization_Calc'!J:J,'Utilization_Calc'!B:B,A{r},'Utilization_Calc'!J:J,\">0\"),0)",
                # Target Utilization
                f"=IFERROR(VLOOKUP(A{r},'Team_Roster'!A:L,12,FALSE),0)",
                # Utilization Gap
                f"=D{r}-E{r}",
                # Total Revenue Generated
                f"=SUMIFS('Time_Entries'!K:K,'Time_Entries'!B:B,A{r})",
                # Total Labor Cost
                f"=SUMIFS('Time_Entries'!M:M,'Time_Entries'!B:B,A{r})",
                # Total Margin
                f"=G{r}-H{r}",
                # Active Projects (count projects where this person has logged time)
                f'=IFERROR(SUMPRODUCT((COUNTIFS(\'Time_Entries\'!B:B,A{r},\'Time_Entries\'!D:D,Projects!A2:A50)>0)*(Projects!E2:E50="Active")*1),0)',
                # Avg Delivery Rating (from client feedback)
                f"=IFERROR(AVERAGEIFS('Client_Feedback'!G:G,'Client_Feedback'!G:G,\">0\"),\"\")",
            ]
            rows.append(row)
        return rows

    def get_data_validations(self) -> list[dict]:
        return []

    def get_conditional_formats(self) -> list[dict]:
        rules = []
        rules.extend(utilization_rag(self.sheet_id, 3))  # Avg Utilization
        return rules


class HRPeopleTab(BaseTab):
    SHEET_NAME = "HR_People"
    TAB_COLOR = TAB_ROLLUP
    FROZEN_COLS = 1

    def get_headers(self) -> list[str]:
        return [
            "Month",
            "Headcount Start", "New Hires", "Departures", "Headcount End",
            "Attrition Rate", "Annualized Attrition",
            "FTE Count", "Contractor Count",
            "Developers", "Designers", "PMs", "QA", "Other Roles",
            "Dev-to-NonDev Ratio",
            "Total Payroll", "Avg Cost per Head",
        ]

    def get_column_widths(self) -> list[int]:
        return [100,
                120, 100, 110, 120,
                110, 140,
                100, 120,
                100, 100, 80, 80, 100,
                140,
                120, 130]

    def get_formulas(self) -> list[list[str]]:
        months = ["2025-12", "2026-01", "2026-02"]
        rows = []
        for month in months:
            r = len(rows) + 2
            ms = f'"{month}-01"'
            me = f'EOMONTH({ms},0)'
            row = [
                month,
                # Headcount Start (active at start of month)
                f'=COUNTIFS(\'Team_Roster\'!E:E,"<="&{ms},\'Team_Roster\'!G:G,"Active")+COUNTIFS(\'Team_Roster\'!E:E,"<="&{ms},\'Team_Roster\'!F:F,">="&{ms})',
                # New Hires (started during month)
                f'=COUNTIFS(\'Team_Roster\'!E:E,">="&{ms},\'Team_Roster\'!E:E,"<="&{me})',
                # Departures (ended during month)
                f'=COUNTIFS(\'Team_Roster\'!F:F,">="&{ms},\'Team_Roster\'!F:F,"<="&{me})',
                # Headcount End
                f"=B{r}+C{r}-D{r}",
                # Attrition Rate
                f"=IFERROR(D{r}/B{r},0)",
                # Annualized Attrition
                f"=F{r}*12",
                # FTE Count
                f'=COUNTIFS(\'Team_Roster\'!D:D,"Full-time",\'Team_Roster\'!G:G,"Active")+COUNTIFS(\'Team_Roster\'!D:D,"Part-time",\'Team_Roster\'!G:G,"Active")',
                # Contractor Count
                f'=COUNTIFS(\'Team_Roster\'!D:D,"Contractor",\'Team_Roster\'!G:G,"Active")',
                # Developers (Dev + Sr Dev + Tech Lead)
                f'=COUNTIFS(\'Team_Roster\'!C:C,"Developer",\'Team_Roster\'!G:G,"Active")+COUNTIFS(\'Team_Roster\'!C:C,"Senior Developer",\'Team_Roster\'!G:G,"Active")+COUNTIFS(\'Team_Roster\'!C:C,"Tech Lead",\'Team_Roster\'!G:G,"Active")',
                # Designers
                f'=COUNTIFS(\'Team_Roster\'!C:C,"Designer",\'Team_Roster\'!G:G,"Active")',
                # PMs
                f'=COUNTIFS(\'Team_Roster\'!C:C,"Project Manager",\'Team_Roster\'!G:G,"Active")',
                # QA
                f'=COUNTIFS(\'Team_Roster\'!C:C,"QA Engineer",\'Team_Roster\'!G:G,"Active")',
                # Other
                f'=COUNTIFS(\'Team_Roster\'!C:C,"DevOps",\'Team_Roster\'!G:G,"Active")+COUNTIFS(\'Team_Roster\'!C:C,"Principal",\'Team_Roster\'!G:G,"Active")',
                # Dev-to-NonDev Ratio
                f"=IFERROR(J{r}/(K{r}+L{r}+M{r}+N{r}),0)",
                # Total Payroll
                f'=SUMIFS(\'Team_Roster\'!J:J,\'Team_Roster\'!G:G,"Active")',
                # Avg Cost per Head
                f"=IFERROR(P{r}/E{r},0)",
            ]
            rows.append(row)
        return rows

    def get_data_validations(self) -> list[dict]:
        return []

    def get_conditional_formats(self) -> list[dict]:
        return []
