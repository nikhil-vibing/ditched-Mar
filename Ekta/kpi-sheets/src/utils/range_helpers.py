"""Helpers for Google Sheets range notation and column references."""


def col_letter(n: int) -> str:
    """Convert 0-based column index to letter(s). 0='A', 25='Z', 26='AA'."""
    result = ""
    n += 1  # switch to 1-based
    while n > 0:
        n, remainder = divmod(n - 1, 26)
        result = chr(65 + remainder) + result
    return result


def col_index(letter: str) -> int:
    """Convert column letter(s) to 0-based index. 'A'=0, 'Z'=25, 'AA'=26."""
    result = 0
    for ch in letter.upper():
        result = result * 26 + (ord(ch) - 64)
    return result - 1


def cell(col: int, row: int) -> str:
    """Return A1 notation for a 0-based col and 1-based row. cell(0,1) = 'A1'."""
    return f"{col_letter(col)}{row}"


def cell_range(sheet: str, col_start: int, row_start: int,
               col_end: int, row_end: int) -> str:
    """Return full range like 'Sheet!A1:C10'."""
    return f"'{sheet}'!{cell(col_start, row_start)}:{cell(col_end, row_end)}"


def full_col(sheet: str, col: int) -> str:
    """Return full-column reference like 'Sheet!A:A'."""
    letter = col_letter(col)
    return f"'{sheet}'!{letter}:{letter}"


def full_col_local(col: int) -> str:
    """Return full-column reference without sheet, like 'A:A'."""
    letter = col_letter(col)
    return f"{letter}:{letter}"


def header_range(sheet: str, num_cols: int) -> str:
    """Return range for header row like 'Sheet!A1:Z1'."""
    return f"'{sheet}'!A1:{col_letter(num_cols - 1)}1"


def data_range(sheet: str, num_cols: int, max_rows: int = 1000) -> str:
    """Return range for data area like 'Sheet!A2:Z1000'."""
    return f"'{sheet}'!A2:{col_letter(num_cols - 1)}{max_rows}"


def grid_range(sheet_id: int, start_col: int = 0, end_col: int | None = None,
               start_row: int = 0, end_row: int | None = None) -> dict:
    """Build a GridRange dict for the Sheets API."""
    gr = {"sheetId": sheet_id, "startColumnIndex": start_col, "startRowIndex": start_row}
    if end_col is not None:
        gr["endColumnIndex"] = end_col
    if end_row is not None:
        gr["endRowIndex"] = end_row
    return gr
