from decimal import Decimal

from app.services.preprocessing import get_expenses
from app.services.anomaly_service import detect_anomalies
from app.services.categorization import categorize_transactions

def generate_insights(transactions):
    total_income = sum(
        (
            transaction.amount
            for transaction in transactions
            if transaction.type == "INCOME"
        ),
        Decimal("0")
    )

    total_expenses = sum(
        (
            transaction.amount
            for transaction in transactions
            if transaction.type == "EXPENSE"
        ),
        Decimal("0")
    )

    balance = total_income - total_expenses

    expenses = get_expenses(transactions)

    anomalies = detect_anomalies(transactions)
    categories = categorize_transactions(transactions)


    messages = []

    if total_income > 0:
        expense_ratio = float(total_expenses / total_income) * 100

        if expense_ratio > 80:
            messages.append(
                "Your expenses are consuming more than 80% of your income."
            )
        else:
            messages.append(
                "Your expenses are within 80% of your recorded income."
            )

    if balance < 0:
        messages.append(
            "Your recorded expenses are greater than your recorded income."
        )

    if anomalies["anomalyCount"] > 0:
        messages.append(
            f"{anomalies['anomalyCount']} unusual expenses were detected."
        )

    return {
        "totalIncome": total_income,
        "totalExpenses": total_expenses,
        "balance": balance,
        "transactionCount": len(transactions),
        "expenseCount": len(expenses),
        "anomalyDetection": anomalies,
        "expenseCategorization": categories,
        "insights": messages
    }
