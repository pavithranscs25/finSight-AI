import re
from collections import defaultdict


def clean_description(description: str) -> str:
    description = description.lower()
    description = re.sub(r"[^a-z0-9\s]", " ", description)
    description = re.sub(r"\s+", " ", description)
    return description.strip()


def get_expenses(transactions):
    return [
        transaction
        for transaction in transactions
        if transaction.type == "EXPENSE"
    ]


def get_monthly_expenses(transactions):
    monthly_totals = defaultdict(float)

    for transaction in get_expenses(transactions):
        month_key = transaction.date.strftime("%Y-%m")
        monthly_totals[month_key] += float(transaction.amount)

    return dict(sorted(monthly_totals.items()))
