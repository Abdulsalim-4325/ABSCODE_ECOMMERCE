/* ABS CODE — Commerce Operations & Admin Console Engine */

if (typeof tailwind !== 'undefined') {
  tailwind.config = {
    darkMode: 'class',
    theme: {
      extend: {
        colors: {
          obsidian: '#111514',
          obsidianDeep: '#0B0E0D',
          slateCard: '#181D1B',
          slateHover: '#1F2623',
          forestDeep: '#162420',
          brass: '#C6A874',
          brassLight: '#DFC697',
          brassDark: '#9E7F4B',
          alabaster: '#F2EDE4',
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
  }
}

const STORAGE_KEY = 'abscode_console_state_v3';

const CURRENCIES = {
  INR: { symbol: '₹', rate: 1, label: 'INR ₹', locale: 'en-IN' },
  USD: { symbol: '$', rate: 0.012, label: 'USD $', locale: 'en-US' },
  EUR: { symbol: '€', rate: 0.011, label: 'EUR €', locale: 'de-DE' },
  AED: { symbol: 'AED ', rate: 0.044, label: 'AED', locale: 'en-AE' },
  GBP: { symbol: '£', rate: 0.0095, label: 'GBP £', locale: 'en-GB' }
};

const MODULES = [
  { id: 'overview', name: 'Overview', group: 'Core' },
  { id: 'analytics', name: 'Analytics & Funnel', group: 'Core' },
  { id: 'catalog', name: 'Catalog & Stock', group: 'Commerce' },
  { id: 'pricing', name: 'Pricing, Promos & Bundles', group: 'Commerce' },
  { id: 'warehouses', name: 'Warehouses (4 Hubs)', group: 'Fulfillment' },
  { id: 'orders', name: 'Orders & RMA', group: 'Fulfillment' },
  { id: 'emi', name: 'Payments, BIN & 0% EMI', group: 'Finance' },
  { id: 'fx', name: 'FX Rates, VAT & Duties', group: 'Finance' },
  { id: 'customers', name: 'Customers, OTP & OAuth 2FA', group: 'Growth' },
  { id: 'concierge', name: 'AI Concierge (LangChain)', group: 'Intelligence' },
  { id: 'integrations', name: 'External Link Slots', group: 'Infrastructure' },
  { id: 'cms', name: 'Storefront CMS & Banners', group: 'Brand' },
  { id: 'appearance', name: 'Appearance & Motion', group: 'System' },
  { id: 'audit', name: 'Audit Logs & Security', group: 'System' }
];

const DEFAULT_STATE = {
  page: 'overview',
  currency: 'INR',
  theme: 'dark',
  fontIdx: 0,
  revenueChannel: 'all', // all | direct | emi
  catalogFilter: 'All',
  catalogQuery: '',
  orderFilter: 'All',
  catalog: [
    { sku: 'SKU-E12', name: 'Studio ANC Reference Headphones', category: 'Electronics', priceInr: 32900, stock: 4, has3d: true, active: true, sales: 184 },
    { sku: 'SKU-W40', name: 'Chronos 40mm Automatic Watch', category: 'Watches', priceInr: 48500, stock: 14, has3d: true, active: true, sales: 142 },
    { sku: 'SKU-F09', name: 'Santal & Oud Extrait 100ml', category: 'Fragrances', priceInr: 14800, stock: 68, has3d: false, active: true, sales: 215 },
    { sku: 'SKU-H04', name: 'Full-Grain Weekender Duffel', category: 'Home & Carry', priceInr: 26400, stock: 19, has3d: true, active: true, sales: 96 },
    { sku: 'SKU-E28', name: 'Spatial DAC & Desk Amp Mk II', category: 'Electronics', priceInr: 41000, stock: 3, has3d: true, active: true, sales: 77 },
    { sku: 'SKU-W19', name: 'Atelier GMT Ceramic Bezel', category: 'Watches', priceInr: 64000, stock: 8, has3d: true, active: true, sales: 64 },
    { sku: 'SKU-F21', name: 'Vetiver & Cedar Eau de Parfum', category: 'Fragrances', priceInr: 11200, stock: 41, has3d: false, active: true, sales: 138 },
    { sku: 'SKU-H15', name: 'Anodized Aluminum Desk Folio', category: 'Home & Carry', priceInr: 9800, stock: 5, has3d: false, active: true, sales: 112 }
  ],
  orders: [
    { id: 'ORD-9842', customer: 'Aarav Sen', region: 'India (INR)', flag: '🇮🇳', amountInr: 48500, rail: 'UPI', status: 'Dispatched', hub: 'IN-CCU', time: '14m ago' },
    { id: 'ORD-9841', customer: 'Claire Bennett', region: 'USA (USD)', flag: '🇺🇸', amountInr: 103400, rail: '0% EMI', status: 'Processing', hub: 'DE-FRA', time: '41m ago' },
    { id: 'ORD-9840', customer: 'Tariq Al-Mansoor', region: 'UAE (AED)', flag: '🇦🇪', amountInr: 71600, rail: '3DS2', status: 'Delivered', hub: 'AE-DXB', time: '2h ago' },
    { id: 'ORD-9839', customer: 'Lukas Weber', region: 'Germany (EUR)', flag: '🇩🇪', amountInr: 64000, rail: 'Apple Pay', status: 'Dispatched', hub: 'DE-FRA', time: '3h ago' },
    { id: 'ORD-9838', customer: 'Meera Nair', region: 'India (INR)', flag: '🇮🇳', amountInr: 32900, rail: '0% EMI', status: 'RMA Requested', hub: 'IN-BOM', time: '5h ago' },
    { id: 'ORD-9837', customer: 'Oliver Grant', region: 'UK (GBP)', flag: '🇬🇧', amountInr: 92400, rail: '3DS2', status: 'Delivered', hub: 'DE-FRA', time: '8h ago' }
  ],
  promos: [
    { code: 'ABSVIP15', label: '15% Atelier Members', uses: 184, cap: 300, active: true },
    { code: 'ZEROCOST0', label: '0% EMI Subvention (6-12m)', uses: 412, cap: 500, active: true },
    { code: 'GLOBALSHIP', label: 'Free Express Air Duty-Paid', uses: 96, cap: 200, active: false }
  ],
  warehouses: [
    { code: 'IN-CCU', city: 'Kolkata HQ', region: 'East India', stock: 1240, capacity: 82, sla: '4.2h', status: 'Optimal' },
    { code: 'IN-BOM', city: 'Mumbai West', region: 'West India', stock: 980, capacity: 74, sla: '5.1h', status: 'Optimal' },
    { code: 'DE-FRA', city: 'Frankfurt EU', region: 'Europe', stock: 615, capacity: 61, sla: '6.8h', status: 'Optimal' },
    { code: 'AE-DXB', city: 'Dubai Logistics', region: 'MENA Hub', stock: 420, capacity: 49, sla: '5.4h', status: 'Standby' }
  ],
  integrations: [
    { id: 'wh', name: 'Webhook Dispatcher', url: 'https://hooks.abscode.store/v1/dispatch', events: 'order.created, rma.updated, stock.low', latency: '38ms', active: true, badge: 'HMAC-SHA256' },
    { id: 'fb', name: 'Feedback API Hub', url: 'https://reviews.abscode.store/v2/ingest', events: 'review.verified, sentiment.scored', latency: '64ms', active: true, badge: 'JWT Bearer' }
  ],
  cms: {
    announcement: 'Complimentary Global Express & 0% EMI on flagship orders over ₹25,000',
    heroTitle: 'Curated Multi-Category Commerce',
    heroSub: 'Flagship tech, horology, fragrance, and everyday carry with 0% EMI and global delivery.',
    ctaText: 'Browse Catalog',
    bannerActive: true
  },
  security: {
    enforce2fa: true,
    otpRateLimit: true,
    passkeyLogin: true
  },
  concierge: {
    temp: 0.3,
    ragSync: true,
    emiGuardrail: true
  },
  fxSpread: 1.25,
  auditLogs: [
    { ts: '21:18:04', actor: 'Abdul Salim (2FA)', module: 'System', action: 'Verified session via hardware passkey & JWT rotation', level: 'info' },
    { ts: '20:54:12', actor: 'Webhook Dispatcher', module: 'Links', action: 'Delivered order.created payload for ORD-9842 (200 OK • 38ms)', level: 'ok' },
    { ts: '19:42:50', actor: 'Inventory Guard', module: 'Catalog', action: 'Low stock alert triggered for SKU-E12 (4 remaining)', level: 'warn' },
    { ts: '18:15:33', actor: 'FX Oracle', module: 'Finance', action: 'Synced ECB/RBI spot rates with +1.25% settlement spread', level: 'info' }
  ]
};

const MONTHLY_REVENUE = [
  { m: 'Jan', direct: 145000, emi: 82000 },
  { m: 'Feb', direct: 162000, emi: 91000 },
  { m: 'Mar', direct: 189000, emi: 112000 },
  { m: 'Apr', direct: 214000, emi: 138000 },
  { m: 'May', direct: 176000, emi: 109000 },
  { m: 'Jun', direct: 168000, emi: 98000 },
  { m: 'Jul', direct: 198000, emi: 121000 },
  { m: 'Aug', direct: 238000, emi: 152000 },
  { m: 'Sep', direct: 221000, emi: 141000 },
  { m: 'Oct', direct: 256000, emi: 164000 },
  { m: 'Nov', direct: 219000, emi: 126000 },
  { m: 'Dec', direct: 262000, emi: 158000 }
];

let STATE = loadState();
let activeBarIdx = 11;
let activeDonutIdx = 0;

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return structuredClone(DEFAULT_STATE);
    return { ...structuredClone(DEFAULT_STATE), ...JSON.parse(raw) };
  } catch {
    return structuredClone(DEFAULT_STATE);
  }
}

function saveState() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(STATE)); } catch {}
}

function fmtMoney(inrAmount, compact = false) {
  const cfg = CURRENCIES[STATE.currency];
  const val = inrAmount * cfg.rate;
  if (compact) {
    if (STATE.currency === 'INR' && val >= 100000) return `₹${(val / 100000).toFixed(2)}L`;
    if (val >= 1000) return `${cfg.symbol}${(val / 1000).toFixed(1)}K`;
  }
  return `${cfg.symbol}${Math.round(val).toLocaleString(cfg.locale)}`;
}

function logAudit(module, action, level = 'info') {
  const now = new Date();
  const ts = now.toTimeString().slice(0, 8);
  STATE.auditLogs.unshift({ ts, actor: 'Abdul Salim (2FA)', module, action, level });
  if (STATE.auditLogs.length > 40) STATE.auditLogs.pop();
  saveState();
  renderNotifications();
}

function showToast(msg, tone = 'brass') {
  const stack = document.getElementById('toastStack');
  const color = tone === 'warn' ? 'border-terracotta/60 text-terracotta' : tone === 'ok' ? 'border-sage/60 text-sage' : 'border-brass/60 text-brass';
  const el = document.createElement('div');
  el.className = `pointer-events-auto rounded-2xl surface-panel px-4 py-3 text-xs shadow-2xl border ${color} flex items-center justify-between gap-3 page-enter`;
  el.innerHTML = `<span class="text-main font-medium">${msg}</span><span class="w-2 h-2 rounded-full ${tone==='warn'?'bg-terracotta':tone==='ok'?'bg-sage':'bg-brass'} shrink-0"></span>`;
  stack.appendChild(el);
  setTimeout(() => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(8px)';
    el.style.transition = '0.25s ease';
    setTimeout(() => el.remove(), 260);
  }, 2800);
}

