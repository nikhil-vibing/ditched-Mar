"""Calculated tabs: Project_PnL, Utilization_Calc, Sales_Metrics.
All formulas, no manual data entry."""

from src.tabs.base_tab import BaseTab
from src.formatting.styles import (
    TAB_CALCULATED, CURRENCY_FORMAT, PERCENT_FORMAT, NUMBER_FORMAT,
    DECIMAL_FORMAT, number_format_request,
)
from src.formatting.conditional import margin_rag, health_score_rag


class ProjectPnLTab(BaseTab):
    SHEET_NAME = "Project_PnL"
    TAB_COLOR = TAB_CALCULATED
    FROZEN_COLS = 2

    def get_headers(self) -> list[str]:
        return [
            "project_id", "Project Name", "Client", "Engagement Type", "Status",
            "Budget Hours", "Actual Hours", "Hours Variance", "% Budget Used",
            "Budget Amount", "Revenue Invoiced", "Revenue Collected",
            "Labor Cost", "Direct Expenses", "Total Cost",
            "Gross Profit", "Gross Margin",
            "Billable Amount (at rates)", "Realization Rate",
            "Scope Changes", "Health Score",
        ]

    def get_column_widths(self) -> list[int]:
        return [90, 180, 150, 130, 90,
                100, 100, 110, 110,
                120, 120, 130,
                110, 120, 110,
                110, 110,
                160, 120,
                110, 110]

    def get_formulas(self) -> list[list[str]]:
        rows = []
        for r in range(2, 52):  # Up to 50 projects
            pid = f"Projects!A{r}"
            row = [
                f"={pid}",  # project_id
                f"=IFERROR(VLOOKUP({pid},Projects!A:B,2,FALSE),\"\")",  # name
                f"=IFERROR(VLOOKUP({pid},Projects!A:C,3,FALSE),\"\")",  # client
                f"=IFERROR(VLOOKUP({pid},Projects!A:D,4,FALSE),\"\")",  # engagement type
                f"=IFERROR(VLOOKUP({pid},Projects!A:E,5,FALSE),\"\")",  # status
                # Budget Hours
                f"=IFERROR(VLOOKUP({pid},Projects!A:H,8,FALSE),0)",
                # Actual Hours
                f"=SUMIFS('Time_Entries'!F:F,'Time_Entries'!D:D,A{r})",
                # Hours Variance
                f"=IF(F{r}>0,F{r}-G{r},\"\")",
                # % Budget Used
                f"=IF(F{r}>0,G{r}/F{r},\"\")",
                # Budget Amount
                f"=IFERROR(VLOOKUP({pid},Projects!A:I,9,FALSE),0)",
                # Revenue Invoiced
                f"=SUMIFS(Invoices!G:G,Invoices!B:B,A{r})",
                # Revenue Collected
                f'=SUMIFS(Invoices!G:G,Invoices!B:B,A{r},Invoices!H:H,"Paid")',
                # Labor Cost
                f"=SUMIFS('Time_Entries'!M:M,'Time_Entries'!D:D,A{r})",
                # Direct Expenses
                f"=SUMIFS(Expenses!G:G,Expenses!C:C,A{r})",
                # Total Cost
                f"=M{r}+N{r}",
                # Gross Profit
                f"=K{r}-O{r}",
                # Gross Margin
                f"=IFERROR(P{r}/K{r},0)",
                # Billable Amount at rates
                f"=SUMIFS('Time_Entries'!K:K,'Time_Entries'!D:D,A{r})",
                # Realization Rate
                f"=IFERROR(K{r}/R{r},0)",
                # Scope Changes
                f"=IFERROR(VLOOKUP({pid},Projects!A:N,14,FALSE),0)",
                # Health Score: composite of margin, budget usage, scope changes
                f'=IF(A{r}="","",IF(AND(Q{r}>=0.5,I{r}<1.1),"Green",IF(OR(Q{r}<0.2,I{r}>1.3),"Red","Yellow")))',
            ]
            rows.append(row)
        return rows

    def get_data_validations(self) -> list[dict]:
        return []

    def get_conditional_formats(self) -> list[dict]:
        rules = []
        rules.extend(margin_rag(self.sheet_id, 16))      # Gross Margin (col Q)
        rules.extend(health_score_rag(self.sheet_id, 20)) # Health Score (col U)
        return rules


