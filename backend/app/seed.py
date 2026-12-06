import hashlib
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.config import get_settings
from app.models import (
    AdminAuditLog,
    EmiPlanConfig,
    IntegrationLinkSlot,
    Product,
    RegionalTaxZone,
    User,
)

INITIAL_PRODUCTS = [
    {
        "sku": "SKU-E12",
        "name": "Studio ANC Reference Headphones",
        "category": "Electronics",
        "model_type": "headphones",
        "price_inr": 32900,
        "stock": 4,
        "low_stock_threshold": 5,
        "rating": 4.9,
        "review_count": 318,
        "badge": "Flagship Audio",
        "hub": "IN-CCU / DE-FRA",
        "tagline": "Anodized acoustic chambers, 45mm planar drivers, and 52-hour lossless listening.",
        "specs": [["Driver", "45mm Beryllium"], ["ANC Depth", "-46 dB Hybrid"], ["Battery", "52 Hours USB-C"], ["Warranty", "2-Year Global"]],
        "finishes": [
            {"name": "Obsidian Matte", "primary": 0x1B201E, "accent": 0xC6A874, "hex": "#1B201E"},
            {"name": "Forest Titanium", "primary": 0x1C3029, "accent": 0xDEC596, "hex": "#1C3029"},
            {"name": "Brushed Silver", "primary": 0x8E9592, "accent": 0xC6A874, "hex": "#8E9592"},
        ],
    },
    {
        "sku": "SKU-W40",
        "name": "Chronos 40mm Automatic Watch",
        "category": "Watches",
        "model_type": "watch",
        "price_inr": 48500,
        "stock": 14,
        "low_stock_threshold": 5,
        "rating": 5.0,
        "review_count": 244,
        "badge": "Swiss Calibre",
        "hub": "DE-FRA / IN-BOM",
        "tagline": "316L brushed steel case, domed sapphire crystal, and 68-hour automatic sweep.",
        "specs": [["Case", "40mm 316L Steel"], ["Crystal", "Domed Sapphire"], ["Movement", "28,800 vph Auto"], ["Water Res.", "100m / 10 ATM"]],
        "finishes": [
            {"name": "Emerald Sunburst", "primary": 0x162E26, "accent": 0xC6A874, "hex": "#162E26"},
            {"name": "Obsidian Dial", "primary": 0x151817, "accent": 0xE6D5B8, "hex": "#151817"},
            {"name": "Warm Alabaster", "primary": 0xE8E0D0, "accent": 0xA68752, "hex": "#E8E0D0"},
        ],
    },
    {
        "sku": "SKU-F09",
        "name": "Santal & Oud Extrait 100ml",
        "category": "Fragrances",
        "model_type": "fragrance",
        "price_inr": 14800,
        "stock": 68,
        "low_stock_threshold": 10,
        "rating": 4.9,
        "review_count": 412,
        "badge": "32% Extrait",
        "hub": "AE-DXB / IN-CCU",
        "tagline": "Mysore sandalwood, aged Cambodian oud, smoked cardamom, and warm ambergris.",
        "specs": [["Concentration", "32% Extrait"], ["Volume", "100 ml / 3.4 oz"], ["Longevity", "14+ Hours"], ["Flacon", "Beveled Crystal"]],
        "finishes": [
            {"name": "Amber Reserve", "primary": 0xB67B35, "accent": 0xC6A874, "hex": "#B67B35"},
            {"name": "Noir Vetiver", "primary": 0x26382F, "accent": 0xD4B680, "hex": "#26382F"},
            {"name": "Smoked Cedar", "primary": 0x6B4428, "accent": 0xE2CCA4, "hex": "#6B4428"},
        ],
    },
    {
        "sku": "SKU-H04",
        "name": "Full-Grain Weekender Duffel",
        "category": "Home & Carry",
        "model_type": "duffel",
        "price_inr": 26400,
        "stock": 19,
        "low_stock_threshold": 5,
        "rating": 4.8,
        "review_count": 176,
        "badge": "Vegetable-Tanned",
        "hub": "IN-BOM / DE-FRA",
        "tagline": "Hand-stitched full-grain saddle leather with solid brushed brass hardware and laptop vault.",
        "specs": [["Material", "Full-Grain Leather"], ["Capacity", "42L Cabin Approved"], ["Hardware", "Solid Brass"], ["Lining", "Suede Alcantara"]],
        "finishes": [
            {"name": "Espresso Saddle", "primary": 0x3B2C22, "accent": 0xC6A874, "hex": "#3B2C22"},
            {"name": "Obsidian Pebble", "primary": 0x1C1F1E, "accent": 0xC6A874, "hex": "#1C1F1E"},
            {"name": "Cognac Tan", "primary": 0x7C4C2A, "accent": 0xDEC596, "hex": "#7C4C2A"},
        ],
    },
    {
        "sku": "SKU-E28",
        "name": "Spatial DAC & Desk Amp Mk II",
        "category": "Electronics",
        "model_type": "dac",
        "price_inr": 41000,
        "stock": 3,
        "low_stock_threshold": 5,
        "rating": 4.9,
        "review_count": 94,
        "badge": "Balanced Class-A",
        "hub": "IN-CCU / DE-FRA",
        "tagline": "CNC-milled aluminum block, dual ESS Sabre DACs, and weighted solid-brass attenuator.",
        "specs": [["Architecture", "Dual Balanced DAC"], ["Output", "4.4mm + 6.35mm"], ["SNR", "128 dB"], ["Chassis", "CNC 6061 Alloy"]],
        "finishes": [
            {"name": "Obsidian Anodized", "primary": 0x171B1A, "accent": 0xC6A874, "hex": "#171B1A"},
            {"name": "Gunmetal Slate", "primary": 0x3B4240, "accent": 0xD8BE8C, "hex": "#3B4240"},
        ],
    },
    {
        "sku": "SKU-W19",
        "name": "Atelier GMT Ceramic Bezel",
        "category": "Watches",
        "model_type": "watch",
        "price_inr": 64000,
        "stock": 8,
        "low_stock_threshold": 5,
        "rating": 5.0,
        "review_count": 129,
        "badge": "Dual Timezone",
        "hub": "DE-FRA / AE-DXB",
        "tagline": "Bi-directional 24-hour ceramic bezel with independent jumping local hour hand.",
        "specs": [["Case", "41mm Grade-5 Ti"], ["Bezel", "24H Ceramic"], ["Power Reserve", "72 Hours"], ["Clasp", "Micro-Adjust"]],
        "finishes": [
            {"name": "Noir Ceramic", "primary": 0x121514, "accent": 0xC6A874, "hex": "#121514"},
            {"name": "Deep Pine GMT", "primary": 0x162B23, "accent": 0xDCC497, "hex": "#162B23"},
        ],
    },
    {
        "sku": "SKU-F21",
        "name": "Vetiver & Cedar Eau de Parfum",
        "category": "Fragrances",
        "model_type": "fragrance",
        "price_inr": 11200,
        "stock": 41,
        "low_stock_threshold": 8,
        "rating": 4.8,
        "review_count": 205,
        "badge": "Botanical Crisp",
        "hub": "AE-DXB / IN-BOM",
        "tagline": "Haitian vetiver root, Atlas cedarwood, Calabrian bergamot, and dry mineral musk.",
        "specs": [["Concentration", "22% EDP"], ["Volume", "100 ml / 3.4 oz"], ["Profile", "Woody Citrus"], ["Cap", "Magnetic Brass"]],
        "finishes": [
            {"name": "Botanical Emerald", "primary": 0x3D5C48, "accent": 0xC6A874, "hex": "#3D5C48"},
            {"name": "Clear Reserve", "primary": 0xC8B080, "accent": 0xC6A874, "hex": "#C8B080"},
        ],
    },
    {
        "sku": "SKU-H15",
        "name": "Anodized Aluminum Desk Folio",
        "category": "Home & Carry",
        "model_type": "folio",
        "price_inr": 9800,
        "stock": 5,
        "low_stock_threshold": 5,
        "rating": 4.9,
        "review_count": 147,
        "badge": "Everyday Carry",
        "hub": "IN-CCU / IN-BOM",
        "tagline": "Precision-beveled architectural desk organizer and magnetic leather travel portfolio.",
        "specs": [["Shell", "Anodized + Leather"], ["Fits", "14\"–16\" Devices"], ["Closure", "Hidden Brass Mag"], ["Weight", "410g"]],
        "finishes": [
            {"name": "Obsidian Slate", "primary": 0x1D2220, "accent": 0xC6A874, "hex": "#1D2220"},
            {"name": "Warm Sand", "primary": 0x9B8971, "accent": 0x1A1E1C, "hex": "#9B8971"},
        ],
    },
]

