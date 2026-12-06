/* ABS CODE — Curated Multi-Category Storefront & 3D Studio Engine */

if (typeof tailwind !== 'undefined') {
  tailwind.config = {
    theme: {
      extend: {
        colors: {
          obsidian: '#111514',
          obsidianDeep: '#0B0F0E',
          forest: '#14211D',
          forestDeep: '#162420',
          slateCard: '#181E1C',
          brass: '#C6A874',
          brassLight: '#DEC596',
          brassDark: '#9D7F4B',
          alabaster: '#F2EDE4',
          alabasterWarm: '#EAE3D5',
          sage: '#4E9F78',
          terracotta: '#C86D51',
        },
        fontFamily: {
          serif: ['"Newsreader"', '"Cormorant Garamond"', 'Georgia', 'serif'],
          brand: ['"Cormorant Garamond"', 'Georgia', 'serif'],
          sans: ['"Plus Jakarta Sans"', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
          mono: ['"JetBrains Mono"', 'monospace'],
        }
      }
    }
  };
}

const SHARED_STORAGE_KEY = 'abscode_console_state_v3';

const CURRENCIES = {
  INR: { symbol: '₹', rate: 1, label: 'INR ₹', locale: 'en-IN' },
  USD: { symbol: '$', rate: 0.012, label: 'USD $', locale: 'en-US' },
  EUR: { symbol: '€', rate: 0.011, label: 'EUR €', locale: 'de-DE' },
  AED: { symbol: 'AED ', rate: 0.044, label: 'AED', locale: 'en-AE' },
  GBP: { symbol: '£', rate: 0.0095, label: 'GBP £', locale: 'en-GB' }
};

const DELIVERY_REGIONS = {
  IN: { code: 'IN', flag: '🇮🇳', name: 'India', currency: 'INR', taxName: 'GST', taxRate: 0.18, hub: 'IN-CCU / IN-BOM', shippingThresholdInr: 25000, shippingInr: 499 },
  US: { code: 'US', flag: '🇺🇸', name: 'United States', currency: 'USD', taxName: 'Sales Tax', taxRate: 0.0825, hub: 'US-JFK / DE-FRA', shippingThresholdInr: 35000, shippingInr: 1800 },
  DE: { code: 'DE', flag: '🇩🇪', name: 'European Union', currency: 'EUR', taxName: 'VAT', taxRate: 0.19, hub: 'DE-FRA', shippingThresholdInr: 35000, shippingInr: 1600 },
  AE: { code: 'AE', flag: '🇦🇪', name: 'United Arab Emirates', currency: 'AED', taxName: 'VAT', taxRate: 0.05, hub: 'AE-DXB', shippingThresholdInr: 30000, shippingInr: 1200 },
  GB: { code: 'GB', flag: '🇬🇧', name: 'United Kingdom', currency: 'GBP', taxName: 'VAT', taxRate: 0.20, hub: 'GB-LHR / DE-FRA', shippingThresholdInr: 35000, shippingInr: 1650 }
};

const PRODUCT_CATALOG_BASE = [
  {
    sku: 'SKU-E12',
    name: 'Studio ANC Reference Headphones',
    category: 'Electronics',
    modelType: 'headphones',
    priceInr: 32900,
    stock: 4,
    rating: 4.9,
    reviews: 318,
    badge: 'Flagship Audio',
    hub: 'IN-CCU / DE-FRA',
    tagline: 'Anodized acoustic chambers, 45mm planar drivers, and 52-hour lossless listening.',
    specs: [['Driver', '45mm Beryllium'], ['ANC Depth', '-46 dB Hybrid'], ['Battery', '52 Hours USB-C'], ['Warranty', '2-Year Global']],
    finishes: [
      { name: 'Obsidian Matte', primary: 0x1b201e, accent: 0xc6a874, hex: '#1B201E' },
      { name: 'Forest Titanium', primary: 0x1c3029, accent: 0xdec596, hex: '#1C3029' },
      { name: 'Brushed Silver', primary: 0x8e9592, accent: 0xc6a874, hex: '#8E9592' }
    ]
  },
  {
    sku: 'SKU-W40',
    name: 'Chronos 40mm Automatic Watch',
    category: 'Watches',
    modelType: 'watch',
    priceInr: 48500,
    stock: 14,
    rating: 5.0,
    reviews: 244,
    badge: 'Swiss Calibre',
    hub: 'DE-FRA / IN-BOM',
    tagline: '316L brushed steel case, domed sapphire crystal, and 68-hour automatic sweep.',
    specs: [['Case', '40mm 316L Steel'], ['Crystal', 'Domed Sapphire'], ['Movement', '28,800 vph Auto'], ['Water Res.', '100m / 10 ATM']],
    finishes: [
      { name: 'Emerald Sunburst', primary: 0x162e26, accent: 0xc6a874, hex: '#162E26' },
      { name: 'Obsidian Dial', primary: 0x151817, accent: 0xe6d5b8, hex: '#151817' },
      { name: 'Warm Alabaster', primary: 0xe8e0d0, accent: 0xa68752, hex: '#E8E0D0' }
    ]
  },
  {
    sku: 'SKU-F09',
    name: 'Santal & Oud Extrait 100ml',
    category: 'Fragrances',
    modelType: 'fragrance',
    priceInr: 14800,
    stock: 68,
    rating: 4.9,
    reviews: 412,
    badge: '32% Extrait',
    hub: 'AE-DXB / IN-CCU',
    tagline: 'Mysore sandalwood, aged Cambodian oud, smoked cardamom, and warm ambergris.',
    specs: [['Concentration', '32% Extrait'], ['Volume', '100 ml / 3.4 oz'], ['Longevity', '14+ Hours'], ['Flacon', 'Beveled Crystal']],
    finishes: [
      { name: 'Amber Reserve', primary: 0xb67b35, accent: 0xc6a874, hex: '#B67B35' },
      { name: 'Noir Vetiver', primary: 0x26382f, accent: 0xd4b680, hex: '#26382F' },
      { name: 'Smoked Cedar', primary: 0x6b4428, accent: 0xe2cca4, hex: '#6B4428' }
    ]
  },
  {
    sku: 'SKU-H04',
    name: 'Full-Grain Weekender Duffel',
    category: 'Home & Carry',
    modelType: 'duffel',
    priceInr: 26400,
    stock: 19,
    rating: 4.8,
    reviews: 176,
    badge: 'Vegetable-Tanned',
    hub: 'IN-BOM / DE-FRA',
    tagline: 'Hand-stitched full-grain saddle leather with solid brushed brass hardware and laptop vault.',
    specs: [['Material', 'Full-Grain Leather'], ['Capacity', '42L Cabin Approved'], ['Hardware', 'Solid Brass'], ['Lining', 'Suede Alcantara']],
    finishes: [
      { name: 'Espresso Saddle', primary: 0x3b2c22, accent: 0xc6a874, hex: '#3B2C22' },
      { name: 'Obsidian Pebble', primary: 0x1c1f1e, accent: 0xc6a874, hex: '#1C1F1E' },
      { name: 'Cognac Tan', primary: 0x7c4c2a, accent: 0xdec596, hex: '#7C4C2A' }
    ]
  },
  {
    sku: 'SKU-E28',
    name: 'Spatial DAC & Desk Amp Mk II',
    category: 'Electronics',
    modelType: 'dac',
    priceInr: 41000,
    stock: 3,
    rating: 4.9,
    reviews: 94,
    badge: 'Balanced Class-A',
    hub: 'IN-CCU / DE-FRA',
    tagline: 'CNC-milled aluminum block, dual ESS Sabre DACs, and weighted solid-brass attenuator.',
    specs: [['Architecture', 'Dual Balanced DAC'], ['Output', '4.4mm + 6.35mm'], ['SNR', '128 dB'], ['Chassis', 'CNC 6061 Alloy']],
    finishes: [
      { name: 'Obsidian Anodized', primary: 0x171b1a, accent: 0xc6a874, hex: '#171B1A' },
      { name: 'Gunmetal Slate', primary: 0x3b4240, accent: 0xd8be8c, hex: '#3B4240' }
    ]
  },
  {
    sku: 'SKU-W19',
    name: 'Atelier GMT Ceramic Bezel',
    category: 'Watches',
    modelType: 'watch',
    priceInr: 64000,
    stock: 8,
    rating: 5.0,
    reviews: 129,
    badge: 'Dual Timezone',
    hub: 'DE-FRA / AE-DXB',
    tagline: 'Bi-directional 24-hour ceramic bezel with independent jumping local hour hand.',
    specs: [['Case', '41mm Grade-5 Ti'], ['Bezel', '24H Ceramic'], ['Power Reserve', '72 Hours'], ['Clasp', 'Micro-Adjust']],
    finishes: [
      { name: 'Noir Ceramic', primary: 0x121514, accent: 0xc6a874, hex: '#121514' },
      { name: 'Deep Pine GMT', primary: 0x162b23, accent: 0xdcc497, hex: '#162B23' }
    ]
  },
  {
    sku: 'SKU-F21',
    name: 'Vetiver & Cedar Eau de Parfum',
    category: 'Fragrances',
    modelType: 'fragrance',
    priceInr: 11200,
    stock: 41,
    rating: 4.8,
    reviews: 205,
    badge: 'Botanical Crisp',
    hub: 'AE-DXB / IN-BOM',
    tagline: 'Haitian vetiver root, Atlas cedarwood, Calabrian bergamot, and dry mineral musk.',
    specs: [['Concentration', '22% EDP'], ['Volume', '100 ml / 3.4 oz'], ['Profile', 'Woody Citrus'], ['Cap', 'Magnetic Brass']],
    finishes: [
      { name: 'Botanical Emerald', primary: 0x3d5c48, accent: 0xc6a874, hex: '#3D5C48' },
      { name: 'Clear Reserve', primary: 0xc8b080, accent: 0xc6a874, hex: '#C8B080' }
    ]
  },
  {
    sku: 'SKU-H15',
    name: 'Anodized Aluminum Desk Folio',
    category: 'Home & Carry',
    modelType: 'folio',
    priceInr: 9800,
    stock: 5,
    rating: 4.9,
    reviews: 147,
    badge: 'Everyday Carry',
    hub: 'IN-CCU / IN-BOM',
    tagline: 'Precision-beveled architectural desk organizer and magnetic leather travel portfolio.',
    specs: [['Shell', 'Anodized + Leather'], ['Fits', '14"–16" Devices'], ['Closure', 'Hidden Brass Mag'], ['Weight', '410g']],
    finishes: [
      { name: 'Obsidian Slate', primary: 0x1d2220, accent: 0xc6a874, hex: '#1D2220' },
      { name: 'Warm Sand', primary: 0x9b8971, accent: 0x1a1e1c, hex: '#9B8971' }
    ]
  }
];

const STORE = {
  region: 'IN',
  currency: 'INR',
  theme: 'dark',
  fontIdx: 0,
  category: 'All',
  products: structuredClone(PRODUCT_CATALOG_BASE),
  cart: [
    { sku: 'SKU-E12', finishIdx: 0, qty: 1 },
    { sku: 'SKU-W40', finishIdx: 0, qty: 1 }
  ],
  promoDiscount: 0,
  promoCode: '',
  auth: {
    tab: 'phone', // phone | email_otp | password | oauth
    otpPending: false,
    otpCode: null,
    user: null // { name, method, identifier, verified2FA: true }
  },
  checkout: {
    rail: 'card_emi', // card_emi | upi | wallet_bnpl
    emiMonths: 6,
    cardNumber: '',
    expiry: '',
    cvv: '',
    cardName: '',
    upiId: '',
    challengePending: false,
    binMeta: null
  }
};

/* =========================================================
   SHARED ADMIN STATE SYNC (THEME, FONTS, CMS, CATALOG)
========================================================= */
function hydrateFromSharedAdmin() {
  try {
    const raw = localStorage.getItem(SHARED_STORAGE_KEY);
    if (!raw) return;
    const adminState = JSON.parse(raw);

    if (adminState.currency && CURRENCIES[adminState.currency]) {
      STORE.currency = adminState.currency;
      const matchedRegion = Object.values(DELIVERY_REGIONS).find(r => r.currency === adminState.currency);
      if (matchedRegion) STORE.region = matchedRegion.code;
    }
    if (adminState.theme === 'light' || adminState.theme === 'dark') {
      STORE.theme = adminState.theme;
    }
    if (typeof adminState.fontIdx === 'number') {
      STORE.fontIdx = adminState.fontIdx;
    }

    if (adminState.cms) {
      const bar = document.getElementById('topAnnouncementBar');
      const txt = document.getElementById('announcementText');
      const hh = document.getElementById('heroHeadline');
      const hs = document.getElementById('heroSubline');
      if (bar) bar.classList.toggle('hidden', adminState.cms.bannerActive === false);
      if (txt && adminState.cms.announcement) txt.textContent = adminState.cms.announcement;
      if (hh && adminState.cms.heroTitle) hh.textContent = adminState.cms.heroTitle;
      if (hs && adminState.cms.heroSub) hs.textContent = adminState.cms.heroSub;
    }

    if (Array.isArray(adminState.catalog)) {
      adminState.catalog.forEach(aItem => {
        const match = STORE.products.find(p => p.sku === aItem.sku);
        if (match) {
          match.stock = aItem.stock;
          match.priceInr = aItem.priceInr;
          match.active = aItem.active !== false;
        } else if (aItem.active !== false) {
          const typeMap = { 'Electronics': 'headphones', 'Watches': 'watch', 'Fragrances': 'fragrance', 'Home & Carry': 'duffel' };
          STORE.products.unshift({
            sku: aItem.sku,
            name: aItem.name,
            category: aItem.category,
            modelType: typeMap[aItem.category] || 'watch',
            priceInr: aItem.priceInr,
            stock: aItem.stock,
            rating: 4.9,
            reviews: 12,
            badge: 'New Release',
            hub: 'IN-CCU / Global',
            tagline: 'Newly curated flagship addition synced directly from ABS CODE Operations.',
            specs: [['Edition', 'Limited Drop'], ['3D Studio', 'Enabled'], ['Shipping', 'Global Express'], ['Warranty', '2-Year Official']],
            finishes: [
              { name: 'Obsidian Matte', primary: 0x1b201e, accent: 0xc6a874, hex: '#1B201E' },
              { name: 'Forest Brass', primary: 0x182b24, accent: 0xdec596, hex: '#182B24' }
            ]
          });
        }
      });
      STORE.products = STORE.products.filter(p => p.active !== false);
    }
  } catch {}
}

function syncPreferenceToAdmin(patch) {
  try {
    const raw = localStorage.getItem(SHARED_STORAGE_KEY);
    if (!raw) return;
    const adminState = JSON.parse(raw);
    Object.assign(adminState, patch);
    localStorage.setItem(SHARED_STORAGE_KEY, JSON.stringify(adminState));
  } catch {}
}

function applyStorePreferences() {
  document.body.classList.toggle('theme-light', STORE.theme === 'light');
  document.body.classList.remove('font-editorial', 'font-mono-tech');
  if (STORE.fontIdx === 1) document.body.classList.add('font-editorial');
  if (STORE.fontIdx === 2) document.body.classList.add('font-mono-tech');

  const tb = document.getElementById('storeThemeBtn');
  if (tb) tb.textContent = STORE.theme === 'light' ? '☀' : '☾';
  const fb = document.getElementById('storeFontBtn');
  const fLabels = ['Aa', 'Serif', 'Mono'];
  if (fb) fb.textContent = fLabels[STORE.fontIdx] || 'Aa';

  const reg = DELIVERY_REGIONS[STORE.region] || DELIVERY_REGIONS.IN;
  const cFlag = document.getElementById('currFlag');
  const cLabel = document.getElementById('currLabel');
  if (cFlag) cFlag.textContent = reg.flag;
  if (cLabel) cLabel.textContent = CURRENCIES[STORE.currency].label;

  const hReg = document.getElementById('heroRegionSummary');
  const hTax = document.getElementById('heroTaxSummary');
  if (hReg) hReg.textContent = reg.name;
  if (hTax) hTax.textContent = `${Math.round(reg.taxRate * 100 * 10) / 10}% ${reg.taxName} Zone`;
}

function toggleStoreTheme() {
  STORE.theme = STORE.theme === 'dark' ? 'light' : 'dark';
  applyStorePreferences();
  syncPreferenceToAdmin({ theme: STORE.theme });
  showToast(`Switched to ${STORE.theme === 'light' ? 'Warm Alabaster Light' : 'Obsidian Dark'} theme`);
}

function cycleStoreFont() {
  STORE.fontIdx = (STORE.fontIdx + 1) % 3;
  applyStorePreferences();
  syncPreferenceToAdmin({ fontIdx: STORE.fontIdx });
  const names = ['Plus Jakarta Sans', 'Editorial Serif (Newsreader)', 'JetBrains Mono'];
  showToast(`Typography: ${names[STORE.fontIdx]}`);
}

function fmtMoney(inr, compact = false) {
  const c = CURRENCIES[STORE.currency] || CURRENCIES.INR;
  const v = inr * c.rate;
  if (compact && STORE.currency === 'INR' && v >= 100000) return `₹${(v / 100000).toFixed(2)}L`;
  return `${c.symbol}${Math.round(v).toLocaleString(c.locale)}`;
}

function showToast(msg) {
  const stack = document.getElementById('toastStack');
  if (!stack) return;
  const el = document.createElement('div');
  el.className = 'pointer-events-auto rounded-2xl bg-[#151D1A] hairline-brass px-4 py-3 text-xs text-alabaster shadow-2xl flex items-center justify-between gap-3 studio-enter';
  el.innerHTML = `<span>${msg}</span><span class="w-2 h-2 rounded-full bg-brass shrink-0"></span>`;
  stack.appendChild(el);
  setTimeout(() => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(8px)';
    el.style.transition = '0.25s ease';
    setTimeout(() => el.remove(), 260);
  }, 2800);
}