class UtilizationCalcTab(BaseTab):
    SHEET_NAME = "Utilization_Calc"
    TAB_COLOR = TAB_CALCULATED
    FROZEN_COLS = 2

    def get_headers(self) -> list[str]:
        return [
            "Month", "person_id", "Name", "Role",
            "Capacity Hours", "Total Hours", "Billable Hours", "Non-Billable Hours",
            "Utilization Rate", "Billable Utilization", "Target Utilization",
            "Utilization Gap", "Revenue Generated", "Labor Cost",
            "Margin per Person", "Effective Bill Rate",
        ]

    def get_column_widths(self) -> list[int]:
        return [100, 90, 150, 130,
                120, 100, 120, 130,
                120, 140, 130,
                120, 130, 110,
                130, 130]

    def get_formulas(self) -> list[list[str]]:
        """Generate rows for each person x month combination.
        We'll pre-populate 3 months x 20 people = 60 rows."""
        months = ["2025-12", "2026-01", "2026-02"]
        rows = []
        base_row = 2
        for m_idx, month in enumerate(months):
            for p_idx in range(20):  # up to 20 people
                r = base_row + m_idx * 20 + p_idx
                person_ref = f"'Team_Roster'!A{p_idx + 2}"
                # Use EOMONTH to build month start/end for SUMIFS matching
                month_start = f'"{month}-01"'
                month_end = f'EOMONTH({month_start},0)'
                row = [
                    month,
                    f"={person_ref}",
                    f"=IFERROR(VLOOKUP(B{r},'Team_Roster'!A:B,2,FALSE),\"\")",
                    f"=IFERROR(VLOOKUP(B{r},'Team_Roster'!A:C,3,FALSE),\"\")",
                    # Capacity Hours (weekly_capacity / 5 * working_days_per_month)
                    f"=IFERROR(VLOOKUP(B{r},'Team_Roster'!A:K,11,FALSE)/5*'Config'!K2,0)",
                    # Total Hours
                    f'=SUMIFS(\'Time_Entries\'!F:F,\'Time_Entries\'!B:B,B{r},\'Time_Entries\'!A:A,">="&{month_start},\'Time_Entries\'!A:A,"<="&{month_end})',
                    # Billable Hours
                    f'=SUMIFS(\'Time_Entries\'!F:F,\'Time_Entries\'!B:B,B{r},\'Time_Entries\'!A:A,">="&{month_start},\'Time_Entries\'!A:A,"<="&{month_end},\'Time_Entries\'!G:G,TRUE)',
                    # Non-Billable Hours
                    f"=F{r}-G{r}",
                    # Utilization Rate
                    f"=IFERROR(F{r}/E{r},0)",
                    # Billable Utilization
                    f"=IFERROR(G{r}/E{r},0)",
                    # Target Utilization
                    f"=IFERROR(VLOOKUP(B{r},'Team_Roster'!A:L,12,FALSE),0)",
                    # Utilization Gap
                    f"=J{r}-K{r}",
                    # Revenue Generated
                    f'=SUMIFS(\'Time_Entries\'!K:K,\'Time_Entries\'!B:B,B{r},\'Time_Entries\'!A:A,">="&{month_start},\'Time_Entries\'!A:A,"<="&{month_end})',
                    # Labor Cost
                    f'=SUMIFS(\'Time_Entries\'!M:M,\'Time_Entries\'!B:B,B{r},\'Time_Entries\'!A:A,">="&{month_start},\'Time_Entries\'!A:A,"<="&{month_end})',
                    # Margin per Person
                    f"=M{r}-N{r}",
                    # Effective Bill Rate
                    f"=IFERROR(M{r}/G{r},0)",
                ]
                rows.append(row)
        return rows

    def get_data_validations(self) -> list[dict]:
        return []

    def get_conditional_formats(self) -> list[dict]:
        from src.formatting.conditional import utilization_rag
        rules = []
        rules.extend(utilization_rag(self.sheet_id, 9))   # Billable Utilization (col J)
        return rules


