"""Generate Studio KPI Tracker — Agency/Middleman Model.

You sit between clients (who bring ideas/PRDs) and devs/teams (who build).
Projects are fixed-price. Payments on both sides can be partial.
"""

import openpyxl
from openpyxl.styles import Font, PatternFill, Alignment, Border, Side
from openpyxl.utils import get_column_letter
from openpyxl.worksheet.datavalidation import DataValidation
from openpyxl.formatting.rule import CellIsRule, FormulaRule

# ── Styles ─────────────────────────────────────────────────────────────────

NAVY_FILL = PatternFill(start_color="293861", end_color="293861", fill_type="solid")
WHITE_FONT = Font(color="FFFFFF", bold=True, size=10)
HEADER_ALIGN = Alignment(horizontal="center", vertical="center", wrap_text=True)
HEADER_BORDER = Border(bottom=Side(style="medium", color="FFFFFF"))

LIGHT_BLUE_FILL = PatternFill(start_color="D9E8FF", end_color="D9E8FF", fill_type="solid")
SECTION_FONT = Font(color="1C4587", bold=True, size=10)

GREEN_BG = PatternFill(start_color="D9F2D9", end_color="D9F2D9", fill_type="solid")
YELLOW_BG = PatternFill(start_color="FFF2CC", end_color="FFF2CC", fill_type="solid")
RED_BG = PatternFill(start_color="FADEDE", end_color="FADEDE", fill_type="solid")
BLUE_BG = PatternFill(start_color="D9E8FF", end_color="D9E8FF", fill_type="solid")

KPI_TITLE_FONT = Font(color="666666", size=9)
KPI_VALUE_FONT = Font(color="1C4587", bold=True, size=18)

TAB_GUIDE = "E67C73"
TAB_DATA_ENTRY = "4285F4"
TAB_REFERENCE = "999999"
TAB_CALCULATED = "38A852"
TAB_DASHBOARD = "F58415"


# ── Helpers ────────────────────────────────────────────────────────────────

def style_headers(ws, num_cols):
    for col in range(1, num_cols + 1):
        c = ws.cell(row=1, column=col)
        c.fill = NAVY_FILL
        c.font = WHITE_FONT
        c.alignment = HEADER_ALIGN
        c.border = HEADER_BORDER
    ws.row_dimensions[1].height = 32


def set_col_widths(ws, widths):
    for i, w in enumerate(widths, 1):
        ws.column_dimensions[get_column_letter(i)].width = w / 7


def add_dropdown(ws, col_letter, values, min_row=2, max_row=500):
    dv = DataValidation(type="list", formula1=f'"{",".join(values)}"', allow_blank=True)
    dv.showDropDown = False
    ws.add_data_validation(dv)
    dv.add(f"{col_letter}{min_row}:{col_letter}{max_row}")


def add_dropdown_range(ws, col_letter, source_range, min_row=2, max_row=500):
    dv = DataValidation(type="list", formula1=f"={source_range}", allow_blank=True)
    dv.showDropDown = False
    ws.add_data_validation(dv)
    dv.add(f"{col_letter}{min_row}:{col_letter}{max_row}")


def add_margin_rag(ws, col_letter, min_row=2, max_row=500):
    rng = f"{col_letter}{min_row}:{col_letter}{max_row}"
    ws.conditional_formatting.add(rng, CellIsRule(operator="greaterThanOrEqual", formula=["0.5"], fill=GREEN_BG))
    ws.conditional_formatting.add(rng, CellIsRule(operator="between", formula=["0.2", "0.4999"], fill=YELLOW_BG))
    ws.conditional_formatting.add(rng, CellIsRule(operator="lessThan", formula=["0.2"], fill=RED_BG))


def add_text_rag(ws, col_letter, min_row=2, max_row=500):
    rng = f"{col_letter}{min_row}:{col_letter}{max_row}"
    ws.conditional_formatting.add(rng, FormulaRule(formula=[f'={col_letter}{min_row}="Green"'], fill=GREEN_BG))
    ws.conditional_formatting.add(rng, FormulaRule(formula=[f'={col_letter}{min_row}="Yellow"'], fill=YELLOW_BG))
    ws.conditional_formatting.add(rng, FormulaRule(formula=[f'={col_letter}{min_row}="Red"'], fill=RED_BG))