/* =========================================================
   INTRO TRANSITION: LOGO STARTS CENTER -> FLIES TO TOP LEFT
========================================================== */
function runIntroTransition() {
  const curtain = document.getElementById('introCurtain');
  const flying = document.getElementById('flyingLogo');
  const target = document.getElementById('brandTarget');
  const progress = document.getElementById('introProgress');
  const caption = document.getElementById('introCaption');

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduced) {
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

  // Position flying logo dead center at large scale
  flying.classList.remove('hidden');
  flying.style.transition = 'none';
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const fRect = flying.getBoundingClientRect();
  const startLeft = (vw - fRect.width) / 2;
  const startTop = (vh - fRect.height) / 2 - 22;

  flying.style.left = `${startLeft}px`;
  flying.style.top = `${startTop}px`;
  flying.style.transform = 'scale(1.48)';
  flying.style.opacity = '0';

  requestAnimationFrame(() => {
    flying.style.transition = 'opacity 0.35s ease, transform 0.45s cubic-bezier(0.22, 1, 0.36, 1)';
    flying.style.opacity = '1';
    flying.style.transform = 'scale(1.52)';
    progress.style.width = '100%';
  });

  // After brief showcase beat, compute exact top-left target rect & glide
  setTimeout(() => {
    const tRect = target.getBoundingClientRect();
    const curRect = flying.getBoundingClientRect();
    // Calculate exact delta from unscaled left/top
    const dx = (tRect.left + tRect.width / 2) - (startLeft + fRect.width / 2);
    const dy = (tRect.top + tRect.height / 2) - (startTop + fRect.height / 2);
    const targetScale = Math.min(1, tRect.width / (fRect.width || tRect.width));

    caption.style.opacity = '0';
    flying.style.transition = 'transform 0.85s cubic-bezier(0.22, 1, 0.36, 1)';
    flying.style.transform = `translate3d(${dx}px, ${dy}px, 0) scale(${targetScale})`;

    curtain.classList.add('fade-out');
    setTimeout(() => {
      document.body.classList.add('app-ready');
    }, 180);

    setTimeout(() => {
      target.style.opacity = '1';
      flying.classList.add('hidden');
      flying.style.transform = 'none';
      curtain.style.display = 'none';
    }, 860);
  }, 680);
}

function replayIntro() {
  closeMobileDrawer();
  window.scrollTo({ top: 0, behavior: 'instant' });
  runIntroTransition();
}

/* =========================================================
   THEME, FONT, CURRENCY & ISLAND STATE SYNC
========================================================== */
function applyPreferences() {
  document.body.classList.toggle('theme-light', STATE.theme === 'light');
  document.getElementById('themeBtn').textContent = STATE.theme === 'light' ? '☀' : '☾';

  const fClasses = ['', 'font-editorial', 'font-mono-tech'];
  const fLabels = ['Sans', 'Serif', 'Mono'];
  document.body.classList.remove('font-editorial', 'font-mono-tech');
  if (fClasses[STATE.fontIdx]) document.body.classList.add(fClasses[STATE.fontIdx]);
  const fb = document.getElementById('fontBtn');
  if (fb) fb.textContent = fLabels[STATE.fontIdx];

  document.getElementById('currBtn').textContent = `${CURRENCIES[STATE.currency].label} ⌄`;
  updateCounts();
}

function toggleTheme() {
  STATE.theme = STATE.theme === 'dark' ? 'light' : 'dark';
  saveState();
  applyPreferences();
  showToast(`Theme switched to ${STATE.theme === 'light' ? 'Warm Alabaster' : 'Deep Obsidian'}`);
}

function cycleFont() {
  STATE.fontIdx = (STATE.fontIdx + 1) % 3;
  saveState();
  applyPreferences();
  const names = ['Plus Jakarta Sans', 'Newsreader Editorial', 'JetBrains Mono'];
  showToast(`Typography: ${names[STATE.fontIdx]}`);
}

function cycleCurrency() {
  const order = ['INR', 'USD', 'EUR', 'AED'];
  STATE.currency = order[(order.indexOf(STATE.currency) + 1) % order.length];
  saveState();
  applyPreferences();
  renderPage();
  showToast(`Settlement display switched to ${CURRENCIES[STATE.currency].label}`);
}

function toggleIslandCollapse() {
  const dock = document.getElementById('desktopIsland');
  const icon = document.getElementById('islandCollapseIcon');
  const collapsed = dock.classList.toggle('collapsed');
  icon.style.transform = collapsed ? 'rotate(180deg)' : 'rotate(0deg)';
  dock.querySelectorAll('.collapsed-only').forEach(el => el.classList.toggle('hidden', !collapsed));
}

function handleCatalogIslandClick() {
  const dock = document.getElementById('desktopIsland');
  if (!dock.classList.contains('collapsed')) {
    const acc = document.getElementById('catAccordion');
    const chev = document.getElementById('catChevron');
    acc.classList.toggle('hidden');
    chev.classList.toggle('rotate-180');
  }
  switchPage('catalog');
}

function jumpCatalogCategory(cat) {
  STATE.catalogFilter = cat;
  saveState();
  const quick = document.getElementById('mobileQuickCatalog');
  if (quick) quick.classList.add('hidden');
  switchPage('catalog');
}

function updateCounts() {
  ['Electronics', 'Watches', 'Fragrances', 'Home & Carry'].forEach(cat => {
    const n = STATE.catalog.filter(p => p.category === cat).length;
    document.querySelectorAll(`[data-cat-count="${cat}"]`).forEach(el => el.textContent = n);
  });
  const ob = document.getElementById('sidebarOrderBadge');
  if (ob) ob.textContent = STATE.orders.length;

  const wh = STATE.integrations.find(i => i.id === 'wh');
  const fb = STATE.integrations.find(i => i.id === 'fb');
  const dWh = document.getElementById('dotWebhook');
  const dFb = document.getElementById('dotFeedback');
  if (dWh && wh) dWh.className = `w-2 h-2 rounded-full ${wh.active ? 'bg-sage' : 'bg-terracotta'}`;
  if (dFb && fb) dFb.className = `w-2 h-2 rounded-full ${fb.active ? 'bg-brass' : 'bg-terracotta'}`;
}

/* =========================================================
   NAVIGATION & ACTIVE STATES
========================================================== */
function switchPage(pageId) {
  STATE.page = pageId;
  saveState();
  closeMobileDrawer();

  // Update Desktop Sidebar pills
  document.querySelectorAll('#desktopSidebarNav .side-btn').forEach(btn => {
    const active = btn.getAttribute('data-page') === pageId;
    btn.className = active
      ? 'side-btn w-full flex items-center justify-between gap-2.5 px-3.5 py-2.5 rounded-full bg-brass text-obsidian font-bold shadow-md transition-all'
      : 'side-btn w-full flex items-center justify-between gap-2.5 px-3.5 py-2 rounded-full text-muted hover:text-main hover:bg-forestDeep/60 transition-all';
  });

  // Update Mobile Bottom Island pills
  document.querySelectorAll('#mobileBottomNav .phone-tab').forEach(btn => {
    const p = btn.getAttribute('data-mpage');
    const active = p === pageId || (p === 'emi' && pageId === 'fx');
    btn.className = active
      ? 'phone-tab snap-center flex flex-col items-center justify-center gap-0.5 min-w-[58px] px-2 py-1.5 rounded-2xl bg-brass text-obsidian font-bold shadow-sm shrink-0 transition-all'
      : 'phone-tab snap-center flex flex-col items-center justify-center gap-0.5 min-w-[58px] px-2 py-1.5 rounded-2xl text-muted hover:text-main shrink-0 transition-all';
  });

  const mod = MODULES.find(m => m.id === pageId);
  const mobTitle = document.getElementById('mobileActiveTitle');
  if (mobTitle && mod) mobTitle.textContent = `${mod.name} • Live Ops`;

  renderPage();
  if (window.innerWidth < 1024) window.scrollTo({ top: 0, behavior: 'smooth' });
}

function renderPage() {
  const container = document.getElementById('workspaceContent');
  const map = {
    overview: renderOverview,
    analytics: renderAnalytics,
    catalog: renderCatalog,
    pricing: renderPricing,
    warehouses: renderWarehouses,
    orders: renderOrders,
    emi: renderEmi,
    fx: renderFx,
    customers: renderCustomers,
    concierge: renderConcierge,
    integrations: renderIntegrations,
    cms: renderCms,
    appearance: renderAppearance,
    audit: renderAudit
  };
  container.innerHTML = `<div class="page-enter space-y-4">${(map[STATE.page] || renderOverview)()}</div>`;
  bindSpotlightCards();
  updateCounts();
}

