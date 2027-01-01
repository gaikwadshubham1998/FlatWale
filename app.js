const localProperties = [
  { id: 1, title: "Skyline Penthouse", location: "Kharadi, Pune", area: "Kharadi", status: "Ready to Move", bhk: "4 BHK", price: "₹ 12.5 Cr", value: 12.5, type: "Penthouse", beds: 4, baths: 5, sqft: 2800, carpetArea: 2184, image: "assets/properties/penthouse.jpg", videoUrl: "https://www.youtube.com/watch?v=TrMbWc3s7DU", tag: "Featured", possession: "Ready", builderName: "Panchshil Realty", reraId: "P52100040001", facing: "East Facing", floorInfo: "21st of 22 Floors", parking: "3 Covered", furnishing: "Designer Furnished", featured: true, usps: ["Private Sky Terrace & Jacuzzi", "Corner Flat · 3-Side Open View", "5 mins from EON IT Park", "Zero Brokerage Direct Deal"], description: "An expansive Kharadi penthouse with panoramic city views, refined interiors and a private terrace.", amenities: ["Private terrace", "Clubhouse", "Power backup", "Covered parking"] },
  { id: 2, title: "Baner Hillside Villa", location: "Baner, Pune", area: "Baner", status: "Ready to Move", bhk: "5 BHK", price: "₹ 8.2 Cr", value: 8.2, type: "Villa", beds: 5, baths: 6, sqft: 4200, carpetArea: 3276, image: "assets/properties/villa.jpg", videoUrl: "https://www.youtube.com/watch?v=TrMbWc3s7DU", tag: "New", possession: "Ready", builderName: "Kolte-Patil", reraId: "P52100040002", facing: "North-East Facing", floorInfo: "G + 2 Independent", parking: "3 Covered", furnishing: "Semi-Furnished", featured: true, usps: ["Private Landscaped Lawn", "100% Vastu Compliant", "Hillside Scenic Views", "Gated 24x7 Security"], description: "A serene Baner villa with hillside views, spacious interiors and a private garden.", amenities: ["Private garden", "Car parking", "Power backup", "Security"] },
  { id: 3, title: "The Glass House", location: "Viman Nagar, Pune", area: "Viman Nagar", status: "Ready to Move", bhk: "3 BHK", price: "₹ 6.8 Cr", value: 6.8, type: "House", beds: 3, baths: 4, sqft: 2200, carpetArea: 1716, image: "assets/properties/glass-house.jpg", videoUrl: "https://www.youtube.com/watch?v=TrMbWc3s7DU", tag: "Exclusive", possession: "Ready", builderName: "K Raheja Corp", reraId: "P52100040003", facing: "East Facing", floorInfo: "12th of 18 Floors", parking: "2 Covered", furnishing: "Fully Furnished", featured: true, usps: ["Double-Height Living Room", "10 mins from Pune Airport", "Smart Home Automation", "Italian Marble Flooring"], description: "A modern Viman Nagar residence with open-plan living and seamless indoor-outdoor spaces.", amenities: ["Private garden", "Car parking", "Power backup", "Security"] },
  { id: 4, title: "Kalyani Nagar Mansion", location: "Kalyani Nagar, Pune", area: "Kalyani Nagar", status: "Ready to Move", bhk: "6 BHK", price: "₹ 15.0 Cr", value: 15, type: "Villa", beds: 6, baths: 7, sqft: 5500, carpetArea: 4290, image: "assets/properties/mansion.jpg", videoUrl: "https://www.youtube.com/watch?v=TrMbWc3s7DU", tag: "Premium", possession: "Ready", builderName: "Lodha", reraId: "P52100040004", facing: "East Facing", floorInfo: "Independent Bungalow", parking: "4 Covered", furnishing: "Designer Furnished", featured: true, usps: ["Ultra-Prime Kalyani Nagar Address", "Private Swimming Pool", "Home Theatre & Gym", "Clear Title & OC Received"], description: "A premium Kalyani Nagar mansion with elegant interiors, landscaped gardens and generous living areas.", amenities: ["Private garden", "Car parking", "Power backup", "Security"] }
];

const DEFAULT_PROPERTY_VIDEO = 'https://www.youtube.com/watch?v=TrMbWc3s7DU';
const LOCAL_PROPERTY_IMAGES = [
  'assets/properties/penthouse.jpg',
  'assets/properties/villa.jpg',
  'assets/properties/glass-house.jpg',
  'assets/properties/mansion.jpg',
  'assets/properties/apartment.jpg',
  'assets/properties/skyview.jpg',
  'assets/properties/garden-home.jpg',
  'assets/properties/studio.jpg',
  'assets/properties/marina.jpg',
  'assets/properties/clubhouse.jpg'
];

const localBuilders = [
  { name: "Panchshil", domain: "panchshil.com", tagline: "Iconic developments" },
  { name: "Godrej Properties", logo: "https://www.google.com/s2/favicons?domain_url=https%3A%2F%2Fwww.godrejproperties.com&sz=128", tagline: "Trusted legacy" },
  { name: "Kolte-Patil", domain: "koltepatil.com", tagline: "Modern communities" },
  { name: "Lodha", logo: "https://www.lodhagroup.com/sites/default/files/projects/logo/Lodha-Logo_0.svg", tagline: "Global standards" },
  { name: "VTP Realty", domain: "vtprealty.in", tagline: "Future-ready homes" },
  { name: "K Raheja Corp", domain: "krahejacorp.com", tagline: "Premium addresses" },
  { name: "Rohan Builders", domain: "rohanbuilders.com", tagline: "Quality living" }
];

const localBankPartners = [
  { name: "HDFC Bank", domain: "hdfcbank.com", tagline: "Home loans" },
  { name: "State Bank of India", domain: "onlinesbi.sbi", tagline: "Home financing" },
  { name: "ICICI Bank", domain: "icicibank.com", tagline: "Home loans" },
  { name: "Axis Bank", domain: "axisbank.com", tagline: "Housing finance" },
  { name: "Kotak Mahindra Bank", domain: "kotak.com", tagline: "Home loans" },
  { name: "Bank of Baroda", domain: "bankofbaroda.in", tagline: "Housing loans" },
  { name: "Punjab National Bank", logo: "https://www.google.com/s2/favicons?domain_url=https%3A%2F%2Fwww.pnbindia.in&sz=128", tagline: "Home finance" }
];

const localHeroMedia = [
  { id: 1, tag: "Verified Pune Flats", title: "Homes designed for a better life", caption: "Discover architecturally exceptional flats and residences in Pune's finest neighbourhoods.", detail: "RERA verified · Zero hidden fees", link: "properties.html", linkText: "Explore properties", image: "assets/hero/home.jpg" },
  { id: 2, tag: "Personal property guidance", title: "A trusted team behind every move", caption: "Meet local property specialists who listen, advise and stay with you from site visit to handover.", detail: "Expert advisors in Pune", link: "contact.html", linkText: "Talk to an advisor", image: "assets/hero/sales-team.jpg" },
  { id: 3, tag: "Modern addresses", title: "Exceptional living in prime locations", caption: "Explore beautiful homes near the city's leading work, leisure and lifestyle destinations.", detail: "Prime Pune locations", link: "properties.html", linkText: "Browse locations", image: "assets/hero/city.jpg" },
  { id: 4, tag: "Dedicated sales team", title: "Guidance that feels personal", caption: "From your first shortlist to the final visit, our team makes every property decision clearer.", detail: "From search to handover", link: "contact.html", linkText: "Start your enquiry", image: "assets/hero/team.jpg" }
];

const localTestimonials = [
  { name: "Ananya Mehta", role: "Homeowner · Kharadi", quote: "FLATWALE made the entire process seamless. Every USP they showed matched reality and we closed in three weeks.", initials: "AM" },
  { name: "Rohan Kapoor", role: "Investor · Baner", quote: "The listings are curated beautifully. No spam, only genuine RERA-verified properties.", initials: "RK" },
  { name: "Neha Sharma", role: "Homeowner · Viman Nagar", quote: "As a first-time buyer, I appreciated the video walkthroughs, patient advice and transparent process.", initials: "NS" }
];

