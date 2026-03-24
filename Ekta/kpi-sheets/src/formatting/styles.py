"""Color palette and cell format templates for the KPI workbook."""

# ── Color Palette ──────────────────────────────────────────────────────────
# All colors as {"red": float, "green": float, "blue": float, "alpha": float}

WHITE = {"red": 1.0, "green": 1.0, "blue": 1.0, "alpha": 1.0}
BLACK = {"red": 0.0, "green": 0.0, "blue": 0.0, "alpha": 1.0}
LIGHT_GRAY = {"red": 0.95, "green": 0.95, "blue": 0.95, "alpha": 1.0}
MEDIUM_GRAY = {"red": 0.85, "green": 0.85, "blue": 0.85, "alpha": 1.0}

# Brand / section colors
NAVY = {"red": 0.16, "green": 0.22, "blue": 0.38, "alpha": 1.0}
DARK_BLUE = {"red": 0.11, "green": 0.27, "blue": 0.53, "alpha": 1.0}
BLUE = {"red": 0.26, "green": 0.52, "blue": 0.96, "alpha": 1.0}
LIGHT_BLUE = {"red": 0.85, "green": 0.92, "blue": 1.0, "alpha": 1.0}

# RAG (Red-Amber-Green) for conditional formatting
GREEN = {"red": 0.22, "green": 0.66, "blue": 0.36, "alpha": 1.0}
GREEN_BG = {"red": 0.85, "green": 0.95, "blue": 0.85, "alpha": 1.0}
YELLOW = {"red": 0.98, "green": 0.74, "blue": 0.18, "alpha": 1.0}
YELLOW_BG = {"red": 1.0, "green": 0.95, "blue": 0.8, "alpha": 1.0}
RED = {"red": 0.92, "green": 0.26, "blue": 0.21, "alpha": 1.0}
RED_BG = {"red": 0.98, "green": 0.87, "blue": 0.87, "alpha": 1.0}
ORANGE = {"red": 0.96, "green": 0.52, "blue": 0.15, "alpha": 1.0}

# Tab colors by layer
TAB_DATA_ENTRY = {"red": 0.26, "green": 0.52, "blue": 0.96}  # Blue
TAB_REFERENCE = {"red": 0.6, "green": 0.6, "blue": 0.6}       # Gray
TAB_CALCULATED = {"red": 0.22, "green": 0.66, "blue": 0.36}   # Green
TAB_ROLLUP = {"red": 0.61, "green": 0.35, "blue": 0.71}       # Purple
TAB_DASHBOARD = {"red": 0.96, "green": 0.52, "blue": 0.15}    # Orange

# ── Cell Format Templates ──────────────────────────────────────────────────

HEADER_FORMAT = {
    "backgroundColor": NAVY,
    "textFormat": {
        "foregroundColor": WHITE,
        "bold": True,
        "fontSize": 10,
    },
    "horizontalAlignment": "CENTER",
    "verticalAlignment": "MIDDLE",
    "wrapStrategy": "WRAP",
    "borders": {
        "bottom": {"style": "SOLID", "width": 2, "color": WHITE},
    },
    "padding": {"top": 6, "bottom": 6, "left": 4, "right": 4},
}

SUBHEADER_FORMAT = {
    "backgroundColor": LIGHT_BLUE,
    "textFormat": {
        "foregroundColor": DARK_BLUE,
        "bold": True,
        "fontSize": 10,
    },
    "horizontalAlignment": "LEFT",
}

KPI_CARD_TITLE_FORMAT = {
    "textFormat": {
        "foregroundColor": {"red": 0.4, "green": 0.4, "blue": 0.4, "alpha": 1.0},
        "fontSize": 9,
    },
    "horizontalAlignment": "CENTER",
}

KPI_CARD_VALUE_FORMAT = {
    "textFormat": {
        "foregroundColor": DARK_BLUE,
        "bold": True,
        "fontSize": 18,
    },
    "horizontalAlignment": "CENTER",
    "verticalAlignment": "MIDDLE",
}

CURRENCY_FORMAT = {"type": "NUMBER", "pattern": "$#,##0"}
CURRENCY_DECIMAL_FORMAT = {"type": "NUMBER", "pattern": "$#,##0.00"}
PERCENT_FORMAT = {"type": "NUMBER", "pattern": "0.0%"}
NUMBER_FORMAT = {"type": "NUMBER", "pattern": "#,##0"}
DECIMAL_FORMAT = {"type": "NUMBER", "pattern": "#,##0.0"}
DATE_FORMAT = {"type": "DATE", "pattern": "yyyy-mm-dd"}
MONTH_FORMAT = {"type": "DATE", "pattern": "yyyy-mm"}

# ── Helpers ────────────────────────────────────────────────────────────────

def header_format_request(sheet_id: int, num_cols: int) -> dict:
    """Return a repeatCell request to format the header row."""
    return {
        "repeatCell": {
            "range": {
                "sheetId": sheet_id,
                "startRowIndex": 0,
                "endRowIndex": 1,
                "startColumnIndex": 0,
                "endColumnIndex": num_cols,
            },
            "cell": {"userEnteredFormat": HEADER_FORMAT},
            "fields": "userEnteredFormat",
        }
    }


def number_format_request(sheet_id: int, col_start: int, col_end: int,
                          fmt: dict, start_row: int = 1, end_row: int = 1000) -> dict:
    """Return a repeatCell request to set number format on a column range."""
    return {
        "repeatCell": {
            "range": {
                "sheetId": sheet_id,
                "startRowIndex": start_row,
                "endRowIndex": end_row,
                "startColumnIndex": col_start,
                "endColumnIndex": col_end,
            },
            "cell": {"userEnteredFormat": {"numberFormat": fmt}},
            "fields": "userEnteredFormat.numberFormat",
        }
    }


def row_height_request(sheet_id: int, start_row: int, end_row: int,
                       height: int) -> dict:
    """Return an updateDimensionProperties request for row height."""
    return {
        "updateDimensionProperties": {
            "range": {
                "sheetId": sheet_id,
                "dimension": "ROWS",
                "startIndex": start_row,
                "endIndex": end_row,
            },
            "properties": {"pixelSize": height},
            "fields": "pixelSize",
        }
    }