INITIAL_REGIONS = [
    {"country_code": "IN", "country_name": "India", "flag": "🇮🇳", "currency_code": "INR", "currency_symbol": "₹", "fx_rate_from_inr": 1.0, "tax_name": "GST", "tax_rate": 0.18, "hub_code": "IN-CCU / IN-BOM", "shipping_fee_inr": 499, "free_shipping_threshold_inr": 25000},
    {"country_code": "US", "country_name": "United States", "flag": "🇺🇸", "currency_code": "USD", "currency_symbol": "$", "fx_rate_from_inr": 0.012, "tax_name": "Sales Tax", "tax_rate": 0.0825, "hub_code": "US-JFK / DE-FRA", "shipping_fee_inr": 1800, "free_shipping_threshold_inr": 35000},
    {"country_code": "DE", "country_name": "European Union", "flag": "🇩🇪", "currency_code": "EUR", "currency_symbol": "€", "fx_rate_from_inr": 0.011, "tax_name": "VAT", "tax_rate": 0.19, "hub_code": "DE-FRA", "shipping_fee_inr": 1600, "free_shipping_threshold_inr": 35000},
    {"country_code": "AE", "country_name": "United Arab Emirates", "flag": "🇦🇪", "currency_code": "AED", "currency_symbol": "AED ", "fx_rate_from_inr": 0.044, "tax_name": "VAT", "tax_rate": 0.05, "hub_code": "AE-DXB", "shipping_fee_inr": 1200, "free_shipping_threshold_inr": 30000},
    {"country_code": "GB", "country_name": "United Kingdom", "flag": "🇬🇧", "currency_code": "GBP", "currency_symbol": "£", "fx_rate_from_inr": 0.0095, "tax_name": "VAT", "tax_rate": 0.20, "hub_code": "GB-LHR / DE-FRA", "shipping_fee_inr": 1650, "free_shipping_threshold_inr": 35000},
]

