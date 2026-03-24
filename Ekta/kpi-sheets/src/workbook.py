"""WorkbookBuilder: creates the spreadsheet, tabs, formatting, and charts."""

import time
from src.auth import get_gspread_client, get_sheets_service, get_drive_service
from src.formatting.styles import header_format_request


class WorkbookBuilder:
    """Orchestrates building the entire KPI workbook."""

    def __init__(self, credentials_path: str, title: str):
        self.credentials_path = credentials_path
        self.title = title
        self.gc = get_gspread_client(credentials_path)
        self.sheets_service = get_sheets_service(credentials_path)
        self.spreadsheet = None
        self.spreadsheet_id = None
        self.sheet_id_map: dict[str, int] = {}  # tab name -> sheet id
        self._pending_requests: list[dict] = []
        self._pending_values: list[tuple[str, list[list]]] = []
        self._tab_builders = []

    def create_spreadsheet(self) -> str:
        """Create the spreadsheet and return its ID."""
        self.spreadsheet = self.gc.create(self.title)
        self.spreadsheet_id = self.spreadsheet.id
        # Delete the default Sheet1
        default_sheet = self.spreadsheet.sheet1
        self.sheet_id_map["__default__"] = default_sheet.id
        return self.spreadsheet_id

    def add_tab(self, tab_builder):
        """Register a tab builder and create its sheet."""
        self._tab_builders.append(tab_builder)

    def build_all_tabs(self):
        """Create all registered tabs via batch API calls."""
        # Step 1: Add all sheets in one batchUpdate
        add_requests = []
        for i, tab in enumerate(self._tab_builders):
            props = tab.build_sheet_properties()
            add_requests.append({
                "addSheet": {"properties": props}
            })

        if add_requests:
            result = self._batch_update(add_requests)
            # Extract sheet IDs from response
            for i, reply in enumerate(result.get("replies", [])):
                if "addSheet" in reply:
                    sheet_id = reply["addSheet"]["properties"]["sheetId"]
                    tab_name = self._tab_builders[i].SHEET_NAME
                    self.sheet_id_map[tab_name] = sheet_id
                    self._tab_builders[i].sheet_id = sheet_id

        # Delete the default sheet now that we have others
        if "__default__" in self.sheet_id_map:
            self._batch_update([{
                "deleteSheet": {"sheetId": self.sheet_id_map.pop("__default__")}
            }])

        # Step 2: Write headers and formulas via batch value update
        value_ranges = []
        for tab in self._tab_builders:
            headers = tab.get_header_values()
            if headers:
                value_ranges.append({
                    "range": f"'{tab.SHEET_NAME}'!A1",
                    "values": headers,
                })
            formulas = tab.get_formulas()
            if formulas:
                value_ranges.append({
                    "range": f"'{tab.SHEET_NAME}'!A2",
                    "values": formulas,
                })

        if value_ranges:
            self._batch_values_update(value_ranges)

        # Step 3: Formatting (headers, column widths, number formats)
        fmt_requests = []
        for tab in self._tab_builders:
            num_cols = len(tab.get_headers())
            fmt_requests.append(header_format_request(tab.sheet_id, num_cols))
            fmt_requests.extend(tab.build_column_resize_requests())

        if fmt_requests:
            self._batch_update(fmt_requests)
            time.sleep(1)

        # Step 4: Data validations
        val_requests = []
        for tab in self._tab_builders:
            val_requests.extend(tab.get_data_validations())

        if val_requests:
            self._batch_update(val_requests)
            time.sleep(1)

        # Step 5: Conditional formatting
        cf_requests = []
        for tab in self._tab_builders:
            cf_requests.extend(tab.get_conditional_formats())

        if cf_requests:
            self._batch_update(cf_requests)

    def write_seed_data(self):
        """Write seed data for all tabs that have it."""
        value_ranges = []
        for tab in self._tab_builders:
            data = tab.get_seed_data()
            if data:
                value_ranges.append({
                    "range": f"'{tab.SHEET_NAME}'!A2",
                    "values": data,
                })
        if value_ranges:
            self._batch_values_update(value_ranges)

    def add_charts(self):
        """Add charts for tabs that support them."""
        chart_requests = []
        for tab in self._tab_builders:
            if hasattr(tab, "get_chart_requests"):
                chart_requests.extend(tab.get_chart_requests())
        if chart_requests:
            self._batch_update(chart_requests)

    def share(self, email: str, role: str = "writer"):
        """Share the spreadsheet with an email address."""
        drive = get_drive_service(self.credentials_path)
        drive.permissions().create(
            fileId=self.spreadsheet_id,
            body={"type": "user", "role": role, "emailAddress": email},
            sendNotificationEmail=True,
        ).execute()

    def get_url(self) -> str:
        """Return the spreadsheet URL."""
        return f"https://docs.google.com/spreadsheets/d/{self.spreadsheet_id}"

    # ── Internal helpers ───────────────────────────────────────────────────

    def _batch_update(self, requests: list[dict]) -> dict:
        """Execute a batchUpdate on the spreadsheet."""
        body = {"requests": requests}
        return self.sheets_service.spreadsheets().batchUpdate(
            spreadsheetId=self.spreadsheet_id, body=body
        ).execute()

    def _batch_values_update(self, value_ranges: list[dict]):
        """Execute a batch values update (USER_ENTERED)."""
        body = {
            "valueInputOption": "USER_ENTERED",
            "data": value_ranges,
        }
        self.sheets_service.spreadsheets().values().batchUpdate(
            spreadsheetId=self.spreadsheet_id, body=body
        ).execute()
