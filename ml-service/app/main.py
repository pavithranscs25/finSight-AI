from fastapi import FastAPI

from app.api.routes import router

app = FastAPI(
    title="FinSight AI ML Service",
    description="Financial analysis, anomaly detection and expense forecasting",
    version="1.0.0"
)

app.include_router(router)