def add_pipeline_colors(ws, col_letter, min_row=2, max_row=500):
    rng = f"{col_letter}{min_row}:{col_letter}{max_row}"
    ws.conditional_formatting.add(rng, FormulaRule(formula=[f'={col_letter}{min_row}="Won"'], fill=GREEN_BG))
    ws.conditional_formatting.add(rng, FormulaRule(formula=[f'={col_letter}{min_row}="Lost"'], fill=RED_BG))
    ws.conditional_formatting.add(rng, FormulaRule(formula=[f'={col_letter}{min_row}="Proposal"'], fill=YELLOW_BG))
    ws.conditional_formatting.add(rng, FormulaRule(formula=[f'={col_letter}{min_row}="Lead"'], fill=BLUE_BG))
    ws.conditional_formatting.add(rng, FormulaRule(formula=[f'={col_letter}{min_row}="Qualified"'], fill=BLUE_BG))


# ── Config Data ────────────────────────────────────────────────────────────

PROJECT_STATUSES = ["Active", "Completed", "On Hold", "Cancelled"]
PIPELINE_STAGES = ["Lead", "Qualified", "Proposal", "Negotiation", "Won", "Lost"]
STAGE_PROBABILITIES = [0.10, 0.25, 0.50, 0.75, 1.00, 0.00]
DEV_TYPES = ["Individual", "Team"]
SPECIALTIES = ["Development", "Design", "QA", "DevOps", "Full-stack", "Mobile", "Other"]
CONSTANTS = [
    ("Target Margin", 0.50),
    ("Payment Terms (days)", 30),
]


# ══════════════════════════════════════════════════════════════════════════
# TAB BUILDERS
# ══════════════════════════════════════════════════════════════════════════

def build_how_to_use(wb):
    ws = wb.create_sheet("How_to_Use")
    ws.sheet_properties.tabColor = TAB_GUIDE
    ws.column_dimensions["A"].width = 110

    TITLE = Font(size=16, bold=True, color="1C4587")
    H2 = Font(size=13, bold=True, color="293861")
    BODY = Font(size=10, color="333333")
    STEP = Font(size=10, color="1C4587")

    lines = [
        (TITLE, "Studio KPI Tracker — How to Use"),
        (BODY, "You're the middleman: clients bring ideas, you assign devs/teams, and track the money on both sides."),
        (BODY, ""),
        (H2, "1. Getting Started"),
        (STEP, "   a) Go to the Clients tab -> add each client (name, company, contact info)"),
        (STEP, "   b) Go to the Devs tab -> add each developer or team you work with"),
        (STEP, "   c) Review Config tab -> adjust target margin if needed"),
        (BODY, ""),
        (H2, "2. New Project"),
        (STEP, "   a) Open the Projects tab -> enter a unique project_id"),
        (STEP, "   b) Pick the client_id and dev_id from dropdowns (auto-fills names)"),
        (STEP, "   c) Enter Client Price (what client pays you) and Dev Cost (what you pay the dev)"),
        (STEP, "   d) Set status, start date, and expected end date"),
        (BODY, ""),
        (H2, "3. Record a Client Payment"),
        (STEP, "   a) Open Client_Payments tab -> add a row"),
        (STEP, "   b) Pick the project_id from dropdown (project name & client auto-fill)"),
        (STEP, "   c) Enter date and amount — partial payments are fine, add as many rows as needed"),
        (STEP, "   d) Project_PnL and Dashboard update automatically"),
        (BODY, ""),
        (H2, "4. Record a Dev Payment"),
        (STEP, "   a) Open Dev_Payments tab -> add a row"),
        (STEP, "   b) Pick the project_id from dropdown (project name & dev auto-fill)"),
        (STEP, "   c) Enter date and amount — partial payments are fine, add as many rows as needed"),
        (BODY, ""),
        (H2, "5. Track a New Lead"),
        (STEP, "   a) Open Pipeline tab -> add the lead name, client, and deal size"),
        (STEP, "   b) Set the stage (Lead -> Qualified -> Proposal -> Negotiation -> Won/Lost)"),
        (STEP, "   c) Probability and weighted value auto-calculate from the stage"),
        (BODY, ""),
        (H2, "6. Monthly Check-in"),
        (STEP, "   a) Open Dashboard -> review 9 KPI cards (revenue, costs, profit, receivables, payables)"),
        (STEP, "   b) Check the Project Health table for at-a-glance status of each project"),
        (STEP, "   c) Open Project_PnL for detailed per-project margins and payment status"),
        (BODY, ""),
        (H2, "7. Close a Project"),
        (STEP, "   a) Verify all client payments received (Outstanding from Client = $0 in Project_PnL)"),
        (STEP, "   b) Verify all dev payments made (Outstanding to Dev = $0 in Project_PnL)"),
        (STEP, "   c) Change project status to Completed in the Projects tab"),
        (BODY, ""),
        (H2, "8. Health Scores Explained"),
        (STEP, "   Green  = Margin >= 50% AND client has paid in full"),
        (STEP, "   Yellow = In between — needs attention"),
        (STEP, "   Red    = Margin < 20% OR client outstanding > 50% of price"),
        (BODY, ""),
        (BODY, "Tip: Colored cells throughout the workbook highlight issues at a glance —"),
        (BODY, "green = good, yellow = watch, red = act now."),
    ]

    for i, (font, text) in enumerate(lines, 1):
        cell = ws.cell(row=i, column=1, value=text)
        cell.font = font

    ws.sheet_view.showGridLines = False
    return ws