/* =========================================================
   OPENING TRANSITION: ABS CODE LOGO CENTER -> TOP LEFT
========================================================= */
function runIntroTransition() {
  const curtain = document.getElementById('introCurtain');
  const flying = document.getElementById('flyingLogo');
  const target = document.getElementById('brandTarget');
  const progress = document.getElementById('introProgress');
  const caption = document.getElementById('introCaption');

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    curtain.style.display = 'none';
    flying.classList.add('hidden');
    target.style.opacity = '1';
    document.body.classList.add('app-ready');
    return;
  }

  document.body.classList.remove('app-ready');
  target.style.opacity = '0';
  curtain.style.display = 'flex';
  curtain.classList.remove('fade-out');
  caption.style.opacity = '1';
  progress.style.width = '0%';

  flying.classList.remove('hidden');
  flying.style.transition = 'none';
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const fRect = flying.getBoundingClientRect();
  const startLeft = (vw - fRect.width) / 2;
  const startTop = (vh - fRect.height) / 2 - 20;

  flying.style.left = `${startLeft}px`;
  flying.style.top = `${startTop}px`;
  flying.style.transform = 'scale(1.45)';
  flying.style.opacity = '0';

  requestAnimationFrame(() => {
    flying.style.transition = 'opacity 0.35s ease, transform 0.45s cubic-bezier(0.22, 1, 0.36, 1)';
    flying.style.opacity = '1';
    flying.style.transform = 'scale(1.52)';
    progress.style.width = '100%';
  });

  setTimeout(() => {
    const tRect = target.getBoundingClientRect();
    const dx = (tRect.left + tRect.width / 2) - (startLeft + fRect.width / 2);
    const dy = (tRect.top + tRect.height / 2) - (startTop + fRect.height / 2);
    const scale = Math.min(1, tRect.width / (fRect.width || tRect.width));

    caption.style.opacity = '0';
    flying.style.transition = 'transform 0.85s cubic-bezier(0.22, 1, 0.36, 1)';
    flying.style.transform = `translate3d(${dx}px, ${dy}px, 0) scale(${scale})`;

    curtain.classList.add('fade-out');
    setTimeout(() => document.body.classList.add('app-ready'), 160);
    setTimeout(() => {
      target.style.opacity = '1';
      flying.classList.add('hidden');
      flying.style.transform = 'none';
      curtain.style.display = 'none';
    }, 870);
  }, 640);
}

function replayIntro() {
  window.scrollTo({ top: 0, behavior: 'instant' });
  runIntroTransition();
}

