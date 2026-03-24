"""Chart builder for embedded Google Sheets charts."""


def _basic_chart(sheet_id: int, title: str, chart_type: str,
                 series: list[dict], domains: list[dict],
                 position: dict, stacked: bool = False) -> dict:
    """Build an addChart request for a basic chart."""
    spec = {
        "title": title,
        "basicChart": {
            "chartType": chart_type,
            "legendPosition": "BOTTOM_LEGEND",
            "axis": [
                {"position": "BOTTOM_AXIS", "title": ""},
                {"position": "LEFT_AXIS", "title": ""},
            ],
            "domains": domains,
            "series": series,
            "headerCount": 1,
        },
    }
    if stacked:
        spec["basicChart"]["stackedType"] = "STACKED"

    return {
        "addChart": {
            "chart": {
                "spec": spec,
                "position": {
                    "overlayPosition": {
                        "anchorCell": {
                            "sheetId": sheet_id,
                            "rowIndex": position.get("row", 0),
                            "columnIndex": position.get("col", 0),
                        },
                        "offsetXPixels": position.get("offsetX", 0),
                        "offsetYPixels": position.get("offsetY", 0),
                        "widthPixels": position.get("width", 600),
                        "heightPixels": position.get("height", 350),
                    }
                },
            }
        }
    }


def _source_range(sheet_id: int, start_row: int, end_row: int,
                  start_col: int, end_col: int) -> dict:
    """Build a chart data source range."""
    return {
        "sources": [{
            "sheetId": sheet_id,
            "startRowIndex": start_row,
            "endRowIndex": end_row,
            "startColumnIndex": start_col,
            "endColumnIndex": end_col,
        }]
    }


def revenue_trend_chart(dashboard_sheet_id: int, data_sheet_id: int,
                        num_months: int = 3) -> dict:
    """Revenue trend line chart from Financial_Monthly."""
    domain = [{"domain": _source_range(data_sheet_id, 0, num_months + 1, 0, 1)}]
    series = [
        {"series": _source_range(data_sheet_id, 0, num_months + 1, 1, 2),
         "type": "LINE", "color": {"red": 0.26, "green": 0.52, "blue": 0.96}},
        {"series": _source_range(data_sheet_id, 0, num_months + 1, 2, 3),
         "type": "LINE", "color": {"red": 0.22, "green": 0.66, "blue": 0.36}},
    ]
    return _basic_chart(
        dashboard_sheet_id, "Revenue Trend", "LINE", series, domain,
        {"row": 8, "col": 0, "width": 600, "height": 350}
    )


def margin_trend_chart(dashboard_sheet_id: int, data_sheet_id: int,
                       num_months: int = 3) -> dict:
    """Gross and net margin trend from Financial_Monthly."""
    domain = [{"domain": _source_range(data_sheet_id, 0, num_months + 1, 0, 1)}]
    series = [
        {"series": _source_range(data_sheet_id, 0, num_months + 1, 9, 10),
         "type": "LINE", "color": {"red": 0.26, "green": 0.52, "blue": 0.96}},
        {"series": _source_range(data_sheet_id, 0, num_months + 1, 12, 13),
         "type": "LINE", "color": {"red": 0.96, "green": 0.52, "blue": 0.15}},
    ]
    return _basic_chart(
        dashboard_sheet_id, "Margin Trend", "LINE", series, domain,
        {"row": 8, "col": 6, "width": 600, "height": 350}
    )


def utilization_bar_chart(dashboard_sheet_id: int, data_sheet_id: int) -> dict:
    """Team utilization bar chart from Utilization_Calc (latest month only).
    Shows billable utilization per person for the most recent month (rows 42-61 = Feb)."""
    # Latest month starts at row 41 (0-indexed), 20 people
    domain = [{"domain": _source_range(data_sheet_id, 41, 49, 2, 3)}]  # Names (col C)
    series = [
        {"series": _source_range(data_sheet_id, 41, 49, 9, 10),
         "type": "BAR", "color": {"red": 0.26, "green": 0.52, "blue": 0.96}},
    ]
    return _basic_chart(
        dashboard_sheet_id, "Billable Utilization (Latest Month)", "BAR", series, domain,
        {"row": 26, "col": 0, "width": 600, "height": 350}
    )


def pipeline_chart(dashboard_sheet_id: int, data_sheet_id: int) -> dict:
    """Pipeline deals by stage - bar chart from Sales_Pipeline.
    We'll count by stage using Sales_Metrics data."""
    domain = [{"domain": _source_range(data_sheet_id, 0, 4, 0, 1)}]
    series = [
        {"series": _source_range(data_sheet_id, 0, 4, 7, 8),
         "type": "BAR", "color": {"red": 0.61, "green": 0.35, "blue": 0.71}},
    ]
    return _basic_chart(
        dashboard_sheet_id, "Pipeline Value", "BAR", series, domain,
        {"row": 26, "col": 6, "width": 600, "height": 350}
    )
