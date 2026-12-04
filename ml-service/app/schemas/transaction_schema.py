
from datetime import date
from decimal import Decimal
from typing import Literal

from pydantic import BaseModel, Field, ConfigDict


class TransactionSchema(BaseModel):
    description: str
    amount: Decimal
    type: Literal["INCOME", "EXPENSE"]
    date: date
    category: str


class InsightRequest(BaseModel):
    model_config = ConfigDict(populate_by_name=True)

    user_id: int = Field(alias="userId")
    transactions: list[TransactionSchema]
