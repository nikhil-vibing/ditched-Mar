"""Conditional formatting rule builders."""

from src.formatting.styles import GREEN_BG, GREEN, YELLOW_BG, YELLOW, RED_BG, RED, LIGHT_BLUE


def _bool_rule(sheet_id: int, col: int, formula: str, bg_color: dict,
               start_row: int = 1, end_row: int = 1000,
               end_col: int | None = None) -> dict:
    """Build a BooleanRule conditional format request."""
    return {
        "addConditionalFormatRule": {
            "rule": {
                "ranges": [{
                    "sheetId": sheet_id,
                    "startRowIndex": start_row,
                    "endRowIndex": end_row,
                    "startColumnIndex": col,
                    "endColumnIndex": (end_col or col + 1),
                }],
                "booleanRule": {
                    "condition": {
                        "type": "CUSTOM_FORMULA",
                        "values": [{"userEnteredValue": formula}],
                    },
                    "format": {"backgroundColor": bg_color},
                },
            },
            "index": 0,
        }
    }


def margin_rag(sheet_id: int, col: int, start_row: int = 1) -> list[dict]:
    """Red/Yellow/Green conditional formatting for margin percentage column.
    Green >= 50%, Yellow 20-49%, Red < 20%."""
    from src.utils.range_helpers import col_letter
    c = col_letter(col)
    return [
        _bool_rule(sheet_id, col, f"=${c}2>=0.5", GREEN_BG, start_row),
        _bool_rule(sheet_id, col, f"=AND(${c}2>=0.2,${c}2<0.5)", YELLOW_BG, start_row),
        _bool_rule(sheet_id, col, f"=AND(${c}2<0.2,${c}2<>\"\")", RED_BG, start_row),
    ]


def utilization_rag(sheet_id: int, col: int, start_row: int = 1) -> list[dict]:
    """Red/Yellow/Green for utilization rate.
    Green >= 75%, Yellow 50-74%, Red < 50%."""
    from src.utils.range_helpers import col_letter
    c = col_letter(col)
    return [
        _bool_rule(sheet_id, col, f"=${c}2>=0.75", GREEN_BG, start_row),
        _bool_rule(sheet_id, col, f"=AND(${c}2>=0.5,${c}2<0.75)", YELLOW_BG, start_row),
        _bool_rule(sheet_id, col, f"=AND(${c}2<0.5,${c}2<>\"\")", RED_BG, start_row),
    ]


def health_score_rag(sheet_id: int, col: int, start_row: int = 1) -> list[dict]:
    """Red/Yellow/Green text-based health indicator."""
    from src.utils.range_helpers import col_letter
    c = col_letter(col)
    return [
        _bool_rule(sheet_id, col, f'=${c}2="Green"', GREEN_BG, start_row),
        _bool_rule(sheet_id, col, f'=${c}2="Yellow"', YELLOW_BG, start_row),
        _bool_rule(sheet_id, col, f'=${c}2="Red"', RED_BG, start_row),
    ]


def invoice_status_colors(sheet_id: int, col: int, start_row: int = 1) -> list[dict]:
    """Color-code invoice status: Paid=green, Sent=yellow, Overdue=red, Draft=blue."""
    from src.utils.range_helpers import col_letter
    c = col_letter(col)
    return [
        _bool_rule(sheet_id, col, f'=${c}2="Paid"', GREEN_BG, start_row),
        _bool_rule(sheet_id, col, f'=${c}2="Sent"', YELLOW_BG, start_row),
        _bool_rule(sheet_id, col, f'=${c}2="Overdue"', RED_BG, start_row),
        _bool_rule(sheet_id, col, f'=${c}2="Draft"', LIGHT_BLUE, start_row),
    ]


def pipeline_stage_colors(sheet_id: int, col: int, start_row: int = 1) -> list[dict]:
    """Color pipeline stages: Won=green, Lost=red, Proposal=yellow, Lead/Qualified=blue."""
    from src.utils.range_helpers import col_letter
    c = col_letter(col)
    return [
        _bool_rule(sheet_id, col, f'=${c}2="Won"', GREEN_BG, start_row),
        _bool_rule(sheet_id, col, f'=${c}2="Lost"', RED_BG, start_row),
        _bool_rule(sheet_id, col, f'=${c}2="Proposal"', YELLOW_BG, start_row),
        _bool_rule(sheet_id, col, f'=${c}2="Lead"', LIGHT_BLUE, start_row),
        _bool_rule(sheet_id, col, f'=${c}2="Qualified"', LIGHT_BLUE, start_row),
    ]


def negative_red(sheet_id: int, col: int, start_row: int = 1) -> list[dict]:
    """Highlight negative numbers in red."""
    from src.utils.range_helpers import col_letter
    c = col_letter(col)
    return [_bool_rule(sheet_id, col, f"=${c}2<0", RED_BG, start_row)]


def overdue_highlight(sheet_id: int, date_col: int, status_col: int,
                      num_cols: int, start_row: int = 1) -> list[dict]:
    """Highlight entire row red if due date passed and status is not Paid."""
    from src.utils.range_helpers import col_letter
    d = col_letter(date_col)
    s = col_letter(status_col)
    return [
        _bool_rule(sheet_id, 0, f'=AND(${d}2<TODAY(),${s}2<>"Paid",${d}2<>"")',
                   RED_BG, start_row, end_col=num_cols),
    ]