/* =========================================================
   MODULE 1: OVERVIEW (FLAGSHIP 4-ROW BENTO)
========================================================== */
function renderOverview() {
  const totalRev = MONTHLY_REVENUE.reduce((s, r) => s + r.direct + r.emi, 0);
  const lowStockCount = STATE.catalog.filter(i => i.stock <= 5).length;
  const emiSum = MONTHLY_REVENUE.reduce((s, r) => s + r.emi, 0);
  const emiPct = ((emiSum / totalRev) * 100).toFixed(1);

  // Category breakdown from catalog sales
  const cats = [
    { name: 'Electronics', pct: 42, color: '#C6A874', rev: totalRev * 0.42 },
    { name: 'Watches', pct: 28, color: '#F2EDE4', rev: totalRev * 0.28 },
    { name: 'Fragrances', pct: 16, color: '#4E9F78', rev: totalRev * 0.16 },
    { name: 'Home & Carry', pct: 14, color: '#6E5A38', rev: totalRev * 0.14 }
  ];
  const activeCat = cats[activeDonutIdx];

  // Build Donut SVG strokes (circumference = 2*pi*44 = 276.46)
  const C = 276.46;
  let offset = 0;
  const donutCircles = cats.map((c, idx) => {
    const dash = (c.pct / 100) * C;
    const circle = `<circle cx="60" cy="60" r="44" fill="none" stroke="${c.color}" stroke-width="${idx===activeDonutIdx?17:13}" stroke-dasharray="${dash - 2} ${C}" stroke-dashoffset="${-offset}" class="cursor-pointer transition-all duration-300" onclick="selectDonut(${idx})" />`;
    offset += dash;
    return circle;
  }).join('');

  // Revenue Bars
  const maxBar = Math.max(...MONTHLY_REVENUE.map(r => Math.max(r.direct, r.emi)));
  const selBar = MONTHLY_REVENUE[activeBarIdx];
  const barsHtml = MONTHLY_REVENUE.map((r, i) => {
    const dH = Math.round((r.direct / maxBar) * 100);
    const eH = Math.round((r.emi / maxBar) * 100);
    const showDirect = STATE.revenueChannel !== 'emi';
    const showEmi = STATE.revenueChannel !== 'direct';
    const isSel = i === activeBarIdx;
    return `
      <button onclick="selectBar(${i})" class="h-full flex flex-col items-center justify-end group focus:outline-none">
        <div class="w-full h-full flex items-end justify-center gap-0.5 sm:gap-1 px-0.5">
          ${showDirect ? `<div class="bar-grow w-2 sm:w-2.5 rounded-t-md transition-all ${isSel ? 'bg-brass shadow-[0_0_16px_rgba(198,168,116,0.45)]' : 'bg-brass/55 group-hover:bg-brass/85'}" style="height:${dH}%; animation-delay:${i*25}ms"></div>` : ''}
          ${showEmi ? `<div class="bar-grow w-2 sm:w-2.5 rounded-t-md transition-all ${isSel ? 'bg-alabaster' : 'bg-alabaster/45 group-hover:bg-alabaster/80'}" style="height:${eH}%; animation-delay:${i*25+40}ms"></div>` : ''}
        </div>
        <span class="text-[9px] sm:text-[10px] font-mono mt-2 ${isSel ? 'text-brass font-bold' : 'text-muted'}">${r.m}</span>
      </button>
    `;
  }).join('');

  return `
    <!-- Row 1: 4 Editorial KPI Cards -->
    <section class="grid grid-cols-2 xl:grid-cols-4 gap-3 sm:gap-4">
      <div class="spotlight-card surface-card surface-card-hover rounded-2xl p-4 sm:p-5 flex flex-col justify-between">
        <div class="flex items-center justify-between">
          <span class="text-[11px] sm:text-xs text-muted">Gross Revenue (YTD)</span>
          <span class="w-7 h-7 rounded-full bg-brass/15 text-brass flex items-center justify-center text-xs">₹</span>
        </div>
        <div class="font-serif text-2xl sm:text-3xl font-semibold text-main mt-2 tabular-nums">${fmtMoney(totalRev, window.innerWidth < 460)}</div>
        <div class="flex items-end justify-between mt-3">
          <span class="text-[11px] font-semibold text-brass">+14.2% YoY</span>
          <svg class="w-16 h-6" viewBox="0 0 64 24" fill="none"><path d="M2 20 L12 16 L22 18 L34 10 L46 12 L62 3" stroke="#C6A874" stroke-width="2" stroke-linecap="round"/></svg>
        </div>
      </div>

      <div onclick="switchPage('orders')" class="cursor-pointer spotlight-card surface-card surface-card-hover rounded-2xl p-4 sm:p-5 flex flex-col justify-between">
        <div class="flex items-center justify-between">
          <span class="text-[11px] sm:text-xs text-muted">Global Orders &amp; Stock</span>
          <span class="w-7 h-7 rounded-full bg-sage/15 text-sage flex items-center justify-center text-xs">↗</span>
        </div>
        <div class="font-serif text-2xl sm:text-3xl font-semibold text-main mt-2 tabular-nums">${1476 + STATE.orders.length}</div>
        <div class="flex items-center justify-between mt-3 gap-1">
          <span class="text-[11px] font-semibold text-sage">+9.8%</span>
          <span class="px-2 py-0.5 rounded-full text-[10px] font-mono ${lowStockCount > 0 ? 'bg-terracotta/15 text-terracotta' : 'bg-sage/15 text-sage'}">${lowStockCount} Low SKU${lowStockCount===1?'':'s'}</span>
        </div>
      </div>

      <div onclick="switchPage('emi')" class="cursor-pointer spotlight-card surface-card surface-card-hover rounded-2xl p-4 sm:p-5 flex flex-col justify-between">
        <div class="flex items-center justify-between">
          <span class="text-[11px] sm:text-xs text-muted">0% EMI Share</span>
          <span class="w-7 h-7 rounded-full bg-brass/15 text-brass flex items-center justify-center text-[10px] font-mono">0%</span>
        </div>
        <div class="font-serif text-2xl sm:text-3xl font-semibold text-main mt-2 tabular-nums">${emiPct}%</div>
        <div class="flex items-end justify-between mt-3">
          <span class="text-[11px] font-semibold text-brass">+5.1% MoM</span>
          <svg class="w-16 h-6" viewBox="0 0 64 24" fill="none"><path d="M2 19 L16 15 L28 16 L40 9 L52 10 L62 4" stroke="#4E9F78" stroke-width="2" stroke-linecap="round"/></svg>
        </div>
      </div>

      <!-- Signature Warm Alabaster Contrast Focal Card -->
      <div class="rounded-2xl bg-alabaster text-obsidian p-4 sm:p-5 shadow-lg flex flex-col justify-between border border-brass/50">
        <div class="flex items-center justify-between">
          <span class="text-[11px] sm:text-xs font-semibold text-obsidian/70">Verified Rating</span>
          <span class="px-2 py-0.5 rounded-full bg-obsidian text-brass font-mono text-[9.5px]">API SYNC</span>
        </div>
        <div class="font-serif text-2xl sm:text-3xl font-bold mt-2 tabular-nums">4.9 <span class="text-brassDark">★</span></div>
        <div class="flex items-center justify-between mt-3 text-[11px] font-semibold text-forestDeep">
          <span>2,418 Reviews</span>
          <span class="font-mono">98.4% Pos</span>
        </div>
      </div>
    </section>

    <!-- Row 2: Multi-Currency Revenue Bars + Interactive Category Donut -->
    <section class="grid grid-cols-1 lg:grid-cols-12 gap-4">
      <div class="lg:col-span-7 spotlight-card surface-card rounded-2xl p-4 sm:p-5 flex flex-col justify-between">
        <div class="flex flex-wrap items-start justify-between gap-2 mb-3">
          <div>
            <h2 class="font-serif text-xl font-semibold text-main">Multi-Currency Revenue Overview</h2>
            <p class="text-xs text-muted mt-0.5">Direct Storefront (Brass) vs 0% EMI Rail (Alabaster) • Click any month</p>
          </div>
          <div class="flex items-center gap-1 p-1 rounded-full surface-sub text-[10.5px]">
            <button onclick="setRevChannel('all')" class="px-2.5 py-1 rounded-full ${STATE.revenueChannel==='all'?'bg-brass text-obsidian font-bold':'text-muted'}">All</button>
            <button onclick="setRevChannel('direct')" class="px-2.5 py-1 rounded-full ${STATE.revenueChannel==='direct'?'bg-brass text-obsidian font-bold':'text-muted'}">Direct</button>
            <button onclick="setRevChannel('emi')" class="px-2.5 py-1 rounded-full ${STATE.revenueChannel==='emi'?'bg-brass text-obsidian font-bold':'text-muted'}">0% EMI</button>
          </div>
        </div>

        <!-- Selected Month Readout Pill -->
        <div class="flex flex-wrap items-center justify-between gap-2 px-3.5 py-2 rounded-xl surface-sub mb-3 text-xs">
          <div class="flex items-center gap-2">
            <span class="font-mono text-brass font-bold">${selBar.m} 2026</span>
            <span class="text-muted">Total:</span>
            <strong class="font-mono text-main tabular-nums">${fmtMoney(selBar.direct + selBar.emi)}</strong>
          </div>
          <div class="flex items-center gap-3 text-[11px] font-mono">
            <span class="flex items-center gap-1.5"><span class="w-2 h-2 rounded-full bg-brass"></span>Direct ${fmtMoney(selBar.direct, true)}</span>
            <span class="flex items-center gap-1.5"><span class="w-2 h-2 rounded-full bg-alabaster border border-obsidian/20"></span>EMI ${fmtMoney(selBar.emi, true)}</span>
          </div>
        </div>

        <div class="grid grid-cols-12 gap-1 sm:gap-2 items-end h-44 pt-2">
          ${barsHtml}
        </div>
      </div>

      <!-- Category Breakdown Donut -->
      <div class="lg:col-span-5 spotlight-card surface-card rounded-2xl p-4 sm:p-5 flex flex-col justify-between">
        <div class="flex items-center justify-between mb-2">
          <div>
            <h2 class="font-serif text-xl font-semibold text-main">Category &amp; Pillar Split</h2>
            <p class="text-xs text-muted">Tap a segment to inspect</p>
          </div>
          <button onclick="jumpCatalogCategory('${activeCat.name}')" class="text-[11px] font-mono text-brass hover:underline">Open SKU →</button>
        </div>
        <div class="flex flex-col sm:flex-row items-center gap-4 my-auto py-2">
          <div class="relative w-36 h-36 shrink-0">
            <svg viewBox="0 0 120 120" class="w-full h-full -rotate-90">${donutCircles}</svg>
            <div class="absolute inset-0 flex flex-col items-center justify-center text-center pointer-events-none">
              <span class="font-serif text-xl font-bold text-main">${activeCat.pct}%</span>
              <span class="text-[10px] text-muted px-2 truncate max-w-[90px]">${activeCat.name}</span>
            </div>
          </div>
          <div class="flex-1 w-full space-y-2 text-xs">
            ${cats.map((c, idx) => `
              <button onclick="selectDonut(${idx})" class="w-full flex items-center justify-between p-2 rounded-xl transition ${idx===activeDonutIdx ? 'surface-sub border-brass' : 'hover:bg-forestDeep/30'}">
                <span class="flex items-center gap-2">
                  <span class="w-2.5 h-2.5 rounded-full shrink-0" style="background:${c.color}"></span>
                  <span class="text-main font-medium">${c.name}</span>
                </span>
                <span class="font-mono text-muted tabular-nums">${fmtMoney(c.rev, true)} <strong class="text-brass ml-1">${c.pct}%</strong></span>
              </button>
            `).join('')}
          </div>
        </div>
      </div>
    </section>

    <!-- Row 3: Live Stock Quick-Control + Recent Global Orders + External Link Slots -->
    <section class="grid grid-cols-1 lg:grid-cols-12 gap-4">
      <!-- Live Stock Control -->
      <div class="lg:col-span-4 spotlight-card surface-card rounded-2xl p-4 sm:p-5 flex flex-col justify-between">
        <div class="flex items-center justify-between mb-3">
          <div>
            <h2 class="font-serif text-lg font-semibold text-main">Live Stock Control</h2>
            <p class="text-[11px] text-muted">Real-time SKU inventory mutation</p>
          </div>
          <button onclick="switchPage('catalog')" class="font-mono text-[10px] text-brass hover:underline">All SKUs ›</button>
        </div>
        <div class="space-y-2.5 text-xs">
          ${STATE.catalog.slice(0, 4).map(item => `
            <div class="p-2.5 rounded-xl surface-sub flex items-center justify-between gap-2">
              <div class="min-w-0">
                <div class="font-semibold text-main truncate">${item.name}</div>
                <div class="font-mono text-[10px] ${item.stock <= 5 ? 'text-terracotta font-semibold' : 'text-muted'}">
                  ${item.sku} • Qty: ${item.stock} ${item.stock <= 5 ? '• LOW' : ''}
                </div>
              </div>
              <div class="flex items-center gap-1 shrink-0">
                <button onclick="adjustStock('${item.sku}', -1)" class="w-7 h-7 rounded-lg surface-card text-main font-bold hover:border-brass">-</button>
                <button onclick="adjustStock('${item.sku}', 1)" class="w-7 h-7 rounded-lg surface-card text-brass font-bold hover:border-brass">+</button>
                ${item.stock <= 5 ? `<button onclick="adjustStock('${item.sku}', 15)" class="px-2 h-7 rounded-lg bg-brass text-obsidian font-bold text-[10px]">+15</button>` : ''}
              </div>
            </div>
          `).join('')}
        </div>
      </div>

      <!-- Recent Global Orders -->
      <div class="lg:col-span-4 spotlight-card surface-card rounded-2xl p-4 sm:p-5 flex flex-col justify-between">
        <div class="flex items-center justify-between mb-3">
          <div>
            <h2 class="font-serif text-lg font-semibold text-main">Recent Global Orders</h2>
            <p class="text-[11px] text-muted">Multi-rail checkout stream</p>
          </div>
          <button onclick="switchPage('orders')" class="font-mono text-[10px] text-brass hover:underline">View All ›</button>
        </div>
        <div class="divide-y divide-alabaster/10 text-xs">
          ${STATE.orders.slice(0, 4).map(o => `
            <div class="py-2.5 flex items-center justify-between gap-2">
              <div class="min-w-0">
                <div class="font-medium text-main truncate">${o.flag} ${o.customer}</div>
                <div class="font-mono text-[10px] text-muted">${o.id} • ${o.hub} • ${o.time}</div>
              </div>
              <div class="text-right shrink-0">
                <div class="font-mono font-semibold text-main tabular-nums">${fmtMoney(o.amountInr)}</div>
                <span class="inline-block mt-0.5 px-2 py-0.5 rounded-full text-[9.5px] font-bold ${o.rail==='0% EMI' ? 'bg-brass text-obsidian' : o.rail==='UPI' ? 'bg-alabaster text-obsidian' : 'surface-sub text-muted'}">${o.rail}</span>
              </div>
            </div>
          `).join('')}
        </div>
      </div>

      <!-- Manual External Link Slots -->
      <div class="lg:col-span-4 spotlight-card surface-card rounded-2xl p-4 sm:p-5 flex flex-col justify-between">
        <div class="flex items-center justify-between mb-3">
          <div>
            <h2 class="font-serif text-lg font-semibold text-main">Manual Link Slots</h2>
            <p class="text-[11px] text-muted">Plug &amp; link external microservices</p>
          </div>
          <button onclick="switchPage('integrations')" class="font-mono text-[10px] text-brass hover:underline">Configure ›</button>
        </div>
        <div class="space-y-2.5 text-xs">
          ${STATE.integrations.map(intg => `
            <div class="p-3 rounded-xl surface-sub flex items-center justify-between gap-2">
              <div class="min-w-0">
                <div class="flex items-center gap-1.5">
                  <span class="w-2 h-2 rounded-full ${intg.active ? 'bg-sage' : 'bg-terracotta'}"></span>
                  <span class="font-semibold text-main truncate">${intg.name}</span>
                </div>
                <div class="font-mono text-[10px] text-muted truncate mt-0.5">${intg.url}</div>
                <div class="mt-1.5 flex items-center gap-2">
                  <span class="px-1.5 py-0.5 rounded bg-brass/15 text-brass font-mono text-[9.5px]">${intg.badge}</span>
                  <button onclick="pingEndpoint('${intg.id}')" class="text-[10px] font-mono text-sage hover:underline">Ping (${intg.latency})</button>
                </div>
              </div>
              <div class="brass-toggle ${intg.active ? 'active' : ''}" onclick="toggleIntegration('${intg.id}')"><div class="brass-toggle-knob"></div></div>
            </div>
          `).join('')}
          <button onclick="switchPage('integrations')" class="w-full py-2 rounded-xl border border-dashed border-brass/40 text-brass hover:bg-brass/10 font-medium text-[11px] transition">
            + Attach Custom Webhook / API Slot
          </button>
        </div>
      </div>
    </section>

    <!-- Row 4: Conversion & Cash Flow Area Pulse + Operational Goals -->
    <section class="grid grid-cols-1 lg:grid-cols-12 gap-4">
      <div class="lg:col-span-7 spotlight-card surface-card rounded-2xl p-4 sm:p-5">
        <div class="flex items-center justify-between mb-2">
          <div>
            <h2 class="font-serif text-lg font-semibold text-main">Net Cash Flow &amp; Settlement Velocity</h2>
            <p class="text-[11px] text-muted">30-day rolling net settlement after FX &amp; EMI subvention</p>
          </div>
          <div class="text-right">
            <div class="font-serif text-xl font-bold text-main tabular-nums">${fmtMoney(1184500)}</div>
            <div class="text-[10.5px] text-sage font-semibold">+12.4% vs prior 30d</div>
          </div>
        </div>
        <div class="w-full h-32 mt-2">
          <svg viewBox="0 0 600 130" class="w-full h-full" preserveAspectRatio="none">
            <defs>
              <linearGradient id="brassArea" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#C6A874" stop-opacity="0.38"/>
                <stop offset="100%" stop-color="#C6A874" stop-opacity="0.0"/>
              </linearGradient>
            </defs>
            <path d="M0 110 C60 95, 110 80, 160 88 C220 98, 260 45, 330 52 C400 58, 450 30, 510 35 C550 38, 575 18, 600 12 L600 130 L0 130 Z" fill="url(#brassArea)"/>
            <path d="M0 110 C60 95, 110 80, 160 88 C220 98, 260 45, 330 52 C400 58, 450 30, 510 35 C550 38, 575 18, 600 12" fill="none" stroke="#C6A874" stroke-width="2.5"/>
            <circle cx="510" cy="35" r="4.5" fill="#F2EDE4" stroke="#C6A874" stroke-width="2.5"/>
          </svg>
        </div>
        <div class="flex justify-between font-mono text-[10px] text-muted pt-1">
          <span>Nov 06</span><span>Nov 13</span><span>Nov 20</span><span>Nov 27</span><span class="text-brass font-bold">Dec 05</span>
        </div>
      </div>

      <div class="lg:col-span-5 spotlight-card surface-card rounded-2xl p-4 sm:p-5 flex flex-col justify-between">
        <div class="flex items-center justify-between mb-3">
          <h2 class="font-serif text-lg font-semibold text-main">Q4 Operational Targets</h2>
          <span class="font-mono text-[10px] text-brass">AUTO-SYNC</span>
        </div>
        <div class="space-y-3.5 text-xs">
          <div>
            <div class="flex justify-between mb-1"><span class="text-main font-medium">Quarterly Revenue Target</span><span class="font-mono text-brass">86%</span></div>
            <div class="h-2 rounded-full surface-sub overflow-hidden"><div class="h-full bg-brass rounded-full" style="width:86%"></div></div>
          </div>
          <div>
            <div class="flex justify-between mb-1"><span class="text-main font-medium">Global Dispatch SLA (&lt; 6h)</span><span class="font-mono text-sage">94%</span></div>
            <div class="h-2 rounded-full surface-sub overflow-hidden"><div class="h-full bg-sage rounded-full" style="width:94%"></div></div>
          </div>
          <div>
            <div class="flex justify-between mb-1"><span class="text-main font-medium">0% EMI Checkout Conversion</span><span class="font-mono text-alabaster">72%</span></div>
            <div class="h-2 rounded-full surface-sub overflow-hidden"><div class="h-full bg-brassLight rounded-full" style="width:72%"></div></div>
          </div>
        </div>
        <div class="grid grid-cols-4 gap-1.5 pt-4 mt-2 border-t border-alabaster/10 text-center font-mono text-[10px]">
          ${STATE.warehouses.map(w => `<button onclick="switchPage('warehouses')" class="p-1.5 rounded-lg surface-sub hover:border-brass"><div class="text-brass font-bold">${w.code}</div><div class="text-muted">${w.capacity}%</div></button>`).join('')}
        </div>
      </div>
    </section>
  `;
}

