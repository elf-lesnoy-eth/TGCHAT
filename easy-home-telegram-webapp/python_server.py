"""Python implementation of the Google Sheets-backed API.

This module mirrors the behaviour of the original Node/Express server
and exposes a small Flask application that serves the `/api/net-income`
endpoint.  The endpoint fetches a CSV file (published Google Sheet),
parses it and sums the values of the `amount` column.  The URL of the
CSV file can be supplied through the `SHEETS_CSV_URL` environment
variable; otherwise a default demo sheet is used so that the server can
run out-of-the-box.

Usage (for development):

    $ export SHEETS_CSV_URL="https://docs.google.com/.../output=csv"
    $ uvicorn python_server:app --reload

The file is intentionally self-contained so that it can be executed
directly via `python python_server.py` which is convenient inside IDEs
such as PyCharm.
"""

from __future__ import annotations

import csv
import os
from dataclasses import dataclass
from io import StringIO
from typing import Iterable, List

import requests
from flask import Flask, jsonify


DEFAULT_CSV_URL = (
    "https://docs.google.com/spreadsheets/d/e/2PACX-1vTJMucwthLrL_6GLDU"
    "UMBJymZEsqZ79nAjQ1eAW7oPU53RYFyh1ocl2Xl0SqUKjBWNaVQ0TlaJqRHRz/pub"
    "?gid=746452148&single=true&output=csv"
)


app = Flask(__name__)


def _to_number(value: str | float | int | None) -> float:
    """Convert various string formats to a float.

    The original project accepts values such as ``"1 234,56"`` or
    ``"$1,234.56"``.  We mimic that behaviour here.
    """

    if value is None:
        return 0.0

    text = str(value).strip()
    if not text:
        return 0.0

    # Remove non-breaking spaces and currency symbols.
    replacements = {
        "\u00A0": "",
        "$": "",
        "€": "",
        "£": "",
        "₽": "",
        " ": "",
    }
    for old, new in replacements.items():
        text = text.replace(old, new)

    # Decide how to handle thousand and decimal separators.
    if "," in text and "." in text:
        text = text.replace(",", "")
    elif "," in text:
        text = text.replace(",", ".")

    try:
        return float(text)
    except ValueError:
        return 0.0


def _download_csv(csv_url: str) -> List[List[str]]:
    """Fetch CSV data and return it as a list of rows."""

    response = requests.get(csv_url, headers={"Cache-Control": "no-store"})
    response.raise_for_status()

    reader = csv.reader(StringIO(response.text))
    return [row for row in reader]


def _calculate_net_income(rows: Iterable[List[str]]) -> float:
    """Sum the values of the column named ``amount``."""

    iterator = iter(rows)
    try:
        header = next(iterator)
    except StopIteration:
        return 0.0

    normalised_header = [str(cell or "").strip().lower() for cell in header]
    try:
        amount_index = normalised_header.index("amount")
    except ValueError as exc:  # pragma: no cover - defensive branch
        raise RuntimeError("Column 'amount' not found in CSV header") from exc

    total = 0.0
    for row in iterator:
        if amount_index >= len(row):
            continue
        cell = row[amount_index]
        if cell is None or not str(cell).strip():
            continue
        total += _to_number(cell)

    return total


@dataclass
class NetIncomeResponse:
    net_income: float


@app.get("/api/net-income")
def net_income() -> tuple[str, int] | tuple[dict[str, float], int]:
    """Expose the `/api/net-income` endpoint."""

    csv_url = os.getenv("SHEETS_CSV_URL", DEFAULT_CSV_URL)

    try:
        rows = _download_csv(csv_url)
        total = _calculate_net_income(rows)
    except Exception as exc:  # pragma: no cover - logged error path
        app.logger.exception("net-income error")
        return jsonify({"error": "Failed to read CSV"}), 500

    return jsonify(NetIncomeResponse(net_income=total).__dict__), 200


def _run_dev_server() -> None:
    """Run the development server when executed as a script."""

    port = int(os.getenv("PORT", "3001"))
    app.run(host="0.0.0.0", port=port, debug=True)


if __name__ == "__main__":
    _run_dev_server()
