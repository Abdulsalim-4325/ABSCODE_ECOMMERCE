from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.database import get_db
from app.models import (
    AdminAuditLog,
    EmiPlanConfig,
    IntegrationLinkSlot,
    Product,
    RegionalTaxZone,
)
from app.schemas import (
    EmiBreakdownIn,
    EmiBreakdownOut,
    IntegrationSlotOut,
    ProductCreateIn,
    ProductOut,
    RegionalZoneOut,
    StockAdjustIn,
)

router = APIRouter(prefix="/api", tags=["Catalog & Operations"])


async def _get_fx_rate(db: AsyncSession, region_code: str) -> float:
    zone = await db.scalar(
        select(RegionalTaxZone).where(RegionalTaxZone.country_code == region_code.upper())
    )
    return zone.fx_rate_from_inr if zone else 1.0


def _to_product_out(product: Product, fx_rate: float) -> ProductOut:
    localized = max(1, round(product.price_inr * fx_rate))
    return ProductOut(
        sku=product.sku,
        name=product.name,
        category=product.category,
        model_type=product.model_type,
        price_inr=product.price_inr,
        localized_price=localized,
        stock=product.stock,
        low_stock_threshold=product.low_stock_threshold,
        rating=product.rating,
        review_count=product.review_count,
        badge=product.badge,
        hub=product.hub,
        tagline=product.tagline,
        specs=product.specs,
        finishes=product.finishes,
        is_active=product.is_active,
    )


@router.get("/regions", response_model=list[RegionalZoneOut])
async def list_regions(db: AsyncSession = Depends(get_db)) -> list[RegionalTaxZone]:
    rows = (await db.scalars(select(RegionalTaxZone).order_by(RegionalTaxZone.id))).all()
    return list(rows)


@router.get("/catalog", response_model=list[ProductOut])
async def list_catalog(
    region: str = Query("IN", min_length=2, max_length=4),
    category: str | None = Query(None),
    search: str | None = Query(None),
    db: AsyncSession = Depends(get_db),
) -> list[ProductOut]:
    fx_rate = await _get_fx_rate(db, region)
    stmt = select(Product).where(Product.is_active.is_(True))
    if category and category.lower() != "all":
        stmt = stmt.where(Product.category == category)
    rows = (await db.scalars(stmt.order_by(Product.id))).all()

    if search:
        q = search.strip().lower()
        rows = [r for r in rows if q in r.name.lower() or q in r.sku.lower() or q in r.category.lower()]

    return [_to_product_out(r, fx_rate) for r in rows]


@router.get("/catalog/{sku}", response_model=ProductOut)
async def get_product(
    sku: str,
    region: str = Query("IN", min_length=2, max_length=4),
    db: AsyncSession = Depends(get_db),
) -> ProductOut:
    product = await db.scalar(select(Product).where(Product.sku == sku.upper()))
    if not product:
        raise HTTPException(status_code=404, detail=f"Product {sku} not found")
    fx_rate = await _get_fx_rate(db, region)
    return _to_product_out(product, fx_rate)


@router.post("/admin/catalog", response_model=ProductOut, status_code=201)
async def create_product(payload: ProductCreateIn, db: AsyncSession = Depends(get_db)) -> ProductOut:
    sku_norm = payload.sku.upper()
    existing = await db.scalar(select(Product).where(Product.sku == sku_norm))
    if existing:
        raise HTTPException(status_code=409, detail=f"SKU {sku_norm} already exists")

    finishes = payload.finishes or [
        {"name": "Obsidian Matte", "primary": 0x1B201E, "accent": 0xC6A874, "hex": "#1B201E"}
    ]
    specs = payload.specs or [["3D Studio", "Enabled"], ["Warranty", "2-Year Global"]]

    product = Product(
        sku=sku_norm,
        name=payload.name,
        category=payload.category,
        model_type=payload.model_type,
        price_inr=payload.price_inr,
        stock=payload.stock,
        badge=payload.badge,
        hub=payload.hub,
        tagline=payload.tagline,
        specs=specs,
        finishes=finishes,
    )
    db.add(product)
    db.add(
        AdminAuditLog(
            actor_email="abdulsalim432005@gmail.com",
            module="Catalog",
            action=f"Published {sku_norm} ({payload.name}) at INR {payload.price_inr}",
            severity="ok",
        )
    )
    await db.commit()
    await db.refresh(product)
    return _to_product_out(product, 1.0)


@router.patch("/admin/stock/{sku}", response_model=ProductOut)
async def adjust_stock(sku: str, payload: StockAdjustIn, db: AsyncSession = Depends(get_db)) -> ProductOut:
    product = await db.scalar(select(Product).where(Product.sku == sku.upper()))
    if not product:
        raise HTTPException(status_code=404, detail=f"SKU {sku} not found")

    old_stock = product.stock
    if payload.exact_stock is not None:
        product.stock = payload.exact_stock
    elif payload.delta is not None:
        product.stock = max(0, product.stock + payload.delta)
    else:
        raise HTTPException(status_code=400, detail="Provide either delta or exact_stock")

    db.add(
        AdminAuditLog(
            actor_email=payload.actor_email,
            module="Stock",
            action=f"{product.sku} stock updated: {old_stock} -> {product.stock}",
            severity="warn" if product.stock <= product.low_stock_threshold else "ok",
        )
    )
    await db.commit()
    await db.refresh(product)
    return _to_product_out(product, 1.0)


@router.post("/payments/emi-preview", response_model=EmiBreakdownOut)
async def preview_emi(payload: EmiBreakdownIn, db: AsyncSession = Depends(get_db)) -> EmiBreakdownOut:
    plan = await db.scalar(
        select(EmiPlanConfig).where(
            EmiPlanConfig.tenure_months == payload.tenure_months,
            EmiPlanConfig.is_active.is_(True),
        )
    )
    apr = plan.annual_interest_rate if plan else (0.0 if payload.tenure_months <= 9 else 0.12)
    total_payable = round(payload.amount_inr * (1.0 + apr * (payload.tenure_months / 12.0)))
    monthly = max(1, round(total_payable / payload.tenure_months))
    return EmiBreakdownOut(
        amount_inr=payload.amount_inr,
        tenure_months=payload.tenure_months,
        annual_interest_rate=apr,
        monthly_installment_inr=monthly,
        total_payable_inr=total_payable,
    )


@router.get("/admin/integrations", response_model=list[IntegrationSlotOut])
async def list_integration_slots(db: AsyncSession = Depends(get_db)) -> list[IntegrationLinkSlot]:
    rows = (await db.scalars(select(IntegrationLinkSlot).order_by(IntegrationLinkSlot.id))).all()
    return list(rows)