/* =========================================================
   BESPOKE 3D MODEL BUILDERS (THREE.JS r128 PBR SCULPTURES)
========================================================= */
function buildProduct3DModel(type, finish) {
  const group = new THREE.Group();

  const primaryMat = new THREE.MeshStandardMaterial({
    color: finish.primary,
    metalness: type === 'duffel' ? 0.12 : 0.62,
    roughness: type === 'duffel' ? 0.68 : 0.26
  });
  const brassMat = new THREE.MeshStandardMaterial({
    color: finish.accent || 0xc6a874,
    metalness: 0.88,
    roughness: 0.22
  });
  const darkRubberMat = new THREE.MeshStandardMaterial({
    color: 0x121514,
    metalness: 0.15,
    roughness: 0.72
  });
  const alabasterMat = new THREE.MeshStandardMaterial({
    color: 0xf2ede4,
    metalness: 0.08,
    roughness: 0.45
  });

  if (type === 'headphones') {
    const arch = new THREE.Mesh(new THREE.TorusGeometry(1.18, 0.11, 20, 60, Math.PI), primaryMat);
    arch.position.y = 0.25;
    group.add(arch);

    const innerArch = new THREE.Mesh(new THREE.TorusGeometry(1.09, 0.03, 12, 50, Math.PI * 0.92), brassMat);
    innerArch.position.y = 0.25;
    innerArch.rotation.z = Math.PI * 0.04;
    group.add(innerArch);

    [-1, 1].forEach(side => {
      const yoke = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.42, 16), brassMat);
      yoke.position.set(side * 1.18, 0.08, 0);
      group.add(yoke);

      const cupOuter = new THREE.Mesh(new THREE.CylinderGeometry(0.54, 0.46, 0.32, 36), primaryMat);
      cupOuter.rotation.z = side * (Math.PI / 2 - 0.14);
      cupOuter.position.set(side * 1.08, -0.34, 0);
      group.add(cupOuter);

      const brassRing = new THREE.Mesh(new THREE.TorusGeometry(0.45, 0.032, 16, 40), brassMat);
      brassRing.rotation.y = Math.PI / 2;
      brassRing.position.set(side * 1.24, -0.34, 0);
      group.add(brassRing);

      const cushion = new THREE.Mesh(new THREE.TorusGeometry(0.44, 0.14, 20, 40), darkRubberMat);
      cushion.rotation.y = Math.PI / 2;
      cushion.position.set(side * 0.92, -0.34, 0);
      group.add(cushion);
    });
    group.position.y = 0.35;

  } else if (type === 'watch') {
    const caseBody = new THREE.Mesh(new THREE.CylinderGeometry(1.04, 0.98, 0.32, 48), brassMat);
    caseBody.rotation.x = Math.PI / 2;
    group.add(caseBody);

    const bezel = new THREE.Mesh(new THREE.TorusGeometry(0.96, 0.09, 20, 48), brassMat);
    bezel.position.z = 0.14;
    group.add(bezel);

    const dial = new THREE.Mesh(new THREE.CircleGeometry(0.9, 48), primaryMat);
    dial.position.z = 0.165;
    group.add(dial);

    for (let i = 0; i < 12; i++) {
      const ang = (i / 12) * Math.PI * 2;
      const idxMesh = new THREE.Mesh(new THREE.BoxGeometry(i % 3 === 0 ? 0.055 : 0.03, i % 3 === 0 ? 0.18 : 0.11, 0.025), brassMat);
      idxMesh.position.set(Math.sin(ang) * 0.72, Math.cos(ang) * 0.72, 0.18);
      idxMesh.rotation.z = -ang;
      group.add(idxMesh);
    }

    const hourHand = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.48, 0.02), alabasterMat);
    hourHand.position.set(-0.14, 0.14, 0.20);
    hourHand.rotation.z = 0.8;
    group.add(hourHand);

    const minHand = new THREE.Mesh(new THREE.BoxGeometry(0.038, 0.68, 0.02), alabasterMat);
    minHand.position.set(0.22, 0.18, 0.215);
    minHand.rotation.z = -0.9;
    group.add(minHand);

    const secPivot = new THREE.Group();
    secPivot.name = 'secondHand';
    const secHand = new THREE.Mesh(new THREE.BoxGeometry(0.018, 0.78, 0.015), brassMat);
    secHand.position.y = 0.24;
    secPivot.add(secHand);
    secPivot.position.z = 0.23;
    group.add(secPivot);

    const pin = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.08, 16), brassMat);
    pin.rotation.x = Math.PI / 2;
    pin.position.z = 0.21;
    group.add(pin);

    const glassMat = new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.22,
      roughness: 0.05,
      metalness: 0.1,
      clearcoat: 1.0
    });
    const crystal = new THREE.Mesh(new THREE.SphereGeometry(0.92, 32, 16, 0, Math.PI * 2, 0, 0.42), glassMat);
    crystal.rotation.x = Math.PI / 2;
    crystal.position.z = -0.64;
    group.add(crystal);

    const crown = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.18, 20), brassMat);
    crown.rotation.z = Math.PI / 2;
    crown.position.set(1.12, 0, 0);
    group.add(crown);

    [-1, 1].forEach(dir => {
      [-0.45, 0.45].forEach(x => {
        const lug = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.36, 0.22), brassMat);
        lug.position.set(x, dir * 1.06, -0.02);
        group.add(lug);
      });
      for (let s = 0; s < 4; s++) {
        const link = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.28, 0.10), darkRubberMat);
        const curveAngle = (s + 1) * 0.24;
        link.position.set(0, dir * (1.16 + s * 0.25), -0.08 - Math.pow(s, 1.5) * 0.13);
        link.rotation.x = dir * curveAngle;
        group.add(link);
      }
    });
    group.rotation.x = -0.22;

  } else if (type === 'fragrance') {
    const glassMat = new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.34,
      roughness: 0.06,
      metalness: 0.12,
      clearcoat: 1.0
    });
    const bottle = new THREE.Mesh(new THREE.BoxGeometry(1.48, 1.72, 0.78), glassMat);
    bottle.position.y = -0.15;
    group.add(bottle);

    const liquidMat = new THREE.MeshStandardMaterial({
      color: finish.primary,
      metalness: 0.18,
      roughness: 0.16,
      transparent: true,
      opacity: 0.88
    });
    const liquid = new THREE.Mesh(new THREE.BoxGeometry(1.24, 1.32, 0.56), liquidMat);
    liquid.position.y = -0.24;
    group.add(liquid);

    const labelFrame = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.76, 0.04), brassMat);
    labelFrame.position.set(0, -0.12, 0.39);
    group.add(labelFrame);

    const labelFace = new THREE.Mesh(new THREE.BoxGeometry(0.84, 0.68, 0.045), alabasterMat);
    labelFace.position.set(0, -0.12, 0.395);
    group.add(labelFace);

    const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.26, 0.24, 28), brassMat);
    neck.position.y = 0.82;
    group.add(neck);

    const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.38, 0.38, 0.56, 32), brassMat);
    cap.position.y = 1.18;
    group.add(cap);

    const capRing = new THREE.Mesh(new THREE.TorusGeometry(0.38, 0.025, 12, 32), darkRubberMat);
    capRing.rotation.x = Math.PI / 2;
    capRing.position.y = 0.94;
    group.add(capRing);

  } else if (type === 'duffel') {
    const body = new THREE.Mesh(new THREE.CylinderGeometry(0.76, 0.84, 2.35, 32), primaryMat);
    body.rotation.z = Math.PI / 2;
    body.scale.set(1, 1, 0.86);
    body.position.y = -0.1;
    group.add(body);

    const base = new THREE.Mesh(new THREE.BoxGeometry(2.38, 0.22, 1.32), darkRubberMat);
    base.position.y = -0.78;
    group.add(base);

    [-0.58, 0.58].forEach(x => {
      const strap = new THREE.Mesh(new THREE.TorusGeometry(0.78, 0.055, 12, 36), darkRubberMat);
      strap.rotation.y = Math.PI / 2;
      strap.scale.set(0.88, 1.02, 1);
      strap.position.set(x, -0.1, 0);
      group.add(strap);

      const buckle = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.18, 0.08), brassMat);
      buckle.position.set(x, 0.32, 0.68);
      group.add(buckle);
    });

    [-0.36, 0.36].forEach(z => {
      const handle = new THREE.Mesh(new THREE.TorusGeometry(0.56, 0.055, 14, 36, Math.PI), primaryMat);
      handle.position.set(0, 0.55, z);
      group.add(handle);
    });

    const zip = new THREE.Mesh(new THREE.BoxGeometry(2.26, 0.06, 0.08), brassMat);
    zip.position.y = 0.67;
    group.add(zip);

  } else if (type === 'dac') {
    const chassis = new THREE.Mesh(new THREE.BoxGeometry(2.3, 0.64, 1.65), primaryMat);
    group.add(chassis);

    const strip = new THREE.Mesh(new THREE.BoxGeometry(2.32, 0.05, 1.67), brassMat);
    strip.position.y = 0.31;
    group.add(strip);

    const dial = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.24, 0.24, 32), brassMat);
    dial.rotation.x = Math.PI / 2;
    dial.position.set(0.68, 0, 0.92);
    group.add(dial);

    [-0.75, -0.42].forEach(x => {
      const jack = new THREE.Mesh(new THREE.TorusGeometry(0.08, 0.025, 12, 24), brassMat);
      jack.position.set(x, -0.02, 0.83);
      group.add(jack);
    });

    const oledMat = new THREE.MeshStandardMaterial({ color: 0x0b0e0d, emissive: 0xc6a874, emissiveIntensity: 0.45, roughness: 0.1 });
    const oled = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.24, 0.04), oledMat);
    oled.position.set(-0.02, 0.02, 0.82);
    group.add(oled);

    [[-0.9, -0.6], [0.9, -0.6], [-0.9, 0.6], [0.9, 0.6]].forEach(([x, z]) => {
      const foot = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.12, 0.12, 20), brassMat);
      foot.position.set(x, -0.38, z);
      group.add(foot);
    });

  } else {
    const folio = new THREE.Mesh(new THREE.BoxGeometry(2.15, 0.16, 1.55), primaryMat);
    group.add(folio);

    const spine = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 1.55, 20), brassMat);
    spine.rotation.x = Math.PI / 2;
    spine.position.x = -1.07;
    group.add(spine);

    const clasp = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.20, 0.42), brassMat);
    clasp.position.set(1.02, 0, 0);
    group.add(clasp);

    const inlay = new THREE.Mesh(new THREE.BoxGeometry(1.78, 0.18, 1.24), darkRubberMat);
    inlay.position.y = 0.01;
    group.add(inlay);
    group.rotation.x = 0.35;
  }

  return group;
}

/* =========================================================
   HERO 3D CURATED ATELIER STAGE (LEFT OF HERO)
========================================================= */
const HERO3D = { renderer: null, scene: null, camera: null, root: null, paused: false, tx: 0, ty: 0 };

function initHero3D() {
  const wrap = document.getElementById('hero3dWrap');
  if (!wrap || typeof THREE === 'undefined') return;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(36, wrap.clientWidth / wrap.clientHeight, 0.1, 100);
  camera.position.set(0, 1.35, 6.2);
  camera.lookAt(0, 0.1, 0);

  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(wrap.clientWidth, wrap.clientHeight);
  renderer.outputEncoding = THREE.sRGBEncoding;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.15;
  wrap.appendChild(renderer.domElement);

  scene.add(new THREE.HemisphereLight(0xf6eedf, 0x162420, 0.9));
  const keyLight = new THREE.DirectionalLight(0xfff1d6, 1.45);
  keyLight.position.set(4, 6, 5);
  scene.add(keyLight);

  const rimLight = new THREE.PointLight(0xc6a874, 1.8, 16);
  rimLight.position.set(-4.5, 2.5, -2);
  scene.add(rimLight);

  const fillLight = new THREE.PointLight(0x4e9f78, 0.7, 14);
  fillLight.position.set(3.5, -1, 3);
  scene.add(fillLight);

  const root = new THREE.Group();
  scene.add(root);

  const plinthMat = new THREE.MeshStandardMaterial({ color: 0x242825, metalness: 0.45, roughness: 0.48 });
  const brassEdgeMat = new THREE.MeshStandardMaterial({ color: 0xc6a874, metalness: 0.85, roughness: 0.25 });

  const pCenter = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.5, 1.9), plinthMat);
  pCenter.position.set(0.55, -1.15, -0.2);
  root.add(pCenter);

  const pLeft = new THREE.Mesh(new THREE.BoxGeometry(1.7, 0.9, 1.4), plinthMat);
  pLeft.position.set(-1.35, -0.95, 0.25);
  root.add(pLeft);

  const brassLine = new THREE.Mesh(new THREE.BoxGeometry(2.62, 0.025, 1.92), brassEdgeMat);
  brassLine.position.set(0.55, -0.89, -0.2);
  root.add(brassLine);

  const hp = buildProduct3DModel('headphones', { primary: 0x1b201e, accent: 0xc6a874 });
  hp.scale.setScalar(0.62);
  hp.position.set(-1.3, 0.16, 0.15);
  hp.rotation.y = 0.35;
  root.add(hp);

  const bag = buildProduct3DModel('duffel', { primary: 0x3b2c22, accent: 0xc6a874 });
  bag.scale.setScalar(0.76);
  bag.position.set(0.85, -0.22, -0.35);
  bag.rotation.y = -0.28;
  root.add(bag);

  const perf = buildProduct3DModel('fragrance', { primary: 0xb67b35, accent: 0xc6a874 });
  perf.scale.setScalar(0.45);
  perf.position.set(-0.35, -0.45, 0.55);
  perf.rotation.y = 0.24;
  root.add(perf);

  const watch = buildProduct3DModel('watch', { primary: 0x162e26, accent: 0xc6a874 });
  watch.scale.setScalar(0.36);
  watch.position.set(-1.85, -0.15, 0.85);
  watch.rotation.y = 0.52;
  root.add(watch);

  HERO3D.renderer = renderer;
  HERO3D.scene = scene;
  HERO3D.camera = camera;
  HERO3D.root = root;

  wrap.addEventListener('pointermove', e => {
    const r = wrap.getBoundingClientRect();
    HERO3D.tx = ((e.clientX - r.left) / r.width - 0.5) * 0.55;
    HERO3D.ty = ((e.clientY - r.top) / r.height - 0.5) * 0.25;
  });
  wrap.addEventListener('pointerleave', () => { HERO3D.tx = 0; HERO3D.ty = 0; });

  const ro = new ResizeObserver(() => {
    if (!wrap.clientWidth || !wrap.clientHeight) return;
    camera.aspect = wrap.clientWidth / wrap.clientHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(wrap.clientWidth, wrap.clientHeight);
  });
  ro.observe(wrap);

  const clock = new THREE.Clock();
  function animateHero() {
    requestAnimationFrame(animateHero);
    if (HERO3D.paused) return;
    const t = clock.getElapsedTime();
    root.rotation.y += ((HERO3D.tx + Math.sin(t * 0.35) * 0.08) - root.rotation.y) * 0.05;
    root.rotation.x += (HERO3D.ty - root.rotation.x) * 0.05;
    hp.position.y = 0.16 + Math.sin(t * 1.4) * 0.035;
    const sec = watch.getObjectByName('secondHand');
    if (sec) sec.rotation.z = -t * 0.6;
    renderer.render(scene, camera);
  }
  animateHero();
}