INITIAL_EMI_PLANS = [
    {"tenure_months": 3, "annual_interest_rate": 0.0, "min_order_inr": 10000},
    {"tenure_months": 6, "annual_interest_rate": 0.0, "min_order_inr": 15000},
    {"tenure_months": 9, "annual_interest_rate": 0.0, "min_order_inr": 25000},
    {"tenure_months": 12, "annual_interest_rate": 0.12, "min_order_inr": 30000},
]

INITIAL_SLOTS = [
    {"slot_key": "webhook_dispatcher", "name": "Webhook Dispatcher", "endpoint_url": "", "subscribed_events": "order.paid,stock.low,emi.approved", "is_enabled": False, "last_ping_status": "standalone"},
    {"slot_key": "feedback_api_hub", "name": "Feedback API Hub", "endpoint_url": "", "subscribed_events": "review.verified,rating.synced", "is_enabled": False, "last_ping_status": "standalone"},
]


async def seed_database(session: AsyncSession) -> None:
    """Idempotently populate baseline catalog, tax zones, EMI rules, link slots, and owner admin."""
    settings = get_settings()

    owner_exists = await session.scalar(select(User).where(User.email == settings.OWNER_ADMIN_EMAIL))
    if not owner_exists:
        pw_digest = hashlib.sha256(settings.OWNER_ADMIN_PASSWORD.encode("utf-8")).hexdigest()
        session.add(
            User(
                email=settings.OWNER_ADMIN_EMAIL,
                full_name="Abdul Salim (Owner)",
                password_hash=pw_digest,
                role="owner_admin",
                auth_provider="owner_password_2fa",
                is_2fa_enabled=True,
            )
        )

    for item in INITIAL_PRODUCTS:
        exists = await session.scalar(select(Product).where(Product.sku == item["sku"]))
        if not exists:
            session.add(Product(**item))

    for reg in INITIAL_REGIONS:
        exists = await session.scalar(select(RegionalTaxZone).where(RegionalTaxZone.country_code == reg["country_code"]))
        if not exists:
            session.add(RegionalTaxZone(**reg))

    for plan in INITIAL_EMI_PLANS:
        exists = await session.scalar(select(EmiPlanConfig).where(EmiPlanConfig.tenure_months == plan["tenure_months"]))
        if not exists:
            session.add(EmiPlanConfig(**plan))

    for slot in INITIAL_SLOTS:
        exists = await session.scalar(select(IntegrationLinkSlot).where(IntegrationLinkSlot.slot_key == slot["slot_key"]))
        if not exists:
            session.add(IntegrationLinkSlot(**slot))

    audit_count = await session.scalar(select(AdminAuditLog.id).limit(1))
    if not audit_count:
        session.add(
            AdminAuditLog(
                actor_email=settings.OWNER_ADMIN_EMAIL,
                module="System",
                action="Initialized Day 2 PostgreSQL schema and seeded ABS CODE catalog & FX zones",
                severity="ok",
            )
        )

    await session.commit()
