"""Builders for common Google Sheets formulas."""

from src.utils.range_helpers import col_letter, full_col


def sumifs(sum_range: str, *criteria_pairs: str) -> str:
    """Build a SUMIFS formula. criteria_pairs: (range, criterion) alternating."""
    args = [sum_range] + list(criteria_pairs)
    return f'=SUMIFS({",".join(args)})'


def countifs(*criteria_pairs: str) -> str:
    """Build a COUNTIFS formula."""
    return f'=COUNTIFS({",".join(criteria_pairs)})'


def averageifs(avg_range: str, *criteria_pairs: str) -> str:
    """Build an AVERAGEIFS formula."""
    args = [avg_range] + list(criteria_pairs)
    return f'=AVERAGEIFS({",".join(args)})'


def vlookup(lookup_val: str, table_range: str, col_num: int,
            is_sorted: bool = False) -> str:
    """Build a VLOOKUP formula."""
    sorted_str = "TRUE" if is_sorted else "FALSE"
    return f"=VLOOKUP({lookup_val},{table_range},{col_num},{sorted_str})"


def iferror(formula: str, default: str = '""') -> str:
    """Wrap formula in IFERROR."""
    inner = formula.lstrip("=")
    return f"=IFERROR({inner},{default})"


def ifblank(check_cell: str, formula: str) -> str:
    """Return formula only if check_cell is not blank."""
    inner = formula.lstrip("=")
    return f'=IF({check_cell}="","",{inner})'


def sparkline(data_range: str, chart_type: str = "line",
              color: str = "#4285F4") -> str:
    """Build a SPARKLINE formula."""
    opts = f'{{"charttype","\\"{chart_type}\\""; "color","\\"{color}\\""}}'
    return f"=SPARKLINE({data_range},{opts})"


def sparkline_simple(data_range: str) -> str:
    """Build a simple SPARKLINE formula without options."""
    return f"=SPARKLINE({data_range})"


def array_formula(formula: str) -> str:
    """Wrap formula in ARRAYFORMULA."""
    inner = formula.lstrip("=")
    return f"=ARRAYFORMULA({inner})"


def eomonth(date_cell: str, months: int = 0) -> str:
    """EOMONTH formula."""
    return f"=EOMONTH({date_cell},{months})"


def text_formula(value: str, fmt: str) -> str:
    """TEXT formula for formatting."""
    return f'=TEXT({value},"{fmt}")'


def sum_formula(*args: str) -> str:
    """Simple SUM formula."""
    return f'=SUM({",".join(args)})'


def divide_safe(numerator: str, denominator: str, fmt: str = "") -> str:
    """Safe division formula avoiding #DIV/0."""
    return f"=IFERROR({numerator}/{denominator},0)"


def percentage_of(numerator: str, denominator: str) -> str:
    """Calculate percentage safely."""
    return f"=IFERROR({numerator}/{denominator},0)"
