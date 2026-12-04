from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.naive_bayes import MultinomialNB
from sklearn.pipeline import Pipeline

from app.services.preprocessing import clean_description


def categorize_transactions(transactions):
    training_data = [
        transaction
        for transaction in transactions
        if transaction.category
        and transaction.category.lower() != "uncategorized"
        and transaction.description.strip()
    ]

    unknown_data = [
        transaction
        for transaction in transactions
        if not transaction.category
        or transaction.category.lower() == "uncategorized"
    ]

    categories = {
        transaction.category
        for transaction in training_data
    }

    if len(training_data) < 10 or len(categories) < 2:
        return {
            "status": "insufficient_data",
            "message": "Need at least 10 categorized transactions across 2 categories.",
            "suggestions": []
        }

    descriptions = [
        clean_description(transaction.description)
        for transaction in training_data
    ]

    labels = [
        transaction.category
        for transaction in training_data
    ]

    model = Pipeline([
        ("tfidf", TfidfVectorizer(ngram_range=(1, 2))),
        ("classifier", MultinomialNB())
    ])

    model.fit(descriptions, labels)

    suggestions = []

    for transaction in unknown_data:
        description = clean_description(transaction.description)

        if not description:
            continue

        predicted_category = model.predict([description])[0]

        suggestions.append({
            "description": transaction.description,
            "amount": float(transaction.amount),
            "suggestedCategory": predicted_category
        })

    return {
        "status": "success",
        "suggestions": suggestions
    }
