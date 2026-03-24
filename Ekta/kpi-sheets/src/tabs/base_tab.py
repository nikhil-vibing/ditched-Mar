"""Abstract base class for tab builders."""

from abc import ABC, abstractmethod


class BaseTab(ABC):
    """Base class all tab builders inherit from."""

    SHEET_NAME: str = ""
    HEADERS: list[str] = []
    COLUMN_WIDTHS: list[int] = []  # per-column pixel widths
    FROZEN_ROWS: int = 1
    FROZEN_COLS: int = 0
    TAB_COLOR: dict | None = None  # {"red": 0.2, "green": 0.6, "blue": 0.9}

    def __init__(self, workbook):
        self.wb = workbook
        self.sheet_id: int | None = None

    @abstractmethod
    def get_headers(self) -> list[str]:
        """Return the header row."""
        ...

    def get_header_values(self) -> list[list[str]]:
        """Return headers as a 2D list for the API."""
        return [self.get_headers()]

    def get_formulas(self) -> list[list[str]]:
        """Return formula rows (for calculated/rollup tabs). Override in subclasses."""
        return []

    def get_seed_data(self) -> list[list]:
        """Return sample data rows. Override in subclasses."""
        return []

    def get_column_widths(self) -> list[int]:
        """Return pixel widths per column. Default 120px."""
        if self.COLUMN_WIDTHS:
            return self.COLUMN_WIDTHS
        return [120] * len(self.get_headers())

    def get_data_validations(self) -> list[dict]:
        """Return data validation API requests. Override in subclasses."""
        return []

    def get_conditional_formats(self) -> list[dict]:
        """Return conditional format API requests. Override in subclasses."""
        return []

    def build_sheet_properties(self) -> dict:
        """Return the addSheet request body."""
        props = {
            "title": self.SHEET_NAME,
            "gridProperties": {
                "frozenRowCount": self.FROZEN_ROWS,
                "frozenColumnCount": self.FROZEN_COLS,
                "rowCount": 1000,
                "columnCount": max(len(self.get_headers()), 26),
            },
        }
        if self.TAB_COLOR:
            props["tabColor"] = self.TAB_COLOR
        return props

    def build_column_resize_requests(self) -> list[dict]:
        """Return updateDimensionProperties requests to set column widths."""
        requests = []
        for i, width in enumerate(self.get_column_widths()):
            requests.append({
                "updateDimensionProperties": {
                    "range": {
                        "sheetId": self.sheet_id,
                        "dimension": "COLUMNS",
                        "startIndex": i,
                        "endIndex": i + 1,
                    },
                    "properties": {"pixelSize": width},
                    "fields": "pixelSize",
                }
            })
        return requests