/* =========================================================
   DEDICATED 3D PRODUCT STUDIO ENGINE (LEFT SIDE OF MODAL)
========================================================= */
const STUDIO = {
  initialized: false,
  active: false,
  renderer: null,
  scene: null,
  camera: null,
  productGroup: null,
  plinth: null,
  keyLight: null,
  rimLight: null,
  hemiLight: null,
  autoSpin: true,
  theta: 0.55,
  phi: 1.32,
  radius: 4.5,
  targetTheta: 0.55,
  targetPhi: 1.32,
  targetRadius: 4.5,
  dragging: false,
  lastX: 0,
  lastY: 0,
  sku: null,
  finishIdx: 0,
  qty: 1,
  emiMonths: 6
};

function initStudio3DOnce() {
  if (STUDIO.initialized || typeof THREE === 'undefined') return;
  const wrap = document.getElementById('studioCanvasWrap');
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(38, wrap.clientWidth / (wrap.clientHeight || 400), 0.1, 100);

  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(wrap.clientWidth || 600, wrap.clientHeight || 500);
  renderer.outputEncoding = THREE.sRGBEncoding;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.22;
  wrap.appendChild(renderer.domElement);

  const hemiLight = new THREE.HemisphereLight(0xf6eedf, 0x162420, 0.95);
  scene.add(hemiLight);

  const keyLight = new THREE.DirectionalLight(0xfff4e0, 1.55);
  keyLight.position.set(4.5, 6.5, 5.5);
  scene.add(keyLight);

  const rimLight = new THREE.PointLight(0xc6a874, 2.0, 18);
  rimLight.position.set(-4.5, 3, -3.5);
  scene.add(rimLight);

  const underLight = new THREE.PointLight(0x4e9f78, 0.65, 14);
  underLight.position.set(3, -2, 3);
  scene.add(underLight);

  const plinthGroup = new THREE.Group();
  const disc = new THREE.Mesh(
    new THREE.CylinderGeometry(1.75, 1.9, 0.18, 64),
    new THREE.MeshStandardMaterial({ color: 0x1c2320, metalness: 0.55, roughness: 0.34 })
  );
  disc.position.y = -1.32;
  plinthGroup.add(disc);

  const brassHalo = new THREE.Mesh(
    new THREE.TorusGeometry(1.76, 0.018, 12, 64),
    new THREE.MeshStandardMaterial({ color: 0xc6a874, metalness: 0.9, roughness: 0.2 })
  );
  brassHalo.rotation.x = Math.PI / 2;
  brassHalo.position.y = -1.23;
  plinthGroup.add(brassHalo);
  scene.add(plinthGroup);

  STUDIO.renderer = renderer;
  STUDIO.scene = scene;
  STUDIO.camera = camera;
  STUDIO.plinth = plinthGroup;
  STUDIO.keyLight = keyLight;
  STUDIO.rimLight = rimLight;
  STUDIO.hemiLight = hemiLight;
  STUDIO.initialized = true;

  wrap.addEventListener('pointerdown', e => {
    STUDIO.dragging = true;
    STUDIO.lastX = e.clientX;
    STUDIO.lastY = e.clientY;
    wrap.setPointerCapture(e.pointerId);
  });
  wrap.addEventListener('pointermove', e => {
    if (!STUDIO.dragging) return;
    const dx = e.clientX - STUDIO.lastX;
    const dy = e.clientY - STUDIO.lastY;
    STUDIO.lastX = e.clientX;
    STUDIO.lastY = e.clientY;
    STUDIO.targetTheta -= dx * 0.01;
    STUDIO.targetPhi = Math.max(0.42, Math.min(2.35, STUDIO.targetPhi - dy * 0.008));
  });
  wrap.addEventListener('pointerup', () => { STUDIO.dragging = false; });
  wrap.addEventListener('pointercancel', () => { STUDIO.dragging = false; });
  wrap.addEventListener('wheel', e => {
    e.preventDefault();
    STUDIO.targetRadius = Math.max(2.6, Math.min(7.0, STUDIO.targetRadius + e.deltaY * 0.003));
  }, { passive: false });

  const ro = new ResizeObserver(() => {
    if (!STUDIO.active || !wrap.clientWidth || !wrap.clientHeight) return;
    camera.aspect = wrap.clientWidth / wrap.clientHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(wrap.clientWidth, wrap.clientHeight);
  });
  ro.observe(wrap);

  const clock = new THREE.Clock();
  function animateStudio() {
    requestAnimationFrame(animateStudio);
    if (!STUDIO.active) return;
    const t = clock.getElapsedTime();

    if (STUDIO.autoSpin && !STUDIO.dragging) {
      STUDIO.targetTheta += 0.0065;
    }
    STUDIO.theta += (STUDIO.targetTheta - STUDIO.theta) * 0.1;
    STUDIO.phi += (STUDIO.targetPhi - STUDIO.phi) * 0.1;
    STUDIO.radius += (STUDIO.targetRadius - STUDIO.radius) * 0.1;

    camera.position.x = STUDIO.radius * Math.sin(STUDIO.phi) * Math.sin(STUDIO.theta);
    camera.position.y = STUDIO.radius * Math.cos(STUDIO.phi) + 0.1;
    camera.position.z = STUDIO.radius * Math.sin(STUDIO.phi) * Math.cos(STUDIO.theta);
    camera.lookAt(0, 0, 0);

    if (STUDIO.productGroup) {
      STUDIO.productGroup.position.y = Math.sin(t * 1.6) * 0.055;
      const sec = STUDIO.productGroup.getObjectByName('secondHand');
      if (sec) sec.rotation.z = -t * 0.8;
    }
    renderer.render(scene, camera);
  }
  animateStudio();
}

function mountStudioModel(product, finishIdx) {
  if (!STUDIO.scene) return;
  if (STUDIO.productGroup) STUDIO.scene.remove(STUDIO.productGroup);
  const finish = product.finishes[finishIdx] || product.finishes[0];
  const model = buildProduct3DModel(product.modelType, finish);
  model.scale.setScalar(0.01);
  STUDIO.productGroup = model;
  STUDIO.scene.add(model);

  let s = 0.01;
  function popIn() {
    s += (1.05 - s) * 0.16;
    if (STUDIO.productGroup === model) {
      model.scale.setScalar(Math.min(1.05, s));
      if (1.05 - s > 0.005) requestAnimationFrame(popIn);
    }
  }
  popIn();
}

function openProductStudio(sku) {
  const product = STORE.products.find(p => p.sku === sku);
  if (!product) return;

  STUDIO.sku = sku;
  STUDIO.finishIdx = 0;
  STUDIO.qty = 1;
  STUDIO.emiMonths = 6;

  document.getElementById('productStudioModal').classList.remove('hidden');
  document.body.style.overflow = 'hidden';
  HERO3D.paused = true;

  initStudio3DOnce();
  STUDIO.active = true;
  setCameraPreset('hero');

  requestAnimationFrame(() => {
    const wrap = document.getElementById('studioCanvasWrap');
    if (STUDIO.renderer && wrap.clientWidth) {
      STUDIO.camera.aspect = wrap.clientWidth / wrap.clientHeight;
      STUDIO.camera.updateProjectionMatrix();
      STUDIO.renderer.setSize(wrap.clientWidth, wrap.clientHeight);
    }
    mountStudioModel(product, 0);
  });

  renderStudioDetails();
}

function closeProductStudio() {
  document.getElementById('productStudioModal').classList.add('hidden');
  document.body.style.overflow = '';
  STUDIO.active = false;
  HERO3D.paused = false;
}

function selectStudioFinish(idx) {
  const product = STORE.products.find(p => p.sku === STUDIO.sku);
  if (!product) return;
  STUDIO.finishIdx = idx;
  mountStudioModel(product, idx);
  renderStudioDetails();
}

function setCameraPreset(preset) {
  const presets = {
    hero:  { theta: 0.58, phi: 1.28, radius: 4.4 },
    side:  { theta: 1.57, phi: 1.48, radius: 4.3 },
    top:   { theta: 0.25, phi: 0.48, radius: 4.5 },
    macro: { theta: 0.32, phi: 1.38, radius: 2.95 }
  };
  const p = presets[preset] || presets.hero;
  STUDIO.targetTheta = p.theta;
  STUDIO.targetPhi = p.phi;
  STUDIO.targetRadius = p.radius;
}

function zoomStudio(delta) {
  STUDIO.targetRadius = Math.max(2.6, Math.min(7.0, STUDIO.targetRadius + delta));
}

function toggleAutoSpin() {
  STUDIO.autoSpin = !STUDIO.autoSpin;
  const btn = document.getElementById('spinBtn');
  btn.textContent = STUDIO.autoSpin ? 'Auto-Spin: ON' : 'Auto-Spin: OFF';
  btn.className = STUDIO.autoSpin
    ? 'px-3 h-8 rounded-full bg-brass text-obsidian font-mono text-[10px] font-bold'
    : 'px-3 h-8 rounded-full bg-obsidian/75 hairline text-alabaster font-mono text-[10px]';
}

function setStudioLight(mode) {
  const col = document.getElementById('studioLeftCol');
  col.classList.remove('stage-obsidian', 'stage-brass', 'stage-alabaster');
  col.classList.add('stage-' + mode);

  ['Obsidian', 'Brass', 'Alabaster'].forEach(m => {
    const b = document.getElementById('light' + m);
    const active = m.toLowerCase() === mode;
    b.className = active ? 'px-2.5 py-1 rounded-full bg-brass text-obsidian font-bold' : 'px-2.5 py-1 rounded-full text-alabaster/75 hover:text-alabaster';
  });

  if (STUDIO.keyLight && STUDIO.rimLight) {
    if (mode === 'brass') {
      STUDIO.keyLight.color.setHex(0xffe0ad);
      STUDIO.rimLight.color.setHex(0xd99b43);
      STUDIO.keyLight.intensity = 1.8;
    } else if (mode === 'alabaster') {
      STUDIO.keyLight.color.setHex(0xffffff);
      STUDIO.rimLight.color.setHex(0xc6a874);
      STUDIO.keyLight.intensity = 1.95;
    } else {
      STUDIO.keyLight.color.setHex(0xfff4e0);
      STUDIO.rimLight.color.setHex(0xc6a874);
      STUDIO.keyLight.intensity = 1.55;
    }
  }
}