def build_config(wb):
    ws = wb.create_sheet("Config")
    ws.sheet_properties.tabColor = TAB_REFERENCE

    headers = ["Project Statuses", "Pipeline Stages", "Stage Probability",
               "Dev Types", "Specialties", "", "Constant", "Value"]
    for c, h in enumerate(headers, 1):
        ws.cell(row=1, column=c, value=h)
    style_headers(ws, len(headers))
    set_col_widths(ws, [130, 130, 120, 110, 130, 20, 180, 100])

    lists = [PROJECT_STATUSES, PIPELINE_STAGES, STAGE_PROBABILITIES,
             DEV_TYPES, SPECIALTIES]
    max_rows = max(len(l) for l in lists + [CONSTANTS])
    for r in range(max_rows):
        for col_idx, lst in enumerate(lists):
            if r < len(lst):
                ws.cell(row=r + 2, column=col_idx + 1, value=lst[r])
        if r < len(CONSTANTS):
            ws.cell(row=r + 2, column=7, value=CONSTANTS[r][0])
            ws.cell(row=r + 2, column=8, value=CONSTANTS[r][1])

    for r in range(2, 2 + len(STAGE_PROBABILITIES)):
        ws.cell(row=r, column=3).number_format = '0%'
    ws.cell(row=2, column=8).number_format = '0%'

    ws.freeze_panes = "A2"
    return ws


def build_clients(wb):
    ws = wb.create_sheet("Clients")
    ws.sheet_properties.tabColor = TAB_DATA_ENTRY

    headers = ["client_id", "Name", "Company", "Email", "Phone", "Notes"]
    for c, h in enumerate(headers, 1):
        ws.cell(row=1, column=c, value=h)
    style_headers(ws, len(headers))
    set_col_widths(ws, [90, 160, 160, 200, 130, 250])

    ws.freeze_panes = "B2"
    return ws


def build_devs(wb):
    ws = wb.create_sheet("Devs")
    ws.sheet_properties.tabColor = TAB_DATA_ENTRY

    headers = ["dev_id", "Name", "Type", "Specialty", "Email", "Status", "Notes"]
    for c, h in enumerate(headers, 1):
        ws.cell(row=1, column=c, value=h)
    style_headers(ws, len(headers))
    set_col_widths(ws, [80, 160, 100, 130, 200, 90, 250])

    add_dropdown_range(ws, "C", "Config!D2:D10")
    add_dropdown_range(ws, "D", "Config!E2:E20")
    add_dropdown(ws, "F", ["Active", "Inactive"])

    ws.freeze_panes = "B2"
    return ws


def build_projects(wb):
    ws = wb.create_sheet("Projects")
    ws.sheet_properties.tabColor = TAB_DATA_ENTRY

    headers = ["project_id", "Project Name", "client_id", "Client Name",
               "dev_id", "Dev Name", "Client Price", "Dev Cost",
               "Status", "Start Date", "Expected End", "Notes"]
    for c, h in enumerate(headers, 1):
        ws.cell(row=1, column=c, value=h)
    style_headers(ws, len(headers))
    set_col_widths(ws, [90, 200, 80, 160, 70, 160, 120, 120, 100, 110, 110, 250])

    add_dropdown_range(ws, "C", "Clients!A2:A100")
    add_dropdown_range(ws, "E", "Devs!A2:A100")
    add_dropdown_range(ws, "I", "Config!A2:A10")

    for r in range(2, 502):
        # Auto-fill client name from client_id
        ws.cell(row=r, column=4, value=f'=IFERROR(VLOOKUP(C{r},Clients!A:B,2,FALSE),"")')
        # Auto-fill dev name from dev_id
        ws.cell(row=r, column=6, value=f'=IFERROR(VLOOKUP(E{r},Devs!A:B,2,FALSE),"")')
        ws.cell(row=r, column=7).number_format = '$#,##0'
        ws.cell(row=r, column=8).number_format = '$#,##0'

    ws.freeze_panes = "C2"
    return ws


