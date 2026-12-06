from datetime import datetime, timezone
from sqlalchemy import Boolean, DateTime, Float, ForeignKey, Integer, JSON, String, Text
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.database import Base


def utcnow() -> datetime:
    return datetime.now(timezone.utc)


class User(Base):
    __tablename__ = "users"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, index=True)
    email: Mapped[str | None] = mapped_column(String(255), unique=True, nullable=True, index=True)
    phone: Mapped[str | None] = mapped_column(String(32), unique=True, nullable=True, index=True)
    full_name: Mapped[str] = mapped_column(String(120), default="ABS CODE Collector")
    password_hash: Mapped[str | None] = mapped_column(String(255), nullable=True)
    role: Mapped[str] = mapped_column(String(24), default="customer")  # customer | owner_admin
    auth_provider: Mapped[str] = mapped_column(String(32), default="email_otp")
    is_2fa_enabled: Mapped[bool] = mapped_column(Boolean, default=True)
    is_active: Mapped[bool] = mapped_column(Boolean, default=True)
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=utcnow)


class Product(Base):
    __tablename__ = "products"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, index=True)
    sku: Mapped[str] = mapped_column(String(32), unique=True, index=True)
    name: Mapped[str] = mapped_column(String(180))
    category: Mapped[str] = mapped_column(String(64), index=True)
    model_type: Mapped[str] = mapped_column(String(32), default="watch")
    price_inr: Mapped[int] = mapped_column(Integer)
    stock: Mapped[int] = mapped_column(Integer, default=0)
    low_stock_threshold: Mapped[int] = mapped_column(Integer, default=5)
    rating: Mapped[float] = mapped_column(Float, default=4.9)
    review_count: Mapped[int] = mapped_column(Integer, default=0)
    badge: Mapped[str] = mapped_column(String(64), default="Curated")
    hub: Mapped[str] = mapped_column(String(64), default="IN-CCU / DE-FRA")
    tagline: Mapped[str] = mapped_column(Text, default="")
    specs: Mapped[list] = mapped_column(JSON, default=list)
    finishes: Mapped[list] = mapped_column(JSON, default=list)
    model_3d_url: Mapped[str | None] = mapped_column(String(512), nullable=True)
    is_active: Mapped[bool] = mapped_column(Boolean, default=True)
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=utcnow)


class RegionalTaxZone(Base):
    __tablename__ = "regional_tax_zones"

    id: Mapped[int] = mapped_column(Integer, primary_key=True)
    country_code: Mapped[str] = mapped_column(String(8), unique=True, index=True)
    country_name: Mapped[str] = mapped_column(String(80))
    flag: Mapped[str] = mapped_column(String(16), default="🌐")
    currency_code: Mapped[str] = mapped_column(String(8), index=True)
    currency_symbol: Mapped[str] = mapped_column(String(12))
    fx_rate_from_inr: Mapped[float] = mapped_column(Float)
    tax_name: Mapped[str] = mapped_column(String(32), default="VAT")
    tax_rate: Mapped[float] = mapped_column(Float, default=0.18)
    hub_code: Mapped[str] = mapped_column(String(64), default="IN-CCU")
    shipping_fee_inr: Mapped[int] = mapped_column(Integer, default=499)
    free_shipping_threshold_inr: Mapped[int] = mapped_column(Integer, default=25000)


class EmiPlanConfig(Base):
    __tablename__ = "emi_plan_configs"

    id: Mapped[int] = mapped_column(Integer, primary_key=True)
    tenure_months: Mapped[int] = mapped_column(Integer, unique=True)
    annual_interest_rate: Mapped[float] = mapped_column(Float, default=0.0)
    min_order_inr: Mapped[int] = mapped_column(Integer, default=10000)
    eligible_networks: Mapped[list] = mapped_column(JSON, default=lambda: ["Visa", "Mastercard", "RuPay", "Amex"])
    is_active: Mapped[bool] = mapped_column(Boolean, default=True)


class Order(Base):
    __tablename__ = "orders"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, index=True)
    order_code: Mapped[str] = mapped_column(String(32), unique=True, index=True)
    user_id: Mapped[int | None] = mapped_column(ForeignKey("users.id"), nullable=True)
    customer_label: Mapped[str] = mapped_column(String(180), default="Guest Buyer")
    country_code: Mapped[str] = mapped_column(String(8), default="IN")
    currency_code: Mapped[str] = mapped_column(String(8), default="INR")
    subtotal_inr: Mapped[int] = mapped_column(Integer)
    tax_inr: Mapped[int] = mapped_column(Integer, default=0)
    shipping_inr: Mapped[int] = mapped_column(Integer, default=0)
    total_inr: Mapped[int] = mapped_column(Integer)
    payment_rail: Mapped[str] = mapped_column(String(32), default="0% EMI")
    emi_months: Mapped[int | None] = mapped_column(Integer, nullable=True)
    card_last4: Mapped[str | None] = mapped_column(String(4), nullable=True)
    status: Mapped[str] = mapped_column(String(32), default="Paid • Verified")
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=utcnow)

    items: Mapped[list["OrderItem"]] = relationship(back_populates="order", cascade="all, delete-orphan")


class OrderItem(Base):
    __tablename__ = "order_items"

    id: Mapped[int] = mapped_column(Integer, primary_key=True)
    order_id: Mapped[int] = mapped_column(ForeignKey("orders.id", ondelete="CASCADE"))
    sku: Mapped[str] = mapped_column(String(32))
    product_name: Mapped[str] = mapped_column(String(180))
    finish_name: Mapped[str] = mapped_column(String(64), default="Standard")
    quantity: Mapped[int] = mapped_column(Integer, default=1)
    unit_price_inr: Mapped[int] = mapped_column(Integer)

    order: Mapped[Order] = relationship(back_populates="items")


class IntegrationLinkSlot(Base):
    """Link-only configuration for external Webhook Dispatcher, Feedback API, and custom projects."""

    __tablename__ = "integration_link_slots"

    id: Mapped[int] = mapped_column(Integer, primary_key=True)
    slot_key: Mapped[str] = mapped_column(String(64), unique=True, index=True)
    name: Mapped[str] = mapped_column(String(120))
    endpoint_url: Mapped[str] = mapped_column(String(512), default="")
    subscribed_events: Mapped[str] = mapped_column(String(255), default="order.paid,stock.low")
    is_enabled: Mapped[bool] = mapped_column(Boolean, default=False)
    last_ping_status: Mapped[str] = mapped_column(String(64), default="unlinked")
    updated_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=utcnow, onupdate=utcnow)


class AdminAuditLog(Base):
    __tablename__ = "admin_audit_logs"

    id: Mapped[int] = mapped_column(Integer, primary_key=True)
    actor_email: Mapped[str] = mapped_column(String(255))
    module: Mapped[str] = mapped_column(String(64))
    action: Mapped[str] = mapped_column(Text)
    severity: Mapped[str] = mapped_column(String(16), default="ok")
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=utcnow)