function selectBar(idx) { activeBarIdx = idx; renderPage(); }
function selectDonut(idx) { activeDonutIdx = idx; renderPage(); }
function setRevChannel(ch) { STATE.revenueChannel = ch; saveState(); renderPage(); }

/* =========================================================
   MODULE 2: ANALYTICS & FUNNEL
========================================================== */
function renderAnalytics() {
  const funnel = [
    { step: 'Storefront Sessions', val: '48,920', pct: 100 },
    { step: 'Product & 3D Asset View', val: '26,410', pct: 54 },
    { step: 'Added to Cart / EMI Check', val: '6,840', pct: 14 },
    { step: 'Checkout Initiated', val: '2,910', pct: 6 },
    { step: 'Completed Paid Orders', val: '1,482', pct: 3.03 }
  ];
  const regions = [
    { name: '🇮🇳 India', rev: 1482000, share: 59 },
    { name: '🇺🇸 United States', rev: 486000, share: 19 },
    { name: '🇦🇪 UAE', rev: 284000, share: 11 },
    { name: '🇩🇪 Germany', rev: 148000, share: 6 },
    { name: '🇬🇧 United Kingdom', rev: 86400, share: 5 }
  ];
  return `
    ${moduleHeader('ANALYTICS', 'Conversion Funnel & Regional Intelligence', 'Real-time storefront attribution and 3D viewer uplift telemetry.')}
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-4">
      <div class="lg:col-span-7 surface-card rounded-2xl p-5 space-y-3.5">
        <div class="flex justify-between items-center">
          <h3 class="font-serif text-xl font-semibold text-main">Purchase Conversion Funnel</h3>
          <span class="px-2.5 py-1 rounded-full bg-sage/15 text-sage font-mono text-[10px]">3.03% CVR (+0.4%)</span>
        </div>
        <div class="space-y-3 text-xs">
          ${funnel.map((f, i) => `
            <div>
              <div class="flex justify-between mb-1">
                <span class="text-main font-medium">${i + 1}. ${f.step}</span>
                <span class="font-mono text-muted">${f.val} <strong class="text-brass ml-1">${f.pct}%</strong></span>
              </div>
              <div class="h-3 rounded-full surface-sub overflow-hidden">
                <div class="h-full rounded-full bg-gradient-to-r from-brassDark via-brass to-brassLight" style="width:${Math.max(f.pct, 6)}%"></div>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
      <div class="lg:col-span-5 surface-card rounded-2xl p-5 space-y-3">
        <h3 class="font-serif text-xl font-semibold text-main">Top Revenue Corridors</h3>
        <div class="space-y-3 text-xs">
          ${regions.map(r => `
            <div class="p-3 rounded-xl surface-sub flex items-center justify-between">
              <div>
                <div class="font-semibold text-main">${r.name}</div>
                <div class="text-[10.5px] text-muted">${r.share}% global revenue share</div>
              </div>
              <div class="font-mono font-bold text-brass tabular-nums">${fmtMoney(r.rev)}</div>
            </div>
          `).join('')}
        </div>
      </div>
    </div>
  `;
}

/* =========================================================
   MODULE 3: CATALOG & STOCK (FULL CRUD + CSV EXPORT)
========================================================== */
function renderCatalog() {
  const filters = ['All', 'Electronics', 'Watches', 'Fragrances', 'Home & Carry', '3D', 'Low Stock'];
  const items = STATE.catalog.filter(item => {
    const matchF = STATE.catalogFilter === 'All'
      || (STATE.catalogFilter === '3D' && item.has3d)
      || (STATE.catalogFilter === 'Low Stock' && item.stock <= 5)
      || item.category === STATE.catalogFilter;
    const q = (STATE.catalogQuery || '').toLowerCase();
    const matchQ = !q || item.name.toLowerCase().includes(q) || item.sku.toLowerCase().includes(q);
    return matchF && matchQ;
  });

  return `
    ${moduleHeader('CATALOG & STOCK', 'Multi-Category SKU Inventory', 'Manage stock levels, 3D WebGL assets, and live storefront availability.', `
      <div class="flex gap-2">
        <button onclick="exportCatalogCsv()" class="px-3.5 py-2 rounded-full surface-sub text-xs text-main hover:border-brass">Export CSV</button>
        <button onclick="openProductModal()" class="px-4 py-2 rounded-full bg-brass text-obsidian text-xs font-bold">+ New SKU</button>
      </div>
    `)}

    <div class="surface-card rounded-2xl p-4 sm:p-5 space-y-4">
      <div class="flex flex-wrap items-center justify-between gap-3">
        <div class="flex flex-wrap gap-1.5">
          ${filters.map(f => `
            <button onclick="setCatalogFilter('${f}')" class="px-3 py-1.5 rounded-full text-xs transition ${STATE.catalogFilter===f ? 'bg-brass text-obsidian font-bold' : 'surface-sub text-muted hover:text-main'}">${f}</button>
          `).join('')}
        </div>
        <input value="${STATE.catalogQuery}" oninput="setCatalogQuery(this.value)" placeholder="Filter by SKU or title..." class="px-3.5 py-2 rounded-full console-input text-xs w-full sm:w-60" />
      </div>

      <div class="overflow-x-auto">
        <table class="w-full text-left text-xs min-w-[660px]">
          <thead class="text-muted font-mono text-[10px] uppercase hairline-b">
            <tr>
              <th class="py-2.5 pr-3">Product &amp; SKU</th>
              <th class="py-2.5 px-3">Category</th>
              <th class="py-2.5 px-3">Price</th>
              <th class="py-2.5 px-3">Live Stock</th>
              <th class="py-2.5 px-3">3D Asset</th>
              <th class="py-2.5 pl-3 text-right">Active</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-alabaster/10">
            ${items.map(item => `
              <tr class="hover:bg-forestDeep/25 transition">
                <td class="py-3 pr-3">
                  <div class="font-semibold text-main">${item.name}</div>
                  <div class="font-mono text-[10px] text-muted">${item.sku} • ${item.sales} sold</div>
                </td>
                <td class="py-3 px-3"><span class="px-2.5 py-1 rounded-full surface-sub text-[10.5px]">${item.category}</span></td>
                <td class="py-3 px-3 font-mono font-semibold text-main tabular-nums">${fmtMoney(item.priceInr)}</td>
                <td class="py-3 px-3">
                  <div class="flex items-center gap-1.5">
                    <button onclick="adjustStock('${item.sku}', -1)" class="w-6 h-6 rounded surface-sub text-main font-bold">-</button>
                    <span class="font-mono w-8 text-center font-bold ${item.stock<=5?'text-terracotta':'text-main'}">${item.stock}</span>
                    <button onclick="adjustStock('${item.sku}', 1)" class="w-6 h-6 rounded surface-sub text-brass font-bold">+</button>
                  </div>
                </td>
                <td class="py-3 px-3">${item.has3d ? '<span class="px-2 py-0.5 rounded-full bg-sage/15 text-sage font-mono text-[10px]">.GLB READY</span>' : '<span class="text-muted font-mono text-[10px]">2D ONLY</span>'}</td>
                <td class="py-3 pl-3 text-right">
                  <div class="inline-flex items-center gap-2">
                    <div class="brass-toggle ${item.active?'active':''}" onclick="toggleSkuActive('${item.sku}')"><div class="brass-toggle-knob"></div></div>
                  </div>
                </td>
              </tr>
            `).join('') || `<tr><td colspan="6" class="py-8 text-center text-muted">No SKUs match your filter.</td></tr>`}
          </tbody>
        </table>
      </div>
    </div>
  `;
}

function setCatalogFilter(f) { STATE.catalogFilter = f; renderPage(); }
function setCatalogQuery(q) { STATE.catalogQuery = q; renderPage(); }
function adjustStock(sku, delta) {
  const item = STATE.catalog.find(i => i.sku === sku);
  if (!item) return;
  item.stock = Math.max(0, item.stock + delta);
  saveState();
  logAudit('Catalog', `Adjusted ${sku} stock by ${delta > 0 ? '+' + delta : delta} (now ${item.stock})`, item.stock <= 5 ? 'warn' : 'ok');
  renderPage();
  showToast(`${sku} stock updated → ${item.stock}`, item.stock <= 5 ? 'warn' : 'ok');

  const apiUrl = window.ABSCODE_API_URL || 'http://localhost:8000/api';
  fetch(`${apiUrl}/admin/stock/${encodeURIComponent(sku)}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ delta, actor_email: 'abdulsalim432005@gmail.com' })
  }).catch(() => {});
}
function toggleSkuActive(sku) {
  const item = STATE.catalog.find(i => i.sku === sku);
  if (!item) return;
  item.active = !item.active;
  saveState();
  logAudit('Catalog', `${item.active ? 'Published' : 'Unpublished'} ${sku} on storefront`);
  renderPage();
}
function exportCatalogCsv() {
  const header = 'SKU,Name,Category,Price_INR,Stock,3D_Asset,Active\n';
  const rows = STATE.catalog.map(i => `${i.sku},"${i.name}",${i.category},${i.priceInr},${i.stock},${i.has3d},${i.active}`).join('\n');
  const blob = new Blob([header + rows], { type: 'text/csv' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'abscode-catalog-export.csv';
  a.click();
  logAudit('Catalog', 'Exported full SKU catalog CSV');
  showToast('Exported abscode-catalog-export.csv', 'ok');
}

/* =========================================================
   MODULE 4: PRICING, PROMOS & BUNDLES
========================================================== */
function renderPricing() {
  return `
    ${moduleHeader('PRICING & PROMOS', 'Promotional Rules & Curated Bundles', 'Control coupon redemptions, 0% EMI subvention campaigns, and luxury pairings.')}
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-4">
      <div class="lg:col-span-7 surface-card rounded-2xl p-5 space-y-3">
        <h3 class="font-serif text-xl font-semibold text-main">Active Promo Codes</h3>
        ${STATE.promos.map((p, idx) => `
          <div class="p-3.5 rounded-xl surface-sub flex items-center justify-between gap-3 text-xs">
            <div class="flex-1">
              <div class="flex items-center gap-2">
                <span class="font-mono font-bold text-brass px-2 py-0.5 rounded bg-brass/15">${p.code}</span>
                <span class="text-main font-medium">${p.label}</span>
              </div>
              <div class="mt-2 h-1.5 rounded-full bg-obsidian overflow-hidden">
                <div class="h-full bg-brass" style="width:${Math.min(100, Math.round((p.uses/p.cap)*100))}%"></div>
              </div>
              <div class="text-[10px] font-mono text-muted mt-1">${p.uses} / ${p.cap} redemptions</div>
            </div>
            <div class="brass-toggle ${p.active?'active':''}" onclick="togglePromo(${idx})"><div class="brass-toggle-knob"></div></div>
          </div>
        `).join('')}

        <form onsubmit="addPromo(event)" class="pt-2 flex flex-col sm:flex-row gap-2 text-xs">
          <input required id="newPromoCode" placeholder="CODE (e.g. WINTER10)" class="px-3 py-2 rounded-xl console-input font-mono uppercase sm:w-40" />
          <input required id="newPromoLabel" placeholder="Campaign description" class="px-3 py-2 rounded-xl console-input flex-1" />
          <button type="submit" class="px-4 py-2 rounded-xl bg-brass text-obsidian font-bold">+ Add Promo</button>
        </form>
      </div>

      <div class="lg:col-span-5 surface-card rounded-2xl p-5 space-y-3 text-xs">
        <h3 class="font-serif text-xl font-semibold text-main">Curated Editorial Bundles</h3>
        <div class="p-4 rounded-xl bg-forestDeep hairline-brass text-alabaster space-y-1.5">
          <div class="font-mono text-[10px] text-brass">HOROLOGY + CARRY • SAVE 12%</div>
          <div class="font-serif text-lg font-semibold">The Executive Travel Pair</div>
          <div class="text-alabaster/75">Chronos 40mm Automatic + Full-Grain Weekender Duffel</div>
          <div class="pt-2 flex justify-between font-mono">
            <span class="line-through text-alabaster/45">${fmtMoney(74900)}</span>
            <strong class="text-brass">${fmtMoney(65900)}</strong>
          </div>
        </div>
        <div class="p-4 rounded-xl surface-sub space-y-1.5">
          <div class="font-mono text-[10px] text-brass">AUDIO + FRAGRANCE • SAVE 10%</div>
          <div class="font-serif text-lg font-semibold text-main">Studio Ritual Edition</div>
          <div class="text-muted">Studio ANC Headphones + Santal &amp; Oud Extrait</div>
          <div class="pt-2 flex justify-between font-mono">
            <span class="line-through text-muted">${fmtMoney(47700)}</span>
            <strong class="text-brass">${fmtMoney(42930)}</strong>
          </div>
        </div>
      </div>
    </div>
  `;
}
function togglePromo(i) { STATE.promos[i].active = !STATE.promos[i].active; saveState(); logAudit('Pricing', `Toggled promo ${STATE.promos[i].code}`); renderPage(); }
function addPromo(e) {
  e.preventDefault();
  const code = document.getElementById('newPromoCode').value.trim().toUpperCase();
  const label = document.getElementById('newPromoLabel').value.trim();
  STATE.promos.unshift({ code, label, uses: 0, cap: 250, active: true });
  saveState(); logAudit('Pricing', `Created promo code ${code}`, 'ok'); renderPage(); showToast(`Promo ${code} activated`, 'ok');
}

/* =========================================================
   MODULE 5: WAREHOUSES (4 GLOBAL HUBS)
========================================================== */
function renderWarehouses() {
  return `
    ${moduleHeader('FULFILLMENT', 'Global Warehouse Network (4 Hubs)', 'Monitor regional stock distribution, dispatch SLA, and rebalance units across hubs.')}
    <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
      ${STATE.warehouses.map((w, idx) => `
        <div class="spotlight-card surface-card rounded-2xl p-5 space-y-3 text-xs">
          <div class="flex items-center justify-between">
            <div>
              <span class="font-mono text-[10px] px-2 py-0.5 rounded-full bg-brass/15 text-brass font-bold">${w.code}</span>
              <h3 class="font-serif text-xl font-semibold text-main mt-1">${w.city}</h3>
              <div class="text-muted">${w.region}</div>
            </div>
            <span class="px-2.5 py-1 rounded-full ${w.status==='Optimal'?'bg-sage/15 text-sage':'bg-brass/15 text-brass'} font-mono text-[10px]">${w.status}</span>
          </div>
          <div class="grid grid-cols-3 gap-2 pt-1 text-center">
            <div class="p-2.5 rounded-xl surface-sub"><div class="text-[10px] text-muted">Units</div><div class="font-mono font-bold text-main text-sm mt-0.5">${w.stock}</div></div>
            <div class="p-2.5 rounded-xl surface-sub"><div class="text-[10px] text-muted">Capacity</div><div class="font-mono font-bold text-brass text-sm mt-0.5">${w.capacity}%</div></div>
            <div class="p-2.5 rounded-xl surface-sub"><div class="text-[10px] text-muted">Avg SLA</div><div class="font-mono font-bold text-sage text-sm mt-0.5">${w.sla}</div></div>
          </div>
          <div class="h-2 rounded-full surface-sub overflow-hidden">
            <div class="h-full bg-brass rounded-full" style="width:${w.capacity}%"></div>
          </div>
          <div class="flex justify-end">
            <button onclick="rebalanceHub(${idx})" class="px-3.5 py-1.5 rounded-full surface-sub hover:border-brass text-brass font-semibold">Dispatch +50 Replenishment →</button>
          </div>
        </div>
      `).join('')}
    </div>
  `;
}
function rebalanceHub(idx) {
  const w = STATE.warehouses[idx];
  w.stock += 50;
  w.capacity = Math.min(98, w.capacity + 2);
  saveState(); logAudit('Warehouses', `Dispatched +50 replenishment units to ${w.code} (${w.city})`, 'ok'); renderPage(); showToast(`+50 units queued for ${w.city}`, 'ok');
}

/* =========================================================
   MODULE 6: ORDERS & RMA
========================================================== */
function renderOrders() {
  const statuses = ['All', 'Processing', 'Dispatched', 'Delivered', 'RMA Requested'];
  const filtered = STATE.orders.filter(o => STATE.orderFilter === 'All' || o.status === STATE.orderFilter);
  return `
    ${moduleHeader('ORDERS & RMA', 'Global Order Dispatch & Returns', 'Update fulfillment state live and process cross-border RMA requests.')}
    <div class="surface-card rounded-2xl p-4 sm:p-5 space-y-4">
      <div class="flex flex-wrap gap-1.5">
        ${statuses.map(s => `<button onclick="setOrderFilter('${s}')" class="px-3 py-1.5 rounded-full text-xs ${STATE.orderFilter===s?'bg-brass text-obsidian font-bold':'surface-sub text-muted hover:text-main'}">${s}</button>`).join('')}
      </div>
      <div class="overflow-x-auto">
        <table class="w-full text-left text-xs min-w-[660px]">
          <thead class="text-muted font-mono text-[10px] uppercase hairline-b">
            <tr>
              <th class="py-2.5 pr-3">Order &amp; Customer</th>
              <th class="py-2.5 px-3">Region / Hub</th>
              <th class="py-2.5 px-3">Payment Rail</th>
              <th class="py-2.5 px-3">Amount</th>
              <th class="py-2.5 pl-3 text-right">Fulfillment Status</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-alabaster/10">
            ${filtered.map(o => `
              <tr class="hover:bg-forestDeep/20 transition">
                <td class="py-3 pr-3"><div class="font-semibold text-main">${o.id} • ${o.customer}</div><div class="text-[10px] text-muted">${o.time}</div></td>
                <td class="py-3 px-3">${o.flag} ${o.region} <span class="font-mono text-[10px] text-brass ml-1">${o.hub}</span></td>
                <td class="py-3 px-3"><span class="px-2 py-0.5 rounded-full surface-sub font-mono text-[10px]">${o.rail}</span></td>
                <td class="py-3 px-3 font-mono font-bold text-main tabular-nums">${fmtMoney(o.amountInr)}</td>
                <td class="py-3 pl-3 text-right">
                  <select onchange="updateOrderStatus('${o.id}', this.value)" class="px-2.5 py-1.5 rounded-xl console-input text-[11px] font-medium">
                    ${['Processing', 'Dispatched', 'Delivered', 'RMA Requested', 'RMA Approved'].map(st => `<option ${o.status===st?'selected':''}>${st}</option>`).join('')}
                  </select>
                </td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    </div>
  `;
}
function setOrderFilter(f) { STATE.orderFilter = f; renderPage(); }
function updateOrderStatus(id, status) {
  const o = STATE.orders.find(x => x.id === id);
  if (!o) return;
  o.status = status;
  saveState(); logAudit('Orders', `Updated ${id} status → ${status}`, 'ok'); renderPage(); showToast(`${id} marked ${status}`, 'ok');
}

/* =========================================================
   MODULE 7: PAYMENTS, BIN & 0% EMI SIMULATOR
========================================================== */
function renderEmi() {
  return `
    ${moduleHeader('PAYMENTS & 0% EMI', 'Payment Rails & BIN Eligibility Engine', 'Simulate zero-cost EMI installments by card BIN and monitor gateway health.')}
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-4">
      <div class="lg:col-span-6 surface-card rounded-2xl p-5 space-y-4 text-xs">
        <h3 class="font-serif text-xl font-semibold text-main">Live 0% EMI &amp; BIN Calculator</h3>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label class="block text-muted mb-1">Cart Value (INR ₹)</label>
            <input id="emiAmt" type="number" value="48500" oninput="calcEmi()" class="w-full px-3.5 py-2.5 rounded-xl console-input font-mono" />
          </div>
          <div>
            <label class="block text-muted mb-1">Issuer Card BIN (6 digits)</label>
            <input id="emiBin" value="437551" maxlength="6" oninput="calcEmi()" class="w-full px-3.5 py-2.5 rounded-xl console-input font-mono" />
          </div>
        </div>
        <div id="emiOut" class="grid grid-cols-3 gap-2.5 pt-1"></div>
      </div>

      <div class="lg:col-span-6 surface-card rounded-2xl p-5 space-y-3 text-xs">
        <h3 class="font-serif text-xl font-semibold text-main">Active Settlement Rails</h3>
        ${[
          { name: 'Razorpay UPI & Domestic BINs', success: '99.4%', latency: '210ms', status: 'Healthy' },
          { name: 'Stripe Global 3DS2 (US/EU/UK)', success: '98.9%', latency: '340ms', status: 'Healthy' },
          { name: 'Apple Pay Express Checkout', success: '99.7%', latency: '180ms', status: 'Healthy' },
          { name: 'HDFC / ICICI / Amex 0% Subvention', success: '99.1%', latency: '295ms', status: 'Active' }
        ].map(r => `
          <div class="p-3 rounded-xl surface-sub flex items-center justify-between">
            <div>
              <div class="font-semibold text-main">${r.name}</div>
              <div class="font-mono text-[10px] text-muted">Auth rate: ${r.success} • ${r.latency}</div>
            </div>
            <span class="px-2.5 py-0.5 rounded-full bg-sage/15 text-sage font-mono text-[10px]">${r.status}</span>
          </div>
        `).join('')}
      </div>
    </div>
  `;
}
function calcEmi() {
  const amtEl = document.getElementById('emiAmt');
  const binEl = document.getElementById('emiBin');
  const out = document.getElementById('emiOut');
  if (!amtEl || !out) return;
  const amt = Math.max(1000, Number(amtEl.value) || 0);
  const bin = (binEl.value || '').trim();
  const bank = bin.startsWith('4') ? 'HDFC / Visa Infinite' : bin.startsWith('5') ? 'ICICI / Mastercard World' : 'Amex Platinum';
  out.innerHTML = [3, 6, 12].map(m => `
    <div class="p-3 rounded-xl surface-sub text-center">
      <div class="font-mono text-[10px] text-brass">${m} MONTHS • 0%</div>
      <div class="font-serif text-lg font-bold text-main mt-1 tabular-nums">${fmtMoney(amt / m)}</div>
      <div class="text-[9.5px] text-muted mt-0.5 truncate">${bank}</div>
    </div>
  `).join('');
}

/* =========================================================
   MODULE 8: FX RATES, VAT & DUTIES
========================================================== */
function renderFx() {
  return `
    ${moduleHeader('FX & TAXATION', 'Multi-Currency FX, VAT & Landed Duty', 'Configure settlement FX markup and preview cross-border DDP landed checkout totals.')}
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 text-xs">
      <div class="lg:col-span-6 surface-card rounded-2xl p-5 space-y-3">
        <div class="flex justify-between items-center">
          <h3 class="font-serif text-xl font-semibold text-main">Live Spot + Spread Table</h3>
          <span class="font-mono text-[10px] text-brass">Spread: +${STATE.fxSpread}%</span>
        </div>
        <div class="divide-y divide-alabaster/10">
          <div class="py-2.5 flex justify-between"><span>INR → USD (United States)</span><strong class="font-mono text-brass">1 USD = ₹83.40</strong></div>
          <div class="py-2.5 flex justify-between"><span>INR → EUR (Germany / EU)</span><strong class="font-mono text-brass">1 EUR = ₹90.85</strong></div>
          <div class="py-2.5 flex justify-between"><span>INR → AED (UAE / Dubai)</span><strong class="font-mono text-brass">1 AED = ₹22.71</strong></div>
          <div class="py-2.5 flex justify-between"><span>INR → GBP (United Kingdom)</span><strong class="font-mono text-brass">1 GBP = ₹106.20</strong></div>
        </div>
        <div class="pt-2">
          <label class="flex justify-between text-muted mb-1"><span>FX Hedging Spread</span><span class="font-mono text-brass">${STATE.fxSpread}%</span></label>
          <input type="range" min="0" max="3" step="0.25" value="${STATE.fxSpread}" oninput="updateFxSpread(this.value)" class="w-full accent-[#C6A874]" />
        </div>
      </div>

      <div class="lg:col-span-6 surface-card rounded-2xl p-5 space-y-3">
        <h3 class="font-serif text-xl font-semibold text-main">DDP Landed Cost Estimator</h3>
        <div class="grid grid-cols-2 gap-3">
          <div>
            <label class="block text-muted mb-1">Base Price (INR)</label>
            <input id="fxBase" type="number" value="48500" oninput="calcLanded()" class="w-full px-3 py-2 rounded-xl console-input font-mono" />
          </div>
          <div>
            <label class="block text-muted mb-1">Destination Corridor</label>
            <select id="fxDest" onchange="calcLanded()" class="w-full px-3 py-2 rounded-xl console-input">
              <option value="0.18">India (18% GST)</option>
              <option value="0.19">Germany (19% MwSt)</option>
              <option value="0.05">UAE (5% VAT)</option>
              <option value="0.08">USA (~8% State Tax)</option>
            </select>
          </div>
        </div>
        <div id="fxLandedOut" class="p-4 rounded-xl bg-forestDeep hairline-brass text-alabaster space-y-1.5 font-mono"></div>
      </div>
    </div>
  `;
}
function updateFxSpread(v) { STATE.fxSpread = Number(v); saveState(); renderPage(); calcLanded(); }
function calcLanded() {
  const bEl = document.getElementById('fxBase');
  const dEl = document.getElementById('fxDest');
  const out = document.getElementById('fxLandedOut');
  if (!bEl || !out) return;
  const base = Number(bEl.value) || 0;
  const taxRate = Number(dEl.value) || 0;
  const fxFee = base * (STATE.fxSpread / 100);
  const tax = (base + fxFee) * taxRate;
  const total = base + fxFee + tax;
  out.innerHTML = `
    <div class="flex justify-between text-alabaster/75"><span>Base + FX Hedge (${STATE.fxSpread}%)</span><span>${fmtMoney(base + fxFee)}</span></div>
    <div class="flex justify-between text-alabaster/75"><span>Estimated VAT / GST (${Math.round(taxRate*100)}%)</span><span>${fmtMoney(tax)}</span></div>
    <div class="flex justify-between text-brass text-sm font-bold pt-2 border-t border-alabaster/15"><span>Customer Landed Total</span><span>${fmtMoney(total)}</span></div>
  `;
}

/* =========================================================
   MODULE 9: CUSTOMERS, OTP & OAUTH 2FA
========================================================== */
function renderCustomers() {
  const customers = [
    { name: 'Aarav Sen', email: 'aarav.sen@atelier.in', tier: 'Atelier VIP', orders: 7, ltv: 284500, auth: 'Passkey + 2FA' },
    { name: 'Claire Bennett', email: 'c.bennett@studio.us', tier: 'Atelier VIP', orders: 4, ltv: 312000, auth: 'Google OAuth' },
    { name: 'Tariq Al-Mansoor', email: 'tariq@dxb.ae', tier: 'Verified', orders: 3, ltv: 168400, auth: 'SMS OTP' },
    { name: 'Lukas Weber', email: 'lukas.w@berlin.de', tier: 'Verified', orders: 2, ltv: 118900, auth: 'Passkey + 2FA' }
  ];
  return `
    ${moduleHeader('CUSTOMERS & AUTH', 'Client Directory, OTP & OAuth 2FA', 'Review high-LTV buyers and enforce authentication policies.')}
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 text-xs">
      <div class="lg:col-span-8 surface-card rounded-2xl p-5 space-y-3">
        <h3 class="font-serif text-xl font-semibold text-main">Top Client Accounts</h3>
        <div class="divide-y divide-alabaster/10">
          ${customers.map(c => `
            <div class="py-3 flex flex-wrap items-center justify-between gap-2">
              <div>
                <div class="font-semibold text-main">${c.name} <span class="ml-1.5 px-2 py-0.5 rounded-full bg-brass/15 text-brass font-mono text-[9.5px]">${c.tier}</span></div>
                <div class="text-muted text-[11px]">${c.email} • ${c.orders} orders</div>
              </div>
              <div class="text-right">
                <div class="font-mono font-bold text-main">${fmtMoney(c.ltv)}</div>
                <div class="font-mono text-[10px] text-sage">${c.auth}</div>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
      <div class="lg:col-span-4 surface-card rounded-2xl p-5 space-y-3">
        <h3 class="font-serif text-xl font-semibold text-main">Auth &amp; 2FA Guardrails</h3>
        ${[
          { k: 'enforce2fa', title: 'Enforce Admin 2FA', sub: 'TOTP + Hardware Passkey required' },
          { k: 'otpRateLimit', title: 'SMS OTP Rate Limiter', sub: 'Max 3 OTPs / 10m per IP' },
          { k: 'passkeyLogin', title: 'WebAuthn Passkeys', sub: 'Passwordless biometric login' }
        ].map(item => `
          <div class="p-3 rounded-xl surface-sub flex items-center justify-between gap-2">
            <div><div class="font-semibold text-main">${item.title}</div><div class="text-[10.5px] text-muted">${item.sub}</div></div>
            <div class="brass-toggle ${STATE.security[item.k]?'active':''}" onclick="toggleSec('${item.k}')"><div class="brass-toggle-knob"></div></div>
          </div>
        `).join('')}
      </div>
    </div>
  `;
}
function toggleSec(k) { STATE.security[k] = !STATE.security[k]; saveState(); logAudit('Security', `Toggled ${k} → ${STATE.security[k]}`); renderPage(); }

/* =========================================================
   MODULE 10: AI CONCIERGE (LANGCHAIN SANDBOX)
========================================================== */
function renderConcierge() {
  return `
    ${moduleHeader('AI CONCIERGE', 'LangChain Storefront Assistant', 'Configure RAG catalog grounding and test live customer queries.')}
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 text-xs">
      <div class="lg:col-span-5 surface-card rounded-2xl p-5 space-y-3.5">
        <h3 class="font-serif text-xl font-semibold text-main">Runtime Parameters</h3>
        <div>
          <label class="flex justify-between text-muted mb-1"><span>Response Temperature</span><span class="font-mono text-brass">${STATE.concierge.temp}</span></label>
          <input type="range" min="0" max="1" step="0.1" value="${STATE.concierge.temp}" oninput="STATE.concierge.temp=Number(this.value); saveState(); renderPage();" class="w-full accent-[#C6A874]" />
        </div>
        <div class="p-3 rounded-xl surface-sub flex items-center justify-between">
          <div><div class="font-semibold text-main">Live Catalog RAG Sync</div><div class="text-[10.5px] text-muted">${STATE.catalog.length} SKUs indexed in vector store</div></div>
          <div class="brass-toggle ${STATE.concierge.ragSync?'active':''}" onclick="STATE.concierge.ragSync=!STATE.concierge.ragSync; saveState(); renderPage();"><div class="brass-toggle-knob"></div></div>
        </div>
        <div class="p-3 rounded-xl surface-sub flex items-center justify-between">
          <div><div class="font-semibold text-main">0% EMI Policy Guardrail</div><div class="text-[10.5px] text-muted">Prevents hallucinated discount quotes</div></div>
          <div class="brass-toggle ${STATE.concierge.emiGuardrail?'active':''}" onclick="STATE.concierge.emiGuardrail=!STATE.concierge.emiGuardrail; saveState(); renderPage();"><div class="brass-toggle-knob"></div></div>
        </div>
      </div>

      <div class="lg:col-span-7 surface-card rounded-2xl p-5 flex flex-col justify-between gap-3">
        <div class="flex items-center justify-between">
          <h3 class="font-serif text-xl font-semibold text-main">Live Concierge Prompt Sandbox</h3>
          <span class="font-mono text-[10px] text-sage">● GROUNDED</span>
        </div>
        <div id="conciergeChat" class="p-3.5 rounded-xl surface-sub h-48 overflow-y-auto space-y-2.5">
          <div class="p-2.5 rounded-xl bg-forestDeep text-alabaster max-w-[85%]">
            <div class="font-mono text-[9.5px] text-brass mb-0.5">ABS CODE CONCIERGE</div>
            Hello! Ask me about stock availability, 0% EMI plans, or global shipping duties across our ${STATE.catalog.length} curated products.
          </div>
        </div>
        <form onsubmit="askConcierge(event)" class="flex gap-2">
          <input id="conciergeInput" placeholder="Try: 'Is Chronos 40mm in stock with 0% EMI?'" class="flex-1 px-3.5 py-2.5 rounded-xl console-input" />
          <button type="submit" class="px-4 py-2.5 rounded-xl bg-brass text-obsidian font-bold">Send</button>
        </form>
      </div>
    </div>
  `;
}
function askConcierge(e) {
  e.preventDefault();
  const inp = document.getElementById('conciergeInput');
  const box = document.getElementById('conciergeChat');
  const q = inp.value.trim();
  if (!q) return;
  inp.value = '';
  box.innerHTML += `<div class="ml-auto p-2.5 rounded-xl bg-brass text-obsidian font-medium max-w-[80%]">${q}</div>`;

  const ql = q.toLowerCase();
  const hit = STATE.catalog.find(p => ql.includes(p.name.split(' ')[0].toLowerCase()) || ql.includes(p.sku.toLowerCase()));
  let reply = `All orders over ${fmtMoney(25000)} qualify for 0% EMI (3–12 months) and insured global shipping from our Kolkata, Mumbai, Frankfurt, and Dubai hubs.`;
  if (hit) {
    reply = `<strong>${hit.name} (${hit.sku})</strong> is currently <strong>${hit.stock > 0 ? hit.stock + ' units in stock' : 'out of stock'}</strong> at ${fmtMoney(hit.priceInr)} — eligible for 0% EMI from ${fmtMoney(hit.priceInr / 6)}/mo${hit.has3d ? ' with interactive 3D preview' : ''}.`;
  } else if (ql.includes('duty') || ql.includes('germany') || ql.includes('ship')) {
    reply = `Shipments to Germany &amp; EU dispatch from our <strong>Frankfurt (DE-FRA)</strong> hub with DDP checkout (19% MwSt calculated transparently at checkout, zero surprise customs delays).`;
  }
  setTimeout(() => {
    box.innerHTML += `<div class="p-2.5 rounded-xl bg-forestDeep text-alabaster max-w-[88%]"><div class="font-mono text-[9.5px] text-brass mb-0.5">CONCIERGE • RAG</div>${reply}</div>`;
    box.scrollTop = box.scrollHeight;
  }, 240);
}

/* =========================================================
   MODULE 11: EXTERNAL LINK SLOTS (LINK ONLY)
========================================================== */
function renderIntegrations() {
  return `
    ${moduleHeader('EXTERNAL LINK SLOTS', 'Plug & Link Microservices', 'Connect standalone backend services (Webhook Dispatcher, Feedback API) without bloated embedded panels.')}
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 text-xs">
      <div class="lg:col-span-7 space-y-3">
        ${STATE.integrations.map(intg => `
          <div class="surface-card rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div class="space-y-1 min-w-0">
              <div class="flex items-center gap-2">
                <span class="w-2.5 h-2.5 rounded-full ${intg.active ? 'bg-sage' : 'bg-terracotta'}"></span>
                <span class="font-serif text-lg font-semibold text-main">${intg.name}</span>
                <span class="px-2 py-0.5 rounded-full bg-brass/15 text-brass font-mono text-[9.5px]">${intg.badge}</span>
              </div>
              <div class="font-mono text-[11px] text-muted truncate">${intg.url}</div>
              <div class="text-[10.5px] text-muted">Events: <span class="text-main">${intg.events}</span></div>
            </div>
            <div class="flex items-center gap-2.5 shrink-0">
              <button onclick="pingEndpoint('${intg.id}')" class="px-3 py-1.5 rounded-full surface-sub hover:border-brass font-mono text-[11px] text-sage">Test Ping (${intg.latency})</button>
              <div class="brass-toggle ${intg.active?'active':''}" onclick="toggleIntegration('${intg.id}')"><div class="brass-toggle-knob"></div></div>
            </div>
          </div>
        `).join('')}
      </div>

      <form onsubmit="addIntegration(event)" class="lg:col-span-5 surface-card rounded-2xl p-5 space-y-3">
        <h3 class="font-serif text-xl font-semibold text-main">Link New External Project</h3>
        <div>
          <label class="block text-muted mb-1">Service Name</label>
          <input required id="intName" placeholder="e.g. Threat Intel / Fraud Engine" class="w-full px-3.5 py-2.5 rounded-xl console-input" />
        </div>
        <div>
          <label class="block text-muted mb-1">Endpoint URL</label>
          <input required type="url" id="intUrl" placeholder="https://api.abscode.store/v1/hook" class="w-full px-3.5 py-2.5 rounded-xl console-input font-mono" />
        </div>
        <div>
          <label class="block text-muted mb-1">Subscribed Events</label>
          <input required id="intEvents" placeholder="order.paid, stock.low" class="w-full px-3.5 py-2.5 rounded-xl console-input font-mono" />
        </div>
        <button type="submit" class="w-full py-2.5 rounded-full bg-brass hover:bg-brassLight text-obsidian font-bold">+ Save Link Slot</button>
      </form>
    </div>
  `;
}
function toggleIntegration(id) {
  const i = STATE.integrations.find(x => x.id === id);
  if (!i) return;
  i.active = !i.active;
  saveState(); logAudit('Links', `${i.active ? 'Enabled' : 'Paused'} external link: ${i.name}`, i.active ? 'ok' : 'warn'); renderPage(); showToast(`${i.name} ${i.active ? 'enabled' : 'paused'}`);
}
function pingEndpoint(id) {
  const i = STATE.integrations.find(x => x.id === id);
  if (!i) return;
  const ms = Math.floor(24 + Math.random() * 48);
  i.latency = `${ms}ms`;
  saveState(); logAudit('Links', `Pinged ${i.name} → 200 OK (${ms}ms)`, 'ok'); renderPage(); showToast(`${i.name}: 200 OK (${ms}ms)`, 'ok');
}
function addIntegration(e) {
  e.preventDefault();
  const name = document.getElementById('intName').value.trim();
  const url = document.getElementById('intUrl').value.trim();
  const events = document.getElementById('intEvents').value.trim();
  STATE.integrations.push({ id: 'ext_' + Date.now(), name, url, events, latency: '42ms', active: true, badge: 'HMAC-SHA256' });
  saveState(); logAudit('Links', `Linked external service: ${name}`, 'ok'); renderPage(); showToast(`Linked ${name}`, 'ok');
}

/* =========================================================
   MODULE 12: STOREFRONT CMS & BANNERS
========================================================== */
function renderCms() {
  return `
    ${moduleHeader('STOREFRONT CMS', 'Editorial Hero & Announcement Control', 'Edit live copy on abscode.store with instant storefront preview.')}
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 text-xs">
      <div class="lg:col-span-6 surface-card rounded-2xl p-5 space-y-3">
        <div class="flex items-center justify-between">
          <span class="font-semibold text-main">Top Announcement Ribbon</span>
          <div class="brass-toggle ${STATE.cms.bannerActive?'active':''}" onclick="STATE.cms.bannerActive=!STATE.cms.bannerActive; saveState(); renderPage();"><div class="brass-toggle-knob"></div></div>
        </div>
        <div>
          <label class="block text-muted mb-1">Announcement Copy</label>
          <input value="${STATE.cms.announcement}" oninput="STATE.cms.announcement=this.value; saveState(); updateCmsPreview();" class="w-full px-3.5 py-2.5 rounded-xl console-input" />
        </div>
        <div>
          <label class="block text-muted mb-1">Hero Editorial Headline</label>
          <input value="${STATE.cms.heroTitle}" oninput="STATE.cms.heroTitle=this.value; saveState(); updateCmsPreview();" class="w-full px-3.5 py-2.5 rounded-xl console-input font-serif text-base" />
        </div>
        <div>
          <label class="block text-muted mb-1">Hero Subheadline</label>
          <textarea rows="2" oninput="STATE.cms.heroSub=this.value; saveState(); updateCmsPreview();" class="w-full px-3.5 py-2.5 rounded-xl console-input">${STATE.cms.heroSub}</textarea>
        </div>
        <button onclick="logAudit('CMS', 'Published live storefront hero & banner changes', 'ok'); showToast('Storefront CMS published live', 'ok');" class="px-5 py-2.5 rounded-full bg-brass text-obsidian font-bold">Publish to abscode.store</button>
      </div>

      <div class="lg:col-span-6 surface-card rounded-2xl p-5 flex flex-col justify-between">
        <div class="font-mono text-[10px] text-brass mb-2">LIVE STOREFRONT PREVIEW</div>
        <div class="rounded-2xl overflow-hidden border border-brass/35 bg-[#121D19] text-alabaster">
          <div id="cmsPrevBar" class="${STATE.cms.bannerActive?'':'hidden'} bg-brass text-obsidian text-[10px] font-semibold text-center py-1.5 px-3">${STATE.cms.announcement}</div>
          <div class="p-6 space-y-3">
            <div class="font-brand font-bold tracking-[0.14em] text-xs text-brass">ABS CODE</div>
            <h4 id="cmsPrevTitle" class="font-serif text-2xl sm:text-3xl leading-tight">${STATE.cms.heroTitle}</h4>
            <p id="cmsPrevSub" class="text-xs text-alabaster/75 max-w-sm">${STATE.cms.heroSub}</p>
            <span class="inline-block px-4 py-2 rounded bg-brass text-obsidian font-semibold text-[11px]">${STATE.cms.ctaText}</span>
          </div>
          <div class="bg-alabaster text-obsidian grid grid-cols-4 gap-1 px-4 py-2.5 font-serif text-[10px] font-semibold">
            <span>01 GLOBAL</span><span>02 0% EMI</span><span>03 REVIEWS API</span><span>04 WARRANTY</span>
          </div>
        </div>
      </div>
    </div>
  `;
}
function updateCmsPreview() {
  const b = document.getElementById('cmsPrevBar');
  const t = document.getElementById('cmsPrevTitle');
  const s = document.getElementById('cmsPrevSub');
  if (b) b.textContent = STATE.cms.announcement;
  if (t) t.textContent = STATE.cms.heroTitle;
  if (s) s.textContent = STATE.cms.heroSub;
}

/* =========================================================
   MODULE 13: APPEARANCE & MOTION
========================================================== */
function renderAppearance() {
  return `
    ${moduleHeader('APPEARANCE', 'Theme, Typography & Entrance Motion', 'Customize your workspace palette, editorial typeface, or replay the opening logo flight.')}
    <div class="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
      <div class="surface-card rounded-2xl p-5 space-y-3">
        <h3 class="font-serif text-lg font-semibold text-main">Color Mode</h3>
        <div class="grid grid-cols-2 gap-2">
          <button onclick="STATE.theme='dark'; saveState(); applyPreferences(); renderPage();" class="p-3 rounded-xl border ${STATE.theme==='dark'?'border-brass bg-obsidian text-alabaster':'surface-sub text-muted'} font-semibold">☾ Obsidian</button>
          <button onclick="STATE.theme='light'; saveState(); applyPreferences(); renderPage();" class="p-3 rounded-xl border ${STATE.theme==='light'?'border-brass bg-alabaster text-obsidian':'surface-sub text-muted'} font-semibold">☀ Alabaster</button>
        </div>
      </div>
      <div class="surface-card rounded-2xl p-5 space-y-3">
        <h3 class="font-serif text-lg font-semibold text-main">Typography System</h3>
        <div class="flex flex-col gap-1.5">
          ${['Plus Jakarta Sans (UI)', 'Newsreader (Editorial)', 'JetBrains Mono (Ops)'].map((name, i) => `
            <button onclick="STATE.fontIdx=${i}; saveState(); applyPreferences(); renderPage();" class="text-left px-3 py-2 rounded-xl ${STATE.fontIdx===i?'bg-brass text-obsidian font-bold':'surface-sub text-main'}">${name}</button>
          `).join('')}
        </div>
      </div>
      <div class="surface-card rounded-2xl p-5 space-y-3">
        <h3 class="font-serif text-lg font-semibold text-main">Motion &amp; Workspace</h3>
        <button onclick="replayIntro()" class="w-full py-2.5 rounded-full bg-brass text-obsidian font-bold">Replay Opening Logo Flight</button>
        <button onclick="resetDemoState()" class="w-full py-2.5 rounded-full surface-sub text-terracotta hover:border-terracotta">Reset Demo State</button>
      </div>
    </div>
  `;
}
function resetDemoState() {
  localStorage.removeItem(STORAGE_KEY);
  STATE = structuredClone(DEFAULT_STATE);
  applyPreferences();
  switchPage('overview');
  showToast('Console reset to default operational state');
}

/* =========================================================
   MODULE 14: AUDIT LOGS & SECURITY
========================================================== */
function renderAudit() {
  return `
    ${moduleHeader('AUDIT & SECURITY', 'Immutable Operations Trail', 'Every inventory edit, status change, and webhook ping is recorded with 2FA actor attribution.')}
    <div class="surface-card rounded-2xl p-4 sm:p-5 space-y-2.5 text-xs">
      ${STATE.auditLogs.map(l => `
        <div class="p-3 rounded-xl surface-sub flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div class="flex items-start sm:items-center gap-2.5">
            <span class="w-2 h-2 mt-1 sm:mt-0 rounded-full shrink-0 ${l.level==='warn'?'bg-terracotta':l.level==='ok'?'bg-sage':'bg-brass'}"></span>
            <div>
              <div class="text-main font-medium">${l.action}</div>
              <div class="font-mono text-[10px] text-muted">${l.actor} • ${l.module}</div>
            </div>
          </div>
          <span class="font-mono text-[10.5px] text-brass shrink-0">${l.ts} IST</span>
        </div>
      `).join('')}
    </div>
  `;
}

function moduleHeader(tag, title, sub, extraHtml = '') {
  return `
    <div class="rounded-2xl bg-forestDeep hairline-brass p-4 sm:p-5 flex flex-wrap items-center justify-between gap-3 text-alabaster">
      <div>
        <span class="px-2.5 py-0.5 rounded-full bg-brass text-obsidian font-mono text-[9.5px] font-bold tracking-wider">${tag}</span>
        <h1 class="font-serif text-2xl sm:text-3xl font-semibold mt-1.5">${title}</h1>
        <p class="text-xs text-alabaster/70 mt-0.5">${sub}</p>
      </div>
      <div class="flex items-center gap-2">
        ${extraHtml}
        ${STATE.page !== 'overview' ? `<button onclick="switchPage('overview')" class="px-3.5 py-2 rounded-full bg-obsidian/80 text-alabaster text-xs hairline hover:border-brass">← Overview</button>` : ''}
      </div>
    </div>
  `;
}

/* =========================================================
   MODALS, DRAWER, COMMAND PALETTE & NOTIFICATIONS
========================================================== */
function openProductModal() { document.getElementById('productModal').classList.remove('hidden'); }
function closeProductModal() { document.getElementById('productModal').classList.add('hidden'); }
function submitNewProduct(e) {
  e.preventDefault();
  const name = document.getElementById('npName').value.trim();
  const sku = document.getElementById('npSku').value.trim().toUpperCase();
  const category = document.getElementById('npCategory').value;
  const priceInr = Number(document.getElementById('npPrice').value) || 15000;
  const stock = Number(document.getElementById('npStock').value) || 10;
  const has3d = document.getElementById('np3d').checked;
  STATE.catalog.unshift({ sku, name, category, priceInr, stock, has3d, active: true, sales: 0 });
  saveState();
  logAudit('Catalog', `Published new SKU ${sku} (${name}) at ${fmtMoney(priceInr)}`, 'ok');
  closeProductModal();
  e.target.reset();
  switchPage('catalog');
  showToast(`Published ${sku} to storefront`, 'ok');
}

function openMobileDrawer() {
  const list = document.getElementById('mobileDrawerList');
  list.innerHTML = MODULES.map(m => `
    <button onclick="switchPage('${m.id}')" class="w-full text-left px-3.5 py-2.5 rounded-xl flex items-center justify-between ${STATE.page===m.id ? 'bg-brass text-obsidian font-bold' : 'text-main hover:bg-forestDeep/40'}">
      <span>${m.name}</span>
      <span class="font-mono text-[9.5px] opacity-60">${m.group}</span>
    </button>
  `).join('');
  document.getElementById('mobileDrawer').classList.remove('hidden');
}
function closeMobileDrawer() { document.getElementById('mobileDrawer').classList.add('hidden'); }

function openCommandPalette() {
  document.getElementById('cmdModal').classList.remove('hidden');
  const inp = document.getElementById('cmdInput');
  inp.value = '';
  renderCommandResults('');
  setTimeout(() => inp.focus(), 40);
}
function closeCommandPalette() { document.getElementById('cmdModal').classList.add('hidden'); }
function renderCommandResults(q) {
  const ql = q.trim().toLowerCase();
  const out = document.getElementById('cmdResults');
  const modHits = MODULES.filter(m => !ql || m.name.toLowerCase().includes(ql)).map(m => `
    <button onclick="closeCommandPalette(); switchPage('${m.id}')" class="w-full text-left px-3.5 py-2.5 rounded-xl hover:bg-brass/15 flex items-center justify-between">
      <span class="text-main font-medium">${m.name}</span>
      <span class="font-mono text-[10px] text-brass">MODULE</span>
    </button>
  `);
  const skuHits = STATE.catalog.filter(s => ql && (s.name.toLowerCase().includes(ql) || s.sku.toLowerCase().includes(ql))).map(s => `
    <button onclick="closeCommandPalette(); STATE.catalogQuery='${s.sku}'; switchPage('catalog')" class="w-full text-left px-3.5 py-2.5 rounded-xl hover:bg-brass/15 flex items-center justify-between">
      <span class="text-main">${s.name} <span class="font-mono text-muted">(${s.sku})</span></span>
      <span class="font-mono text-[10px] text-sage">QTY ${s.stock}</span>
    </button>
  `);
  const quickActions = !ql ? `
    <div class="px-3 pt-2 pb-1 font-mono text-[9.5px] uppercase text-muted">Quick Actions</div>
    <button onclick="closeCommandPalette(); openProductModal()" class="w-full text-left px-3.5 py-2 rounded-xl hover:bg-brass/15 text-brass font-semibold">+ Publish New Product</button>
    <button onclick="closeCommandPalette(); toggleTheme()" class="w-full text-left px-3.5 py-2 rounded-xl hover:bg-brass/15 text-main">Toggle Obsidian / Alabaster Theme</button>
    <button onclick="closeCommandPalette(); replayIntro()" class="w-full text-left px-3.5 py-2 rounded-xl hover:bg-brass/15 text-main">Replay Opening Logo Transition</button>
  ` : '';
  out.innerHTML = [...skuHits, ...modHits].join('') + quickActions || `<div class="p-4 text-center text-muted">No matches for "${q}"</div>`;
}

function toggleNotifications() { document.getElementById('notifPopover').classList.toggle('hidden'); }
function clearNotifDot() { document.getElementById('notifDot').classList.add('hidden'); document.getElementById('notifPopover').classList.add('hidden'); showToast('All alerts marked read'); }
function renderNotifications() {
  const el = document.getElementById('notifList');
  if (!el) return;
  el.innerHTML = STATE.auditLogs.slice(0, 5).map(l => `
    <div class="p-2.5 rounded-xl surface-sub">
      <div class="text-main font-medium">${l.action}</div>
      <div class="font-mono text-[9.5px] text-muted mt-0.5">${l.module} • ${l.ts}</div>
    </div>
  `).join('');
}

function toggleEl(id) {
  const el = document.getElementById(id);
  if (el) el.classList.toggle('hidden');
  const chev = document.getElementById('mobileQuickChevron');
  if (chev && id === 'mobileQuickCatalog') chev.classList.toggle('rotate-180');
}

/* Subtle Cursor Spotlight on Bento Cards */
function bindSpotlightCards() {
  document.querySelectorAll('.spotlight-card').forEach(card => {
    card.onmousemove = e => {
      const r = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${e.clientX - r.left}px`);
      card.style.setProperty('--my', `${e.clientY - r.top}px`);
    };
  });
  if (STATE.page === 'emi') calcEmi();
  if (STATE.page === 'fx') calcLanded();
}

/* Keyboard Shortcuts */
window.addEventListener('keydown', e => {
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault();
    openCommandPalette();
  } else if (e.key === 'Escape') {
    closeCommandPalette();
    closeProductModal();
    closeMobileDrawer();
    document.getElementById('notifPopover').classList.add('hidden');
  }
});

/* Close notifications when clicking outside */
document.addEventListener('click', e => {
  const pop = document.getElementById('notifPopover');
  if (!pop.classList.contains('hidden') && !e.target.closest('#notifPopover') && !e.target.closest('[aria-label="Notifications"]')) {
    pop.classList.add('hidden');
  }
});

/* Boot Sequence */
window.addEventListener('DOMContentLoaded', () => {
  applyPreferences();
  renderNotifications();
  switchPage(STATE.page || 'overview');
  runIntroTransition();
});