def build_client_payments(wb):
    ws = wb.create_sheet("Client_Payments")
    ws.sheet_properties.tabColor = TAB_DATA_ENTRY

    headers = ["payment_id", "project_id", "Project Name", "Client",
               "Date", "Amount", "Notes"]
    for c, h in enumerate(headers, 1):
        ws.cell(row=1, column=c, value=h)
    style_headers(ws, len(headers))
    set_col_widths(ws, [100, 90, 200, 160, 110, 120, 250])

    add_dropdown_range(ws, "B", "Projects!A2:A100")

    for r in range(2, 502):
        # Auto-fill project name
        ws.cell(row=r, column=3, value=f'=IFERROR(VLOOKUP(B{r},Projects!A:B,2,FALSE),"")')
        # Auto-fill client name (project -> client_id -> client name)
        ws.cell(row=r, column=4, value=f'=IFERROR(VLOOKUP(B{r},Projects!A:D,4,FALSE),"")')
        ws.cell(row=r, column=6).number_format = '$#,##0'

    ws.freeze_panes = "B2"
    return ws


def build_dev_payments(wb):
    ws = wb.create_sheet("Dev_Payments")
    ws.sheet_properties.tabColor = TAB_DATA_ENTRY

    headers = ["payment_id", "project_id", "Project Name", "Dev",
               "Date", "Amount", "Notes"]
    for c, h in enumerate(headers, 1):
        ws.cell(row=1, column=c, value=h)
    style_headers(ws, len(headers))
    set_col_widths(ws, [100, 90, 200, 160, 110, 120, 250])

    add_dropdown_range(ws, "B", "Projects!A2:A100")

    for r in range(2, 502):
        # Auto-fill project name
        ws.cell(row=r, column=3, value=f'=IFERROR(VLOOKUP(B{r},Projects!A:B,2,FALSE),"")')
        # Auto-fill dev name (project -> dev_id -> dev name)
        ws.cell(row=r, column=4, value=f'=IFERROR(VLOOKUP(B{r},Projects!A:F,6,FALSE),"")')
        ws.cell(row=r, column=6).number_format = '$#,##0'

    ws.freeze_panes = "B2"
    return ws


def build_pipeline(wb):
    ws = wb.create_sheet("Pipeline")
    ws.sheet_properties.tabColor = TAB_DATA_ENTRY

    headers = ["deal_id", "Lead Name", "Client/Company", "Deal Size",
               "Stage", "Probability", "Weighted Value", "Expected Close"]
    for c, h in enumerate(headers, 1):
        ws.cell(row=1, column=c, value=h)
    style_headers(ws, len(headers))
    set_col_widths(ws, [80, 200, 160, 120, 110, 100, 130, 120])

    add_dropdown_range(ws, "E", "Config!B2:B10")

    for r in range(2, 502):
        # Auto-calc probability from stage
        ws.cell(row=r, column=6, value=f'=IFERROR(VLOOKUP(E{r},Config!B:C,2,FALSE),"")')
        # Auto-calc weighted value
        ws.cell(row=r, column=7, value=f'=IF(D{r}<>"",D{r}*F{r},"")')
        ws.cell(row=r, column=4).number_format = '$#,##0'
        ws.cell(row=r, column=6).number_format = '0%'
        ws.cell(row=r, column=7).number_format = '$#,##0'

    add_pipeline_colors(ws, "E")
    ws.freeze_panes = "A2"
    return ws