function renderStudioDetails() {
  const product = STORE.products.find(p => p.sku === STUDIO.sku);
  if (!product) return;
  const finish = product.finishes[STUDIO.finishIdx] || product.finishes[0];
  const reg = DELIVERY_REGIONS[STORE.region] || DELIVERY_REGIONS.IN;
  const emiPerMonth = product.priceInr / STUDIO.emiMonths;

  document.getElementById('studioDetailsCol').innerHTML = `
    <div class="space-y-5">
      <div class="space-y-2 pr-8">
        <div class="flex flex-wrap items-center gap-2 font-mono text-[10px]">
          <span class="px-2.5 py-0.5 rounded-full bg-brass/15 text-brass uppercase tracking-wider">${product.category}</span>
          <span class="text-alabaster/50">${product.sku}</span>
          <span class="text-sage">★ ${product.rating.toFixed(1)} (${product.reviews})</span>
        </div>
        <h2 class="font-serif text-2xl sm:text-3xl text-alabaster leading-tight">${product.name}</h2>
        <p class="text-xs sm:text-sm text-alabaster/70 leading-relaxed">${product.tagline}</p>
      </div>

      <div class="p-4 rounded-2xl bg-[#18201D] hairline-brass space-y-3">
        <div class="flex items-end justify-between gap-2">
          <div>
            <div class="text-[11px] text-alabaster/55">${reg.flag} ${reg.name} (${Math.round(reg.taxRate * 100)}% ${reg.taxName} zone)</div>
            <div class="font-serif text-3xl font-semibold text-alabaster tabular-nums">${fmtMoney(product.priceInr * STUDIO.qty)}</div>
          </div>
          <span class="px-2.5 py-1 rounded-full text-[10px] font-mono ${product.stock <= 5 ? 'bg-terracotta/15 text-terracotta' : 'bg-sage/15 text-sage'}">
            ${product.stock > 0 ? `${product.stock} in stock` : 'Sold Out'}
          </span>
        </div>
        <div class="pt-2.5 border-t border-alabaster/10 flex flex-wrap items-center justify-between gap-2 text-xs">
          <span class="text-brass font-medium">0% EMI: <strong class="font-mono tabular-nums">${fmtMoney(emiPerMonth * STUDIO.qty)}/mo</strong></span>
          <div class="flex gap-1 font-mono text-[10px]">
            ${[3, 6, 12].map(m => `
              <button onclick="STUDIO.emiMonths=${m}; renderStudioDetails();" class="px-2.5 py-1 rounded-full ${STUDIO.emiMonths===m ? 'bg-brass text-obsidian font-bold' : 'bg-obsidian/80 text-alabaster/70'}">${m}m</button>
            `).join('')}
          </div>
        </div>
      </div>

      <div class="space-y-2">
        <div class="flex justify-between text-xs">
          <span class="text-alabaster/65">Finish (Updates 3D Live)</span>
          <span class="font-medium text-brass">${finish.name}</span>
        </div>
        <div class="flex flex-wrap gap-2">
          ${product.finishes.map((f, idx) => `
            <button onclick="selectStudioFinish(${idx})" class="flex items-center gap-2 px-3 py-2 rounded-xl text-xs transition ${idx===STUDIO.finishIdx ? 'bg-forestDeep hairline-brass text-alabaster font-semibold' : 'bg-obsidian/65 hairline text-alabaster/70 hover:text-alabaster'}">
              <span class="w-4 h-4 rounded-full border border-alabaster/40" style="background:${f.hex}"></span>
              <span>${f.name}</span>
            </button>
          `).join('')}
        </div>
      </div>

      <div class="grid grid-cols-2 gap-2 text-xs">
        ${product.specs.map(([k, v]) => `
          <div class="p-2.5 rounded-xl bg-obsidian/60 hairline">
            <div class="text-[10px] font-mono uppercase text-alabaster/45">${k}</div>
            <div class="text-alabaster font-medium mt-0.5">${v}</div>
          </div>
        `).join('')}
      </div>
    </div>

    <div class="pt-4 border-t border-alabaster/10 space-y-2.5">
      <div class="flex items-center gap-2.5">
        <div class="flex items-center rounded-sm hairline bg-obsidian/80">
          <button onclick="STUDIO.qty=Math.max(1, STUDIO.qty-1); renderStudioDetails();" class="w-10 h-11 text-alabaster hover:text-brass font-bold">−</button>
          <span class="w-8 text-center font-mono text-xs">${STUDIO.qty}</span>
          <button onclick="STUDIO.qty=Math.min(Math.max(1, ${product.stock}), STUDIO.qty+1); renderStudioDetails();" class="w-10 h-11 text-brass font-bold">+</button>
        </div>
        <button ${product.stock === 0 ? 'disabled' : ''} onclick="addToCart('${product.sku}', STUDIO.finishIdx, STUDIO.qty)" class="flex-1 h-11 rounded-sm bg-brass hover:bg-brassLight disabled:opacity-40 text-obsidian font-bold text-xs sm:text-sm tracking-wide shadow-lg transition active:scale-[0.98]">
          ${product.stock === 0 ? 'Out of Stock' : `Add to Bag • ${fmtMoney(product.priceInr * STUDIO.qty)}`}
        </button>
      </div>
      <div class="flex items-center justify-between text-[11px] text-alabaster/55 font-mono">
        <span>Dispatch Hub: ${reg.hub}</span>
        <span class="text-sage">2-Year Authentic Warranty</span>
      </div>
    </div>
  `;
}

/* =========================================================
   PRODUCT CARD ARTWORK + CATALOG RENDERER
========================================================= */
function getCardArtwork(product) {
  const hex = product.finishes[0].hex;
  if (product.modelType === 'headphones') {
    return `<svg class="card-artwork w-36 h-36" viewBox="0 0 140 140" fill="none">
      <ellipse cx="70" cy="118" rx="44" ry="8" fill="#000" fill-opacity="0.38"/>
      <path d="M30 82V66C30 43.9 47.9 26 70 26C92.1 26 110 43.9 110 66V82" stroke="#C6A874" stroke-width="7" stroke-linecap="round"/>
      <path d="M36 74V66C36 47.2 51.2 32 70 32C88.8 32 104 47.2 104 66V74" stroke="${hex}" stroke-width="5"/>
      <rect x="20" y="72" width="22" height="40" rx="11" fill="${hex}" stroke="#C6A874" stroke-width="2.2"/>
      <rect x="98" y="72" width="22" height="40" rx="11" fill="${hex}" stroke="#C6A874" stroke-width="2.2"/>
      <circle cx="31" cy="92" r="6" stroke="#F2EDE4" stroke-opacity="0.45" stroke-width="1.5"/>
      <circle cx="109" cy="92" r="6" stroke="#F2EDE4" stroke-opacity="0.45" stroke-width="1.5"/>
    </svg>`;
  }
  if (product.modelType === 'watch') {
    return `<svg class="card-artwork w-36 h-36" viewBox="0 0 140 140" fill="none">
      <ellipse cx="70" cy="122" rx="34" ry="7" fill="#000" fill-opacity="0.38"/>
      <rect x="54" y="14" width="32" height="26" rx="4" fill="#232625" stroke="#C6A874" stroke-width="1.5"/>
      <rect x="54" y="100" width="32" height="26" rx="4" fill="#232625" stroke="#C6A874" stroke-width="1.5"/>
      <circle cx="70" cy="70" r="36" fill="${hex}" stroke="#C6A874" stroke-width="5"/>
      <circle cx="70" cy="70" r="29" stroke="#F2EDE4" stroke-opacity="0.25" stroke-dasharray="2 7" stroke-width="2"/>
      <line x1="70" y1="70" x2="70" y2="47" stroke="#F2EDE4" stroke-width="2.8" stroke-linecap="round"/>
      <line x1="70" y1="70" x2="88" y2="76" stroke="#C6A874" stroke-width="2.4" stroke-linecap="round"/>
      <circle cx="70" cy="70" r="3.5" fill="#C6A874"/>
      <rect x="106" y="64" width="7" height="12" rx="2" fill="#C6A874"/>
    </svg>`;
  }
  if (product.modelType === 'fragrance') {
    return `<svg class="card-artwork w-36 h-36" viewBox="0 0 140 140" fill="none">
      <ellipse cx="70" cy="120" rx="38" ry="7" fill="#000" fill-opacity="0.38"/>
      <rect x="56" y="18" width="28" height="22" rx="3" fill="#C6A874"/>
      <rect x="63" y="40" width="14" height="8" fill="#9D7F4B"/>
      <rect x="38" y="48" width="64" height="68" rx="6" fill="${hex}" fill-opacity="0.88" stroke="#F2EDE4" stroke-opacity="0.65" stroke-width="2.2"/>
      <rect x="50" y="64" width="40" height="32" rx="2" fill="#F2EDE4" stroke="#C6A874" stroke-width="1.5"/>
      <line x1="57" y1="76" x2="83" y2="76" stroke="#111514" stroke-width="2"/>
      <line x1="61" y1="84" x2="79" y2="84" stroke="#9D7F4B" stroke-width="1.5"/>
    </svg>`;
  }
  if (product.modelType === 'dac') {
    return `<svg class="card-artwork w-36 h-36" viewBox="0 0 140 140" fill="none">
      <ellipse cx="70" cy="112" rx="52" ry="8" fill="#000" fill-opacity="0.4"/>
      <rect x="16" y="54" width="108" height="44" rx="5" fill="${hex}" stroke="#C6A874" stroke-width="2"/>
      <rect x="46" y="66" width="38" height="18" rx="2" fill="#0B0E0D" stroke="#C6A874" stroke-opacity="0.6"/>
      <line x1="52" y1="75" x2="76" y2="75" stroke="#C6A874" stroke-width="2.2"/>
      <circle cx="104" cy="76" r="11" fill="#C6A874" stroke="#111514" stroke-width="2"/>
      <circle cx="31" cy="76" r="5" stroke="#C6A874" stroke-width="2"/>
    </svg>`;
  }
  if (product.modelType === 'folio') {
    return `<svg class="card-artwork w-36 h-36" viewBox="0 0 140 140" fill="none">
      <ellipse cx="70" cy="116" rx="48" ry="8" fill="#000" fill-opacity="0.38"/>
      <rect x="24" y="34" width="92" height="72" rx="8" fill="${hex}" stroke="#C6A874" stroke-width="2.2"/>
      <rect x="24" y="34" width="14" height="72" rx="4" fill="#C6A874"/>
      <rect x="102" y="60" width="18" height="20" rx="3" fill="#C6A874"/>
      <rect x="46" y="48" width="50" height="44" rx="4" fill="#111514" fill-opacity="0.45"/>
    </svg>`;
  }
  return `<svg class="card-artwork w-36 h-36" viewBox="0 0 140 140" fill="none">
    <ellipse cx="70" cy="118" rx="52" ry="8" fill="#000" fill-opacity="0.42"/>
    <path d="M46 56V42C46 32.6 53.6 25 63 25H77C86.4 25 94 32.6 94 42V56" stroke="#C6A874" stroke-width="5"/>
    <rect x="18" y="54" width="104" height="56" rx="14" fill="${hex}" stroke="#F2EDE4" stroke-opacity="0.55" stroke-width="2"/>
    <line x1="44" y1="54" x2="44" y2="110" stroke="#C6A874" stroke-width="4"/>
    <line x1="96" y1="54" x2="96" y2="110" stroke="#C6A874" stroke-width="4"/>
    <rect x="40" y="70" width="8" height="10" rx="1.5" fill="#F2EDE4"/>
    <rect x="92" y="70" width="8" height="10" rx="1.5" fill="#F2EDE4"/>
  </svg>`;
}

function renderCatalogGrid() {
  const cats = ['All', 'Electronics', 'Watches', 'Fragrances', 'Home & Carry'];
  document.getElementById('catalogFilterBar').innerHTML = cats.map(c => `
    <button onclick="STORE.category='${c}'; renderCatalogGrid();" class="px-3.5 py-2 rounded-full text-xs transition ${STORE.category===c ? 'bg-brass text-obsidian font-bold' : 'bg-slateCard hairline text-alabaster/75 hover:border-brass'}">${c}</button>
  `).join('');

  let list = STORE.products.filter(p => STORE.category === 'All' || p.category === STORE.category);
  const sort = document.getElementById('catalogSort').value;
  if (sort === 'price-asc') list = [...list].sort((a, b) => a.priceInr - b.priceInr);
  if (sort === 'price-desc') list = [...list].sort((a, b) => b.priceInr - a.priceInr);

  document.getElementById('catalogGrid').innerHTML = list.map(p => `
    <article onclick="openProductStudio('${p.sku}')" class="product-card rounded-2xl p-4 sm:p-5 flex flex-col justify-between cursor-pointer group">
      <div>
        <div class="flex items-center justify-between gap-2 mb-3">
          <span class="px-2.5 py-0.5 rounded-full bg-obsidian/80 hairline font-mono text-[9.5px] text-brass uppercase tracking-wider">${p.badge}</span>
          <span class="px-2 py-0.5 rounded-full bg-forestDeep hairline-brass font-mono text-[9.5px] text-alabaster flex items-center gap-1">
            <span class="w-1.5 h-1.5 rounded-full bg-brass"></span> 3D
          </span>
        </div>

        <div class="h-44 rounded-xl bg-gradient-to-b from-[#1B2421] to-[#111614] hairline flex items-center justify-center relative overflow-hidden mb-4">
          ${getCardArtwork(p)}
          <div class="absolute bottom-2.5 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300 px-3 py-1 rounded-full bg-brass text-obsidian font-mono text-[10px] font-bold shadow-lg whitespace-nowrap">
            Open 360° 3D View →
          </div>
        </div>

        <div class="text-[10.5px] font-mono text-alabaster/50">${p.category} • ★ ${p.rating.toFixed(1)}</div>
        <h3 class="font-serif text-xl text-alabaster group-hover:text-brass transition mt-1 leading-snug">${p.name}</h3>
      </div>

      <div class="pt-4 mt-4 border-t border-alabaster/10 flex items-end justify-between gap-2">
        <div>
          <div class="font-serif text-xl font-semibold text-alabaster tabular-nums">${fmtMoney(p.priceInr)}</div>
          <div class="text-[10.5px] font-mono text-brass">0% EMI from ${fmtMoney(p.priceInr / 12)}/mo</div>
        </div>
        <button onclick="event.stopPropagation(); addToCart('${p.sku}', 0, 1);" class="px-3.5 py-2 rounded-sm hairline-brass hover:bg-brass hover:text-obsidian text-xs font-semibold text-alabaster transition">
          + Bag
        </button>
      </div>
    </article>
  `).join('');

  bindSpotlight();
}

