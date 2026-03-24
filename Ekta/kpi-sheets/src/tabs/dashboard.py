"""Dashboard and Weekly_Ops tabs."""

from src.tabs.base_tab import BaseTab
from src.formatting.styles import (
    TAB_DASHBOARD, KPI_CARD_TITLE_FORMAT, KPI_CARD_VALUE_FORMAT,
    SUBHEADER_FORMAT, row_height_request, number_format_request,
    CURRENCY_FORMAT, PERCENT_FORMAT, NUMBER_FORMAT,
)
from src.formatting.conditional import health_score_rag
from src.charts.chart_builder import (
    revenue_trend_chart, margin_trend_chart,
    utilization_bar_chart, pipeline_chart,
)


class DashboardTab(BaseTab):
    SHEET_NAME = "Dashboard"
    TAB_COLOR = TAB_DASHBOARD
    FROZEN_ROWS = 0
    FROZEN_COLS = 0

    def get_headers(self) -> list[str]:
        # Dashboard uses a custom layout, not a typical header row
        return [""] * 12

    def get_column_widths(self) -> list[int]:
        return [150, 120, 30, 150, 120, 30, 150, 120, 30, 150, 120, 30]

    def build_sheet_properties(self) -> dict:
        props = super().build_sheet_properties()
        props["gridProperties"]["frozenRowCount"] = 0
        props["gridProperties"]["columnCount"] = 12
        return props

    def get_formulas(self) -> list[list[str]]:
        """Build dashboard KPI cards layout.
        Layout: 4 KPI cards across, each card is 2 columns (label + value) + spacer.
        """
        rows = []

        # Row 1: Title
        rows.append(["Studio KPI Dashboard", "", "", "", "", "", "", "", "", "", "", ""])

        # Row 2: Subtitle with latest month
        rows.append(["Latest Month: Feb 2026", "", "", "", "", "", "", "", "", "", "", ""])

        # Row 3: Section header - Financial
        rows.append(["FINANCIAL", "", "", "", "", "", "TEAM", "", "", "SALES", "", ""])

        # Row 4: KPI Labels
        rows.append([
            "Revenue Invoiced", "", "",
            "Revenue Collected", "", "",
            "Avg Utilization", "", "",
            "Pipeline Value", "", "",
        ])

        # Row 5: KPI Values (formulas referencing latest month in Financial_Monthly)
        rows.append([
            "=Financial_Monthly!B4", "", "",   # Revenue Invoiced (Feb = row 4)
            "=Financial_Monthly!C4", "", "",   # Revenue Collected
            "=IFERROR(AVERAGEIFS('Utilization_Calc'!J:J,'Utilization_Calc'!A:A,\"2026-02\",'Utilization_Calc'!J:J,\">0\"),0)", "", "",
            "=Financial_Monthly!R4", "", "",   # Pipeline / AR value
        ])

        # Row 6: Sparklines
        rows.append([
            "=SPARKLINE(Financial_Monthly!B2:B4)", "", "",
            "=SPARKLINE(Financial_Monthly!C2:C4)", "", "",
            "", "", "",
            "", "", "",
        ])

        # Row 7: More KPI Labels
        rows.append([
            "Gross Margin", "", "",
            "Net Margin", "", "",
            "Billable %", "", "",
            "Win Rate", "", "",
        ])

        # Row 8: KPI Values
        rows.append([
            "=Financial_Monthly!J4", "", "",   # Gross Margin
            "=Financial_Monthly!M4", "", "",   # Net Margin
            "=IFERROR(SUMIFS('Time_Entries'!F:F,'Time_Entries'!G:G,TRUE)/SUMIFS('Time_Entries'!F:F,'Time_Entries'!F:F,\">0\"),0)", "", "",
            "=Sales_Metrics!G4", "", "",       # Win Rate
        ])

        # Row 9: empty (charts start here via overlay)
        rows.append([""] * 12)

        # Rows 10-25: reserved for charts (overlaid)
        for _ in range(16):
            rows.append([""] * 12)

        # Row 26: Section header - Project Health
        rows.append(["PROJECT HEALTH TABLE", "", "", "", "", "", "", "", "", "", "", ""])

        # Row 27: Project health sub-headers
        rows.append([
            "Project", "Status", "Gross Margin", "% Budget Used",
            "Health", "Revenue", "Cost", "Profit",
            "", "", "", "",
        ])

        # Rows 28-32: Project health data (up to 5 projects)
        for i in range(5):
            r_pnl = i + 2  # Project_PnL row
            rows.append([
                f"='Project_PnL'!B{r_pnl}",      # Project Name
                f"='Project_PnL'!E{r_pnl}",      # Status
                f"='Project_PnL'!Q{r_pnl}",      # Gross Margin
                f"='Project_PnL'!I{r_pnl}",      # % Budget Used
                f"='Project_PnL'!U{r_pnl}",      # Health Score
                f"='Project_PnL'!K{r_pnl}",      # Revenue Invoiced
                f"='Project_PnL'!O{r_pnl}",      # Total Cost
                f"='Project_PnL'!P{r_pnl}",      # Gross Profit
                "", "", "", "",
            ])

        return rows

    def get_data_validations(self) -> list[dict]:
        return []

    def get_conditional_formats(self) -> list[dict]:
        rules = []
        # Health Score column in project table (col E = index 4, rows 28-32 = index 28-33)
        from src.formatting.conditional import _bool_rule
        from src.formatting.styles import GREEN_BG, YELLOW_BG, RED_BG
        for color_text, bg in [("Green", GREEN_BG), ("Yellow", YELLOW_BG), ("Red", RED_BG)]:
            rules.append(_bool_rule(
                self.sheet_id, 4, f'=$E29="{color_text}"', bg,
                start_row=28, end_row=33, end_col=5
            ))
        return rules

    def get_chart_requests(self) -> list[dict]:
        """Return chart requests for the dashboard."""
        charts = []
        fin_sheet_id = self.wb.sheet_id_map.get("Financial_Monthly")
        util_sheet_id = self.wb.sheet_id_map.get("Utilization_Calc")
        sales_sheet_id = self.wb.sheet_id_map.get("Sales_Metrics")

        if fin_sheet_id is not None:
            charts.append(revenue_trend_chart(self.sheet_id, fin_sheet_id))
            charts.append(margin_trend_chart(self.sheet_id, fin_sheet_id))

        if util_sheet_id is not None:
            charts.append(utilization_bar_chart(self.sheet_id, util_sheet_id))

        if sales_sheet_id is not None:
            charts.append(pipeline_chart(self.sheet_id, sales_sheet_id))

        return charts