def build_project_pnl(wb):
    ws = wb.create_sheet("Project_PnL")
    ws.sheet_properties.tabColor = TAB_CALCULATED

    headers = ["project_id", "Project Name", "Client", "Dev",
               "Client Price", "Dev Cost", "Gross Profit", "Margin %",
               "Total Received", "Total Paid to Dev",
               "Outstanding from Client", "Outstanding to Dev",
               "Health"]
    for c, h in enumerate(headers, 1):
        ws.cell(row=1, column=c, value=h)
    style_headers(ws, len(headers))
    set_col_widths(ws, [90, 200, 160, 160, 120, 110, 120, 90,
                        130, 140, 160, 140, 90])

    for r in range(2, 102):
        pid = f"Projects!A{r}"
        ws.cell(row=r, column=1, value=f"={pid}")
        ws.cell(row=r, column=2, value=f'=IFERROR(VLOOKUP(A{r},Projects!A:B,2,FALSE),"")')
        ws.cell(row=r, column=3, value=f'=IFERROR(VLOOKUP(A{r},Projects!A:D,4,FALSE),"")')
        ws.cell(row=r, column=4, value=f'=IFERROR(VLOOKUP(A{r},Projects!A:F,6,FALSE),"")')
        # Client Price (col G in Projects = col 7)
        ws.cell(row=r, column=5, value=f'=IFERROR(VLOOKUP(A{r},Projects!A:G,7,FALSE),0)')
        # Dev Cost (col H in Projects = col 8)
        ws.cell(row=r, column=6, value=f'=IFERROR(VLOOKUP(A{r},Projects!A:H,8,FALSE),0)')
        # Gross Profit
        ws.cell(row=r, column=7, value=f"=E{r}-F{r}")
        # Margin %
        ws.cell(row=r, column=8, value=f"=IFERROR(G{r}/E{r},0)")
        # Total Received from client
        ws.cell(row=r, column=9, value=f"=SUMIFS(Client_Payments!F:F,Client_Payments!B:B,A{r})")
        # Total Paid to dev
        ws.cell(row=r, column=10, value=f"=SUMIFS(Dev_Payments!F:F,Dev_Payments!B:B,A{r})")
        # Outstanding from Client
        ws.cell(row=r, column=11, value=f"=E{r}-I{r}")
        # Outstanding to Dev
        ws.cell(row=r, column=12, value=f"=F{r}-J{r}")
        # Health Score
        ws.cell(row=r, column=13, value=(
            f'=IF(A{r}="","",IF(AND(H{r}>=0.5,K{r}<=0),"Green",'
            f'IF(OR(H{r}<0.2,K{r}>E{r}*0.5),"Red","Yellow")))'
        ))

        for col in [5, 6, 7, 9, 10, 11, 12]:
            ws.cell(row=r, column=col).number_format = '$#,##0'
        ws.cell(row=r, column=8).number_format = '0.0%'

    add_margin_rag(ws, "H", 2, 102)
    add_text_rag(ws, "M", 2, 102)
    ws.freeze_panes = "C2"
    return ws


