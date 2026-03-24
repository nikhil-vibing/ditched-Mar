"""Data validation rule builders for dropdowns, ranges, and checkboxes."""


def dropdown_validation(sheet_id: int, col: int, values: list[str],
                        start_row: int = 1, end_row: int = 1000) -> dict:
    """Create a dropdown data validation from a list of values."""
    return {
        "setDataValidation": {
            "range": {
                "sheetId": sheet_id,
                "startRowIndex": start_row,
                "endRowIndex": end_row,
                "startColumnIndex": col,
                "endColumnIndex": col + 1,
            },
            "rule": {
                "condition": {
                    "type": "ONE_OF_LIST",
                    "values": [{"userEnteredValue": v} for v in values],
                },
                "showCustomUi": True,
                "strict": True,
            },
        }
    }


def dropdown_from_range(sheet_id: int, col: int, source_range: str,
                        start_row: int = 1, end_row: int = 1000) -> dict:
    """Create a dropdown that pulls values from a named range or cell range."""
    return {
        "setDataValidation": {
            "range": {
                "sheetId": sheet_id,
                "startRowIndex": start_row,
                "endRowIndex": end_row,
                "startColumnIndex": col,
                "endColumnIndex": col + 1,
            },
            "rule": {
                "condition": {
                    "type": "ONE_OF_RANGE",
                    "values": [{"userEnteredValue": f"={source_range}"}],
                },
                "showCustomUi": True,
                "strict": False,
            },
        }
    }


def number_range_validation(sheet_id: int, col: int,
                            min_val: float | None = None,
                            max_val: float | None = None,
                            start_row: int = 1, end_row: int = 1000) -> dict:
    """Validate that cell contains a number within a range."""
    condition = {"type": "NUMBER_BETWEEN"}
    values = []
    if min_val is not None:
        values.append({"userEnteredValue": str(min_val)})
    if max_val is not None:
        values.append({"userEnteredValue": str(max_val)})
    if values:
        condition["values"] = values

    return {
        "setDataValidation": {
            "range": {
                "sheetId": sheet_id,
                "startRowIndex": start_row,
                "endRowIndex": end_row,
                "startColumnIndex": col,
                "endColumnIndex": col + 1,
            },
            "rule": {
                "condition": condition,
                "strict": False,
            },
        }
    }


def checkbox_validation(sheet_id: int, col: int,
                        start_row: int = 1, end_row: int = 1000) -> dict:
    """Create checkbox data validation."""
    return {
        "setDataValidation": {
            "range": {
                "sheetId": sheet_id,
                "startRowIndex": start_row,
                "endRowIndex": end_row,
                "startColumnIndex": col,
                "endColumnIndex": col + 1,
            },
            "rule": {
                "condition": {"type": "BOOLEAN"},
                "strict": True,
            },
        }
    }


def date_validation(sheet_id: int, col: int,
                    start_row: int = 1, end_row: int = 1000) -> dict:
    """Validate that cell contains a date."""
    return {
        "setDataValidation": {
            "range": {
                "sheetId": sheet_id,
                "startRowIndex": start_row,
                "endRowIndex": end_row,
                "startColumnIndex": col,
                "endColumnIndex": col + 1,
            },
            "rule": {
                "condition": {"type": "DATE_IS_VALID"},
                "strict": False,
            },
        }
    }