class WeeklyOpsTab(BaseTab):
    SHEET_NAME = "Weekly_Ops"
    TAB_COLOR = TAB_DASHBOARD
    FROZEN_ROWS = 1
    FROZEN_COLS = 1

    def get_headers(self) -> list[str]:
        return [
            "Week Starting",
            "Total Hours Logged", "Billable Hours", "Billable %",
            "Active Projects", "Projects at Risk",
            "Invoices Sent", "Revenue Collected",
            "New Leads", "Proposals Sent",
            "Capacity Used %", "Overdue Invoices Count", "Overdue Invoice Amount",
        ]

    def get_column_widths(self) -> list[int]:
        return [120, 130, 120, 100,
                120, 120,
                120, 130,
                100, 120,
                120, 150, 150]

    def get_formulas(self) -> list[list[str]]:
        """Generate weekly rows. Pre-populate 12 weeks."""
        import datetime
        start = datetime.date(2025, 12, 1)
        rows = []
        for week in range(12):
            ws = start + datetime.timedelta(weeks=week)
            we = ws + datetime.timedelta(days=6)
            r = len(rows) + 2
            ws_str = ws.isoformat()
            we_str = we.isoformat()
            row = [
                ws_str,
                # Total Hours
                f'=SUMIFS(\'Time_Entries\'!F:F,\'Time_Entries\'!A:A,">="&"{ws_str}",\'Time_Entries\'!A:A,"<="&"{we_str}")',
                # Billable Hours
                f'=SUMIFS(\'Time_Entries\'!F:F,\'Time_Entries\'!A:A,">="&"{ws_str}",\'Time_Entries\'!A:A,"<="&"{we_str}",\'Time_Entries\'!G:G,TRUE)',
                # Billable %
                f"=IFERROR(C{r}/B{r},0)",
                # Active Projects
                f'=COUNTIFS(Projects!E:E,"Active")',
                # Projects at Risk
                f'=COUNTIFS(\'Project_PnL\'!U:U,"Red")',
                # Invoices Sent (during week)
                f'=COUNTIFS(Invoices!E:E,">="&"{ws_str}",Invoices!E:E,"<="&"{we_str}")',
                # Revenue Collected (during week)
                f'=SUMIFS(Invoices!G:G,Invoices!I:I,">="&"{ws_str}",Invoices!I:I,"<="&"{we_str}")',
                # New Leads
                f'=COUNTIFS(\'Sales_Pipeline\'!J:J,">="&"{ws_str}",\'Sales_Pipeline\'!J:J,"<="&"{we_str}")',
                # Proposals Sent
                f'=COUNTIFS(\'Sales_Pipeline\'!L:L,">="&"{ws_str}",\'Sales_Pipeline\'!L:L,"<="&"{we_str}")',
                # Capacity Used %
                f'=IFERROR(B{r}/(COUNTIFS(\'Team_Roster\'!G:G,"Active")*\'Config\'!K3*5),0)',
                # Overdue Invoices Count
                f'=COUNTIFS(Invoices!H:H,"Overdue")+COUNTIFS(Invoices!H:H,"Sent",Invoices!F:F,"<"&"{ws_str}")',
                # Overdue Invoice Amount
                f'=SUMIFS(Invoices!G:G,Invoices!H:H,"Overdue")+SUMIFS(Invoices!G:G,Invoices!H:H,"Sent",Invoices!F:F,"<"&"{ws_str}")',
            ]
            rows.append(row)
        return rows

    def get_data_validations(self) -> list[dict]:
        return []

    def get_conditional_formats(self) -> list[dict]:
        rules = []
        rules.extend(utilization_rag_col(self.sheet_id, 3))   # Billable %
        return rules


def utilization_rag_col(sheet_id, col):
    """Wrapper for utilization RAG on weekly ops."""
    from src.formatting.conditional import utilization_rag
    return utilization_rag(sheet_id, col)