def build_dashboard(wb):
    ws = wb.create_sheet("Dashboard")
    ws.sheet_properties.tabColor = TAB_DASHBOARD

    set_col_widths(ws, [160, 130, 30, 160, 130, 30, 160, 130])

    # Row 1: Title
    ws.cell(row=1, column=1, value="Studio KPI Dashboard")
    ws.cell(row=1, column=1).font = Font(size=16, bold=True, color="1C4587")
    ws.row_dimensions[1].height = 36
    ws.merge_cells("A1:H1")

    # Row 2: Subtitle
    ws.cell(row=2, column=1, value="Live metrics — see How_to_Use tab for guidance")
    ws.cell(row=2, column=1).font = Font(size=10, color="666666")
    ws.merge_cells("A2:H2")

    ws.row_dimensions[3].height = 10

    # Row 4: Section header
    for col in range(1, 9):
        ws.cell(row=4, column=col).fill = LIGHT_BLUE_FILL
    ws.cell(row=4, column=1, value="KEY METRICS").font = SECTION_FONT
    ws.cell(row=4, column=1).fill = LIGHT_BLUE_FILL
    ws.row_dimensions[4].height = 28

    # 9 KPI cards in 3 rows x 3 columns
    # Row 1: Revenue side
    cards_row1 = [
        (1, "Total Revenue (Client Prices)", "=SUMIFS(Projects!G:G,Projects!I:I,\"<>Cancelled\")", '$#,##0'),
        (4, "Total Collected", "=SUM(Client_Payments!F:F)", '$#,##0'),
        (7, "Outstanding Receivables", "=SUMIFS(Projects!G:G,Projects!I:I,\"<>Cancelled\")-SUM(Client_Payments!F:F)", '$#,##0'),
    ]
    # Row 2: Cost side
    cards_row2 = [
        (1, "Total Dev Costs", "=SUMIFS(Projects!H:H,Projects!I:I,\"<>Cancelled\")", '$#,##0'),
        (4, "Total Paid to Devs", "=SUM(Dev_Payments!F:F)", '$#,##0'),
        (7, "Outstanding Payables", "=SUMIFS(Projects!H:H,Projects!I:I,\"<>Cancelled\")-SUM(Dev_Payments!F:F)", '$#,##0'),
    ]
    # Row 3: Profit + Pipeline
    cards_row3 = [
        (1, "Gross Profit", "=SUMIFS(Projects!G:G,Projects!I:I,\"<>Cancelled\")-SUMIFS(Projects!H:H,Projects!I:I,\"<>Cancelled\")", '$#,##0'),
        (4, "Avg Project Margin", '=IFERROR(AVERAGEIFS(Project_PnL!H:H,Project_PnL!A:A,"<>"),0)', '0.0%'),
        (7, "Pipeline (Weighted)", '=SUMIFS(Pipeline!G:G,Pipeline!E:E,"<>Won",Pipeline!E:E,"<>Lost")', '$#,##0'),
    ]

    for title_row, value_row, cards in [(5, 6, cards_row1), (8, 9, cards_row2), (11, 12, cards_row3)]:
        for col, title, formula, fmt in cards:
            ws.cell(row=title_row, column=col, value=title).font = KPI_TITLE_FONT
            c = ws.cell(row=value_row, column=col, value=formula)
            c.font = KPI_VALUE_FONT
            c.number_format = fmt
        ws.row_dimensions[value_row].height = 40
        if title_row < 11:
            ws.row_dimensions[title_row + 2].height = 10

    # Row 14: Project Health section
    ws.row_dimensions[13].height = 10
    for col in range(1, 9):
        ws.cell(row=14, column=col).fill = LIGHT_BLUE_FILL
    ws.cell(row=14, column=1, value="PROJECT HEALTH").font = SECTION_FONT
    ws.cell(row=14, column=1).fill = LIGHT_BLUE_FILL
    ws.row_dimensions[14].height = 28

    sub_headers = ["Project", "Client", "Dev", "Margin %",
                   "Client Outstanding", "Dev Outstanding", "Profit", "Health"]
    for c, h in enumerate(sub_headers, 1):
        cell = ws.cell(row=15, column=c, value=h)
        cell.font = Font(bold=True, size=10)
        cell.fill = PatternFill(start_color="E8E8E8", end_color="E8E8E8", fill_type="solid")

    for i in range(10):
        r = 16 + i
        pr = i + 2
        ws.cell(row=r, column=1, value=f"=Project_PnL!B{pr}")
        ws.cell(row=r, column=2, value=f"=Project_PnL!C{pr}")
        ws.cell(row=r, column=3, value=f"=Project_PnL!D{pr}")
        ws.cell(row=r, column=4, value=f"=Project_PnL!H{pr}")
        ws.cell(row=r, column=5, value=f"=Project_PnL!K{pr}")
        ws.cell(row=r, column=6, value=f"=Project_PnL!L{pr}")
        ws.cell(row=r, column=7, value=f"=Project_PnL!G{pr}")
        ws.cell(row=r, column=8, value=f"=Project_PnL!M{pr}")

        ws.cell(row=r, column=4).number_format = '0.0%'
        ws.cell(row=r, column=5).number_format = '$#,##0'
        ws.cell(row=r, column=6).number_format = '$#,##0'
        ws.cell(row=r, column=7).number_format = '$#,##0'

    add_margin_rag(ws, "D", 16, 26)
    add_text_rag(ws, "H", 16, 26)

    return ws


# ══════════════════════════════════════════════════════════════════════════
# MAIN
# ══════════════════════════════════════════════════════════════════════════

def generate():
    wb = openpyxl.Workbook()
    wb.remove(wb.active)

    build_how_to_use(wb)
    build_dashboard(wb)
    build_clients(wb)
    build_devs(wb)
    build_projects(wb)
    build_client_payments(wb)
    build_dev_payments(wb)
    build_pipeline(wb)
    build_project_pnl(wb)
    build_config(wb)

    output = "Studio_KPI_Tracker.xlsx"
    wb.save(output)
    print(f"Generated {output} with {len(wb.sheetnames)} tabs:")
    for name in wb.sheetnames:
        print(f"  - {name}")
    print(f"\nUpload to Google Drive and open with Google Sheets.")


if __name__ == "__main__":
    generate()
