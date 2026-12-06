from datetime import datetime
from pydantic import BaseModel, Field


class HealthResponse(BaseModel):
    status: str
    service: str
    version: str = "0.2.0"


class ProductOut(BaseModel):
    sku: str
    name: str
    category: str
    model_type: str
    price_inr: int
    localized_price: int
    stock: int
    low_stock_threshold: int
    rating: float
    review_count: int
    badge: str
    hub: str
    tagline: str
    specs: list
    finishes: list
    is_active: bool

    model_config = {"from_attributes": True}


class ProductCreateIn(BaseModel):
    sku: str = Field(..., min_length=3, max_length=32)
    name: str = Field(..., min_length=2, max_length=180)
    category: str
    model_type: str = "watch"
    price_inr: int = Field(..., gt=0)
    stock: int = Field(0, ge=0)
    badge: str = "Curated"
    hub: str = "IN-CCU / Global"
    tagline: str = ""
    specs: list = Field(default_factory=list)
    finishes: list = Field(default_factory=list)


class StockAdjustIn(BaseModel):
    delta: int | None = None
    exact_stock: int | None = Field(default=None, ge=0)
    actor_email: str = "abdulsalim432005@gmail.com"


class RegionalZoneOut(BaseModel):
    country_code: str
    country_name: str
    flag: str
    currency_code: str
    currency_symbol: str
    fx_rate_from_inr: float
    tax_name: str
    tax_rate: float
    hub_code: str
    shipping_fee_inr: int
    free_shipping_threshold_inr: int

    model_config = {"from_attributes": True}


class EmiBreakdownIn(BaseModel):
    amount_inr: int = Field(..., gt=0)
    tenure_months: int = Field(6, ge=3, le=24)


class EmiBreakdownOut(BaseModel):
    amount_inr: int
    tenure_months: int
    annual_interest_rate: float
    monthly_installment_inr: int
    total_payable_inr: int


class IntegrationSlotOut(BaseModel):
    slot_key: str
    name: str
    endpoint_url: str
    subscribed_events: str
    is_enabled: bool
    last_ping_status: str
    updated_at: datetime

    model_config = {"from_attributes": True}