class SalesMetricsTab(BaseTab):
    SHEET_NAME = "Sales_Metrics"
    TAB_COLOR = TAB_CALCULATED
    FROZEN_COLS = 1

    def get_headers(self) -> list[str]:
        return [
            "Month",
            "New Leads", "Deals Qualified", "Proposals Sent",
            "Deals Won", "Deals Lost", "Win Rate",
            "Total Pipeline Value", "Weighted Pipeline Value",
            "Avg Deal Size", "Avg Sales Cycle (days)",
            "Revenue Won", "Revenue Lost",
            "Lead→Qualified %", "Qualified→Proposal %", "Proposal→Won %",
        ]

    def get_column_widths(self) -> list[int]:
        return [100,
                100, 120, 120,
                100, 100, 100,
                140, 150,
                120, 150,
                120, 120,
                130, 140, 130]

    def get_formulas(self) -> list[list[str]]:
        months = ["2025-12", "2026-01", "2026-02"]
        rows = []
        for month in months:
            month_start = f'"{month}-01"'
            month_end = f'EOMONTH({month_start},0)'
            r = len(rows) + 2
            row = [
                month,
                # New Leads
                f'=COUNTIFS(\'Sales_Pipeline\'!J:J,">="&{month_start},\'Sales_Pipeline\'!J:J,"<="&{month_end})',
                # Deals Qualified
                f'=COUNTIFS(\'Sales_Pipeline\'!K:K,">="&{month_start},\'Sales_Pipeline\'!K:K,"<="&{month_end})',
                # Proposals Sent
                f'=COUNTIFS(\'Sales_Pipeline\'!L:L,">="&{month_start},\'Sales_Pipeline\'!L:L,"<="&{month_end})',
                # Deals Won
                f'=COUNTIFS(\'Sales_Pipeline\'!M:M,">="&{month_start},\'Sales_Pipeline\'!M:M,"<="&{month_end},\'Sales_Pipeline\'!E:E,"Won")',
                # Deals Lost
                f'=COUNTIFS(\'Sales_Pipeline\'!M:M,">="&{month_start},\'Sales_Pipeline\'!M:M,"<="&{month_end},\'Sales_Pipeline\'!E:E,"Lost")',
                # Win Rate
                f"=IFERROR(E{r}/(E{r}+F{r}),0)",
                # Total Pipeline Value (all non-closed deals)
                f'=SUMIFS(\'Sales_Pipeline\'!G:G,\'Sales_Pipeline\'!E:E,"<>Won",\'Sales_Pipeline\'!E:E,"<>Lost")',
                # Weighted Pipeline Value
                f'=SUMIFS(\'Sales_Pipeline\'!H:H,\'Sales_Pipeline\'!E:E,"<>Won",\'Sales_Pipeline\'!E:E,"<>Lost")',
                # Avg Deal Size
                f"=IFERROR(AVERAGEIFS('Sales_Pipeline'!G:G,'Sales_Pipeline'!G:G,\">0\"),0)",
                # Avg Sales Cycle (days) for closed deals
                f'=IFERROR(AVERAGEIFS(\'Sales_Pipeline\'!O:O,\'Sales_Pipeline\'!E:E,"Won"),0)',
                # Revenue Won
                f'=SUMIFS(\'Sales_Pipeline\'!G:G,\'Sales_Pipeline\'!M:M,">="&{month_start},\'Sales_Pipeline\'!M:M,"<="&{month_end},\'Sales_Pipeline\'!E:E,"Won")',
                # Revenue Lost
                f'=SUMIFS(\'Sales_Pipeline\'!G:G,\'Sales_Pipeline\'!M:M,">="&{month_start},\'Sales_Pipeline\'!M:M,"<="&{month_end},\'Sales_Pipeline\'!E:E,"Lost")',
                # Lead→Qualified %
                f"=IFERROR(C{r}/B{r},0)",
                # Qualified→Proposal %
                f"=IFERROR(D{r}/C{r},0)",
                # Proposal→Won %
                f"=IFERROR(E{r}/D{r},0)",
            ]
            rows.append(row)
        return rows

    def get_data_validations(self) -> list[dict]:
        return []

    def get_conditional_formats(self) -> list[dict]:
        return []
