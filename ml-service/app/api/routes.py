from fastapi import APIRouter


from app.schemas.transaction_schema import InsightRequest
from app.services.insight_service import generate_insights


router = APIRouter()


@router.get("/health")
def health_check():
    return {
        "status": "healthy",
        "service": "FinSight AI ML Service"
    }


@router.post("/api/insights/analyze")
def analyze_transactions(request: InsightRequest):
    return generate_insights(request.transactions)

