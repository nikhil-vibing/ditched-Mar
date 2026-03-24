# KPI Sheets

A Python tool that generates a fully-wired KPI tracking workbook in Google Sheets for a services/agency business. It creates 16 interconnected tabs with formulas, dropdowns, conditional formatting, and charts via the Google Sheets API.

## Quick Start

```bash
# Setup
python -m venv venv && source venv/bin/activate
pip install -r requirements.txt

# Generate Google Sheets workbook
python -m src.main --credentials credentials/service_account.json --title "Studio KPI Tracker 2026" --share-with user@example.com --seed-data

# Generate offline XLSX version (standalone, uses openpyxl)
python generate_xlsx.py

# Seed data into an existing workbook
python -m src.seed --credentials credentials/service_account.json --spreadsheet-id <ID>
```

## Project Structure

```
src/
  main.py              # CLI entry point, TAB_CLASSES ordering, arg parsing
  auth.py              # Google Sheets/Drive/gspread auth via service account
  workbook.py          # WorkbookBuilder: orchestrates spreadsheet creation
  seed.py              # Standalone seed data tool for existing workbooks
  tabs/
    base_tab.py        # BaseTab ABC: defines interface all tabs implement
    config_tab.py      # Reference data (dropdowns, constants, probabilities)
    data_entry.py      # 7 tabs: TeamRoster, Projects, TimeEntries, Expenses,
                       #         Invoices, SalesPipeline, ClientFeedback
    calculated.py      # 3 tabs: ProjectPnL, UtilizationCalc, SalesMetrics
    rollup.py          # 3 tabs: FinancialMonthly, TeamPerformance, HRPeople
    dashboard.py       # 2 tabs: Dashboard (KPI cards + charts), WeeklyOps
  formatting/
    styles.py          # Color palette, cell format dicts, format helpers
    conditional.py     # RAG rules (margin, utilization, health, invoice, pipeline)
    validation.py      # Dropdown, checkbox, date, number validations
  charts/
    chart_builder.py   # Revenue/margin/utilization/pipeline chart builders
  utils/
    range_helpers.py   # A1 notation (col_letter, cell_range, grid_range)
    formula_helpers.py # SUMIFS/VLOOKUP/IFERROR/SPARKLINE formula builders
generate_xlsx.py       # Standalone openpyxl-based XLSX generator (different schema)
```

## Architecture

### Tab Layers (16 tabs total)

| Layer | Tabs | Color | Purpose |
|-------|------|-------|---------|
| Dashboard (2) | Dashboard, Weekly_Ops | Orange | KPI cards, charts, weekly metrics |
| Data Entry (7) | Time_Entries, Expenses, Invoices, Sales_Pipeline, Team_Roster, Projects, Client_Feedback | Blue | User-entered data with validations |
| Reference (1) | Config | Gray | Dropdown lists, constants, probabilities |
| Calculated (3) | Project_PnL, Utilization_Calc, Sales_Metrics | Green | Pure formulas, no manual entry |
| Rollup (3) | Financial_Monthly, Team_Performance, HR_People | Purple | Cross-tab aggregations by month/person |

### Key Design Patterns

- **BaseTab interface**: Every tab inherits `BaseTab` and implements `get_headers()`. Optional overrides: `get_formulas()`, `get_seed_data()`, `get_data_validations()`, `get_conditional_formats()`, `get_chart_requests()`.
- **VLOOKUP cross-references**: Tabs link via stable IDs (`person_id`, `project_id`, `deal_id`). Lookup formulas auto-fill names/rates from source tabs.
- **Full-column SUMIFS ranges**: Formulas like `SUMIFS('Time_Entries'!F:F,...)` use full-column refs so new rows are automatically included.
- **Batched API calls**: `WorkbookBuilder` groups operations into `batchUpdate` (formatting, validations, charts) and `batchValues` (headers, formulas, seed data) to minimize API calls.
- **5-step build pipeline** in `WorkbookBuilder.build_all_tabs()`:
  1. Create all sheets (addSheet batchUpdate)
  2. Write headers + formulas (batchValues)
  3. Apply formatting (header styles, column widths)
  4. Set data validations
  5. Apply conditional formatting

### Two Generation Modes

1. **Google Sheets (main)**: `src/main.py` uses Google Sheets API via gspread + google-api-python-client. Creates a live spreadsheet with full interactivity.
2. **Offline XLSX**: `generate_xlsx.py` uses openpyxl. Produces a downloadable `.xlsx` file. Has a different (simpler) schema focused on an agency/middleman model with Clients, Devs, Projects, Client_Payments, Dev_Payments, Pipeline, Project_PnL, and Dashboard tabs.

## Dependencies

- `gspread>=6.0.0` - High-level Google Sheets wrapper (creating spreadsheets, sharing)
- `google-auth>=2.25.0` - Service account authentication
- `google-api-python-client>=2.100.0` - Raw Sheets/Drive API for batch operations
- `openpyxl` - Used only by `generate_xlsx.py` for offline XLSX generation

Python 3.13+ (uses `dict | None` type syntax).

## Conventions

### Adding a New Tab

1. Create a class inheriting `BaseTab` in the appropriate module under `src/tabs/`.
2. Set `SHEET_NAME`, `TAB_COLOR`, `FROZEN_COLS`/`FROZEN_ROWS`.
3. Implement `get_headers()` and optionally `get_formulas()`, `get_seed_data()`, `get_data_validations()`, `get_conditional_formats()`.
4. Add the class to `TAB_CLASSES` in `src/main.py` (order determines tab order).

### Column Indexing

- **Validation/conditional formatting**: 0-based column indices (matching Google Sheets API GridRange).
- **VLOOKUP col_num**: 1-based (matching Google Sheets formula convention).
- **range_helpers.py**: `col_letter()` and `col_index()` use 0-based indexing.

### Formula Patterns

- VLOOKUP lookups use `IFERROR(..., "")` or `IFERROR(..., 0)` to handle missing keys.
- Calculated/rollup tabs pre-generate formula rows in `get_formulas()` using Python f-strings with row numbers.
- Date-based SUMIFS use `EOMONTH` for month boundaries: `">="&"2026-01-01"` and `"<="&EOMONTH("2026-01-01",0)`.

### Formatting

- Colors are RGBA dicts: `{"red": float, "green": float, "blue": float, "alpha": float}`.
- Tab colors omit `alpha`.
- RAG (Red-Amber-Green) thresholds: margin (50%/20%), utilization (75%/50%).
- All formatting uses Google Sheets API `repeatCell` and `addConditionalFormatRule` requests.

### Credentials

- Service account JSON goes in `credentials/` (gitignored).
- Requires Sheets + Drive API scopes.

### Seed Data

- Built into each tab class via `get_seed_data()`.
- 8 team members, 5 projects, ~3 months of time entries (Dec 2025 - Feb 2026).
- Seed data uses empty strings for VLOOKUP formula columns (formulas auto-fill).

## Testing

No test suite currently exists. To verify changes, run the full generation and inspect the output spreadsheet. Use `--seed-data` to populate with sample data for visual validation.
