import numpy as np
from sklearn.ensemble import IsolationForest
from collections import Counter

from app.services.preprocessing import get_expenses


def detect_anomalies(transactions):

    expenses = get_expenses(transactions)

    if len(expenses) < 10:
        return {
            "status": "insufficient_data",
            "message": "At least 10 expenses are needed for anomaly detection.",
            "anomalyCount": 0,
            "anomalies": []
        }

    # Count how frequently each category appears
    category_counts = Counter(
        transaction.category for transaction in expenses
    )

    # Prepare numerical features
    features = []

    for transaction in expenses:

        amount = float(transaction.amount)

        day_of_month = transaction.date.day

        category_frequency = category_counts[transaction.category]

        features.append([
            amount,
            day_of_month,
            category_frequency
        ])

    features = np.array(features)

    # Train Isolation Forest
    model = IsolationForest(
        n_estimators=100,
        contamination=0.1,
        random_state=42
    )

    predictions = model.fit_predict(features)

    anomalies = []

    for transaction, prediction in zip(expenses, predictions):

        if prediction == -1:
            anomalies.append({
                "description": transaction.description,
                "amount": float(transaction.amount),
                "category": transaction.category,
                "date": transaction.date.isoformat(),
                "reason": "Unusual combination of amount, date and category frequency"
            })

    return {
        "status": "success",
        "anomalyCount": len(anomalies),
        "anomalies": anomalies
    }