function bindSpotlight() {
  document.querySelectorAll('.product-card').forEach(card => {
    card.onmousemove = e => {
      const r = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${e.clientX - r.left}px`);
      card.style.setProperty('--my', `${e.clientY - r.top}px`);
    };
  });
}

/* =========================================================
   EMI SECTION CALCULATOR
========================================================= */
function renderEmiPlans(val) {
  const amount = Number(val) || 48500;
  document.getElementById('emiSliderVal').textContent = fmtMoney(amount);
  document.getElementById('emiPlansGrid').innerHTML = [
    { m: 3, tag: 'Quick Split' },
    { m: 6, tag: 'Most Popular' },
    { m: 12, tag: 'Lowest Monthly' }
  ].map(p => `
    <div class="p-4 rounded-xl bg-obsidian/80 ${p.m===6?'hairline-brass':'hairline'} space-y-1">
      <div class="flex justify-between font-mono text-[10px]">
        <span class="text-brass">${p.m} MONTHS</span>
        <span class="text-alabaster/50">${p.tag}</span>
      </div>
      <div class="font-serif text-2xl text-alabaster font-semibold tabular-nums">${fmtMoney(amount / p.m)}<span class="text-xs font-sans text-alabaster/55">/mo</span></div>
      <div class="text-[10.5px] text-sage font-mono">0% Interest • Total ${fmtMoney(amount)}</div>
    </div>
  `).join('');
}

/* =========================================================
   DELIVERY REGION & CURRENCY LOCALIZATION MODAL
========================================================= */
function openRegionModal() {
  const box = document.getElementById('regionListBox');
  box.innerHTML = Object.values(DELIVERY_REGIONS).map(reg => {
    const active = STORE.region === reg.code;
    return `
      <button onclick="selectDeliveryRegion('${reg.code}')" class="w-full p-3.5 rounded-2xl flex items-center justify-between text-left transition ${active ? 'bg-forestDeep hairline-brass' : 'bg-obsidian/70 hairline hover:border-brass'}">
        <div class="flex items-center gap-3">
          <span class="text-2xl">${reg.flag}</span>
          <div>
            <div class="font-semibold text-alabaster">${reg.name}</div>
            <div class="text-[11px] font-mono text-alabaster/55">Hub: ${reg.hub} • ${Math.round(reg.taxRate * 100 * 10) / 10}% ${reg.taxName}</div>
          </div>
        </div>
        <span class="px-2.5 py-1 rounded-full font-mono text-[10px] font-bold ${active ? 'bg-brass text-obsidian' : 'bg-slateCard text-brass hairline'}">${CURRENCIES[reg.currency].label}</span>
      </button>
    `;
  }).join('');
  document.getElementById('regionModal').classList.remove('hidden');
}

function closeRegionModal() {
  document.getElementById('regionModal').classList.add('hidden');
}

function selectDeliveryRegion(code) {
  const reg = DELIVERY_REGIONS[code];
  if (!reg) return;
  STORE.region = code;
  STORE.currency = reg.currency;
  applyStorePreferences();
  syncPreferenceToAdmin({ currency: STORE.currency });
  renderCatalogGrid();
  renderEmiPlans(document.getElementById('emiRange').value);
  if (STUDIO.active) renderStudioDetails();
  renderCartDrawer();
  closeRegionModal();
  showToast(`Delivery set to ${reg.flag} ${reg.name} (${CURRENCIES[reg.currency].label})`);
}

/* =========================================================
   CART DRAWER & PROMO CALCULATOR
========================================================= */
function updateCartCounts() {
  const totalQty = STORE.cart.reduce((s, c) => s + c.qty, 0);
  document.getElementById('cartCountNav').textContent = totalQty;
  document.getElementById('cartCountDrawer').textContent = totalQty;
}

function addToCart(sku, finishIdx = 0, qty = 1) {
  const product = STORE.products.find(p => p.sku === sku);
  if (!product) return;
  const existing = STORE.cart.find(c => c.sku === sku && c.finishIdx === finishIdx);
  if (existing) existing.qty += qty;
  else STORE.cart.push({ sku, finishIdx, qty });
  updateCartCounts();
  renderCartDrawer();
  showToast(`Added ${product.name} to Bag`);
}

function changeCartQty(idx, delta) {
  STORE.cart[idx].qty += delta;
  if (STORE.cart[idx].qty <= 0) STORE.cart.splice(idx, 1);
  updateCartCounts();
  renderCartDrawer();
}

function openCartDrawer() {
  renderCartDrawer();
  document.getElementById('cartDrawerModal').classList.remove('hidden');
}
function closeCartDrawer() {
  document.getElementById('cartDrawerModal').classList.add('hidden');
}

function applyPromoCode(e) {
  e.preventDefault();
  const code = document.getElementById('cartPromoInput').value.trim().toUpperCase();
  if (code === 'ABSVIP15') {
    STORE.promoDiscount = 0.15;
    STORE.promoCode = code;
    showToast('ABSVIP15 applied: 15% Atelier discount');
  } else if (code === 'ZEROCOST0') {
    STORE.promoDiscount = 0.05;
    STORE.promoCode = code;
    showToast('ZEROCOST0 applied: 5% instant subvention bonus');
  } else {
    showToast('Try ABSVIP15 or ZEROCOST0');
  }
  renderCartDrawer();
}

function computeCartBreakdown() {
  const reg = DELIVERY_REGIONS[STORE.region] || DELIVERY_REGIONS.IN;
  const subtotal = STORE.cart.reduce((s, c) => {
    const p = STORE.products.find(x => x.sku === c.sku);
    return s + (p ? p.priceInr * c.qty : 0);
  }, 0);
  const disc = Math.round(subtotal * STORE.promoDiscount);
  const net = Math.max(0, subtotal - disc);
  const shipping = net >= reg.shippingThresholdInr || net === 0 ? 0 : reg.shippingInr;
  const tax = Math.round(net * reg.taxRate);
  const grand = net + shipping + tax;
  return { reg, subtotal, disc, shipping, tax, grand };
}

function renderCartDrawer() {
  const list = document.getElementById('cartItemsList');
  const totals = document.getElementById('cartTotalsBox');
  if (!STORE.cart.length) {
    list.innerHTML = `<div class="py-16 text-center text-sm text-alabaster/55">Your bag is empty. Explore the 3D showroom to add curated pieces.</div>`;
    totals.innerHTML = '';
    return;
  }

  list.innerHTML = STORE.cart.map((c, idx) => {
    const p = STORE.products.find(x => x.sku === c.sku);
    if (!p) return '';
    const fin = p.finishes[c.finishIdx] || p.finishes[0];
    return `
      <div class="p-3.5 rounded-2xl bg-slateCard hairline flex items-center justify-between gap-3">
        <div class="min-w-0">
          <button onclick="closeCartDrawer(); openProductStudio('${p.sku}')" class="font-serif text-base text-alabaster hover:text-brass text-left truncate block">${p.name}</button>
          <div class="text-[11px] text-alabaster/55">${fin.name} • <span class="font-mono text-brass">${fmtMoney(p.priceInr)}</span></div>
        </div>
        <div class="flex items-center gap-1.5 shrink-0">
          <button onclick="changeCartQty(${idx}, -1)" class="w-7 h-7 rounded-lg bg-obsidian hairline text-alabaster font-bold">−</button>
          <span class="w-5 text-center font-mono text-xs">${c.qty}</span>
          <button onclick="changeCartQty(${idx}, 1)" class="w-7 h-7 rounded-lg bg-obsidian hairline text-brass font-bold">+</button>
        </div>
      </div>
    `;
  }).join('');

  const { reg, subtotal, disc, shipping, tax, grand } = computeCartBreakdown();
  totals.innerHTML = `
    <div class="flex justify-between"><span>Subtotal (${reg.flag} ${reg.name})</span><span class="font-mono tabular-nums">${fmtMoney(subtotal)}</span></div>
    ${disc > 0 ? `<div class="flex justify-between text-sage"><span>Promo (${STORE.promoCode})</span><span class="font-mono">−${fmtMoney(disc)}</span></div>` : ''}
    <div class="flex justify-between"><span>Estimated ${reg.taxName} (${Math.round(reg.taxRate * 100 * 10) / 10}%)</span><span class="font-mono tabular-nums">${fmtMoney(tax)}</span></div>
    <div class="flex justify-between"><span>Global DDP Express (${reg.hub})</span><span class="font-mono text-sage">${shipping === 0 ? 'FREE' : fmtMoney(shipping)}</span></div>
    <div class="flex justify-between text-sm text-alabaster font-semibold pt-2 border-t border-alabaster/10">
      <span>Total (or ${fmtMoney(grand / 6)}/mo 0% EMI)</span>
      <span class="font-mono text-brass tabular-nums">${fmtMoney(grand)}</span>
    </div>
  `;
}

/* =========================================================
   VERIFIED CHECKOUT ENGINE (LUHN, BIN, EMI & 3DS2)
========================================================= */
function luhnCheck(numStr) {
  const digits = numStr.replace(/\D/g, '');
  if (digits.length < 13 || digits.length > 19) return false;
  let sum = 0, alt = false;
  for (let i = digits.length - 1; i >= 0; i--) {
    let n = parseInt(digits[i], 10);
    if (alt) {
      n *= 2;
      if (n > 9) n -= 9;
    }
    sum += n;
    alt = !alt;
  }
  return sum % 10 === 0;
}

function detectBinProfile(cardNum) {
  const d = cardNum.replace(/\D/g, '');
  if (!d) return null;
  if (d.startsWith('4111') || d.startsWith('4532')) return { network: 'Visa Infinite', bank: 'HDFC / Chase Global', emiEligible: true, zeroCostMax: 12 };
  if (d.startsWith('4')) return { network: 'Visa', bank: 'Verified Issuing Bank', emiEligible: true, zeroCostMax: 9 };
  if (d.startsWith('5')) return { network: 'Mastercard World', bank: 'ICICI / Axis Partner', emiEligible: true, zeroCostMax: 12 };
  if (d.startsWith('34') || d.startsWith('37')) return { network: 'American Express', bank: 'Amex Global Platinum', emiEligible: true, zeroCostMax: 6 };
  if (d.startsWith('6')) return { network: 'RuPay Select', bank: 'NPCI Verified Credit', emiEligible: true, zeroCostMax: 6 };
  return { network: 'Standard Card', bank: 'International Issuer', emiEligible: false, zeroCostMax: 0 };
}

function openCheckoutModal() {
  if (!STORE.cart.length) {
    showToast('Your shopping bag is empty.');
    return;
  }
  closeCartDrawer();
  STORE.checkout.challengePending = false;
  renderCheckoutBody();
  document.getElementById('checkoutModal').classList.remove('hidden');
}

function closeCheckoutModal() {
  document.getElementById('checkoutModal').classList.add('hidden');
}

function updateCardField(val) {
  STORE.checkout.cardNumber = val.replace(/\D/g, '').slice(0, 16);
  STORE.checkout.binMeta = detectBinProfile(STORE.checkout.cardNumber);
  const badge = document.getElementById('binStatusBadge');
  if (badge) {
    const luhnOk = STORE.checkout.cardNumber.length >= 13 && luhnCheck(STORE.checkout.cardNumber);
    if (!STORE.checkout.binMeta) {
      badge.textContent = 'Enter card number for BIN & 0% EMI check (e.g. 4111 1111 1111 1111)';
      badge.className = 'text-[10.5px] font-mono text-alabaster/55';
    } else {
      badge.textContent = `${STORE.checkout.binMeta.network} • ${STORE.checkout.binMeta.bank} • Luhn: ${luhnOk ? 'VALID ✓' : 'CHECKING...'}`;
      badge.className = `text-[10.5px] font-mono ${luhnOk ? 'text-sage' : 'text-brass'}`;
    }
  }
}

function renderCheckoutBody() {
  const { reg, subtotal, disc, shipping, tax, grand } = computeCartBreakdown();
  const c = STORE.checkout;
  const apr = c.emiMonths <= 9 ? 0 : 0.12;
  const monthly = Math.round((grand * (1 + apr * (c.emiMonths / 12))) / c.emiMonths);

  document.getElementById('checkoutBody').innerHTML = `
    <div class="p-3.5 rounded-2xl bg-forestDeep hairline-brass flex flex-wrap items-center justify-between gap-2">
      <div>
        <div class="text-[10.5px] font-mono text-brass uppercase">${reg.flag} Shipping to ${reg.name} (${reg.hub})</div>
        <div class="text-xs text-alabaster/80 mt-0.5">${STORE.auth.user ? `Verified Buyer: ${STORE.auth.user.identifier}` : 'Guest Checkout (2FA / 3DS2 Protected)'}</div>
      </div>
      <div class="text-right">
        <div class="text-[10px] text-alabaster/55">Payable (${reg.taxName} incl.)</div>
        <div class="font-serif text-xl font-bold text-alabaster tabular-nums">${fmtMoney(grand)}</div>
      </div>
    </div>

    <div class="grid grid-cols-3 gap-2 font-mono text-[10.5px]">
      ${[
        ['card_emi', 'Card & 0% EMI'],
        ['upi', 'UPI Instant'],
        ['wallet_bnpl', 'BNPL / Wallets']
      ].map(([id, label]) => `
        <button onclick="STORE.checkout.rail='${id}'; STORE.checkout.challengePending=false; renderCheckoutBody();" class="py-2.5 px-2 rounded-xl transition ${c.rail===id ? 'bg-brass text-obsidian font-bold' : 'bg-obsidian/70 hairline text-alabaster/75'}">${label}</button>
      `).join('')}
    </div>

    ${c.rail === 'card_emi' ? `
      <div class="space-y-3 p-4 rounded-2xl bg-obsidian/70 hairline">
        <div>
          <label class="block text-alabaster/70 mb-1">Card Number (Luhn + BIN Verified)</label>
          <input id="chkCardNum" value="${c.cardNumber}" oninput="updateCardField(this.value)" placeholder="4111 1111 1111 1111" class="w-full px-3.5 py-2.5 rounded-xl store-input font-mono text-xs" />
          <div id="binStatusBadge" class="text-[10.5px] font-mono text-alabaster/55 mt-1">Try Visa test BIN 4111111111111111 for instant 0% EMI verification</div>
        </div>
        <div class="grid grid-cols-3 gap-2.5">
          <div>
            <label class="block text-alabaster/70 mb-1">Expiry (MM/YY)</label>
            <input id="chkExpiry" value="${c.expiry}" oninput="STORE.checkout.expiry=this.value" placeholder="12/28" class="w-full px-3 py-2 rounded-xl store-input font-mono text-xs" />
          </div>
          <div>
            <label class="block text-alabaster/70 mb-1">CVV / CVC</label>
            <input id="chkCvv" type="password" maxlength="4" value="${c.cvv}" oninput="STORE.checkout.cvv=this.value" placeholder="842" class="w-full px-3 py-2 rounded-xl store-input font-mono text-xs" />
          </div>
          <div>
            <label class="block text-alabaster/70 mb-1">EMI Tenure</label>
            <select onchange="STORE.checkout.emiMonths=Number(this.value); renderCheckoutBody();" class="w-full px-2.5 py-2 rounded-xl store-input font-mono text-xs">
              ${[3, 6, 9, 12].map(m => `<option value="${m}" ${c.emiMonths===m?'selected':''}>${m}m ${m<=9?'(0% APR)':'(12% Bank)'}</option>`).join('')}
            </select>
          </div>
        </div>
        <div class="p-3 rounded-xl bg-forestDeep/70 border border-brass/25 flex items-center justify-between">
          <span class="text-alabaster/80">Verified Installment Schedule (${c.emiMonths}m):</span>
          <span class="font-mono font-bold text-brass tabular-nums">${fmtMoney(monthly)}/mo</span>
        </div>
      </div>
    ` : c.rail === 'upi' ? `
      <div class="p-4 rounded-2xl bg-obsidian/70 hairline space-y-2.5">
        <label class="block text-alabaster/70">UPI Virtual Payment Address (VPA)</label>
        <input id="chkUpi" value="${c.upiId}" oninput="STORE.checkout.upiId=this.value" placeholder="name@okhdfcbank" class="w-full px-3.5 py-2.5 rounded-xl store-input font-mono text-xs" />
        <div class="text-[11px] text-sage font-mono">● Instant NPCI collect verification ready</div>
      </div>
    ` : `
      <div class="p-4 rounded-2xl bg-obsidian/70 hairline space-y-2 text-alabaster/80">
        <div class="font-semibold text-brass">Express BNPL &amp; Tokenized Wallets</div>
        <p class="text-[11px] text-alabaster/65">Apple Pay, Google Pay, PayPal, and 4x Pay-in-4 biometric checkout verified via tokenization.</p>
      </div>
    `}

    ${c.challengePending ? `
      <div class="p-4 rounded-2xl bg-forestDeep hairline-brass space-y-2.5">
        <div class="font-mono text-[10.5px] text-brass uppercase font-bold">3DS2 Bank Challenge Required</div>
        <p class="text-[11px] text-alabaster/75">Enter the 6-digit 3DS2 verification code to authorize payment (Demo code: <strong class="font-mono text-brass">482910</strong>).</p>
        <input id="chk3dsCode" placeholder="482910" maxlength="6" class="w-full px-3.5 py-2.5 rounded-xl store-input font-mono text-sm tracking-[0.25em] text-center" />
      </div>
    ` : ''}

    <div class="flex items-center justify-between pt-2 gap-3">
      <div class="text-[10.5px] text-alabaster/55">Subtotal ${fmtMoney(subtotal)} • Tax ${fmtMoney(tax)} • Ship ${shipping===0?'FREE':fmtMoney(shipping)}</div>
      <button onclick="submitVerifiedCheckout()" class="px-6 py-3 rounded-sm bg-brass hover:bg-brassLight text-obsidian font-bold text-xs tracking-wide shrink-0">
        ${c.challengePending ? 'Verify 3DS2 & Confirm Order' : 'Verify & Authorize Payment →'}
      </button>
    </div>
  `;
}

function submitVerifiedCheckout() {
  const c = STORE.checkout;
  const { reg, grand } = computeCartBreakdown();

  if (c.rail === 'card_emi') {
    if (!luhnCheck(c.cardNumber)) {
      showToast('Card failed Luhn checksum verification.');
      return;
    }
    const expMatch = /^(\d{2})\/(\d{2})$/.exec((c.expiry || '').trim());
    if (!expMatch || Number(expMatch[1]) < 1 || Number(expMatch[1]) > 12 || Number(expMatch[2]) < 26) {
      showToast('Enter a valid future expiry (MM/YY, e.g. 12/28).');
      return;
    }
    if (!/^\d{3,4}$/.test((c.cvv || '').trim())) {
      showToast('Enter a valid 3 or 4-digit CVV.');
      return;
    }
  } else if (c.rail === 'upi') {
    if (!/^[a-zA-Z0-9.\-_]{2,}@[a-zA-Z]{2,}$/.test((c.upiId || '').trim())) {
      showToast('Enter a valid UPI VPA (e.g. abscode@okhdfcbank).');
      return;
    }
  }

  if (!c.challengePending) {
    c.challengePending = true;
    renderCheckoutBody();
    showToast('3DS2 verification prompt triggered — enter 482910');
    return;
  }

  const code = (document.getElementById('chk3dsCode')?.value || '').trim();
  if (code !== '482910') {
    showToast('Invalid 3DS2 challenge code (use 482910).');
    return;
  }

  const orderId = 'ORD-' + Math.floor(9850 + Math.random() * 140);
  const railLabel = c.rail === 'card_emi' ? (c.emiMonths <= 9 ? '0% EMI' : '3DS2') : c.rail === 'upi' ? 'UPI' : 'BNPL';

  try {
    const raw = localStorage.getItem(SHARED_STORAGE_KEY);
    if (raw) {
      const adminState = JSON.parse(raw);
      STORE.cart.forEach(item => {
        const skuObj = adminState.catalog?.find(x => x.sku === item.sku);
        if (skuObj) skuObj.stock = Math.max(0, skuObj.stock - item.qty);
        const localProd = STORE.products.find(x => x.sku === item.sku);
        if (localProd) localProd.stock = Math.max(0, localProd.stock - item.qty);
      });
      adminState.orders?.unshift({
        id: orderId,
        customer: STORE.auth.user ? STORE.auth.user.identifier : 'Verified Buyer',
        region: `${reg.name} (${CURRENCIES[STORE.currency].label.split(' ')[0]})`,
        flag: reg.flag,
        amountInr: grand,
        rail: railLabel,
        status: 'Paid • Verified',
        hub: reg.hub.split(' ')[0],
        time: 'Just now'
      });
      localStorage.setItem(SHARED_STORAGE_KEY, JSON.stringify(adminState));
    }
  } catch {}

  STORE.cart = [];
  STORE.promoDiscount = 0;
  STORE.promoCode = '';
  c.challengePending = false;
  updateCartCounts();
  renderCatalogGrid();
  closeCheckoutModal();
  showToast(`Order ${orderId} Verified & Paid (${fmtMoney(grand)}) • Synced to Admin`);
}

/* =========================================================
   MULTI-METHOD CREDENTIAL AUTH & 2FA MODAL
========================================================= */
function openAccountModal() {
  renderAccountModal();
  document.getElementById('accountModal').classList.remove('hidden');
}

function closeAccountModal() {
  document.getElementById('accountModal').classList.add('hidden');
}

function renderAccountModal() {
  const body = document.getElementById('accountBody');
  const badge = document.getElementById('accountBadgeText');

  if (STORE.auth.user) {
    if (badge) badge.textContent = '2FA ✓';
    body.innerHTML = `
      <div class="p-4 rounded-2xl bg-forestDeep hairline-brass space-y-1.5">
        <div class="flex items-center justify-between">
          <span class="font-semibold text-alabaster">${STORE.auth.user.name}</span>
          <span class="px-2 py-0.5 rounded-full bg-sage/20 text-sage font-mono text-[10px]">2FA VERIFIED</span>
        </div>
        <div class="text-alabaster/70 font-mono text-[11px]">${STORE.auth.user.method} • ${STORE.auth.user.identifier}</div>
      </div>
      <button onclick="STORE.auth.user=null; if(document.getElementById('accountBadgeText')) document.getElementById('accountBadgeText').textContent='Sign In'; renderAccountModal(); showToast('Signed out safely');" class="w-full py-2.5 rounded-xl hairline hover:border-terracotta text-terracotta font-semibold">
        Sign Out
      </button>
    `;
    return;
  }

  const tabs = [
    ['phone', 'Phone OTP'],
    ['email_otp', 'Email OTP'],
    ['password', 'Email + 2FA'],
    ['oauth', 'OAuth 2FA']
  ];

  body.innerHTML = `
    <div class="grid grid-cols-4 gap-1 p-1 rounded-xl bg-obsidian/80 hairline font-mono text-[10px]">
      ${tabs.map(([id, label]) => `
        <button onclick="STORE.auth.tab='${id}'; STORE.auth.otpPending=false; renderAccountModal();" class="py-2 rounded-lg transition ${STORE.auth.tab===id ? 'bg-brass text-obsidian font-bold' : 'text-alabaster/70 hover:text-alabaster'}">${label}</button>
      `).join('')}
    </div>

    ${STORE.auth.tab === 'phone' ? `
      <div class="space-y-3">
        <label class="block text-alabaster/70">Mobile Number (E.164)</label>
        <input id="authPhone" placeholder="+91 9876543210" class="w-full px-3.5 py-2.5 rounded-xl store-input font-mono text-xs" />
        ${STORE.auth.otpPending ? `<input id="authOtpVal" placeholder="Enter 6-digit SMS OTP (123456)" maxlength="6" class="w-full px-3.5 py-2.5 rounded-xl store-input font-mono text-center tracking-[0.25em]" />` : ''}
        <button onclick="handleAuthSubmit('phone')" class="w-full py-3 rounded-xl bg-brass text-obsidian font-bold">${STORE.auth.otpPending ? 'Verify SMS OTP' : 'Send SMS Verification OTP'}</button>
      </div>
    ` : STORE.auth.tab === 'email_otp' ? `
      <div class="space-y-3">
        <label class="block text-alabaster/70">Email Address</label>
        <input id="authEmailOtp" type="email" placeholder="collector@abscode.store" class="w-full px-3.5 py-2.5 rounded-xl store-input text-xs" />
        ${STORE.auth.otpPending ? `<input id="authOtpVal" placeholder="Enter 6-digit Email OTP (123456)" maxlength="6" class="w-full px-3.5 py-2.5 rounded-xl store-input font-mono text-center tracking-[0.25em]" />` : ''}
        <button onclick="handleAuthSubmit('email_otp')" class="w-full py-3 rounded-xl bg-brass text-obsidian font-bold">${STORE.auth.otpPending ? 'Verify Email OTP' : 'Send Email OTP Code'}</button>
      </div>
    ` : STORE.auth.tab === 'password' ? `
      <div class="space-y-3">
        <input id="authEmailPass" type="email" placeholder="Email Address" class="w-full px-3.5 py-2.5 rounded-xl store-input text-xs" />
        <input id="authPassword" type="password" placeholder="Password (min 8 chars)" class="w-full px-3.5 py-2.5 rounded-xl store-input text-xs" />
        ${STORE.auth.otpPending ? `<input id="authOtpVal" placeholder="Step-2 2FA Code (123456)" maxlength="6" class="w-full px-3.5 py-2.5 rounded-xl store-input font-mono text-center tracking-[0.25em]" />` : ''}
        <button onclick="handleAuthSubmit('password')" class="w-full py-3 rounded-xl bg-brass text-obsidian font-bold">${STORE.auth.otpPending ? 'Complete 2FA Verification' : 'Verify Credentials & Send 2FA'}</button>
      </div>
    ` : `
      <div class="space-y-2.5">
        <div class="text-alabaster/65">Choose OAuth provider (triggers mandatory 2-step verification):</div>
        ${['Google OAuth + 2FA', 'Apple ID + 2FA', 'Facebook Login + 2FA'].map(prov => `
          <button onclick="handleOAuth2FA('${prov}')" class="w-full py-2.5 px-4 rounded-xl bg-obsidian/80 hairline hover:border-brass flex items-center justify-between text-alabaster font-medium">
            <span>${prov}</span><span class="text-brass font-mono text-[10px]">VERIFY →</span>
          </button>
        `).join('')}
        ${STORE.auth.otpPending ? `
          <div class="pt-2 space-y-2">
            <input id="authOtpVal" placeholder="Confirm 2FA Token (123456)" maxlength="6" class="w-full px-3.5 py-2.5 rounded-xl store-input font-mono text-center tracking-[0.25em]" />
            <button onclick="completeOAuth2FA()" class="w-full py-2.5 rounded-xl bg-brass text-obsidian font-bold">Verify OAuth 2FA Token</button>
          </div>
        ` : ''}
      </div>
    `}
  `;
}

function handleAuthSubmit(mode) {
  if (mode === 'phone') {
    const val = (document.getElementById('authPhone')?.value || '').trim();
    if (!/^\+?[1-9]\d{7,14}$/.test(val.replace(/[\s-]/g, ''))) {
      showToast('Enter a valid E.164 phone number (e.g. +919876543210).');
      return;
    }
    if (!STORE.auth.otpPending) {
      STORE.auth.otpPending = val;
      renderAccountModal();
      showToast('SMS OTP sent — use demo code 123456');
      return;
    }
    const otp = (document.getElementById('authOtpVal')?.value || '').trim();
    if (otp !== '123456') { showToast('Invalid OTP (use 123456)'); return; }
    STORE.auth.user = { name: 'Verified Mobile Buyer', method: 'Phone OTP', identifier: STORE.auth.otpPending, verified2FA: true };
  } else if (mode === 'email_otp') {
    const val = (document.getElementById('authEmailOtp')?.value || '').trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) {
      showToast('Enter a valid email address.');
      return;
    }
    if (!STORE.auth.otpPending) {
      STORE.auth.otpPending = val;
      renderAccountModal();
      showToast('Email OTP dispatched — use demo code 123456');
      return;
    }
    const otp = (document.getElementById('authOtpVal')?.value || '').trim();
    if (otp !== '123456') { showToast('Invalid OTP (use 123456)'); return; }
    STORE.auth.user = { name: 'Verified Email Buyer', method: 'Email OTP', identifier: STORE.auth.otpPending, verified2FA: true };
  } else if (mode === 'password') {
    const em = (document.getElementById('authEmailPass')?.value || '').trim();
    const pw = (document.getElementById('authPassword')?.value || '').trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em) || pw.length < 8) {
      showToast('Valid email and password (8+ chars) required.');
      return;
    }
    if (!STORE.auth.otpPending) {
      STORE.auth.otpPending = em;
      renderAccountModal();
      showToast('Password verified — complete Step-2 2FA (use 123456)');
      return;
    }
    const otp = (document.getElementById('authOtpVal')?.value || '').trim();
    if (otp !== '123456') { showToast('Invalid 2FA token (use 123456)'); return; }
    STORE.auth.user = { name: 'Verified Account', method: 'Password + 2FA', identifier: STORE.auth.otpPending, verified2FA: true };
  }

  STORE.auth.otpPending = false;
  renderAccountModal();
  showToast('Credentials & 2FA verified!');
}

function handleOAuth2FA(provider) {
  STORE.auth.otpPending = provider;
  renderAccountModal();
  showToast(`${provider}: confirm 2FA code 123456`);
}

function completeOAuth2FA() {
  const otp = (document.getElementById('authOtpVal')?.value || '').trim();
  if (otp !== '123456') { showToast('Invalid 2FA token (use 123456)'); return; }
  STORE.auth.user = { name: 'OAuth Verified Member', method: STORE.auth.otpPending || 'OAuth + 2FA', identifier: 'oauth-session@abscode.store', verified2FA: true };
  STORE.auth.otpPending = false;
  renderAccountModal();
  showToast('OAuth + 2FA verified!');
}

/* =========================================================
   NAVIGATION, SEARCH & SCROLL REVEAL
========================================================= */
function filterAndScroll(cat) {
  STORE.category = cat;
  renderCatalogGrid();
  scrollToSection('catalogSection');
}

function scrollToSection(id) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function toggleMobileNav() {
  document.getElementById('mobileNavPanel').classList.toggle('hidden');
}

function openSearchModal() {
  document.getElementById('searchModal').classList.remove('hidden');
  const inp = document.getElementById('searchInput');
  inp.value = '';
  renderSearchResults('');
  setTimeout(() => inp.focus(), 40);
}
function closeSearchModal() { document.getElementById('searchModal').classList.add('hidden'); }
function renderSearchResults(q) {
  const ql = q.trim().toLowerCase();
  const hits = STORE.products.filter(p => !ql || p.name.toLowerCase().includes(ql) || p.category.toLowerCase().includes(ql) || p.sku.toLowerCase().includes(ql));
  document.getElementById('searchResults').innerHTML = hits.map(p => `
    <button onclick="closeSearchModal(); openProductStudio('${p.sku}')" class="w-full text-left px-3.5 py-2.5 rounded-xl hover:bg-brass/15 flex items-center justify-between gap-3 transition">
      <div>
        <div class="text-sm font-medium text-alabaster">${p.name}</div>
        <div class="text-[11px] font-mono text-alabaster/50">${p.category} • ${p.sku}</div>
      </div>
      <div class="text-right">
        <div class="font-mono text-xs text-brass font-semibold">${fmtMoney(p.priceInr)}</div>
        <div class="text-[10px] text-sage">Open 3D →</div>
      </div>
    </button>
  `).join('') || `<div class="p-4 text-center text-xs text-alabaster/50">No pieces found for "${q}"</div>`;
}

function initScrollReveals() {
  const obs = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) entry.target.classList.add('in-view');
    });
  }, { threshold: 0.12 });
  document.querySelectorAll('.scroll-reveal').forEach(el => obs.observe(el));
}

window.addEventListener('storage', e => {
  if (e.key === SHARED_STORAGE_KEY) {
    hydrateFromSharedAdmin();
    applyStorePreferences();
    renderCatalogGrid();
    renderEmiPlans(document.getElementById('emiRange')?.value || 48500);
    if (STUDIO.active) renderStudioDetails();
    renderCartDrawer();
  }
});

window.addEventListener('keydown', e => {
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault();
    openSearchModal();
  } else if (e.key === 'Escape') {
    closeProductStudio();
    closeRegionModal();
    closeCheckoutModal();
    closeCartDrawer();
    closeSearchModal();
    closeAccountModal();
  }
});

async function syncCatalogFromBackend() {
  const apiUrl = (window.ABSCODE_API_URL || 'http://localhost:8000/api');
  try {
    const res = await fetch(`${apiUrl}/catalog?region=${STORE.region}`, {
      signal: AbortSignal.timeout ? AbortSignal.timeout(1200) : undefined
    });
    if (!res.ok) return;
    const rows = await res.json();
    if (!Array.isArray(rows) || !rows.length) return;
    rows.forEach(remote => {
      const local = STORE.products.find(p => p.sku === remote.sku);
      if (local) {
        local.stock = remote.stock;
        local.priceInr = remote.price_inr;
      } else if (remote.is_active) {
        STORE.products.unshift({
          sku: remote.sku,
          name: remote.name,
          category: remote.category,
          modelType: remote.model_type || 'watch',
          priceInr: remote.price_inr,
          stock: remote.stock,
          rating: remote.rating || 4.9,
          reviews: remote.review_count || 0,
          badge: remote.badge || 'Curated',
          hub: remote.hub || 'IN-CCU / Global',
          tagline: remote.tagline || '',
          specs: remote.specs || [],
          finishes: remote.finishes || [{ name: 'Obsidian Matte', primary: 0x1b201e, accent: 0xc6a874, hex: '#1B201E' }]
        });
      }
    });
    renderCatalogGrid();
    if (STUDIO.active) renderStudioDetails();
  } catch {
    // Offline/static mode fallback active automatically
  }
}

window.addEventListener('DOMContentLoaded', () => {
  hydrateFromSharedAdmin();
  applyStorePreferences();
  renderCatalogGrid();
  renderEmiPlans(48500);
  updateCartCounts();
  initHero3D();
  initScrollReveals();
  runIntroTransition();
  syncCatalogFromBackend();
});