let articles = window.FLATWALE_ARTICLES || [
  { id: 1, category: 'Buying guide', readTime: '7 min read', title: 'What to check before buying a premium home in Pune', image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=1200&auto=format&fit=crop&q=85', intro: 'A premium home is a major decision. A clear checklist helps you balance lifestyle, documents and long-term value.', sections: ['Start with the location||Look beyond the immediate address. Review commute times, daily conveniences, road access, neighbourhood development and the quality of nearby homes.', 'Verify ownership and approvals||Confirm the RERA registration, title, sale deed, approved plans and applicable occupancy or completion certificates.'] },
  { id: 2, category: 'Neighbourhoods', readTime: '5 min read', title: 'Why Kharadi continues to attract premium buyers', image: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=1200&auto=format&fit=crop&q=85', intro: 'Kharadi combines strong connectivity with an increasingly complete lifestyle, making it a popular choice for modern home seekers.', sections: ['A connected address||Easy access to major employment hubs, the airport corridor and eastern Pune gives residents practical convenience.', 'Everyday lifestyle||Restaurants, schools, healthcare and retail are increasingly available close to home.'] }
];

let siteSettings = {
  whatsappNumber: '919876543210',
  phoneNumber: '+91 98765 43210',
  contactEmail: 'hello@flatwale.com',
  officeAddress: 'Premium Realty House, Koregaon Park Annexe, Pune, Maharashtra',
  heroEyebrow: 'Verified Flats & Residences in Pune',
  heroTitle: 'Find Your Perfect Home.',
  heroSubtitle: 'Discover RERA-verified flats with transparent USPs, video walkthroughs, and direct advisor support across Pune\'s prime neighbourhoods.',
  heroVideoUrl: 'https://www.youtube.com/watch?v=jPkBJY1KI_Q',
  statProperties: '24+',
  statClients: '98%',
  statYears: '10+ Yrs'
};

window.FLATWALE_CONFIG = window.FLATWALE_CONFIG || {};
window.FLATWALE_CONFIG.apiBaseUrl = window.FLATWALE_CONFIG.apiBaseUrl || (
  window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1'
    ? (window.location.port === '5500' ? 'http://localhost:8080' : window.location.origin)
    : (window.location.hostname.endsWith('onrender.com') ? window.location.origin : 'https://flatwale-platform.onrender.com')
);
const API_BASE = window.FLATWALE_CONFIG.apiBaseUrl;

let properties = window.FLATWALE_PROPERTIES || localProperties;
let heroMedia = window.FLATWALE_HERO_MEDIA || localHeroMedia;
let testimonials = window.FLATWALE_TESTIMONIALS || localTestimonials;
let builders = window.FLATWALE_BUILDERS || localBuilders;
let bankPartners = window.FLATWALE_BANK_PARTNERS || localBankPartners;

// --- Google Drive & YouTube Helpers ---
function extractDriveFileId(url) {
  if (!url) return '';
  const trimmed = String(url).trim();
  const patterns = [
    /drive\.google\.com\/file\/d\/([a-zA-Z0-9_-]+)/,
    /drive\.google\.com\/open\?id=([a-zA-Z0-9_-]+)/,
    /drive\.google\.com\/uc\?(?:[^#]*&)?id=([a-zA-Z0-9_-]+)/,
    /drive\.google\.com\/thumbnail\?(?:[^#]*&)?id=([a-zA-Z0-9_-]+)/,
    /lh3\.googleusercontent\.com\/d\/([a-zA-Z0-9_-]+)/
  ];
  for (const p of patterns) {
    const m = trimmed.match(p);
    if (m && m[1]) return m[1];
  }
  return '';
}

function normalizeImageUrl(url, fallback = 'assets/properties/apartment.jpg') {
  if (!url) return fallback;
  const trimmed = String(url).trim();
  const driveId = extractDriveFileId(trimmed);
  if (driveId) return `https://lh3.googleusercontent.com/d/${driveId}=w1600`;
  return trimmed;
}

function imgFallbackAttr(rawUrl, fallback = 'assets/properties/apartment.jpg') {
  const driveId = extractDriveFileId(rawUrl);
  if (!driveId) return `onerror="this.onerror=null;this.src='${fallback}'"`;
  return `onerror="if(!this.dataset.fb){this.dataset.fb='1';this.src='https://drive.google.com/thumbnail?id=${driveId}&sz=w1600';}else{this.onerror=null;this.src='${fallback}';}"`;
}

function extractYoutubeId(url) {
  if (!url) return '';
  let trimmed = String(url).trim();
  if (!trimmed) return '';
  if (/^[a-zA-Z0-9_-]{11}$/.test(trimmed)) return trimmed;
  if (!/^https?:\/\//i.test(trimmed) && (trimmed.includes('youtube.com') || trimmed.includes('youtu.be'))) {
    trimmed = `https://${trimmed}`;
  }
  if (trimmed.includes('/embed/')) return trimmed.split('/embed/')[1].split(/[?&#]/)[0];
  try {
    const parsed = new URL(trimmed);
    const host = parsed.hostname.replace(/^www\./, '');
    if (host === 'youtu.be') return parsed.pathname.slice(1).split(/[?&#]/)[0];
    if (parsed.pathname.startsWith('/shorts/')) return parsed.pathname.split('/shorts/')[1].split(/[?&#]/)[0];
    if (parsed.pathname.startsWith('/live/')) return parsed.pathname.split('/live/')[1].split(/[?&#]/)[0];
    return parsed.searchParams.get('v') || '';
  } catch {
    return '';
  }
}

function youtubeEmbedUrl(url) {
  const id = extractYoutubeId(url || DEFAULT_PROPERTY_VIDEO) || 'TrMbWc3s7DU';
  return `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&modestbranding=1&playsinline=1`;
}

function youtubeThumbUrl(url) {
  const id = extractYoutubeId(url);
  return id ? `https://img.youtube.com/vi/${id}/hqdefault.jpg` : '';
}

function normalizePropertyMedia(property) {
  const mainIndex = ((property.id || 1) - 1) % LOCAL_PROPERTY_IMAGES.length;
  const fallbackImage = LOCAL_PROPERTY_IMAGES[mainIndex];
  const mainImage = normalizeImageUrl(property.image, fallbackImage);
  const rawGallery = property.gallery && property.gallery.length
    ? property.gallery
    : [mainImage, LOCAL_PROPERTY_IMAGES[(mainIndex + 1) % LOCAL_PROPERTY_IMAGES.length], LOCAL_PROPERTY_IMAGES[(mainIndex + 2) % LOCAL_PROPERTY_IMAGES.length]];
  const gallery = rawGallery.map(g => normalizeImageUrl(g, fallbackImage));
  const allVideos = [property.videoUrl, ...(property.videoUrls || [])].filter(Boolean);
  return {
    ...property,
    image: mainImage,
    gallery,
    videoUrl: property.videoUrl || DEFAULT_PROPERTY_VIDEO,
    videoUrls: allVideos.length ? [...new Set(allVideos)] : [DEFAULT_PROPERTY_VIDEO],
    usps: property.usps && property.usps.length ? property.usps : [
      'RERA Verified & Clear Title',
      'Zero Brokerage Direct Deal',
      `Prime ${property.area} Connectivity`,
      'High Natural Light & Ventilation'
    ]
  };
}

const BOOTSTRAP_CACHE_KEY = 'flatwale-bootstrap-v1';

function applyBootstrapPayload(data) {
  if (!data) return;
  if (Array.isArray(data.properties) && data.properties.length) {
    properties = data.properties.map(normalizePropertyMedia);
  }
  if (Array.isArray(data.heroSlides) && data.heroSlides.length) {
    heroMedia = data.heroSlides;
  }
  if (Array.isArray(data.testimonials) && data.testimonials.length) {
    testimonials = data.testimonials;
  }
  if (Array.isArray(data.partners) && data.partners.length) {
    const b = data.partners.filter(p => (p.category || '').toUpperCase() === 'BUILDER');
    const bk = data.partners.filter(p => (p.category || '').toUpperCase() === 'BANK');
    if (b.length) builders = b;
    if (bk.length) bankPartners = bk;
  }
  if (Array.isArray(data.articles) && data.articles.length) {
    articles = data.articles;
  }
  if (data.settings && typeof data.settings === 'object') {
    siteSettings = { ...siteSettings, ...data.settings };
  }
}

async function loadWebsiteData() {
  properties = localProperties.map(normalizePropertyMedia);
  let hasCached = false;
  try {
    const cachedRaw = localStorage.getItem(BOOTSTRAP_CACHE_KEY);
    if (cachedRaw) {
      applyBootstrapPayload(JSON.parse(cachedRaw));
      hasCached = true;
    }
  } catch { /* ignore */ }

  const refreshFromNetwork = async () => {
    try {
      const res = await fetch(`${API_BASE}/api/bootstrap`, { cache: 'no-store' });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      applyBootstrapPayload(data);
      try { localStorage.setItem(BOOTSTRAP_CACHE_KEY, JSON.stringify(data)); } catch { /* ignore */ }
      return true;
    } catch {
      return false;
    }
  };

  if (hasCached) {
    // Render instantly from cache, then refresh silently in background
    refreshFromNetwork().then(updated => {
      if (updated) renderAllDynamicSections();
    });
  } else {
    await refreshFromNetwork();
  }
}

function whatsappUrl(message) {
  const num = (siteSettings.whatsappNumber || '919876543210').replace(/\D/g, '');
  return `https://wa.me/${num}?text=${encodeURIComponent(message)}`;
}

// --- Customer Session, Wishlist & Compare State ---
const CUSTOMER_TOKEN_KEY = 'flatwale-customer-token';
const COMPARE_KEY = 'flatwale-compare';

let currentCustomer = null;
let customerWishlistIds = [];

function getCustomerToken() {
  try { return sessionStorage.getItem(CUSTOMER_TOKEN_KEY) || localStorage.getItem(CUSTOMER_TOKEN_KEY) || ''; } catch { return ''; }
}
function setCustomerToken(token) {
  try {
    if (token) {
      sessionStorage.setItem(CUSTOMER_TOKEN_KEY, token);
      localStorage.setItem(CUSTOMER_TOKEN_KEY, token);
    } else {
      sessionStorage.removeItem(CUSTOMER_TOKEN_KEY);
      localStorage.removeItem(CUSTOMER_TOKEN_KEY);
    }
  } catch {}
}

async function customerApiFetch(path, options = {}) {
  const headers = { ...(options.headers || {}) };
  const token = getCustomerToken();
  if (token) headers['X-Customer-Token'] = token;
  if (options.body && !headers['Content-Type']) headers['Content-Type'] = 'application/json';
  const res = await fetch(`${API_BASE}${path}`, {
    ...options,
    credentials: 'include',
    headers
  });
  return res;
}

async function loadCustomerSession() {
  try {
    const res = await customerApiFetch('/api/customer/me');
    if (res.ok) {
      const data = await res.json();
      currentCustomer = data.customer || null;
      customerWishlistIds = Array.isArray(data.wishlistIds) ? data.wishlistIds.map(Number) : [];
      return currentCustomer;
    }
  } catch {}
  currentCustomer = null;
  customerWishlistIds = [];
  return null;
}

function isWishlisted(id) {
  return customerWishlistIds.includes(Number(id));
}

function syncWishlistButtons() {
  document.querySelectorAll('[data-shortlist]').forEach(btn => {
    const pid = Number(btn.getAttribute('data-shortlist'));
    const active = isWishlisted(pid);
    btn.classList.toggle('is-active', active);
    btn.innerHTML = `<i class="bi ${active ? 'bi-heart-fill' : 'bi-heart'}"></i>`;
  });
  const badge = document.getElementById('navWishlistBadge');
  if (badge) {
    badge.textContent = customerWishlistIds.length;
    badge.hidden = customerWishlistIds.length === 0;
  }
}

function showCustomerToast(msg, isError = false) {
  let toast = document.getElementById('fwCustomerToast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'fwCustomerToast';
    toast.className = 'fw-customer-toast';
    document.body.appendChild(toast);
  }
  toast.textContent = msg;
  toast.classList.toggle('is-error', isError);
  toast.classList.add('is-visible');
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => toast.classList.remove('is-visible'), 3200);
}

function getSavedIds(key) {
  try { return JSON.parse(localStorage.getItem(key) || '[]'); } catch { return []; }
}
function setSavedIds(key, ids) {
  localStorage.setItem(key, JSON.stringify(ids));
}

async function toggleShortlist(id) {
  const propId = Number(id);
  if (!currentCustomer) {
    openCustomerAuthModal({
      reason: 'Please log in or register to save properties to your wishlist.',
      onSuccess: () => toggleShortlist(propId)
    });
    return;
  }
  const active = isWishlisted(propId);
  try {
    const res = await customerApiFetch(`/api/customer/wishlist/${propId}`, {
      method: active ? 'DELETE' : 'POST'
    });
    if (res.status === 401) {
      currentCustomer = null;
      customerWishlistIds = [];
      initCustomerNavbar();
      openCustomerAuthModal({
        reason: 'Your session expired. Please log in again.',
        onSuccess: () => toggleShortlist(propId)
      });
      return;
    }
    if (!res.ok) throw new Error('Wishlist update failed');
    if (active) {
      customerWishlistIds = customerWishlistIds.filter(x => x !== propId);
      showCustomerToast('Removed from your wishlist.');
    } else {
      if (!customerWishlistIds.includes(propId)) customerWishlistIds.push(propId);
      showCustomerToast('Added to your wishlist!');
    }
    syncWishlistButtons();
    if (document.body.dataset.page === 'customer-dashboard') {
      initCustomerDashboard();
    }
  } catch {
    showCustomerToast('Could not update wishlist. Please try again.', true);
  }
}

function toggleCompare(id) {
  const ids = getSavedIds(COMPARE_KEY);
  const idx = ids.indexOf(id);
  if (idx >= 0) {
    ids.splice(idx, 1);
  } else {
    if (ids.length >= 3) {
      alert('You can compare up to 3 flats at a time.');
      return;
    }
    ids.push(id);
  }
  setSavedIds(COMPARE_KEY, ids);
  document.querySelectorAll(`[data-compare="${id}"]`).forEach(btn => {
    const active = ids.includes(id);
    btn.classList.toggle('is-active', active);
    btn.innerHTML = `<i class="bi ${active ? 'bi-check-square-fill' : 'bi-columns-gap'}"></i> ${active ? 'Added' : 'Compare'}`;
  });
  renderCompareBar();
}

function renderCompareBar() {
  let bar = document.getElementById('compareFloatBar');
  const ids = getSavedIds(COMPARE_KEY);
  const matched = ids.map(id => properties.find(p => p.id === id)).filter(Boolean);
  if (!matched.length) {
    if (bar) bar.remove();
    return;
  }
  if (!bar) {
    bar = document.createElement('div');
    bar.id = 'compareFloatBar';
    bar.className = 'compare-float-bar';
    document.body.appendChild(bar);
  }
  bar.innerHTML = `
    <div class="compare-float-inner">
      <div class="compare-float-items">
        <strong>Compare Flats (${matched.length}/3):</strong>
        ${matched.map(p => `<span class="compare-chip">${p.title} <button type="button" onclick="toggleCompare(${p.id})" aria-label="Remove">&times;</button></span>`).join('')}
      </div>
      <div class="compare-float-actions">
        <button type="button" class="btn btn-accent btn-sm" id="openCompareModalBtn">Compare Now</button>
        <button type="button" class="btn btn-outline-light btn-sm" id="clearCompareBtn">Clear</button>
      </div>
    </div>`;
  document.getElementById('clearCompareBtn').onclick = () => {
    setSavedIds(COMPARE_KEY, []);
    document.querySelectorAll('[data-compare]').forEach(btn => {
      btn.classList.remove('is-active');
      btn.innerHTML = `<i class="bi bi-columns-gap"></i> Compare`;
    });
    renderCompareBar();
  };
  document.getElementById('openCompareModalBtn').onclick = () => openCompareModal(matched);
}

function openCompareModal(items) {
  let modal = document.getElementById('compareModal');
  if (!modal) {
    modal = document.createElement('div');
    modal.id = 'compareModal';
    modal.className = 'fw-modal-backdrop';
    document.body.appendChild(modal);
  }
  const pricePerSqft = p => p.sqft ? `₹ ${Math.round((p.value * 10000000) / p.sqft).toLocaleString('en-IN')}/sq.ft` : '—';
  modal.innerHTML = `
    <div class="fw-modal-dialog compare-modal-dialog" role="dialog" aria-modal="true" aria-label="Compare Flats">
      <div class="fw-modal-head">
        <h3>Side-by-Side Flat Comparison</h3>
        <button type="button" class="fw-modal-close" aria-label="Close">&times;</button>
      </div>
      <div class="compare-table-wrap">
        <table class="compare-table">
          <thead>
            <tr>
              <th>Feature</th>
              ${items.map(p => `<th><img src="${p.image}" alt="${p.title}" ${imgFallbackAttr(p.image)}><div>${p.title}</div><small>${p.location}</small></th>`).join('')}
            </tr>
          </thead>
          <tbody>
            <tr><td>Price</td>${items.map(p => `<td><strong>${p.price}</strong></td>`).join('')}</tr>
            <tr><td>Rate / sq.ft</td>${items.map(p => `<td>${pricePerSqft(p)}</td>`).join('')}</tr>
            <tr><td>Configuration</td>${items.map(p => `<td>${p.bhk} · ${p.type}</td>`).join('')}</tr>
            <tr><td>Carpet / Built-up</td>${items.map(p => `<td>${p.carpetArea || Math.round(p.sqft * 0.78)} / ${p.sqft} sq.ft</td>`).join('')}</tr>
            <tr><td>Status & Possession</td>${items.map(p => `<td>${p.status} (${p.possession || 'Ready'})</td>`).join('')}</tr>
            <tr><td>Facing & Floor</td>${items.map(p => `<td>${p.facing || 'East Facing'} · ${p.floorInfo || 'Higher Floor'}</td>`).join('')}</tr>
            <tr><td>Key USPs</td>${items.map(p => `<td><ul class="compare-usp-list">${(p.usps || []).slice(0, 4).map(u => `<li><i class="bi bi-check-circle-fill"></i> ${u}</li>`).join('')}</ul></td>`).join('')}</tr>
            <tr><td>Action</td>${items.map(p => `<td><a href="property.html?id=${p.id}" class="btn btn-accent btn-sm">View Flat</a></td>`).join('')}</tr>
          </tbody>
        </table>
      </div>
    </div>`;
  modal.hidden = false;
  applyButtonLabels();
  modal.querySelector('.fw-modal-close').onclick = () => { modal.hidden = true; };
  modal.onclick = e => { if (e.target === modal) modal.hidden = true; };
}

function getAmenities(p) {
  const defaults = {
    Penthouse: ["Private terrace", "Clubhouse", "Power backup", "Covered parking"],
    Villa: ["Private garden", "Car parking", "Power backup", "Security"],
    House: ["Private garden", "Car parking", "Power backup", "Security"],
    Apartment: ["Clubhouse", "Gym", "Power backup", "Covered parking"],
    "Row House": ["Private terrace", "Garden", "Parking", "Security"]
  };
  return (p.amenities && p.amenities.length) ? p.amenities : (defaults[p.type] || ["Clubhouse", "Gym", "Power backup", "Covered parking"]);
}

function formatPricePerSqft(p) {
  if ((p.listingType && p.listingType !== 'Sell') || !p.value || !p.sqft) return '';
  const rate = Math.round((p.value * 10000000) / p.sqft);
  return `₹ ${rate.toLocaleString('en-IN')}/sq.ft`;
}

function listingBadgeLabel(type) {
  const t = (type || 'Sell').toLowerCase();
  if (t === 'rent') return 'For Rent';
  if (t === 'lease') return 'For Lease';
  if (t === 'commercial') return 'Commercial';
  return 'For Sale';
}

function propertyCard(p) {
  const shortlisted = isWishlisted(p.id);
  const compared = getSavedIds(COMPARE_KEY).includes(p.id);
  const topUsps = (p.usps || []).slice(0, 2);
  const hasVideo = Boolean(extractYoutubeId(p.videoUrl));
  const rate = formatPricePerSqft(p);
  const lType = p.listingType || 'Sell';

  return `
    <div class="col-md-6 col-xl-4 col-xxl-3">
      <article class="property-card position-relative">
        <div class="property-card-media">
          <img src="${p.image}" alt="${p.title}" loading="lazy" ${imgFallbackAttr(p.image)}>
          <span class="tag">${p.tag || listingBadgeLabel(lType)}</span>
          ${hasVideo ? `<span class="video-badge"><i class="bi bi-play-circle-fill"></i> Video Tour</span>` : ''}
          <button type="button" class="shortlist-btn ${shortlisted ? 'is-active' : ''}" data-shortlist="${p.id}" onclick="event.preventDefault();event.stopPropagation();toggleShortlist(${p.id});" aria-label="Shortlist ${p.title}">
            <i class="bi ${shortlisted ? 'bi-heart-fill' : 'bi-heart'}"></i>
          </button>
        </div>
        <div class="card-body">
          <div class="property-labels">
            <span class="listing-pill listing-${lType.toLowerCase()}">${listingBadgeLabel(lType)}</span>
            <span>${p.status}</span>
            <span>${p.bhk}</span>
            ${p.reraId && lType === 'Sell' ? `<span class="rera-pill"><i class="bi bi-patch-check-fill"></i> RERA</span>` : ''}
          </div>
          <h3>${p.title}</h3>
          <div class="location"><i class="bi bi-geo-alt-fill"></i> ${p.location}</div>
          <div class="price-row">
            <div class="price">${p.price}</div>
            ${rate ? `<span class="price-sqft">${rate}</span>` : ''}
          </div>
          ${topUsps.length ? `
            <div class="card-usps">
              ${topUsps.map(u => `<span><i class="bi bi-stars"></i> ${u}</span>`).join('')}
            </div>` : ''}
          <div class="features">
            <span><i class="bi bi-door-open"></i> ${p.beds} Beds</span>
            <span><i class="bi bi-droplet"></i> ${p.baths} Baths</span>
            <span><i class="bi bi-rulers"></i> ${p.carpetArea || p.sqft} sq.ft</span>
          </div>
          <div class="card-bottom-bar">
            <button type="button" class="compare-btn ${compared ? 'is-active' : ''}" data-compare="${p.id}" onclick="event.preventDefault();event.stopPropagation();toggleCompare(${p.id});">
              <i class="bi ${compared ? 'bi-check-square-fill' : 'bi-columns-gap'}"></i> ${compared ? 'Added' : 'Compare'}
            </button>
            <a href="property.html?id=${p.id}" class="view-flat-link">View USPs <i class="bi bi-arrow-right"></i></a>
          </div>
        </div>
        <a class="card-link" href="property.html?id=${p.id}" aria-label="View ${p.title}"></a>
      </article>
    </div>`;
}

function addWhatsappButton() {
  const phone = siteSettings.phoneNumber || '+919876543210';
  const callLink = document.createElement('a');
  callLink.className = 'call-float';
  callLink.href = `tel:${phone.replace(/\s+/g, '')}`;
  callLink.setAttribute('aria-label', 'Call FLATWALE');
  callLink.innerHTML = '<i class="bi bi-telephone-fill"></i>';
  document.body.appendChild(callLink);

  const link = document.createElement('a');
  link.className = 'whatsapp-float';
  link.href = whatsappUrl('Hello FLATWALE, I would like to enquire about a flat.');
  link.target = '_blank';
  link.rel = 'noopener';
  link.setAttribute('aria-label', 'Chat with FLATWALE on WhatsApp');
  link.innerHTML = '<i class="bi bi-whatsapp"></i>';
  document.body.appendChild(link);
}

function normalizeMapEmbedUrl(raw) {
  const val = (raw || '').trim();
  if (!val) return 'https://maps.google.com/maps?q=Koregaon+Park+Pune,Maharashtra&t=&z=13&ie=UTF8&iwloc=&output=embed';
  if (val.includes('output=embed') || val.includes('/maps/embed')) return val;
  if (val.startsWith('<iframe')) {
    const match = val.match(/src=["']([^"']+)["']/);
    if (match && match[1]) return match[1];
  }
  return `https://maps.google.com/maps?q=${encodeURIComponent(val)}&t=&z=14&ie=UTF8&iwloc=&output=embed`;
}

function mixHexColor(hex, whiteRatio) {
  const clean = (hex || '').replace('#', '');
  if (!/^[0-9a-fA-F]{6}$/.test(clean)) return '';
  const r = Math.round(parseInt(clean.slice(0, 2), 16) * (1 - whiteRatio) + 255 * whiteRatio);
  const g = Math.round(parseInt(clean.slice(2, 4), 16) * (1 - whiteRatio) + 255 * whiteRatio);
  const b = Math.round(parseInt(clean.slice(4, 6), 16) * (1 - whiteRatio) + 255 * whiteRatio);
  return `#${[r, g, b].map(v => v.toString(16).padStart(2, '0')).join('')}`;
}

function hexToRgba(hex, alpha) {
  const clean = (hex || '').replace('#', '');
  if (!/^[0-9a-fA-F]{6}$/.test(clean)) return '';
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

function darkenHexColor(hex, blackRatio) {
  const clean = (hex || '').replace('#', '');
  if (!/^[0-9a-fA-F]{6}$/.test(clean)) return '';
  const r = Math.round(parseInt(clean.slice(0, 2), 16) * (1 - blackRatio));
  const g = Math.round(parseInt(clean.slice(2, 4), 16) * (1 - blackRatio));
  const b = Math.round(parseInt(clean.slice(4, 6), 16) * (1 - blackRatio));
  return `#${[r, g, b].map(v => v.toString(16).padStart(2, '0')).join('')}`;
}

function applySiteTheme() {
  const root = document.documentElement;
  if (siteSettings.themePrimary) {
    root.style.setProperty('--primary', siteSettings.themePrimary);
    const soft = mixHexColor(siteSettings.themePrimary, 0.12);
    const deep = darkenHexColor(siteSettings.themePrimary, 0.35);
    const navBg = hexToRgba(siteSettings.themePrimary, 0.97);
    const navScrolled = hexToRgba(siteSettings.themePrimary, 0.84);
    if (soft) root.style.setProperty('--primary-soft', soft);
    if (deep) root.style.setProperty('--primary-deep', deep);
    if (navBg) root.style.setProperty('--navbar-bg', navBg);
    if (navScrolled) root.style.setProperty('--navbar-bg-scrolled', navScrolled);
  }
  if (siteSettings.themeAccent) {
    root.style.setProperty('--accent', siteSettings.themeAccent);
    const light = mixHexColor(siteSettings.themeAccent, 0.55);
    if (light) root.style.setProperty('--accent-light', light);
  }
  if (siteSettings.themeSurface) {
    root.style.setProperty('--cream', siteSettings.themeSurface);
  }
}

function applyButtonLabels() {
  if (!siteSettings.buttonLabelsJson) return;
  try {
    const labels = JSON.parse(siteSettings.buttonLabelsJson);
    if (!labels || typeof labels !== 'object') return;
    document.querySelectorAll('[data-btn-key]').forEach(el => {
      const val = labels[el.dataset.btnKey];
      if (val) el.textContent = val;
    });
    if (labels.navCta) {
      document.querySelectorAll('.navbar a[href*="Selling%20a%20property"]').forEach(el => {
        el.textContent = labels.navCta;
      });
    }
  } catch { /* ignore invalid json */ }
}

function initSiteSettingsUI() {
  applySiteTheme();
  applyButtonLabels();
  const eyebrowEl = document.getElementById('heroEyebrowText');
  const titleEl = document.getElementById('heroMainTitle');
  const subEl = document.getElementById('heroMainSubtitle');
  const statProps = document.getElementById('statPropertiesVal');
  const statClients = document.getElementById('statClientsVal');
  const statYears = document.getElementById('statYearsVal');
  if (eyebrowEl && siteSettings.heroEyebrow) eyebrowEl.innerHTML = `<i class="bi bi-stars"></i> ${siteSettings.heroEyebrow}`;
  if (titleEl && siteSettings.heroTitle) {
    const words = siteSettings.heroTitle.split(' ');
    const last = words.pop();
    titleEl.innerHTML = `${words.join(' ')}<br><span>${last}</span>`;
  }
  if (subEl && siteSettings.heroSubtitle) subEl.textContent = siteSettings.heroSubtitle;
  if (statProps && siteSettings.statProperties) statProps.textContent = siteSettings.statProperties;
  if (statClients && siteSettings.statClients) statClients.textContent = siteSettings.statClients;
  if (statYears && siteSettings.statYears) statYears.textContent = siteSettings.statYears;

  // Homepage Branded Showcase Banner hydration
  const scImg = document.getElementById('showcaseBannerImage');
  const scEyebrow = document.getElementById('showcaseBannerEyebrow');
  const scTitle = document.getElementById('showcaseBannerTitle');
  const scDesc = document.getElementById('showcaseBannerDesc');
  const scPriBtn = document.getElementById('showcaseBannerPrimaryBtn');
  const scSecBtn = document.getElementById('showcaseBannerSecondaryBtn');
  if (scImg && siteSettings.showcaseImage) {
    scImg.src = normalizeImageUrl(siteSettings.showcaseImage, 'assets/brand-showcase-pune.jpg');
  }
  if (scEyebrow && siteSettings.showcaseEyebrow) {
    scEyebrow.innerHTML = `<i class="bi bi-phone-vibrate me-1"></i> ${siteSettings.showcaseEyebrow}`;
  }
  if (scTitle && siteSettings.showcaseTitle) scTitle.textContent = siteSettings.showcaseTitle;
  if (scDesc && siteSettings.showcaseDescription) scDesc.textContent = siteSettings.showcaseDescription;
  if (scPriBtn && siteSettings.showcasePrimaryBtn) scPriBtn.textContent = siteSettings.showcasePrimaryBtn;
  if (scSecBtn && siteSettings.showcaseSecondaryBtn) scSecBtn.textContent = siteSettings.showcaseSecondaryBtn;

  // Contact page hydration
  const contactHours = document.getElementById('contactHours');
  const contactHoursText = document.getElementById('contactHoursText');
  const contactPhoneText = document.getElementById('contactPhoneText');
  const contactPhoneLink = document.getElementById('contactPhoneLink');
  const contactWhatsappLink = document.getElementById('contactWhatsappLink');
  const contactEmailText = document.getElementById('contactEmailText');
  const contactEmailLink = document.getElementById('contactEmailLink');
  const contactAddressText = document.getElementById('contactAddressText');
  const contactMapFrame = document.getElementById('contactMapFrame');
  const contactMapOpenLink = document.getElementById('contactMapOpenLink');

  if (contactHours && siteSettings.officeHours) contactHours.textContent = `Our team is available ${siteSettings.officeHours}.`;
  if (contactHoursText && siteSettings.officeHours) contactHoursText.textContent = siteSettings.officeHours;
  if (contactPhoneText && siteSettings.phoneNumber) contactPhoneText.textContent = siteSettings.phoneNumber;
  if (contactPhoneLink && siteSettings.phoneNumber) contactPhoneLink.href = `tel:${siteSettings.phoneNumber.replace(/\s+/g, '')}`;
  if (contactWhatsappLink) contactWhatsappLink.href = whatsappUrl('Hello FLATWALE, I would like to speak with an advisor.');
  if (contactEmailText && siteSettings.contactEmail) contactEmailText.textContent = siteSettings.contactEmail;
  if (contactEmailLink && siteSettings.contactEmail) contactEmailLink.href = `mailto:${siteSettings.contactEmail}`;
  if (contactAddressText && siteSettings.officeAddress) contactAddressText.textContent = siteSettings.officeAddress;
  if (contactMapFrame) {
    const embedSrc = normalizeMapEmbedUrl(siteSettings.mapEmbedUrl || siteSettings.officeAddress);
    if (contactMapFrame.dataset.src !== embedSrc) {
      contactMapFrame.dataset.src = embedSrc;
      contactMapFrame.innerHTML = `<iframe src="${embedSrc}" title="FLATWALE Office Google Map" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe>`;
    }
    if (contactMapOpenLink) {
      const q = siteSettings.officeAddress || 'Pune, Maharashtra';
      contactMapOpenLink.href = `https://maps.google.com/?q=${encodeURIComponent(q)}`;
    }
  }

  const faqListEl = document.getElementById('contactFaqList');
  if (faqListEl && siteSettings.faqsJson) {
    try {
      const parsedFaqs = JSON.parse(siteSettings.faqsJson);
      if (Array.isArray(parsedFaqs) && parsedFaqs.length) {
        faqListEl.innerHTML = parsedFaqs
          .filter(item => item && item.question && item.answer)
          .map(item => `
            <details>
              <summary>
                <span>${item.question}</span>
                <span class="faq-arrow" aria-hidden="true"><i class="bi bi-chevron-down"></i></span>
              </summary>
              <p>${item.answer}</p>
            </details>`).join('');
      }
    } catch { /* keep default fallback FAQs */ }
  }

  // About page hydration
  const setTxt = (id, val) => { const el = document.getElementById(id); if (el && val) el.textContent = val; };
  setTxt('aboutEyebrow', siteSettings.aboutEyebrow);
  setTxt('aboutHeadline', siteSettings.aboutHeadline);
  setTxt('aboutSubtitle', siteSettings.aboutSubtitle);
  setTxt('aboutSectionEyebrow', siteSettings.aboutSectionEyebrow);
  setTxt('aboutSectionTitle', siteSettings.aboutSectionTitle);
  setTxt('aboutBody1', siteSettings.aboutBody1);
  setTxt('aboutBody2', siteSettings.aboutBody2);
  setTxt('aboutStat1Val', siteSettings.aboutStat1Value);
  setTxt('aboutStat1Lbl', siteSettings.aboutStat1Label);
  setTxt('aboutStat2Val', siteSettings.aboutStat2Value);
  setTxt('aboutStat2Lbl', siteSettings.aboutStat2Label);
  setTxt('aboutStat3Val', siteSettings.aboutStat3Value);
  setTxt('aboutStat3Lbl', siteSettings.aboutStat3Label);
  setTxt('aboutValuesEyebrow', siteSettings.aboutValuesEyebrow);
  setTxt('aboutValuesTitle', siteSettings.aboutValuesTitle);
  setTxt('aboutValue1Title', siteSettings.aboutValue1Title);
  setTxt('aboutValue1Desc', siteSettings.aboutValue1Desc);
  setTxt('aboutValue2Title', siteSettings.aboutValue2Title);
  setTxt('aboutValue2Desc', siteSettings.aboutValue2Desc);
  setTxt('aboutValue3Title', siteSettings.aboutValue3Title);
  setTxt('aboutValue3Desc', siteSettings.aboutValue3Desc);
  const aboutImg = document.getElementById('aboutImage');
  if (aboutImg && siteSettings.aboutImage) {
    aboutImg.src = normalizeImageUrl(siteSettings.aboutImage, aboutImg.src);
  }
  setTxt('founderName', siteSettings.founderName);
  setTxt('founderRole', siteSettings.founderRole);
  const founderBioEl = document.getElementById('founderBio');
  if (founderBioEl && siteSettings.founderBio) {
    const paragraphs = String(siteSettings.founderBio)
      .split(/\n+/)
      .map(s => s.trim())
      .filter(Boolean);
    if (paragraphs.length) {
      founderBioEl.innerHTML = '';
      paragraphs.forEach(text => {
        const p = document.createElement('p');
        p.textContent = text;
        founderBioEl.appendChild(p);
      });
    }
  }
  setTxt('founderQuote', siteSettings.founderQuote);
  const founderImg = document.getElementById('founderImage');
  if (founderImg && siteSettings.founderImage) {
    const defaultSrc = founderImg.getAttribute('src') || 'https://shubhamtravels.in/images/shubham-gaikwad.jpg';
    const driveId = extractDriveFileId(siteSettings.founderImage);
    founderImg.dataset.fb = '';
    founderImg.onerror = driveId
      ? function () {
          if (!this.dataset.fb) {
            this.dataset.fb = '1';
            this.src = `https://drive.google.com/thumbnail?id=${driveId}&sz=w1600`;
          } else {
            this.onerror = null;
            this.src = defaultSrc;
          }
        }
      : function () {
          this.onerror = null;
          this.src = defaultSrc;
        };
    founderImg.src = normalizeImageUrl(siteSettings.founderImage, defaultSrc);
  }
}

function getUniqueLocations() {
  const map = new Map();
  properties.forEach(p => {
    const raw = (p && p.area ? String(p.area) : '').trim();
    if (!raw) return;
    const key = raw.toLowerCase();
    if (!map.has(key)) map.set(key, raw);
  });
  return [...map.values()].sort((a, b) => a.localeCompare(b));
}

function initLocationShowcase() {
  const container = document.getElementById('locationShowcase');
  if (!container) return;
  const areas = getUniqueLocations();
  if (!areas.length) {
    container.innerHTML = '<div class="col-12 text-center text-muted py-4">No locations available yet.</div>';
    return;
  }
  container.innerHTML = areas.slice(0, 8).map(area => {
    const matches = properties.filter(p => (p.area || '').trim().toLowerCase() === area.toLowerCase());
    const property = matches[0];
    return `
      <div class="col-6 col-md-4 col-lg-3">
        <a class="location-card" href="properties.html?location=${encodeURIComponent(area)}">
          <img src="${property.image}" alt="${area} properties" loading="lazy" ${imgFallbackAttr(property.image)}>
          <div>
            <span>${matches.length} ${matches.length === 1 ? 'property' : 'properties'}</span>
            <h3>${area}</h3>
            <p>Explore flats <i class="bi bi-arrow-right"></i></p>
          </div>
        </a>
      </div>`;
  }).join('');
}

function openTestimonialVideoModal(videoId, title, meta) {
  let modal = document.getElementById('videoTestimonialModal');
  if (!modal) {
    modal = document.createElement('div');
    modal.id = 'videoTestimonialModal';
    modal.className = 'fw-modal-backdrop';
    document.body.appendChild(modal);
  }
  const embedSrc = `https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0&modestbranding=1&playsinline=1`;
  modal.innerHTML = `
    <div class="fw-modal-dialog testimonial-modal-dialog" role="dialog" aria-modal="true" aria-label="Customer Video Testimonial">
      <button type="button" class="fw-modal-close" aria-label="Close video">&times;</button>
      <div class="testimonial-modal-head">
        <h3>${title || 'Customer Review'}</h3>
        ${meta ? `<small>${meta}</small>` : ''}
      </div>
      <div class="ratio ratio-16x9 testimonial-modal-frame">
        <iframe src="${embedSrc}" title="${title || 'Customer Video Testimonial'}" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>
      </div>
    </div>`;
  modal.hidden = false;
  const close = () => {
    modal.hidden = true;
    modal.innerHTML = '';
  };
  modal.querySelector('.fw-modal-close').onclick = close;
  modal.onclick = e => { if (e.target === modal) close(); };
}

function initTestimonials() {
  const container = document.getElementById('testimonialGrid');
  if (!container) return;
  const activeItems = testimonials.filter(t => t && t.active !== false);
  if (!activeItems.length) {
    container.innerHTML = '<div class="text-center text-muted py-4 px-3 w-100">Customer stories will appear here soon.</div>';
    return;
  }

  container.innerHTML = activeItems.map(item => {
    const vid = extractYoutubeId(item.videoUrl || item.videoId || '');
    const initials = item.initials || (item.name || 'FW').split(' ').map(w => w[0]).slice(0, 2).join('');
    const customThumb = item.thumbnailUrl ? normalizeImageUrl(item.thumbnailUrl, '') : '';
    const thumb = customThumb || (vid ? `https://img.youtube.com/vi/${vid}/hqdefault.jpg` : '');
    const titleHtml = item.reviewTitle ? `<h4 class="testimonial-review-title">${item.reviewTitle}</h4>` : '';
    const descHtml = item.quote ? `<p>${item.quote}</p>` : '';
    const roleHtml = item.role ? `<small>${item.role}</small>` : '';
    const safeTitle = (item.reviewTitle || item.name || 'Customer Review').replace(/"/g, '&quot;');
    const safeMeta = [item.name, item.role].filter(Boolean).join(' · ').replace(/"/g, '&quot;');
    const mediaHtml = vid ? `
      <div class="testimonial-video-box" data-autoplay-vid="${vid}">
        <img class="testimonial-video-poster" src="${thumb}" alt="${safeTitle}" loading="lazy" decoding="async" onerror="this.src='https://img.youtube.com/vi/${vid}/hqdefault.jpg'">
        <div class="testimonial-video-slot"></div>
        <button type="button" class="testimonial-video-overlay" data-play-vid="${vid}" data-vid-title="${safeTitle}" data-vid-meta="${safeMeta}" aria-label="Play review with sound from ${item.name}">
          <span class="testimonial-play-btn"><i class="bi bi-volume-up-fill"></i></span>
          <span class="testimonial-video-pill"><i class="bi bi-youtube"></i> Tap for Sound</span>
        </button>
      </div>` : '';
    return `
      <article class="testimonial testimonial-slide-card ${vid ? 'has-video' : ''}">
        <div class="testimonial-top">
          <span class="testimonial-avatar">${initials}</span>
          <span class="testimonial-rating" aria-label="5 out of 5 stars">★★★★★</span>
        </div>
        ${mediaHtml}
        ${vid ? '' : '<i class="bi bi-quote"></i>'}
        ${titleHtml}
        ${descHtml}
        <div class="mt-auto"><strong>${item.name}</strong>${roleHtml}</div>
      </article>`;
  }).join('');

  // Lazy-load muted autoplay preview only when video review cards enter viewport
  const videoBoxes = container.querySelectorAll('.testimonial-video-box[data-autoplay-vid]');
  if (videoBoxes.length && 'IntersectionObserver' in window) {
    const obs = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const box = entry.target;
        const vid = box.dataset.autoplayVid;
        const slot = box.querySelector('.testimonial-video-slot');
        if (vid && slot && !slot.dataset.loaded) {
          slot.dataset.loaded = '1';
          const src = `https://www.youtube-nocookie.com/embed/${vid}?autoplay=1&mute=1&loop=1&playlist=${vid}&controls=0&rel=0&modestbranding=1&playsinline=1&iv_load_policy=3&disablekb=1`;
          slot.innerHTML = `<iframe src="${src}" title="Muted customer review preview" allow="autoplay; encrypted-media; picture-in-picture" loading="lazy" referrerpolicy="strict-origin-when-cross-origin"></iframe>`;
        }
        observer.unobserve(box);
      });
    }, { threshold: 0.25 });
    videoBoxes.forEach(box => obs.observe(box));
  }

  if (!container.dataset.videoBound) {
    container.dataset.videoBound = '1';
    container.addEventListener('click', e => {
      const btn = e.target.closest('[data-play-vid]');
      if (!btn) return;
      openTestimonialVideoModal(btn.dataset.playVid, btn.dataset.vidTitle, btn.dataset.vidMeta);
    });
  }

  const prevBtn = document.getElementById('testimonialPrevBtn');
  const nextBtn = document.getElementById('testimonialNextBtn');
  if (prevBtn && !prevBtn.dataset.bound) {
    prevBtn.dataset.bound = '1';
    prevBtn.addEventListener('click', () => {
      const step = Math.min(390, container.clientWidth * 0.85);
      container.scrollBy({ left: -step, behavior: 'smooth' });
    });
  }
  if (nextBtn && !nextBtn.dataset.bound) {
    nextBtn.dataset.bound = '1';
    nextBtn.addEventListener('click', () => {
      const step = Math.min(390, container.clientWidth * 0.85);
      container.scrollBy({ left: step, behavior: 'smooth' });
    });
  }
}

function initBuilders() {
  const track = document.getElementById('builderTrack');
  if (!track) return;
  const cards = builders.map(b => {
    const logo = b.logo ? normalizeImageUrl(b.logo, '') : (b.domain ? `https://www.google.com/s2/favicons?domain=${encodeURIComponent(b.domain)}&sz=128` : '');
    const fallback = b.name.split(' ').map(w => w[0]).slice(0, 2).join('');
    return `
      <div class="builder-logo" title="${b.name}">
        <span class="builder-logo-frame">
          ${logo ? `<img src="${logo}" alt="${b.name} logo" loading="lazy" onerror="this.hidden=true;this.nextElementSibling.hidden=false">` : ''}
          <span class="builder-logo-fallback" ${logo ? 'hidden' : ''}>${fallback}</span>
        </span>
        <span class="builder-name">${b.name}<small>${b.tagline || 'Premium developer'}</small></span>
      </div>`;
  }).join('');
  track.innerHTML = `<div class="builder-track-group">${cards}</div><div class="builder-track-group" aria-hidden="true">${cards}</div>`;
}

function initBankPartners() {
  const track = document.getElementById('bankTrack');
  if (!track) return;
  const cards = bankPartners.map(bank => {
    const logo = bank.logo ? normalizeImageUrl(bank.logo, '') : `https://www.google.com/s2/favicons?domain=${encodeURIComponent(bank.domain)}&sz=128`;
    const fallback = bank.name.split(' ').map(w => w[0]).slice(0, 2).join('');
    return `
      <div class="bank-logo" title="${bank.name}">
        <span class="bank-logo-frame">
          <img src="${logo}" alt="${bank.name} logo" loading="lazy" onerror="this.hidden=true;this.nextElementSibling.hidden=false">
          <span class="bank-logo-fallback" hidden>${fallback}</span>
        </span>
        <span class="bank-name">${bank.name}<small>${bank.tagline || 'Home loan partner'}</small></span>
      </div>`;
  }).join('');
  track.innerHTML = `<div class="bank-track-group">${cards}</div><div class="bank-track-group" aria-hidden="true">${cards}</div>`;
}

function formatIndianCurrency(value) {
  return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(Math.round(value));
}

function initEmiCalculator(defaultLoan = 5000000) {
  const form = document.getElementById('emiCalculator');
  if (!form) return;
  const loan = document.getElementById('emiLoan');
  const rate = document.getElementById('emiRate');
  const tenure = document.getElementById('emiTenure');
  if (defaultLoan && loan) loan.value = defaultLoan;
  const calculate = () => {
    const principal = Math.max(0, Number(loan.value) || 0);
    const annualRate = Math.max(0, Number(rate.value) || 0);
    const months = Math.max(1, Number(tenure.value) || 1) * 12;
    const monthlyRate = annualRate / 12 / 100;
    const emi = monthlyRate === 0
      ? principal / months
      : principal * monthlyRate * Math.pow(1 + monthlyRate, months) / (Math.pow(1 + monthlyRate, months) - 1);
    const total = emi * months;
    const interest = Math.max(0, total - principal);
    document.getElementById('emiMonthly').textContent = formatIndianCurrency(emi);
    document.getElementById('emiPrincipal').textContent = formatIndianCurrency(principal);
    document.getElementById('emiInterest').textContent = formatIndianCurrency(interest);
    document.getElementById('emiTotal').textContent = formatIndianCurrency(total);
  };
  [loan, rate, tenure].forEach(input => input.addEventListener('input', calculate));
  calculate();
}

function initHeroVideo() {
  const container = document.getElementById('heroVideoBg');
  if (!container) return;
  const rawUrl = siteSettings.heroVideoUrl !== undefined && siteSettings.heroVideoUrl !== null
    ? siteSettings.heroVideoUrl
    : 'https://www.youtube.com/watch?v=jPkBJY1KI_Q';
  const videoId = extractYoutubeId(rawUrl);
  if (!videoId) {
    container.innerHTML = '';
    container.dataset.videoId = '';
    return;
  }
  if (container.dataset.videoId === videoId) return;
  container.dataset.videoId = videoId;
  const src = `https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&mute=1&loop=1&playlist=${videoId}&controls=0&showinfo=0&rel=0&modestbranding=1&playsinline=1&iv_load_policy=3&disablekb=1`;
  container.innerHTML = `<iframe id="heroBgIframe" src="${src}" title="FLATWALE Pune Luxury Flats Walkthrough" allow="autoplay; encrypted-media; picture-in-picture" referrerpolicy="strict-origin-when-cross-origin"></iframe><div class="hero-slide-shade"></div>`;
}

function initHeroSlider() {
  const slider = document.getElementById('heroSlider');
  if (!slider) return;
  initHeroVideo();
  const slides = document.getElementById('heroSlides');
  const dots = document.getElementById('heroDots');
  slides.innerHTML = heroMedia.map((p, index) => {
    const img = normalizeImageUrl(p.image, 'assets/hero/home.jpg');
    const perfAttr = index === 0 ? 'fetchpriority="high" decoding="async"' : 'loading="lazy" decoding="async"';
    return `
      <article class="hero-slide ${index === 0 ? 'is-active' : ''}" data-slide="${index}">
        <img src="${img}" alt="${p.title}" ${perfAttr} ${imgFallbackAttr(p.image, 'assets/hero/home.jpg')}>
        <div class="hero-slide-shade"></div>
      </article>`;
  }).join('');
  let current = 0;
  let timer;
  const show = index => {
    current = (index + heroMedia.length) % heroMedia.length;
    slides.querySelectorAll('.hero-slide').forEach((s, i) => s.classList.toggle('is-active', i === current));
    if (dots) dots.querySelectorAll('button').forEach((d, i) => d.classList.toggle('is-active', i === current));
  };
  const restart = () => { clearInterval(timer); timer = setInterval(() => show(current + 1), 5500); };
  const prevBtn = document.getElementById('heroPrev');
  const nextBtn = document.getElementById('heroNext');
  if (prevBtn) prevBtn.addEventListener('click', () => { show(current - 1); restart(); });
  if (nextBtn) nextBtn.addEventListener('click', () => { show(current + 1); restart(); });
  if (dots) {
    dots.innerHTML = heroMedia.map((_, index) => `<button type="button" data-dot="${index}" aria-label="Slide ${index + 1}" class="${index === 0 ? 'is-active' : ''}"></button>`).join('');
    dots.addEventListener('click', e => { const d = e.target.closest('[data-dot]'); if (d) { show(Number(d.dataset.dot)); restart(); } });
  }
  slider.addEventListener('mouseenter', () => clearInterval(timer));
  slider.addEventListener('mouseleave', restart);
  restart();
}

function initHeroLocations() {
  const select = document.getElementById('heroLocation');
  if (!select) return;
  const areas = getUniqueLocations();
  select.innerHTML = areas.length
    ? '<option value="all">All Pune locations</option>'
    : '<option value="all">No locations available</option>';
  areas.forEach(area => {
    const opt = document.createElement('option');
    opt.value = area; opt.textContent = area; select.appendChild(opt);
  });
}

function initDynamicBudgetOptions() {
  const values = properties.map(p => Number(p.value)).filter(v => Number.isFinite(v) && v > 0);
  if (!values.length) return;
  const minVal = Math.min(...values);
  const maxVal = Math.max(...values);
  const candidateTiers = [0.25, 0.5, 0.75, 1, 1.5, 2, 3, 5, 8, 10, 15, 20, 25, 35, 50, 75, 100];
  const tiers = [];
  let addedMaxCap = false;
  candidateTiers.forEach(t => {
    if (t >= minVal && t <= maxVal) {
      tiers.push(t);
    } else if (!addedMaxCap && t > maxVal) {
      tiers.push(t);
      addedMaxCap = true;
    }
  });
  if (!tiers.length) tiers.push(Math.ceil(maxVal));

  const formatLabel = t => (t < 1 ? `Up to ₹${Math.round(t * 100)} Lakh` : `Up to ₹${t} Cr`);
  ['heroBudget', 'budgetFilter'].forEach(id => {
    const select = document.getElementById(id);
    if (!select) return;
    const prev = select.value;
    select.innerHTML = '<option value="all">Any budget</option>';
    tiers.forEach(t => {
      const opt = document.createElement('option');
      opt.value = String(t);
      opt.textContent = formatLabel(t);
      select.appendChild(opt);
    });
    if (prev && [...select.options].some(o => o.value === prev)) {
      select.value = prev;
    }
  });
}

function initHeroSearchTabs() {
  const tabs = document.querySelectorAll('[data-search-tab]');
  const form = document.getElementById('propertySearch');
  if (!tabs.length || !form) return;
  const listingInput = document.getElementById('heroListingTypeInput');
  const statusInput = document.getElementById('heroStatusInput');

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.toggle('is-active', t === tab));
      const mode = tab.dataset.searchTab;
      if (mode === 'all') {
        if (listingInput) listingInput.value = 'all';
        if (statusInput) statusInput.value = 'all';
      } else if (mode === 'buy') {
        if (listingInput) listingInput.value = 'Sell';
        if (statusInput) statusInput.value = 'all';
      } else if (mode === 'rent') {
        if (listingInput) listingInput.value = 'Rent';
        if (statusInput) statusInput.value = 'all';
      } else if (mode === 'lease') {
        if (listingInput) listingInput.value = 'Lease';
        if (statusInput) statusInput.value = 'all';
      } else if (mode === 'launch') {
        if (listingInput) listingInput.value = 'all';
        if (statusInput) statusInput.value = 'New Launch';
      }
    });
  });
}

function setActiveNav() {
  const page = document.body.dataset.page;
  document.querySelectorAll('.nav-link').forEach(link => {
    if (link.getAttribute('href').startsWith(page === 'home' ? 'index' : page)) link.classList.add('active');
  });
}

function initListings() {
  const grid = document.getElementById('listingGrid');
  if (!grid) return;
  const location = document.getElementById('locationFilter');
  const listingTypeEl = document.getElementById('listingTypeFilter');
  const keyword = document.getElementById('keywordFilter');
  const sortEl = document.getElementById('sortFilter');
  const params = new URLSearchParams(window.location.search);

  const areas = getUniqueLocations();
  location.innerHTML = areas.length
    ? '<option value="all">All locations</option>'
    : '<option value="all">No locations available</option>';
  areas.forEach(area => {
    const opt = document.createElement('option'); opt.value = area; opt.textContent = area; location.appendChild(opt);
  });

  const setIfValid = (el, val) => { if (el && val && [...el.options].some(o => o.value === val)) el.value = val; };
  setIfValid(listingTypeEl, params.get('listingType'));
  setIfValid(location, params.get('location'));
  setIfValid(document.getElementById('typeFilter'), params.get('type'));
  setIfValid(document.getElementById('budgetFilter'), params.get('budget'));
  setIfValid(document.getElementById('statusFilter'), params.get('status'));
  setIfValid(document.getElementById('bhkFilter'), params.get('bhk'));
  if (params.get('keyword')) keyword.value = params.get('keyword');

  const render = () => {
    const listingVal = listingTypeEl ? listingTypeEl.value : 'all';
    const locVal = location.value;
    const typeVal = document.getElementById('typeFilter').value;
    const budgetVal = document.getElementById('budgetFilter').value;
    const statusVal = document.getElementById('statusFilter').value;
    const bhkVal = document.getElementById('bhkFilter').value;
    const kwVal = keyword.value.trim().toLowerCase();
    const sortVal = sortEl ? sortEl.value : 'featured';

    let filtered = properties.filter(p =>
      (listingVal === 'all' || (p.listingType || 'Sell') === listingVal) &&
      (locVal === 'all' || (p.area || '').trim().toLowerCase() === locVal.toLowerCase()) &&
      (typeVal === 'all' || p.type === typeVal) &&
      (budgetVal === 'all' || p.value <= Number(budgetVal)) &&
      (statusVal === 'all' || p.status === statusVal) &&
      (bhkVal === 'all' || p.bhk === bhkVal) &&
      (!kwVal || `${p.title} ${p.location} ${p.type} ${p.status} ${p.listingType || 'Sell'} ${p.bhk} ${p.builderName || ''} ${(p.usps || []).join(' ')} ${p.description}`.toLowerCase().includes(kwVal))
    );

    if (sortVal === 'price-asc') filtered.sort((a, b) => a.value - b.value);
    else if (sortVal === 'price-desc') filtered.sort((a, b) => b.value - a.value);
    else if (sortVal === 'area-desc') filtered.sort((a, b) => (b.sqft || 0) - (a.sqft || 0));
    else filtered.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));

    grid.innerHTML = filtered.map(propertyCard).join('');
    document.getElementById('resultCount').textContent = `${filtered.length} ${filtered.length === 1 ? 'property' : 'properties'} found`;
    document.getElementById('emptyState').hidden = filtered.length > 0;
    document.querySelectorAll('[data-listing-pill]').forEach(btn => {
      btn.classList.toggle('is-active', btn.dataset.listingPill === listingVal);
    });
  };

  document.querySelectorAll('[data-listing-pill]').forEach(btn => {
    btn.addEventListener('click', () => {
      if (listingTypeEl) {
        listingTypeEl.value = btn.dataset.listingPill;
        if (typeof listingTypeEl._syncThemed === 'function') listingTypeEl._syncThemed();
      }
      render();
    });
  });

  [listingTypeEl, location, document.getElementById('typeFilter'), document.getElementById('budgetFilter'), document.getElementById('statusFilter'), document.getElementById('bhkFilter'), sortEl].filter(Boolean).forEach(el => el.addEventListener('change', render));
  keyword.addEventListener('input', render);
  document.getElementById('resetFilters').addEventListener('click', () => {
    if (listingTypeEl) listingTypeEl.value = 'all';
    location.value = 'all';
    document.getElementById('typeFilter').value = 'all';
    document.getElementById('budgetFilter').value = 'all';
    document.getElementById('statusFilter').value = 'all';
    document.getElementById('bhkFilter').value = 'all';
    if (sortEl) sortEl.value = 'featured';
    keyword.value = '';
    document.querySelectorAll('.filter-bar select').forEach(s => {
      if (typeof s._syncThemed === 'function') s._syncThemed();
    });
    render();
  });
  render();
}

function openLightbox(images, startIndex = 0) {
  let lb = document.getElementById('fwLightbox');
  if (!lb) {
    lb = document.createElement('div');
    lb.id = 'fwLightbox';
    lb.className = 'fw-lightbox';
    document.body.appendChild(lb);
  }
  let idx = startIndex;
  const render = () => {
    lb.innerHTML = `
      <button type="button" class="lb-close" aria-label="Close">&times;</button>
      <button type="button" class="lb-nav lb-prev" aria-label="Previous"><i class="bi bi-chevron-left"></i></button>
      <img src="${images[idx]}" alt="Property view ${idx + 1}" ${imgFallbackAttr(images[idx])}>
      <button type="button" class="lb-nav lb-next" aria-label="Next"><i class="bi bi-chevron-right"></i></button>
      <div class="lb-counter">${idx + 1} / ${images.length}</div>`;
    lb.querySelector('.lb-close').onclick = () => { lb.hidden = true; };
    lb.querySelector('.lb-prev').onclick = () => { idx = (idx - 1 + images.length) % images.length; render(); };
    lb.querySelector('.lb-next').onclick = () => { idx = (idx + 1) % images.length; render(); };
  };
  lb.hidden = false;
  lb.onclick = e => { if (e.target === lb) lb.hidden = true; };
  render();
}

function initPropertyDetail() {
  const container = document.getElementById('propertyDetail');
  if (!container) return;
  const id = Number(new URLSearchParams(location.search).get('id'));
  const p = properties.find(item => item.id === id);
  if (!p) {
    container.innerHTML = '<div class="empty-state"><i class="bi bi-house-slash"></i><h2>Property not found</h2><p><a href="properties.html" class="btn btn-accent mt-2">Return to properties</a></p></div>';
    return;
  }
  document.title = `${p.title} – FLATWALE`;
  const message = `Hello FLATWALE, I am interested in ${p.title} at ${p.location} (${p.price}). Please share floor plans & schedule a visit.`;
  const amenityList = getAmenities(p).map(item => `<span><i class="bi bi-check-circle-fill"></i> ${item}</span>`).join('');
  const carpetArea = p.carpetArea || Math.round(p.sqft * 0.78);
  const possession = p.possession || p.status;
  const ratePerSqft = formatPricePerSqft(p);
  const gallery = p.gallery || [p.image];
  const videos = (p.videoUrls && p.videoUrls.length) ? p.videoUrls : [p.videoUrl || DEFAULT_PROPERTY_VIDEO];
  const firstVideoThumb = youtubeThumbUrl(videos[0]) || gallery[0];
  const shortlisted = isWishlisted(p.id);

  const lType = p.listingType || 'Sell';
  const isSale = lType === 'Sell' || lType === 'Commercial';

  container.innerHTML = `
    <div class="detail-topbar">
      <a href="properties.html" class="btn btn-outline-brand btn-sm"><i class="bi bi-arrow-left me-2"></i>All Properties</a>
      <div class="detail-top-actions">
        <button type="button" class="btn btn-outline-brand btn-sm" data-shortlist="${p.id}" onclick="toggleShortlist(${p.id})">
          <i class="bi ${shortlisted ? 'bi-heart-fill' : 'bi-heart'}"></i>
        </button>
        <button type="button" class="btn btn-outline-brand btn-sm" id="sharePropertyBtn"><i class="bi bi-share me-1"></i> Share</button>
      </div>
    </div>

    <div class="detail-hero-header">
      <div>
        <div class="property-labels detail-labels">
          <span class="listing-pill listing-${lType.toLowerCase()}">${listingBadgeLabel(lType)}</span>
          <span class="badge-accent">${p.tag || 'Verified'}</span>
          <span>${p.status}</span>
          <span>${p.bhk}</span>
          ${p.reraId && isSale ? `<span class="rera-pill"><i class="bi bi-patch-check-fill"></i> RERA: ${p.reraId}</span>` : ''}
        </div>
        <h1>${p.title}</h1>
        <p class="location"><i class="bi bi-geo-alt-fill"></i> ${p.location}${p.builderName ? ` · By <strong>${p.builderName}</strong>` : ''}</p>
      </div>
      <div class="detail-price-box">
        <div class="detail-price">${p.price}</div>
        ${ratePerSqft ? `<small>${ratePerSqft} · Zero Brokerage</small>` : '<small>All-inclusive advisory</small>'}
      </div>
    </div>

    <div class="row g-4 g-lg-5 align-items-start">
      <div class="col-lg-7 col-xl-8">
        <div class="property-gallery">
          <div class="property-main-wrap">
            <img class="property-main-image" src="${gallery[0]}" alt="${p.title}" data-gallery-main ${imgFallbackAttr(gallery[0])}>
            <button type="button" class="gallery-expand-btn" id="expandGalleryBtn"><i class="bi bi-arrows-fullscreen me-1"></i> View ${gallery.length} Photos</button>
          </div>
          <div class="property-gallery-thumbs">
            ${gallery.map((img, i) => `
              <button type="button" class="property-gallery-thumb ${i === 0 ? 'is-active' : ''}" data-gallery-thumb="${img}" data-gallery-idx="${i}">
                <img src="${img}" alt="${p.title} photo ${i + 1}" ${imgFallbackAttr(img)}>
              </button>`).join('')}
          </div>
        </div>

        <!-- KEY USPs SECTION -->
        <section class="usp-showcase-box">
          <div class="detail-section-heading">
            <span>Why buy this flat</span>
            <h2>Key USPs & Highlights</h2>
          </div>
          <div class="usp-grid">
            ${p.usps.map((usp, i) => `
              <div class="usp-card">
                <span class="usp-num">0${i + 1}</span>
                <div>
                  <strong>${usp}</strong>
                  <small>Verified by FLATWALE inspection team</small>
                </div>
              </div>`).join('')}
          </div>
        </section>

        <!-- OVERVIEW & SPECS -->
        <section class="detail-card-section">
          <div class="detail-section-heading"><span>Overview</span><h2>Flat Specifications</h2></div>
          <p class="detail-desc">${p.description}</p>
          <div class="project-specs">
            <div><span>Configuration</span><strong>${p.bhk} (${p.type})</strong></div>
            <div><span>Carpet Area</span><strong>${carpetArea} sq.ft</strong></div>
            <div><span>Built-up Area</span><strong>${p.sqft} sq.ft</strong></div>
            <div><span>Possession</span><strong>${possession}</strong></div>
            <div><span>Facing</span><strong>${p.facing || 'East Facing'}</strong></div>
            <div><span>Floor</span><strong>${p.floorInfo || 'Higher Floor'}</strong></div>
            <div><span>Parking</span><strong>${p.parking || 'Covered Parking'}</strong></div>
            <div><span>Furnishing</span><strong>${p.furnishing || 'Semi-Furnished'}</strong></div>
          </div>
        </section>

        <!-- YOUTUBE VIDEO WALKTHROUGHS -->
        <section class="property-video-section">
          <div class="detail-section-heading">
            <span>YouTube Video Tour</span>
            <h2>Experience the Flat Walkthrough</h2>
          </div>
          ${videos.length > 1 ? `
            <div class="video-tabs" id="videoTabs">
              ${videos.map((v, i) => `<button type="button" class="video-tab ${i === 0 ? 'is-active' : ''}" data-video-src="${youtubeEmbedUrl(v)}"><i class="bi bi-play-btn me-1"></i> Tour Video ${i + 1}</button>`).join('')}
            </div>` : ''}
          <div class="property-video" data-video-container="${youtubeEmbedUrl(videos[0])}">
            <img class="property-video-preview" src="${firstVideoThumb}" alt="${p.title} video preview" ${imgFallbackAttr(firstVideoThumb)}>
            <button type="button" class="property-video-play" data-video-play aria-label="Play property video">
              <i class="bi bi-play-fill"></i>
              <span>Play YouTube Walkthrough</span>
            </button>
          </div>
        </section>

        <!-- AMENITIES -->
        <section class="detail-card-section">
          <div class="detail-section-heading"><span>Lifestyle</span><h2>Project Amenities</h2></div>
          <div class="amenity-grid">${amenityList}</div>
        </section>

        ${isSale ? `<!-- INLINE EMI CALCULATOR -->
        <section class="detail-card-section">
          <div class="detail-section-heading"><span>Finance Planner</span><h2>Estimate Your Monthly EMI</h2></div>
          <form class="emi-calculator" id="emiCalculator">
            <div class="emi-input-grid">
              <label><span>Loan amount (80%)</span><div class="emi-input"><b>₹</b><input id="emiLoan" type="number" min="100000" step="100000" value="${Math.round(p.value * 8000000)}" required></div></label>
              <label><span>Interest rate</span><div class="emi-input"><input id="emiRate" type="number" min="1" max="30" step="0.1" value="8.5" required><b>% p.a.</b></div></label>
              <label><span>Loan tenure</span><div class="emi-input"><input id="emiTenure" type="number" min="1" max="30" step="1" value="20" required><b>Years</b></div></label>
            </div>
            <div class="emi-result">
              <div><span>Estimated Monthly EMI</span><strong id="emiMonthly">₹0</strong></div>
              <div class="emi-result-grid">
                <span><b>Principal</b><strong id="emiPrincipal">₹0</strong></span>
                <span><b>Total Interest</b><strong id="emiInterest">₹0</strong></span>
                <span><b>Total Payment</b><strong id="emiTotal">₹0</strong></span>
              </div>
            </div>
          </form>
        </section>` : ''}
      </div>

      <!-- STICKY LEAD & SITE VISIT PANEL -->
      <div class="col-lg-5 col-xl-4">
        <aside class="detail-panel sticky-lead-card" id="bookVisitPanel">
          <span class="eyebrow"><i class="bi bi-calendar-check"></i> Direct Owner / Builder Deal</span>
          <h2>Book a Private Site Visit</h2>
          <p class="text-muted small mb-3">Get floor plans, exact cost sheet & guided tour of <strong>${p.title}</strong>.</p>
          <form id="propertyLeadForm" class="lead-mini-form">
            <input type="text" name="name" placeholder="Your Full Name" required>
            <input type="tel" name="phone" placeholder="Phone / WhatsApp Number" required>
            <input type="email" name="email" placeholder="Email Address (optional)">
            <label class="small fw-bold text-muted mb-1">Preferred Visit Date</label>
            <input type="date" name="preferredDate">
            <textarea name="message" rows="2" placeholder="Any specific question? (e.g., Floor availability, Loan)"></textarea>
            <button type="submit" class="btn btn-accent w-100"><i class="bi bi-calendar2-check me-2"></i>Request Callback & Visit</button>
            <div id="propertyLeadStatus" class="form-status" role="status"></div>
          </form>
          <div class="lead-divider"><span>OR CONNECT INSTANTLY</span></div>
          <div class="d-grid gap-2">
            <a href="${whatsappUrl(message)}" target="_blank" rel="noopener" class="btn btn-whatsapp-solid"><i class="bi bi-whatsapp me-2"></i>Chat on WhatsApp</a>
            <a href="tel:${(siteSettings.phoneNumber || '+919876543210').replace(/\s+/g, '')}" class="btn btn-outline-brand"><i class="bi bi-telephone me-2"></i>Call ${siteSettings.phoneNumber || '+91 98765 43210'}</a>
          </div>
        </aside>
      </div>
    </div>

    <!-- MOBILE STICKY CTA -->
    <div class="mobile-sticky-cta">
      <a href="tel:${(siteSettings.phoneNumber || '+919876543210').replace(/\s+/g, '')}" class="btn btn-outline-brand"><i class="bi bi-telephone"></i> Call</a>
      <a href="${whatsappUrl(message)}" target="_blank" rel="noopener" class="btn btn-whatsapp-solid"><i class="bi bi-whatsapp"></i> WhatsApp</a>
      <a href="#bookVisitPanel" class="btn btn-accent">Book Visit</a>
    </div>`;

  // Gallery & Lightbox
  let currentIdx = 0;
  const mainImg = document.querySelector('[data-gallery-main]');
  document.querySelectorAll('[data-gallery-thumb]').forEach(thumb => {
    thumb.addEventListener('click', () => {
      currentIdx = Number(thumb.dataset.galleryIdx || 0);
      mainImg.src = thumb.dataset.galleryThumb;
      document.querySelectorAll('[data-gallery-thumb]').forEach(t => t.classList.remove('is-active'));
      thumb.classList.add('is-active');
    });
  });
  mainImg.addEventListener('click', () => openLightbox(gallery, currentIdx));
  document.getElementById('expandGalleryBtn').addEventListener('click', () => openLightbox(gallery, currentIdx));

  // Share button
  document.getElementById('sharePropertyBtn').addEventListener('click', async () => {
    if (navigator.share) {
      await navigator.share({ title: p.title, text: `${p.title} - ${p.price} at ${p.location}`, url: window.location.href });
    } else {
      await navigator.clipboard.writeText(window.location.href);
      alert('Property link copied to clipboard!');
    }
  });

  // Video tabs
  const videoTabs = document.getElementById('videoTabs');
  if (videoTabs) {
    videoTabs.addEventListener('click', e => {
      const tab = e.target.closest('[data-video-src]');
      if (!tab) return;
      videoTabs.querySelectorAll('.video-tab').forEach(t => t.classList.toggle('is-active', t === tab));
      const containerEl = document.querySelector('[data-video-container]');
      containerEl.innerHTML = `<iframe src="${tab.dataset.videoSrc}" title="Property walkthrough video" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>`;
    });
  }

  // Lead form -> Backend POST /api/inquiries (requires customer login)
  const leadForm = document.getElementById('propertyLeadForm');
  const prefillPropertyLeadForm = () => {
    if (!currentCustomer || !leadForm) return;
    if (leadForm.name && !leadForm.name.value) leadForm.name.value = currentCustomer.name || '';
    if (leadForm.phone && !leadForm.phone.value) leadForm.phone.value = currentCustomer.mobile || '';
    if (leadForm.email && !leadForm.email.value) leadForm.email.value = currentCustomer.email || '';
  };
  prefillPropertyLeadForm();

  leadForm.addEventListener('submit', async e => {
    e.preventDefault();
    if (!currentCustomer) {
      openCustomerAuthModal({
        reason: 'Please log in or register before booking a property site visit.',
        onSuccess: () => {
          prefillPropertyLeadForm();
          leadForm.requestSubmit();
        }
      });
      return;
    }
    const form = e.target;
    const statusEl = document.getElementById('propertyLeadStatus');
    const fd = new FormData(form);
    statusEl.textContent = 'Submitting your request...';
    try {
      const res = await customerApiFetch('/api/inquiries', {
        method: 'POST',
        body: JSON.stringify({
          name: fd.get('name') || currentCustomer.name,
          phone: fd.get('phone') || currentCustomer.mobile,
          email: fd.get('email') || currentCustomer.email,
          interest: 'Book Site Visit',
          propertyId: p.id,
          propertyTitle: p.title,
          preferredDate: fd.get('preferredDate'),
          message: fd.get('message') || `Interested in ${p.title}`
        })
      });
      if (!res.ok) throw new Error('Could not submit');
      statusEl.textContent = 'Site visit requested! Our advisor will call you shortly.';
      statusEl.style.color = '#027a48';
      form.reset();
      prefillPropertyLeadForm();
    } catch {
      statusEl.textContent = 'Opening WhatsApp to complete your request...';
      window.open(whatsappUrl(message), '_blank', 'noopener');
    }
  });

  initEmiCalculator(Math.round(p.value * 8000000));
}

function initBlogsList() {
  const grid = document.getElementById('blogsGrid');
  if (!grid) return;
  grid.innerHTML = articles.map((a, idx) => {
    const img = normalizeImageUrl(a.image, 'assets/hero/home.jpg');
    return `
      <div class="${idx === 0 ? 'col-lg-7' : (idx === 1 ? 'col-lg-5' : 'col-md-6')}">
        <article class="blog-card ${idx === 0 ? 'blog-featured' : ''}">
          <img src="${img}" alt="${a.title}" loading="lazy" ${imgFallbackAttr(a.image)}>
          <div>
            <span>${a.category} · ${a.readTime || '5 min read'}</span>
            <h2>${a.title}</h2>
            <p>${a.intro || ''}</p>
            <a href="blog.html?id=${a.id}">Read story <i class="bi bi-arrow-right"></i></a>
          </div>
        </article>
      </div>`;
  }).join('');
}

function initBlogDetail() {
  const container = document.getElementById('blogDetail');
  if (!container) return;
  const id = Number(new URLSearchParams(location.search).get('id'));
  const article = articles.find(item => item.id === id);
  if (!article) {
    container.innerHTML = '<div class="empty-state"><i class="bi bi-journal-x"></i><h2>Article not found</h2><a href="blogs.html">Return to blogs</a></div>';
    return;
  }
  document.title = `${article.title} – FLATWALE`;
  const img = normalizeImageUrl(article.image);
  const parsedSections = (article.sections || []).map(sec => {
    if (Array.isArray(sec)) return sec;
    const parts = String(sec).split('||');
    return [parts[0] || '', parts.slice(1).join('||')];
  });
  container.innerHTML = `
    <a href="blogs.html" class="btn btn-outline-brand mb-4"><i class="bi bi-arrow-left me-2"></i>Back to blogs</a>
    <article class="blog-detail">
      <span class="eyebrow">${article.category}</span>
      <h1>${article.title}</h1>
      <p class="blog-intro">${article.intro || ''}</p>
      <img src="${img}" alt="${article.title}" ${imgFallbackAttr(article.image)}>
      ${parsedSections.map(([heading, text]) => `<section><h2>${heading}</h2><p>${text}</p></section>`).join('')}
      <div class="blog-cta">
        <h2>Looking for the right Pune property?</h2>
        <p>Speak with a FLATWALE advisor for clear, personal guidance.</p>
        <a href="contact.html" class="btn btn-accent">Talk to an advisor</a>
      </div>
    </article>`;
}

function initContact() {
  const form = document.getElementById('contactForm');
  if (!form) return;
  const requestedInterest = new URLSearchParams(window.location.search).get('interest');
  const interest = form.querySelector('[name="interest"]');
  if (requestedInterest && [...interest.options].some(o => o.value === requestedInterest)) interest.value = requestedInterest;

  form.addEventListener('submit', async event => {
    event.preventDefault();
    const status = document.getElementById('formStatus');
    const data = new FormData(form);
    status.textContent = 'Saving your enquiry...';
    const payload = {
      name: data.get('name'),
      phone: data.get('phone'),
      email: data.get('email'),
      interest: data.get('interest'),
      message: data.get('message')
    };
    try {
      const res = await fetch(`${API_BASE}/api/inquiries`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      if (!res.ok) throw new Error('API failed');
      status.textContent = 'Enquiry received! Our advisor will contact you shortly.';
      status.style.color = '#027a48';
      form.reset();
    } catch {
      const message = `Hello FLATWALE, new enquiry.\nName: ${payload.name}\nPhone: ${payload.phone}\nInterest: ${payload.interest}\nMessage: ${payload.message}`;
      status.textContent = 'Opening WhatsApp with your enquiry...';
      window.open(whatsappUrl(message), '_blank', 'noopener');
      form.reset();
    }
  });
}

function initNewsletter() {
  const form = document.getElementById('newsletterForm');
  if (!form) return;
  const status = document.getElementById('newsletterStatus');
  form.addEventListener('submit', e => {
    e.preventDefault();
    status.className = 'newsletter-status is-success';
    status.textContent = 'Thank you! You are now subscribed to FLATWALE updates.';
    form.reset();
  });
}

function initPropertyVideo() {
  const playButton = document.querySelector('[data-video-play]');
  if (!playButton) return;
  playButton.addEventListener('click', () => {
    const container = playButton.closest('[data-video-container]');
    const iframe = document.createElement('iframe');
    iframe.src = container.dataset.videoContainer;
    iframe.title = 'Property walkthrough video';
    iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
    iframe.allowFullscreen = true;
    container.replaceChildren(iframe);
  });
}

function initScrolledNavbar() {
  const navbar = document.querySelector('.navbar');
  if (!navbar) return;
  const update = () => navbar.classList.toggle('is-scrolled', window.scrollY > 24);
  update();
  window.addEventListener('scroll', update, { passive: true });
}

function initSharedFooter() {
  const footer = document.querySelector('.footer');
  if (!footer) return;
  const phone = siteSettings.phoneNumber || '+91 98765 43210';
  const email = siteSettings.contactEmail || 'hello@flatwale.com';
  const addr = siteSettings.officeAddress || 'Premium Realty House, Pune, Maharashtra';
  const hours = siteSettings.officeHours || 'Monday - Saturday, 9:00 AM - 7:00 PM';
  footer.innerHTML = `
    <div class="container">
      <div class="row g-4">
        <div class="col-lg-4">
          <img src="flatwale-logo.png" alt="FLATWALE" class="footer-logo">
          <p>RERA-verified flats & luxury residences across Pune. Transparent USPs, video walkthroughs, and zero-hassle buying.</p>
          <div class="footer-socials">
            <a href="https://www.facebook.com/" target="_blank" rel="noopener" aria-label="Facebook"><i class="bi bi-facebook"></i></a>
            <a href="https://www.instagram.com/" target="_blank" rel="noopener" aria-label="Instagram"><i class="bi bi-instagram"></i></a>
            <a href="https://www.linkedin.com/" target="_blank" rel="noopener" aria-label="LinkedIn"><i class="bi bi-linkedin"></i></a>
            <a href="https://www.youtube.com/" target="_blank" rel="noopener" aria-label="YouTube"><i class="bi bi-youtube"></i></a>
          </div>
        </div>
        <div class="col-6 col-lg-2">
          <h3>Explore</h3>
          <a href="about.html">About</a>
          <a href="properties.html">Properties</a>
          <a href="blogs.html">Blogs</a>
          <a href="contact.html?interest=Selling%20a%20property">Sell Your Flat</a>
        </div>
        <div class="col-6 col-lg-3">
          <h3>Legal & Admin</h3>
          <a href="privacy-policy.html">Privacy Policy</a>
          <a href="terms.html">Terms & Conditions</a>
          <a href="contact.html#faq">FAQs</a>
          <a href="admin.html">Property Admin CMS</a>
        </div>
        <div class="col-lg-3">
          <h3>Visit us</h3>
          <p>${addr}</p>
          <p style="font-size:.82rem;opacity:.8;margin-bottom:.5rem;"><i class="bi bi-clock me-1"></i> ${hours}</p>
          <a href="tel:${phone.replace(/\s+/g, '')}">${phone}</a>
          <a href="mailto:${email}">${email}</a>
        </div>
      </div>
      <div class="footer-bottom">© 2026 FLATSWALE. All Rights Reserved. | Designed & Developed by SG Web Technologies.</div>
    </div>`;
}

function openPreBookingModal(propertyId) {
  if (!currentCustomer) {
    openCustomerAuthModal({
      reason: 'Please log in or register to reserve a priority pre-booking.',
      onSuccess: () => openPreBookingModal(propertyId)
    });
    return;
  }
  const p = properties.find(item => item.id === Number(propertyId));
  if (!p) return;
  let modal = document.getElementById('preBookModal');
  if (!modal) {
    modal = document.createElement('div');
    modal.id = 'preBookModal';
    modal.className = 'fw-modal-backdrop';
    document.body.appendChild(modal);
  }
  modal.innerHTML = `
    <div class="fw-modal-dialog" style="width:min(520px,94vw)" role="dialog" aria-modal="true" aria-label="Pre-Book Priority Slot">
      <div class="fw-modal-head">
        <div>
          <span class="eyebrow" style="margin-bottom:.25rem;display:inline-block"><i class="bi bi-lightning-charge-fill"></i> Priority Pre-Booking</span>
          <h3 class="m-0">${p.title}</h3>
          <small class="text-muted">${p.location} · ${p.price}${p.launchOffer ? ` · ${p.launchOffer}` : ''}</small>
        </div>
        <button type="button" class="fw-modal-close" aria-label="Close">&times;</button>
      </div>
      <form id="preBookForm" class="lead-mini-form">
        <input type="text" name="name" placeholder="Full Name" value="${currentCustomer ? (currentCustomer.name || '').replace(/"/g, '&quot;') : ''}" required>
        <input type="tel" name="phone" placeholder="Phone / WhatsApp Number" value="${currentCustomer ? (currentCustomer.mobile || '').replace(/"/g, '&quot;') : ''}" required>
        <input type="email" name="email" placeholder="Email Address (optional)" value="${currentCustomer ? (currentCustomer.email || '').replace(/"/g, '&quot;') : ''}">
        <textarea name="message" rows="2" placeholder="Preferred configuration or floor (e.g., 3 BHK Higher Floor)"></textarea>
        <button type="submit" class="btn btn-accent w-100"><i class="bi bi-check2-circle me-2"></i>Reserve Priority Pre-Booking</button>
        <div id="preBookStatus" class="form-status" role="status"></div>
      </form>
    </div>`;
  modal.hidden = false;
  applyButtonLabels();
  modal.querySelector('.fw-modal-close').onclick = () => { modal.hidden = true; };
  modal.onclick = e => { if (e.target === modal) modal.hidden = true; };
  document.getElementById('preBookForm').addEventListener('submit', async e => {
    e.preventDefault();
    const form = e.target;
    const statusEl = document.getElementById('preBookStatus');
    const fd = new FormData(form);
    statusEl.textContent = 'Submitting priority pre-booking...';
    try {
      const res = await customerApiFetch('/api/inquiries', {
        method: 'POST',
        body: JSON.stringify({
          name: fd.get('name'),
          phone: fd.get('phone'),
          email: fd.get('email'),
          interest: 'Pre-Booking Request',
          propertyId: p.id,
          propertyTitle: p.title,
          message: fd.get('message') || `Priority pre-booking for ${p.title}`
        })
      });
      if (!res.ok) throw new Error('Request failed');
      statusEl.textContent = 'Pre-booking slot requested! Our advisor will call you with floor plans & priority pricing.';
      statusEl.style.color = '#027a48';
      form.reset();
    } catch {
      window.open(whatsappUrl(`Hello FLATWALE, I want to Pre-Book ${p.title} (${p.location}).`), '_blank', 'noopener');
      modal.hidden = true;
    }
  });
}

function renderNewLaunchAndPreBooking() {
  const newLaunchGrid = document.getElementById('newLaunchGrid');
  if (newLaunchGrid) {
    const launches = properties.filter(p => p.status === 'Launching Soon' || p.status === 'New Launch').slice(0, 4);
    newLaunchGrid.innerHTML = launches.length
      ? launches.map(propertyCard).join('')
      : '<div class="col-12 text-muted">New launches coming soon. Check back shortly.</div>';
  }

  const preBookingGrid = document.getElementById('preBookingGrid');
  if (preBookingGrid) {
    const preBookings = properties.filter(p => p.preBookingAvailable || p.status === 'Pre-Booking Open').slice(0, 3);
    preBookingGrid.innerHTML = preBookings.map(p => `
      <div class="col-md-6 col-lg-4">
        <article class="prebooking-card">
          <div class="prebooking-media">
            <img src="${p.image}" alt="${p.title}" loading="lazy" ${imgFallbackAttr(p.image)}>
            <span class="launch-offer-pill"><i class="bi bi-gift-fill"></i> ${p.launchOffer || 'Early-Bird Pre-Booking Open'}</span>
          </div>
          <div class="prebooking-body">
            <div class="property-labels">
              <span class="badge-accent">${p.status}</span>
              <span>${p.bhk}</span>
              <span>Possession: ${p.possession || 'Upcoming'}</span>
            </div>
            <h3>${p.title}</h3>
            <p class="location"><i class="bi bi-geo-alt-fill"></i> ${p.location}</p>
            <div class="prebooking-price-row">
              <strong>${p.price}</strong>
              <span>${p.builderName || 'Verified Developer'}</span>
            </div>
            <div class="prebooking-actions">
              <button type="button" class="btn btn-accent btn-sm" onclick="openPreBookingModal(${p.id})"><i class="bi bi-lightning-charge-fill me-1"></i> Pre-Book Now</button>
              <a href="property.html?id=${p.id}" class="btn btn-outline-light btn-sm">View USPs</a>
            </div>
          </div>
        </article>
      </div>`).join('');
  }
}

function renderFeaturedProperties(filter = 'all') {
  const featured = document.getElementById('featuredProperties');
  if (!featured) return;
  const pool = filter === 'all' ? properties : properties.filter(p => (p.listingType || 'Sell') === filter);
  const featuredList = pool.filter(p => p.featured);
  const nonFeatured = pool.filter(p => !p.featured);
  const listToShow = [...featuredList, ...nonFeatured].slice(0, 4);
  featured.innerHTML = listToShow.map(propertyCard).join('');
}

function renderAllDynamicSections() {
  initSharedFooter();
  initSiteSettingsUI();
  initHeroSlider();
  initHeroLocations();
  initDynamicBudgetOptions();
  initLocationShowcase();
  initTestimonials();
  initBuilders();
  initBankPartners();
  const activeTab = document.querySelector('[data-featured-tab].is-active');
  renderFeaturedProperties(activeTab ? activeTab.dataset.featuredTab : 'all');
  renderNewLaunchAndPreBooking();
  initListings();
  initPropertyDetail();
  initPropertyVideo();
  initBlogsList();
  initBlogDetail();
  initThemedSelects();
}

function initThemedSelects() {
  const selects = document.querySelectorAll('.property-search select, .search-card select, .filter-bar select');
  selects.forEach(select => {
    if (select.dataset.themedInit) {
      if (typeof select._syncThemed === 'function') select._syncThemed();
      return;
    }
    select.dataset.themedInit = '1';

    const wrap = document.createElement('div');
    wrap.className = 'fw-select-wrap';
    select.parentNode.insertBefore(wrap, select);
    wrap.appendChild(select);
    select.classList.add('fw-native-select');

    const trigger = document.createElement('button');
    trigger.type = 'button';
    trigger.className = 'fw-select-trigger';
    trigger.setAttribute('aria-haspopup', 'listbox');
    trigger.setAttribute('aria-expanded', 'false');

    const menu = document.createElement('div');
    menu.className = 'fw-select-menu';
    menu.setAttribute('role', 'listbox');
    menu.hidden = true;

    wrap.appendChild(trigger);
    wrap.appendChild(menu);

    const sync = () => {
      const selectedOpt = select.options[select.selectedIndex] || select.options[0];
      trigger.innerHTML = `<span>${selectedOpt ? selectedOpt.textContent : ''}</span><i class="bi bi-chevron-down"></i>`;
      menu.innerHTML = '';
      [...select.options].forEach(opt => {
        const item = document.createElement('button');
        item.type = 'button';
        item.className = `fw-select-option${opt.value === select.value ? ' is-selected' : ''}`;
        item.textContent = opt.textContent;
        item.setAttribute('role', 'option');
        item.setAttribute('aria-selected', opt.value === select.value ? 'true' : 'false');
        item.addEventListener('click', e => {
          e.stopPropagation();
          select.value = opt.value;
          select.dispatchEvent(new Event('change', { bubbles: true }));
          menu.hidden = true;
          wrap.classList.remove('is-open');
          trigger.setAttribute('aria-expanded', 'false');
          sync();
        });
        menu.appendChild(item);
      });
    };

    select._syncThemed = sync;
    sync();

    select.addEventListener('change', sync);
    const mo = new MutationObserver(sync);
    mo.observe(select, { childList: true });

    trigger.addEventListener('click', e => {
      e.stopPropagation();
      const willOpen = menu.hidden;
      document.querySelectorAll('.fw-select-wrap.is-open').forEach(w => {
        w.classList.remove('is-open');
        const m = w.querySelector('.fw-select-menu');
        const t = w.querySelector('.fw-select-trigger');
        if (m) m.hidden = true;
        if (t) t.setAttribute('aria-expanded', 'false');
      });
      menu.hidden = !willOpen;
      wrap.classList.toggle('is-open', willOpen);
      trigger.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
    });
  });

  if (!document.body.dataset.themedSelectGlobal) {
    document.body.dataset.themedSelectGlobal = '1';
    document.addEventListener('click', () => {
      document.querySelectorAll('.fw-select-wrap.is-open').forEach(w => {
        w.classList.remove('is-open');
        const m = w.querySelector('.fw-select-menu');
        const t = w.querySelector('.fw-select-trigger');
        if (m) m.hidden = true;
        if (t) t.setAttribute('aria-expanded', 'false');
      });
    });
  }
}

function openLeadCapturePopup() {
  let modal = document.getElementById('leadPopupModal');
  if (!modal) {
    modal = document.createElement('div');
    modal.id = 'leadPopupModal';
    modal.className = 'fw-modal-backdrop';
    document.body.appendChild(modal);
  }
  modal.innerHTML = `
    <div class="fw-modal-dialog lead-popup-dialog" role="dialog" aria-modal="true" aria-label="Request a Callback from FLATWALE">
      <button type="button" class="fw-modal-close lead-popup-close" aria-label="Close popup">&times;</button>
      <div class="lead-popup-brand">
        <img src="flatwale-logo.png" alt="FLATWALE">
        <span><i class="bi bi-stars"></i> Free Property Advisory</span>
      </div>
      <h3>Looking for your ideal flat in Pune?</h3>
      <p class="lead-popup-sub">Share your details and our specialist will connect with floor plans, best pricing &amp; site visit options.</p>
      <form id="globalLeadPopupForm" class="lead-mini-form">
        <input type="text" name="name" placeholder="Your Full Name *" required>
        <input type="tel" name="phone" placeholder="Phone / WhatsApp Number *" required>
        <input type="email" name="email" placeholder="Email Address (optional)">
        <select name="interest" required>
          <option value="Buying a home">I want to Buy a Flat</option>
          <option value="Renting a flat">I want to Rent a Flat</option>
          <option value="Leasing a property">I want to Lease a Property</option>
          <option value="Pre-Booking Request">Pre-Booking / New Launch Offers</option>
          <option value="Selling a property">I want to Sell My Property</option>
        </select>
        <input type="text" name="message" placeholder="Preferred Locality &amp; Budget (e.g., 3 BHK in Baner)">
        <button type="submit" class="btn btn-accent w-100"><i class="bi bi-telephone-outbound me-2"></i><span data-btn-key="popupSubmitBtn">Request Callback</span></button>
        <div id="globalLeadPopupStatus" class="form-status" role="status"></div>
      </form>
      <div class="lead-popup-footer">
        <small><i class="bi bi-shield-check"></i> 100% Privacy · Zero Spam · Zero Brokerage</small>
      </div>
    </div>`;
  modal.hidden = false;
  applyButtonLabels();
  sessionStorage.setItem('flatwale-lead-popup-seen', '1');
  const close = () => { modal.hidden = true; };
  modal.querySelector('.lead-popup-close').onclick = close;
  modal.onclick = e => { if (e.target === modal) close(); };

  document.getElementById('globalLeadPopupForm').addEventListener('submit', async e => {
    e.preventDefault();
    const form = e.target;
    const statusEl = document.getElementById('globalLeadPopupStatus');
    const fd = new FormData(form);
    statusEl.textContent = 'Connecting you with an advisor...';
    statusEl.style.color = '';
    try {
      const res = await fetch(`${API_BASE}/api/inquiries`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: fd.get('name'),
          phone: fd.get('phone'),
          email: fd.get('email'),
          interest: fd.get('interest'),
          message: fd.get('message') || 'Callback requested via website popup'
        })
      });
      if (!res.ok) throw new Error('Request failed');
      statusEl.textContent = 'Thank you! Our FLATWALE advisor will call you shortly.';
      statusEl.style.color = '#027a48';
      form.reset();
      setTimeout(close, 2200);
    } catch {
      statusEl.textContent = 'Could not reach server. Opening WhatsApp...';
      window.open(whatsappUrl(`Hello FLATWALE, my name is ${fd.get('name')} (${fd.get('phone')}). Interest: ${fd.get('interest')}. ${fd.get('message') || ''}`), '_blank', 'noopener');
      close();
    }
  });
}

function initBackToTop() {
  const page = document.body.dataset.page || '';
  if (page === 'admin' || document.getElementById('backToTopBtn')) return;
  const footer = document.querySelector('.footer');
  if (!footer) return;
  const btn = document.createElement('button');
  btn.id = 'backToTopBtn';
  btn.type = 'button';
  btn.className = 'back-to-top-btn';
  btn.setAttribute('aria-label', 'Back to top');
  btn.title = 'Back to top';
  btn.innerHTML = '<i class="bi bi-arrow-up"></i>';
  document.body.appendChild(btn);

  const toggle = () => {
    const rect = footer.getBoundingClientRect();
    const scrolledDown = (window.scrollY || document.documentElement.scrollTop || 0) > 80;
    const footerInView = rect.top <= window.innerHeight + 60;
    btn.classList.toggle('is-visible', scrolledDown && footerInView);
  };
  window.addEventListener('scroll', toggle, { passive: true });
  window.addEventListener('resize', toggle, { passive: true });
  toggle();
  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    document.documentElement.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

function initLeadPopup() {
  const page = document.body.dataset.page || '';
  if (page === 'admin' || page === 'contact') return;
  if (!sessionStorage.getItem('flatwale-lead-popup-seen')) {
    setTimeout(() => {
      if (!document.querySelector('.fw-modal-backdrop:not([hidden])')) {
        openLeadCapturePopup();
      }
    }, 6000);
  }
}

function escapeHtmlStr(str) {
  return String(str ?? '').replace(/[&<>"']/g, c => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[c]));
}

function initCustomerNavbar() {
  const navList = document.querySelector('#navbarNav .navbar-nav');
  if (!navList) return;
  let existing = document.getElementById('navCustomerItem');
  if (existing) existing.remove();

  const li = document.createElement('li');
  li.id = 'navCustomerItem';
  li.className = 'nav-item ms-lg-2 d-flex align-items-center gap-2';

  if (currentCustomer) {
    const firstName = escapeHtmlStr((currentCustomer.name || 'Customer').split(' ')[0]);
    const wishCount = customerWishlistIds.length;
    li.innerHTML = `
      <a href="customer-dashboard.html" class="fw-nav-account-btn is-logged-in" title="${firstName} · My Wishlist & Account" aria-label="My Account and Wishlist">
        <i class="bi bi-person-check-fill"></i>
        <span class="fw-nav-badge" id="navWishlistBadge" ${wishCount === 0 ? 'hidden' : ''}>${wishCount}</span>
      </a>`;
  } else {
    li.innerHTML = `
      <button type="button" class="fw-nav-account-btn" id="openCustomerLoginBtn" title="Login / Sign Up" aria-label="Login or Sign Up">
        <i class="bi bi-person"></i>
      </button>`;
  }

  navList.appendChild(li);
  const loginBtn = document.getElementById('openCustomerLoginBtn');
  if (loginBtn) {
    loginBtn.addEventListener('click', () => openCustomerAuthModal());
  }
}

function openCustomerAuthModal({ reason = '', defaultTab = 'login', onSuccess = null } = {}) {
  let modal = document.getElementById('customerAuthModal');
  if (!modal) {
    modal = document.createElement('div');
    modal.id = 'customerAuthModal';
    modal.className = 'fw-modal-backdrop';
    document.body.appendChild(modal);
  }

  modal.innerHTML = `
    <div class="fw-modal-dialog lead-popup-dialog" role="dialog" aria-modal="true" aria-label="Customer Login & Registration">
      <button type="button" class="fw-modal-close lead-popup-close" aria-label="Close">&times;</button>
      <div class="lead-popup-brand">
        <img src="flatwale-navbar-logo.png" alt="FLATWALE">
        <span>Customer Account</span>
      </div>
      <h3 id="authModalTitle">Welcome to FLATWALE</h3>
      <p class="lead-popup-sub" id="authModalReason">${escapeHtmlStr(reason || 'Sign in or create an account to save your wishlist and book private site visits.')}</p>

      <div class="fw-auth-tabs" role="tablist">
        <button type="button" class="fw-auth-tab ${defaultTab === 'login' ? 'is-active' : ''}" data-auth-tab="login">Login</button>
        <button type="button" class="fw-auth-tab ${defaultTab === 'register' ? 'is-active' : ''}" data-auth-tab="register">Register</button>
      </div>

      <form id="customerAuthForm" class="lead-mini-form">
        <div id="authNameGroup" ${defaultTab === 'login' ? 'hidden' : ''}>
          <input type="text" name="name" id="authNameInput" placeholder="Full Name" ${defaultTab === 'register' ? 'required' : ''}>
        </div>
        <input type="tel" name="mobile" id="authMobileInput" placeholder="Mobile Number (e.g. 9876543210)" required>
        <input type="email" name="email" id="authEmailInput" placeholder="Email Address" required>
        <button type="submit" class="btn btn-accent w-100" id="authSubmitBtn">
          <i class="bi bi-box-arrow-in-right me-2"></i><span id="authSubmitLabel">${defaultTab === 'login' ? 'Login to Account' : 'Create Account'}</span>
        </button>
        <div id="customerAuthStatus" class="form-status" role="status"></div>
      </form>
      <div class="lead-popup-footer">
        <small><i class="bi bi-shield-check me-1"></i> Secure session · Email OTP verification ready</small>
      </div>
    </div>`;

  let activeMode = defaultTab;
  const nameGroup = document.getElementById('authNameGroup');
  const nameInput = document.getElementById('authNameInput');
  const submitLabel = document.getElementById('authSubmitLabel');
  const statusEl = document.getElementById('customerAuthStatus');

  modal.querySelectorAll('[data-auth-tab]').forEach(tab => {
    tab.addEventListener('click', () => {
      activeMode = tab.dataset.authTab;
      modal.querySelectorAll('[data-auth-tab]').forEach(t => t.classList.toggle('is-active', t === tab));
      const isRegister = activeMode === 'register';
      nameGroup.hidden = !isRegister;
      nameInput.required = isRegister;
      submitLabel.textContent = isRegister ? 'Create Account' : 'Login to Account';
      statusEl.textContent = '';
    });
  });

  const closeModal = () => { modal.hidden = true; };
  modal.querySelector('.fw-modal-close').onclick = closeModal;
  modal.onclick = e => { if (e.target === modal) closeModal(); };
  modal.hidden = false;

  document.getElementById('customerAuthForm').addEventListener('submit', async e => {
    e.preventDefault();
    const submitBtn = document.getElementById('authSubmitBtn');
    const fd = new FormData(e.target);
    const payload = {
      name: (fd.get('name') || '').toString().trim(),
      mobile: (fd.get('mobile') || '').toString().trim(),
      email: (fd.get('email') || '').toString().trim()
    };
    submitBtn.disabled = true;
    statusEl.textContent = activeMode === 'register' ? 'Creating your account...' : 'Signing in...';
    statusEl.style.color = 'var(--muted)';

    try {
      const endpoint = activeMode === 'register' ? '/api/customer/auth/register' : '/api/customer/auth/login';
      const res = await customerApiFetch(endpoint, {
        method: 'POST',
        body: JSON.stringify(payload)
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(data.message || data.error || 'Authentication failed.');
      }
      if (data.token) setCustomerToken(data.token);
      await loadCustomerSession();
      initCustomerNavbar();
      syncWishlistButtons();
      closeModal();
      showCustomerToast(`Welcome, ${currentCustomer?.name || 'Customer'}!`);
      if (document.body.dataset.page === 'customer-dashboard') {
        initCustomerDashboard();
      }
      if (typeof onSuccess === 'function') {
        onSuccess(currentCustomer);
      }
    } catch (err) {
      statusEl.textContent = err.message || 'Please check your details and try again.';
      statusEl.style.color = '#b42318';
    } finally {
      submitBtn.disabled = false;
    }
  });
}

async function logoutCustomer() {
  try {
    await customerApiFetch('/api/customer/auth/logout', { method: 'POST' });
  } catch {}
  setCustomerToken('');
  currentCustomer = null;
  customerWishlistIds = [];
  initCustomerNavbar();
  syncWishlistButtons();
  showCustomerToast('Logged out successfully.');
  if (document.body.dataset.page === 'customer-dashboard') {
    initCustomerDashboard();
  }
}

async function initCustomerDashboard() {
  const root = document.getElementById('customerDashboardRoot');
  if (!root) return;

  if (!currentCustomer) {
    root.innerHTML = `
      <div class="empty-state fw-dashboard-guest">
        <i class="bi bi-person-lock"></i>
        <h2>Sign in to view your dashboard</h2>
        <p class="mb-3">Access your saved wishlist properties, advisor recommendations, and booked site visits.</p>
        <div class="d-flex gap-2 justify-content-center flex-wrap">
          <button type="button" class="btn btn-accent" id="dashLoginBtn"><i class="bi bi-box-arrow-in-right me-2"></i>Login</button>
          <button type="button" class="btn btn-outline-brand" id="dashRegisterBtn"><i class="bi bi-person-plus me-2"></i>Register</button>
        </div>
      </div>`;
    document.getElementById('dashLoginBtn').onclick = () => openCustomerAuthModal({ defaultTab: 'login' });
    document.getElementById('dashRegisterBtn').onclick = () => openCustomerAuthModal({ defaultTab: 'register' });
    return;
  }

  root.innerHTML = `
    <div class="fw-dash-profile-card">
      <div>
        <span class="eyebrow"><i class="bi bi-person-check-fill"></i> Verified Customer Account</span>
        <h2 class="mb-1">${escapeHtmlStr(currentCustomer.name)}</h2>
        <div class="fw-dash-meta">
          <span><i class="bi bi-telephone"></i> ${escapeHtmlStr(currentCustomer.mobile)}</span>
          <span><i class="bi bi-envelope"></i> ${escapeHtmlStr(currentCustomer.email)}</span>
          <span><i class="bi bi-calendar3"></i> Member since ${currentCustomer.createdAt ? new Date(currentCustomer.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }) : 'Today'}</span>
        </div>
      </div>
      <div class="d-flex gap-2 flex-wrap">
        <a href="properties.html" class="btn btn-outline-brand btn-sm"><i class="bi bi-buildings me-1"></i> Browse Properties</a>
        <button type="button" class="btn btn-outline-danger btn-sm" id="dashLogoutBtn"><i class="bi bi-box-arrow-right me-1"></i> Logout</button>
      </div>
    </div>

    <div class="fw-dash-tabs" role="tablist">
      <button type="button" class="fw-dash-tab is-active" data-dash-tab="wishlist">
        <i class="bi bi-heart-fill me-1"></i> My Wishlist <span class="fw-tab-count" id="dashWishCount">0</span>
      </button>
      <button type="button" class="fw-dash-tab" data-dash-tab="recommended">
        <i class="bi bi-stars me-1"></i> Recommended Properties <span class="fw-tab-count" id="dashRecCount">0</span>
      </button>
      <button type="button" class="fw-dash-tab" data-dash-tab="visits">
        <i class="bi bi-calendar-check me-1"></i> My Visit Requests <span class="fw-tab-count" id="dashVisitCount">0</span>
      </button>
    </div>

    <div class="fw-dash-panel is-active" data-dash-panel="wishlist" id="dashWishlistPanel">
      <div class="text-center py-4 text-muted">Loading your wishlist...</div>
    </div>
    <div class="fw-dash-panel" data-dash-panel="recommended" id="dashRecommendedPanel" hidden>
      <div class="text-center py-4 text-muted">Loading recommended properties...</div>
    </div>
    <div class="fw-dash-panel" data-dash-panel="visits" id="dashVisitsPanel" hidden>
      <div class="text-center py-4 text-muted">Loading your visit requests...</div>
    </div>`;

  document.getElementById('dashLogoutBtn').onclick = logoutCustomer;
  root.querySelectorAll('[data-dash-tab]').forEach(btn => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.dashTab;
      root.querySelectorAll('[data-dash-tab]').forEach(b => b.classList.toggle('is-active', b === btn));
      root.querySelectorAll('[data-dash-panel]').forEach(p => {
        const match = p.dataset.dashPanel === target;
        p.classList.toggle('is-active', match);
        p.hidden = !match;
      });
    });
  });

  try {
    const [wishRes, recRes, inqRes] = await Promise.all([
      customerApiFetch('/api/customer/wishlist'),
      customerApiFetch('/api/customer/suggestions'),
      customerApiFetch('/api/customer/inquiries')
    ]);
    const wishlist = wishRes.ok ? await wishRes.json() : [];
    const suggestions = recRes.ok ? await recRes.json() : [];
    const inquiries = inqRes.ok ? await inqRes.json() : [];

    document.getElementById('dashWishCount').textContent = wishlist.length;
    document.getElementById('dashRecCount').textContent = suggestions.length;
    document.getElementById('dashVisitCount').textContent = inquiries.length;

    const wishPanel = document.getElementById('dashWishlistPanel');
    if (!wishlist.length) {
      wishPanel.innerHTML = `
        <div class="empty-state">
          <i class="bi bi-heart"></i>
          <h3>Your wishlist is empty</h3>
          <p>Tap the heart icon on any property card to save it here.</p>
          <a href="properties.html" class="btn btn-accent mt-2">Explore Properties</a>
        </div>`;
    } else {
      wishPanel.innerHTML = `
        <div class="row g-4">
          ${wishlist.map(item => {
            const p = normalizePropertyMedia(item.property);
            return `
              <div class="col-md-6 col-lg-4">
                <article class="property-card h-100 d-flex flex-column">
                  <div class="property-card-media">
                    <img src="${p.image}" alt="${escapeHtmlStr(p.title)}" ${imgFallbackAttr(p.image)}>
                    <span class="tag">${escapeHtmlStr(p.status || 'Verified')}</span>
                  </div>
                  <div class="card-body d-flex flex-column flex-grow-1">
                    <div class="property-labels">
                      <span>${escapeHtmlStr(p.bhk)}</span>
                      <span>${escapeHtmlStr(p.type)}</span>
                    </div>
                    <h3>${escapeHtmlStr(p.title)}</h3>
                    <div class="location"><i class="bi bi-geo-alt-fill"></i> ${escapeHtmlStr(p.location)}</div>
                    <div class="price-row"><div class="price">${escapeHtmlStr(p.price)}</div></div>
                    <div class="features">
                      <span><i class="bi bi-rulers"></i> ${p.carpetArea || p.sqft || '—'} sq.ft</span>
                      <span><i class="bi bi-door-open"></i> ${p.beds || '—'} Beds</span>
                    </div>
                    <div class="d-flex gap-2 mt-auto pt-2">
                      <a href="property.html?id=${p.id}" class="btn btn-accent btn-sm flex-grow-1">View Details</a>
                      <button type="button" class="btn btn-outline-danger btn-sm" onclick="toggleShortlist(${p.id})" title="Remove from wishlist">
                        <i class="bi bi-trash"></i>
                      </button>
                    </div>
                  </div>
                </article>
              </div>`;
          }).join('')}
        </div>`;
    }

    const recPanel = document.getElementById('dashRecommendedPanel');
    if (!suggestions.length) {
      recPanel.innerHTML = `
        <div class="empty-state">
          <i class="bi bi-stars"></i>
          <h3>No advisor recommendations yet</h3>
          <p>Our property advisors will recommend tailored homes for you here.</p>
        </div>`;
    } else {
      recPanel.innerHTML = `
        <div class="row g-4">
          ${suggestions.map(s => {
            const p = normalizePropertyMedia(s.property);
            const saved = isWishlisted(p.id);
            return `
              <div class="col-md-6 col-lg-4">
                <article class="property-card h-100 d-flex flex-column">
                  <div class="property-card-media">
                    <img src="${p.image}" alt="${escapeHtmlStr(p.title)}" ${imgFallbackAttr(p.image)}>
                    <span class="tag">Recommended by ${escapeHtmlStr(s.suggestedByAdmin || 'Advisor')}</span>
                  </div>
                  <div class="card-body d-flex flex-column flex-grow-1">
                    <div class="property-labels">
                      <span>${escapeHtmlStr(p.bhk)}</span>
                      <span>${escapeHtmlStr(p.status || 'Verified')}</span>
                    </div>
                    <h3>${escapeHtmlStr(p.title)}</h3>
                    <div class="location"><i class="bi bi-geo-alt-fill"></i> ${escapeHtmlStr(p.location)}</div>
                    <div class="price-row"><div class="price">${escapeHtmlStr(p.price)}</div></div>
                    ${s.note ? `<div class="fw-rec-note"><i class="bi bi-chat-quote me-1"></i> ${escapeHtmlStr(s.note)}</div>` : ''}
                    <div class="d-flex gap-2 mt-auto pt-2">
                      <a href="property.html?id=${p.id}" class="btn btn-accent btn-sm flex-grow-1">View Details</a>
                      <button type="button" class="btn ${saved ? 'btn-danger' : 'btn-outline-brand'} btn-sm" data-shortlist="${p.id}" onclick="toggleShortlist(${p.id})">
                        <i class="bi ${saved ? 'bi-heart-fill' : 'bi-heart'}"></i>
                      </button>
                    </div>
                  </div>
                </article>
              </div>`;
          }).join('')}
        </div>`;
    }

    const visitsPanel = document.getElementById('dashVisitsPanel');
    if (!inquiries.length) {
      visitsPanel.innerHTML = `
        <div class="empty-state">
          <i class="bi bi-calendar2-x"></i>
          <h3>No visit requests yet</h3>
          <p>Book a private site visit from any property page to track it here.</p>
        </div>`;
    } else {
      visitsPanel.innerHTML = `
        <div class="fw-visits-list">
          ${inquiries.map(inq => `
            <div class="fw-visit-row">
              <div>
                <strong>${escapeHtmlStr(inq.propertyTitle || inq.interest || 'Property Inquiry')}</strong>
                <div class="text-muted small">
                  <span><i class="bi bi-tag me-1"></i>${escapeHtmlStr(inq.interest)}</span>
                  ${inq.preferredDate ? `<span class="ms-3"><i class="bi bi-calendar-event me-1"></i>Preferred: ${escapeHtmlStr(inq.preferredDate)}</span>` : ''}
                  <span class="ms-3"><i class="bi bi-clock me-1"></i>${inq.createdAt ? new Date(inq.createdAt).toLocaleDateString('en-IN') : ''}</span>
                </div>
                ${inq.message ? `<p class="mb-0 mt-1 small text-muted">${escapeHtmlStr(inq.message)}</p>` : ''}
              </div>
              <div class="d-flex align-items-center gap-2">
                <span class="badge bg-secondary">${escapeHtmlStr(inq.status || 'NEW')}</span>
                ${inq.propertyId ? `<a href="property.html?id=${inq.propertyId}" class="btn btn-outline-brand btn-sm">View Property</a>` : ''}
              </div>
            </div>`).join('')}
        </div>`;
    }
  } catch {
    showCustomerToast('Failed to load dashboard data.', true);
  }
}

document.addEventListener('DOMContentLoaded', async () => {
  initBackToTop();
  initThemedSelects();
  await Promise.all([loadWebsiteData(), loadCustomerSession()]);
  setActiveNav();
  initCustomerNavbar();
  initScrolledNavbar();
  addWhatsappButton();
  initHeroSearchTabs();
  initEmiCalculator();
  renderAllDynamicSections();
  syncWishlistButtons();
  initCustomerDashboard();
  document.querySelectorAll('[data-featured-tab]').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-featured-tab]').forEach(b => b.classList.toggle('is-active', b === btn));
      renderFeaturedProperties(btn.dataset.featuredTab);
      syncWishlistButtons();
    });
  });
  initContact();
  initNewsletter();
  renderCompareBar();
  initLeadPopup();
});
