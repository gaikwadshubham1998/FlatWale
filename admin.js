const API_BASE = window.FLATWALE_CONFIG && window.FLATWALE_CONFIG.apiBaseUrl
  ? window.FLATWALE_CONFIG.apiBaseUrl
  : (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1'
      ? (window.location.port === '5500' ? 'http://localhost:8080' : window.location.origin)
      : (window.location.hostname.endsWith('onrender.com') ? window.location.origin : 'https://flatwale-platform.onrender.com'));
const AUTH_KEY = 'flatwale-admin-auth';
let authorization = sessionStorage.getItem(AUTH_KEY);

if (!authorization) {
  window.location.replace('admin-login.html');
}

const statusEl = document.getElementById('adminStatus');

function setStatus(message, type = '') {
  statusEl.textContent = message;
  statusEl.className = `admin-status${type ? ` is-${type}` : ''}`;
}

function parseList(value) {
  return String(value || '').split(/[,\n]/).map(item => item.trim()).filter(Boolean);
}

function parseLines(value) {
  return String(value || '').split('\n').map(item => item.trim()).filter(Boolean);
}

// --- Google Drive Image Helper ---
function extractDriveFileId(url) {
  if (!url) return '';
  const trimmed = url.trim();
  const patterns = [
    /drive\.google\.com\/file\/d\/([a-zA-Z0-9_-]+)/,
    /drive\.google\.com\/open\?id=([a-zA-Z0-9_-]+)/,
    /drive\.google\.com\/uc\?(?:[^#]*&)?id=([a-zA-Z0-9_-]+)/,
    /drive\.google\.com\/thumbnail\?(?:[^#]*&)?id=([a-zA-Z0-9_-]+)/,
    /lh3\.googleusercontent\.com\/d\/([a-zA-Z0-9_-]+)/
  ];
  for (const pattern of patterns) {
    const match = trimmed.match(pattern);
    if (match && match[1]) return match[1];
  }
  return '';
}

function normalizeImageUrl(url) {
  if (!url) return '';
  const trimmed = url.trim();
  const driveId = extractDriveFileId(trimmed);
  if (driveId) {
    return `https://lh3.googleusercontent.com/d/${driveId}=w1600`;
  }
  return trimmed;
}

function driveFallbackAttr(url) {
  const driveId = extractDriveFileId(url);
  if (!driveId) return `onerror="this.src='assets/properties/apartment.jpg'"`;
  return `onerror="if(!this.dataset.fb){this.dataset.fb='1';this.src='https://drive.google.com/thumbnail?id=${driveId}&sz=w1600';}else{this.src='assets/properties/apartment.jpg';}"`;
}

// --- YouTube Helper ---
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
  const id = extractYoutubeId(url);
  return id ? `https://www.youtube-nocookie.com/embed/${id}?rel=0&modestbranding=1&playsinline=1` : '';
}

async function apiRequest(path, options = {}) {
  const headers = new Headers(options.headers || {});
  if (authorization) headers.set('Authorization', authorization);
  if (options.body && !headers.has('Content-Type')) {
    headers.set('Content-Type', 'application/json');
  }
  const response = await fetch(`${API_BASE}${path}`, { ...options, headers });
  if (response.status === 401) {
    sessionStorage.removeItem(AUTH_KEY);
    window.location.replace('admin-login.html');
    throw new Error('Session expired. Please log in again.');
  }
  if (!response.ok) {
    let message = `Request failed (${response.status})`;
    try {
      const body = await response.json();
      message = body.error || body.message || message;
    } catch { /* ignore */ }
    throw new Error(message);
  }
  return response.status === 204 ? null : response.json();
}

// --- Mobile Sidebar Drawer & Tab Switching ---
const adminSidebar = document.getElementById('adminSidebar');
const adminSidebarBackdrop = document.getElementById('adminSidebarBackdrop');
const toggleAdminSidebarBtn = document.getElementById('toggleAdminSidebar');
const closeAdminSidebarBtn = document.getElementById('closeAdminSidebar');
const activeSectionTitleEl = document.getElementById('activeSectionTitle');

function setSidebarOpen(open) {
  if (!adminSidebar || !adminSidebarBackdrop) return;
  adminSidebar.classList.toggle('is-open', open);
  adminSidebarBackdrop.hidden = !open;
}

if (toggleAdminSidebarBtn) {
  toggleAdminSidebarBtn.addEventListener('click', () => setSidebarOpen(true));
}
if (closeAdminSidebarBtn) {
  closeAdminSidebarBtn.addEventListener('click', () => setSidebarOpen(false));
}
if (adminSidebarBackdrop) {
  adminSidebarBackdrop.addEventListener('click', () => setSidebarOpen(false));
}

document.querySelectorAll('.admin-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    const target = tab.dataset.tab;
    document.querySelectorAll('.admin-tab').forEach(t => t.classList.toggle('is-active', t === tab));
    document.querySelectorAll('.admin-panel-view').forEach(panel => {
      const active = panel.dataset.panel === target;
      panel.hidden = !active;
      panel.classList.toggle('is-active', active);
    });
    if (activeSectionTitleEl) {
      const labelEl = tab.querySelector('span');
      if (labelEl) activeSectionTitleEl.textContent = labelEl.textContent.trim();
    }
    setSidebarOpen(false);
  });
});

// ========================
// 1. PROPERTIES
// ========================
const propForm = document.getElementById('propertyForm');
const propList = document.getElementById('adminPropertyList');
const propertyModal = document.getElementById('propertyModal');
let adminProperties = [];
let activeKpiFilter = 'all';

function openPropertyModal(isEdit = false) {
  document.getElementById('propertyModalTitle').textContent = isEdit ? 'Update Property' : 'Add New Property';
  propertyModal.hidden = false;
  document.body.style.overflow = 'hidden';
}

function closePropertyModal() {
  propertyModal.hidden = true;
  document.body.style.overflow = '';
}

document.getElementById('openAddPropertyBtn').addEventListener('click', () => {
  resetPropertyForm();
  openPropertyModal(false);
});
document.getElementById('closePropertyModal').addEventListener('click', closePropertyModal);
document.getElementById('cancelPropertyModal').addEventListener('click', closePropertyModal);
propertyModal.addEventListener('click', e => { if (e.target === propertyModal) closePropertyModal(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape' && !propertyModal.hidden) closePropertyModal(); });

function refreshPropertyPreviews() {
  const mainInput = document.getElementById('image');
  const normalizedMain = normalizeImageUrl(mainInput.value);
  const mainPreview = document.getElementById('mainImagePreview');
  mainPreview.innerHTML = normalizedMain
    ? `<img src="${normalizedMain}" alt="Main preview" ${driveFallbackAttr(normalizedMain)}>`
    : '';

  const videoUrl = youtubeEmbedUrl(document.getElementById('videoUrl').value.trim());
  document.getElementById('videoPreview').innerHTML = videoUrl
    ? `<iframe src="${videoUrl}" title="Property video preview" allowfullscreen></iframe>`
    : '';

  const galleryItems = parseLines(document.getElementById('gallery').value.replace(/,/g, '\n')).map(normalizeImageUrl);
  document.getElementById('galleryPreview').innerHTML = galleryItems.map((img, index) => `
    <div class="gallery-preview-item">
      <img src="${img}" alt="Gallery ${index + 1}" ${driveFallbackAttr(img)}>
      <button type="button" data-remove-gallery="${index}" title="Remove image"><i class="bi bi-x"></i></button>
    </div>`).join('');
}

document.getElementById('galleryPreview').addEventListener('click', event => {
  const btn = event.target.closest('[data-remove-gallery]');
  if (!btn) return;
  const idx = Number(btn.dataset.removeGallery);
  const items = parseLines(document.getElementById('gallery').value.replace(/,/g, '\n'));
  items.splice(idx, 1);
  document.getElementById('gallery').value = items.join('\n');
  refreshPropertyPreviews();
});

document.getElementById('convertMainDriveBtn').addEventListener('click', () => {
  const input = document.getElementById('image');
  input.value = normalizeImageUrl(input.value);
  refreshPropertyPreviews();
  setStatus('Google Drive link converted to direct image URL.', 'success');
});

document.getElementById('addDriveGalleryBtn').addEventListener('click', () => {
  const adder = document.getElementById('driveGalleryAdder');
  const raw = adder.value.trim();
  if (!raw) return;
  const converted = normalizeImageUrl(raw);
  const galleryEl = document.getElementById('gallery');
  const current = parseLines(galleryEl.value.replace(/,/g, '\n'));
  current.push(converted);
  galleryEl.value = current.join('\n');
  adder.value = '';
  refreshPropertyPreviews();
});

document.getElementById('uspQuickPills').addEventListener('click', event => {
  const btn = event.target.closest('[data-usp]');
  if (!btn) return;
  const uspsEl = document.getElementById('usps');
  const current = parseLines(uspsEl.value.replace(/,/g, '\n'));
  if (!current.includes(btn.dataset.usp)) {
    current.push(btn.dataset.usp);
    uspsEl.value = current.join('\n');
  }
});

function propertyRequestBody() {
  const mainImage = normalizeImageUrl(document.getElementById('image').value);
  const gallery = parseLines(document.getElementById('gallery').value.replace(/,/g, '\n')).map(normalizeImageUrl);
  const usps = parseLines(document.getElementById('usps').value.replace(/,/g, '\n'));
  const videoUrls = parseLines(document.getElementById('videoUrls').value);
  return {
    title: document.getElementById('title').value.trim(),
    location: document.getElementById('location').value.trim(),
    area: document.getElementById('area').value.trim(),
    status: document.getElementById('status').value,
    listingType: document.getElementById('listingType').value,
    bhk: document.getElementById('bhk').value,
    price: document.getElementById('price').value.trim(),
    value: Number(document.getElementById('value').value),
    type: document.getElementById('type').value,
    tag: document.getElementById('tag').value.trim(),
    beds: Number(document.getElementById('beds').value),
    baths: Number(document.getElementById('baths').value),
    sqft: Number(document.getElementById('sqft').value),
    carpetArea: Number(document.getElementById('carpetArea').value),
    possession: document.getElementById('possession').value.trim(),
    builderName: document.getElementById('builderName').value.trim(),
    reraId: document.getElementById('reraId').value.trim(),
    facing: document.getElementById('facing').value.trim(),
    floorInfo: document.getElementById('floorInfo').value.trim(),
    parking: document.getElementById('parking').value.trim(),
    furnishing: document.getElementById('furnishing').value,
    featured: document.getElementById('featured').checked,
    preBookingAvailable: document.getElementById('preBookingAvailable').checked,
    launchOffer: document.getElementById('launchOffer').value.trim(),
    image: mainImage,
    videoUrl: document.getElementById('videoUrl').value.trim(),
    videoUrls,
    usps,
    amenities: parseList(document.getElementById('amenities').value),
    gallery,
    description: document.getElementById('description').value.trim()
  };
}

async function loadProperties() {
  try {
    adminProperties = await apiRequest('/api/properties');
    renderProperties();
  } catch (error) {
    setStatus(error.message, 'error');
    propList.innerHTML = '<div class="admin-empty">Could not load properties. Confirm Spring Boot backend is running on port 8080.</div>';
  }
}

function updateKpis() {
  document.getElementById('kpiTotal').textContent = adminProperties.length;
  document.getElementById('kpiSell').textContent = adminProperties.filter(p => (p.listingType || 'Sell') === 'Sell').length;
  document.getElementById('kpiRent').textContent = adminProperties.filter(p => p.listingType === 'Rent').length;
  document.getElementById('kpiLease').textContent = adminProperties.filter(p => p.listingType === 'Lease').length;
  document.getElementById('kpiFeatured').textContent = adminProperties.filter(p => p.featured).length;
}

document.getElementById('adminKpiGrid').addEventListener('click', e => {
  const card = e.target.closest('[data-kpi-filter]');
  if (!card) return;
  activeKpiFilter = card.dataset.kpiFilter;
  document.querySelectorAll('.admin-kpi-card').forEach(c => c.classList.toggle('is-active', c === card));
  if (activeKpiFilter === 'Sell' || activeKpiFilter === 'Rent' || activeKpiFilter === 'Lease') {
    document.getElementById('adminListingTypeFilter').value = activeKpiFilter;
  } else {
    document.getElementById('adminListingTypeFilter').value = 'all';
  }
  applyAdminFilters();
});

function renderProperties() {
  updateKpis();
  if (!adminProperties.length) {
    propList.innerHTML = '<div class="admin-empty">No properties yet. Click "Add New Property" to create your first listing.</div>';
    document.getElementById('adminResultCount').textContent = '0 properties';
    return;
  }
  propList.innerHTML = adminProperties.map(p => {
    const img = normalizeImageUrl(p.image);
    const usps = (p.usps || []).slice(0, 3);
    return `
      <article class="admin-property-card" data-id="${p.id}">
        <img src="${img}" alt="${p.title}" ${driveFallbackAttr(img)}>
        <div>
          <h3>${p.title} <span class="badge bg-primary-subtle text-primary ms-1">${p.listingType || 'Sell'}</span> ${p.featured ? '<span class="badge bg-warning text-dark ms-1">Featured</span>' : ''}</h3>
          <p>${p.location} · ${p.bhk} · ${p.status} · <strong>${p.price}</strong></p>
          ${usps.length ? `<div class="admin-usp-mini">${usps.map(u => `<span>${u}</span>`).join('')}</div>` : ''}
        </div>
        <div class="admin-property-actions">
          <a href="property.html?id=${p.id}" target="_blank" rel="noopener" class="btn btn-outline-brand btn-action-pill" title="Preview on website"><i class="bi bi-eye"></i> Preview</a>
          <button type="button" class="edit-property btn-action-pill" data-id="${p.id}" title="Edit property"><i class="bi bi-pencil"></i> Edit</button>
          <button type="button" class="delete-property btn-action-pill" data-id="${p.id}" title="Delete property"><i class="bi bi-trash"></i> Delete</button>
        </div>
      </article>`;
  }).join('');
  applyAdminFilters();
}

function applyAdminFilters() {
  const query = document.getElementById('adminSearch').value.trim().toLowerCase();
  const listingFilter = document.getElementById('adminListingTypeFilter').value;
  const statusFilter = document.getElementById('adminStatusFilter').value;
  const bhkFilter = document.getElementById('adminBhkFilter').value;
  const typeFilter = document.getElementById('adminTypeFilter').value;
  const cards = [...propList.querySelectorAll('.admin-property-card')];
  let visible = 0;
  cards.forEach(card => {
    const p = adminProperties.find(item => String(item.id) === card.dataset.id);
    if (!p) return;
    const matchesQuery = !query || `${p.title} ${p.location} ${p.area} ${p.builderName || ''}`.toLowerCase().includes(query);
    const matchesListing = listingFilter === 'all' || (p.listingType || 'Sell') === listingFilter;
    const matchesStatus = statusFilter === 'all' || p.status === statusFilter;
    const matchesBhk = bhkFilter === 'all' || p.bhk === bhkFilter;
    const matchesType = typeFilter === 'all' || p.type === typeFilter;
    const matchesKpi = activeKpiFilter !== 'featured' || Boolean(p.featured);
    const show = matchesQuery && matchesListing && matchesStatus && matchesBhk && matchesType && matchesKpi;
    card.hidden = !show;
    if (show) visible++;
  });
  document.getElementById('adminResultCount').textContent = `${visible} of ${adminProperties.length} properties`;
}

function editProperty(id) {
  const p = adminProperties.find(item => item.id === Number(id));
  if (!p) return;
  document.getElementById('propertyId').value = p.id;
  document.getElementById('title').value = p.title || '';
  document.getElementById('location').value = p.location || '';
  document.getElementById('area').value = p.area || '';
  document.getElementById('listingType').value = p.listingType || 'Sell';
  document.getElementById('status').value = p.status || 'Ready to Move';
  document.getElementById('bhk').value = p.bhk || '1 BHK';
  document.getElementById('price').value = p.price || '';
  document.getElementById('value').value = p.value || '';
  document.getElementById('type').value = p.type || 'Apartment';
  document.getElementById('tag').value = p.tag || '';
  document.getElementById('beds').value = p.beds || '';
  document.getElementById('baths').value = p.baths || '';
  document.getElementById('sqft').value = p.sqft || '';
  document.getElementById('carpetArea').value = p.carpetArea || '';
  document.getElementById('possession').value = p.possession || '';
  document.getElementById('builderName').value = p.builderName || '';
  document.getElementById('reraId').value = p.reraId || '';
  document.getElementById('facing').value = p.facing || '';
  document.getElementById('floorInfo').value = p.floorInfo || '';
  document.getElementById('parking').value = p.parking || '';
  document.getElementById('furnishing').value = p.furnishing || 'Semi-Furnished';
  document.getElementById('featured').checked = Boolean(p.featured);
  document.getElementById('preBookingAvailable').checked = Boolean(p.preBookingAvailable);
  document.getElementById('launchOffer').value = p.launchOffer || '';
  document.getElementById('image').value = p.image || '';
  document.getElementById('videoUrl').value = p.videoUrl || '';
  document.getElementById('videoUrls').value = (p.videoUrls || []).join('\n');
  document.getElementById('usps').value = (p.usps || []).join('\n');
  document.getElementById('gallery').value = (p.gallery || []).join('\n');
  document.getElementById('amenities').value = (p.amenities || []).join(', ');
  document.getElementById('description').value = p.description || '';
  refreshPropertyPreviews();
  document.getElementById('formMode').textContent = `Editing #${p.id}`;
  document.getElementById('saveProperty').innerHTML = '<i class="bi bi-save me-2"></i>Update property';
  openPropertyModal(true);
}

function resetPropertyForm() {
  propForm.reset();
  document.getElementById('propertyId').value = '';
  document.getElementById('formMode').textContent = 'Add property';
  document.getElementById('saveProperty').innerHTML = '<i class="bi bi-save me-2"></i>Save property';
  refreshPropertyPreviews();
}

propForm.addEventListener('submit', async event => {
  event.preventDefault();
  const id = document.getElementById('propertyId').value;
  setStatus(id ? 'Updating property...' : 'Saving property...');
  try {
    await apiRequest(id ? `/api/properties/${id}` : '/api/properties', {
      method: id ? 'PUT' : 'POST',
      body: JSON.stringify(propertyRequestBody())
    });
    setStatus(id ? 'Property updated successfully.' : 'Property added successfully.', 'success');
    resetPropertyForm();
    closePropertyModal();
    await loadProperties();
  } catch (error) {
    setStatus(error.message, 'error');
  }
});

propList.addEventListener('click', async event => {
  const edit = event.target.closest('.edit-property');
  const remove = event.target.closest('.delete-property');
  if (edit) editProperty(edit.dataset.id);
  if (remove) {
    const id = remove.dataset.id;
    const p = adminProperties.find(item => item.id === Number(id));
    if (!confirm(`Delete "${p ? p.title : 'this property'}"?`)) return;
    try {
      await apiRequest(`/api/properties/${id}`, { method: 'DELETE' });
      setStatus('Property deleted.', 'success');
      await loadProperties();
    } catch (error) {
      setStatus(error.message, 'error');
    }
  }
});

document.getElementById('resetProperty').addEventListener('click', resetPropertyForm);
document.getElementById('refreshProperties').addEventListener('click', loadProperties);
['adminSearch', 'adminListingTypeFilter', 'adminStatusFilter', 'adminBhkFilter', 'adminTypeFilter'].forEach(id => {
  document.getElementById(id).addEventListener(id === 'adminSearch' ? 'input' : 'change', applyAdminFilters);
});
document.getElementById('resetAdminFilters').addEventListener('click', () => {
  document.getElementById('adminSearch').value = '';
  document.getElementById('adminListingTypeFilter').value = 'all';
  document.getElementById('adminStatusFilter').value = 'all';
  document.getElementById('adminBhkFilter').value = 'all';
  document.getElementById('adminTypeFilter').value = 'all';
  applyAdminFilters();
});
['image', 'videoUrl', 'gallery'].forEach(id => {
  document.getElementById(id).addEventListener('input', refreshPropertyPreviews);
});

// ========================
// 2. LEADS & INQUIRIES
// ========================
let adminLeads = [];
const leadsList = document.getElementById('leadsList');
const leadFilter = document.getElementById('leadStatusFilter');

async function loadLeads() {
  try {
    adminLeads = await apiRequest('/api/inquiries');
    const newCount = adminLeads.filter(l => l.status === 'NEW').length;
    const badge = document.getElementById('newLeadsBadge');
    badge.textContent = newCount;
    badge.hidden = newCount === 0;
    renderLeads();
  } catch (error) {
    leadsList.innerHTML = `<div class="admin-empty">${error.message}</div>`;
  }
}

function renderLeads() {
  const filter = leadFilter.value;
  const filtered = filter === 'ALL' ? adminLeads : adminLeads.filter(l => l.status === filter);
  if (!filtered.length) {
    leadsList.innerHTML = '<div class="admin-empty">No leads in this view yet.</div>';
    return;
  }
  leadsList.innerHTML = filtered.map(lead => `
    <article class="lead-card" data-id="${lead.id}">
      <div class="lead-card-head">
        <div>
          <h3>${lead.name}</h3>
          <small class="text-muted">${lead.interest}${lead.propertyTitle ? ` · <strong>${lead.propertyTitle}</strong>` : ''}</small>
        </div>
        <span class="lead-pill ${lead.status}">${lead.status.replace('_', ' ')}</span>
      </div>
      <div class="lead-meta">
        <span><i class="bi bi-telephone me-1"></i><a href="tel:${lead.phone}">${lead.phone}</a></span>
        ${lead.email ? `<span><i class="bi bi-envelope me-1"></i>${lead.email}</span>` : ''}
        ${lead.preferredDate ? `<span><i class="bi bi-calendar-event me-1"></i>Preferred Visit: ${lead.preferredDate}</span>` : ''}
      </div>
      ${lead.message ? `<p class="lead-message">${lead.message}</p>` : ''}
      <div class="lead-actions">
        <select class="lead-status-select" data-id="${lead.id}">
          <option value="NEW" ${lead.status === 'NEW' ? 'selected' : ''}>New</option>
          <option value="CONTACTED" ${lead.status === 'CONTACTED' ? 'selected' : ''}>Contacted</option>
          <option value="VISIT_SCHEDULED" ${lead.status === 'VISIT_SCHEDULED' ? 'selected' : ''}>Visit Scheduled</option>
          <option value="CLOSED" ${lead.status === 'CLOSED' ? 'selected' : ''}>Closed</option>
        </select>
        <button type="button" class="btn btn-sm btn-outline-danger delete-lead" data-id="${lead.id}" title="Delete lead"><i class="bi bi-trash"></i></button>
      </div>
    </article>`).join('');
}

leadFilter.addEventListener('change', renderLeads);
document.getElementById('refreshLeads').addEventListener('click', loadLeads);

leadsList.addEventListener('change', async event => {
  const select = event.target.closest('.lead-status-select');
  if (!select) return;
  try {
    await apiRequest(`/api/inquiries/${select.dataset.id}/status`, {
      method: 'PATCH',
      body: JSON.stringify({ status: select.value })
    });
    setStatus('Lead status updated.', 'success');
    await loadLeads();
  } catch (error) {
    setStatus(error.message, 'error');
  }
});

leadsList.addEventListener('click', async event => {
  const del = event.target.closest('.delete-lead');
  if (!del) return;
  if (!confirm('Delete this lead?')) return;
  try {
    await apiRequest(`/api/inquiries/${del.dataset.id}`, { method: 'DELETE' });
    setStatus('Lead deleted.', 'success');
    await loadLeads();
  } catch (error) {
    setStatus(error.message, 'error');
  }
});

// ========================
// 3. SITE SETTINGS (HERO, ABOUT, CONTACT & MAP)
// ========================
let currentSiteSettings = {};

function normalizeAdminMapUrl(raw) {
  const val = (raw || '').trim();
  if (!val) return 'https://maps.google.com/maps?q=Koregaon+Park+Pune,Maharashtra&t=&z=13&ie=UTF8&iwloc=&output=embed';
  if (val.includes('output=embed') || val.includes('/maps/embed')) return val;
  if (val.startsWith('<iframe')) {
    const match = val.match(/src=["']([^"']+)["']/);
    if (match && match[1]) return match[1];
  }
  return `https://maps.google.com/maps?q=${encodeURIComponent(val)}&t=&z=14&ie=UTF8&iwloc=&output=embed`;
}

function refreshAdminMapPreview() {
  const mapPreview = document.getElementById('adminMapPreview');
  if (!mapPreview) return;
  const raw = document.getElementById('setMapUrl').value || document.getElementById('setAddress').value;
  const src = normalizeAdminMapUrl(raw);
  mapPreview.innerHTML = `<iframe src="${src}" title="Google Map Preview" loading="lazy"></iframe>`;
}

async function loadSettings() {
  try {
    const s = await apiRequest('/api/settings');
    currentSiteSettings = s || {};
    document.getElementById('setWhatsapp').value = s.whatsappNumber || '';
    document.getElementById('setPhone').value = s.phoneNumber || '';
    document.getElementById('setEmail').value = s.contactEmail || '';
    document.getElementById('setAddress').value = s.officeAddress || '';
    document.getElementById('setOfficeHours').value = s.officeHours || '';
    document.getElementById('setMapUrl').value = s.mapEmbedUrl || '';
    document.getElementById('setHeroEyebrow').value = s.heroEyebrow || '';
    document.getElementById('setHeroTitle').value = s.heroTitle || '';
    document.getElementById('setHeroSubtitle').value = s.heroSubtitle || '';
    document.getElementById('setHeroVideoUrl').value = s.heroVideoUrl || '';
    document.getElementById('setStatProps').value = s.statProperties || '';
    document.getElementById('setStatClients').value = s.statClients || '';
    document.getElementById('setStatYears').value = s.statYears || '';
    document.getElementById('setShowcaseImage').value = s.showcaseImage || 'assets/brand-showcase-pune.jpg';
    const scPreviewUrl = normalizeImageUrl(s.showcaseImage || 'assets/brand-showcase-pune.jpg');
    document.getElementById('showcaseImagePreview').innerHTML = scPreviewUrl ? `<img src="${scPreviewUrl}" ${driveFallbackAttr(scPreviewUrl)}>` : '';
    document.getElementById('setShowcaseEyebrow').value = s.showcaseEyebrow || 'Your Dream Home, Simplified';
    document.getElementById('setShowcaseTitle').value = s.showcaseTitle || 'Best options for buying flats in Pune';
    document.getElementById('setShowcaseDesc').value = s.showcaseDescription || '';
    document.getElementById('setShowcasePriBtn').value = s.showcasePrimaryBtn || 'View All Options';
    document.getElementById('setShowcaseSecBtn').value = s.showcaseSecondaryBtn || 'Book a Site Visit';
    document.getElementById('setAboutEyebrow').value = s.aboutEyebrow || '';
    document.getElementById('setAboutHeadline').value = s.aboutHeadline || '';
    document.getElementById('setAboutSubtitle').value = s.aboutSubtitle || '';
    document.getElementById('setAboutImage').value = s.aboutImage || '';
    document.getElementById('aboutImagePreview').innerHTML = s.aboutImage ? `<img src="${normalizeImageUrl(s.aboutImage)}" ${driveFallbackAttr(s.aboutImage)}>` : '';
    document.getElementById('setAboutSectionEyebrow').value = s.aboutSectionEyebrow || '';
    document.getElementById('setAboutSectionTitle').value = s.aboutSectionTitle || '';
    document.getElementById('setAboutBody1').value = s.aboutBody1 || '';
    document.getElementById('setAboutBody2').value = s.aboutBody2 || '';
    document.getElementById('setAboutStat1Val').value = s.aboutStat1Value || '';
    document.getElementById('setAboutStat1Lbl').value = s.aboutStat1Label || '';
    document.getElementById('setAboutStat2Val').value = s.aboutStat2Value || '';
    document.getElementById('setAboutStat2Lbl').value = s.aboutStat2Label || '';
    document.getElementById('setAboutStat3Val').value = s.aboutStat3Value || '';
    document.getElementById('setAboutStat3Lbl').value = s.aboutStat3Label || '';
    document.getElementById('setAboutValuesEyebrow').value = s.aboutValuesEyebrow || '';
    document.getElementById('setAboutValuesTitle').value = s.aboutValuesTitle || '';
    document.getElementById('setAboutVal1Title').value = s.aboutValue1Title || '';
    document.getElementById('setAboutVal1Desc').value = s.aboutValue1Desc || '';
    document.getElementById('setAboutVal2Title').value = s.aboutValue2Title || '';
    document.getElementById('setAboutVal2Desc').value = s.aboutValue2Desc || '';
    document.getElementById('setAboutVal3Title').value = s.aboutValue3Title || '';
    document.getElementById('setAboutVal3Desc').value = s.aboutValue3Desc || '';
    document.getElementById('setFounderName').value = s.founderName || '';
    document.getElementById('setFounderRole').value = s.founderRole || '';
    document.getElementById('setFounderImage').value = s.founderImage || '';
    document.getElementById('founderImagePreview').innerHTML = s.founderImage ? `<img src="${normalizeImageUrl(s.founderImage)}" ${driveFallbackAttr(s.founderImage)}>` : '';
    document.getElementById('setFounderBio').value = s.founderBio || '';
    document.getElementById('setFounderQuote').value = s.founderQuote || '';
    document.getElementById('setThemePrimary').value = s.themePrimary || '#10243a';
    document.getElementById('setThemeAccent').value = s.themeAccent || '#c8a66a';
    document.getElementById('setThemeSurface').value = s.themeSurface || '#f5f3ee';
    refreshThemePreview();
    refreshAdminMapPreview();
    refreshHeroVideoPreview();
    initAdminFaqsFromSettings(s);
    initButtonLabelsForm(s);
  } catch (error) {
    console.warn(error);
  }
}

function refreshHeroVideoPreview() {
  const input = document.getElementById('setHeroVideoUrl');
  const box = document.getElementById('heroVideoPreview');
  if (!input || !box) return;
  const embed = youtubeEmbedUrl(input.value);
  box.innerHTML = embed ? `<iframe src="${embed}" title="Hero YouTube Preview" allowfullscreen></iframe>` : '';
}

document.getElementById('setHeroVideoUrl').addEventListener('input', refreshHeroVideoPreview);
document.getElementById('setShowcaseImage').addEventListener('input', e => {
  const url = normalizeImageUrl(e.target.value);
  document.getElementById('showcaseImagePreview').innerHTML = url ? `<img src="${url}" ${driveFallbackAttr(url)}>` : '';
});
document.getElementById('setAboutImage').addEventListener('input', e => {
  const url = normalizeImageUrl(e.target.value);
  document.getElementById('aboutImagePreview').innerHTML = url ? `<img src="${url}" ${driveFallbackAttr(url)}>` : '';
});
document.getElementById('setFounderImage').addEventListener('input', e => {
  const url = normalizeImageUrl(e.target.value);
  document.getElementById('founderImagePreview').innerHTML = url ? `<img src="${url}" ${driveFallbackAttr(url)}>` : '';
});
document.getElementById('setMapUrl').addEventListener('input', refreshAdminMapPreview);

async function saveMergedSettings(patch, successMsg) {
  try {
    const merged = { ...currentSiteSettings, ...patch };
    currentSiteSettings = await apiRequest('/api/settings', {
      method: 'PUT',
      body: JSON.stringify(merged)
    });
    try { localStorage.removeItem('flatwale-bootstrap-v1'); } catch { /* ignore */ }
    setStatus(successMsg, 'success');
  } catch (error) {
    setStatus(error.message, 'error');
  }
}

document.getElementById('heroSettingsForm').addEventListener('submit', e => {
  e.preventDefault();
  saveMergedSettings({
    heroEyebrow: document.getElementById('setHeroEyebrow').value.trim(),
    heroTitle: document.getElementById('setHeroTitle').value.trim(),
    heroSubtitle: document.getElementById('setHeroSubtitle').value.trim(),
    heroVideoUrl: document.getElementById('setHeroVideoUrl').value.trim(),
    statProperties: document.getElementById('setStatProps').value.trim(),
    statClients: document.getElementById('setStatClients').value.trim(),
    statYears: document.getElementById('setStatYears').value.trim()
  }, 'Hero settings saved.');
});

document.getElementById('showcaseSettingsForm').addEventListener('submit', e => {
  e.preventDefault();
  saveMergedSettings({
    showcaseImage: normalizeImageUrl(document.getElementById('setShowcaseImage').value),
    showcaseEyebrow: document.getElementById('setShowcaseEyebrow').value.trim(),
    showcaseTitle: document.getElementById('setShowcaseTitle').value.trim(),
    showcaseDescription: document.getElementById('setShowcaseDesc').value.trim(),
    showcasePrimaryBtn: document.getElementById('setShowcasePriBtn').value.trim(),
    showcaseSecondaryBtn: document.getElementById('setShowcaseSecBtn').value.trim()
  }, 'Showcase banner section updated.');
});

document.getElementById('aboutSettingsForm').addEventListener('submit', e => {
  e.preventDefault();
  saveMergedSettings({
    aboutEyebrow: document.getElementById('setAboutEyebrow').value.trim(),
    aboutHeadline: document.getElementById('setAboutHeadline').value.trim(),
    aboutSubtitle: document.getElementById('setAboutSubtitle').value.trim(),
    aboutImage: normalizeImageUrl(document.getElementById('setAboutImage').value),
    aboutSectionEyebrow: document.getElementById('setAboutSectionEyebrow').value.trim(),
    aboutSectionTitle: document.getElementById('setAboutSectionTitle').value.trim(),
    aboutBody1: document.getElementById('setAboutBody1').value.trim(),
    aboutBody2: document.getElementById('setAboutBody2').value.trim(),
    aboutStat1Value: document.getElementById('setAboutStat1Val').value.trim(),
    aboutStat1Label: document.getElementById('setAboutStat1Lbl').value.trim(),
    aboutStat2Value: document.getElementById('setAboutStat2Val').value.trim(),
    aboutStat2Label: document.getElementById('setAboutStat2Lbl').value.trim(),
    aboutStat3Value: document.getElementById('setAboutStat3Val').value.trim(),
    aboutStat3Label: document.getElementById('setAboutStat3Lbl').value.trim(),
    aboutValuesEyebrow: document.getElementById('setAboutValuesEyebrow').value.trim(),
    aboutValuesTitle: document.getElementById('setAboutValuesTitle').value.trim(),
    aboutValue1Title: document.getElementById('setAboutVal1Title').value.trim(),
    aboutValue1Desc: document.getElementById('setAboutVal1Desc').value.trim(),
    aboutValue2Title: document.getElementById('setAboutVal2Title').value.trim(),
    aboutValue2Desc: document.getElementById('setAboutVal2Desc').value.trim(),
    aboutValue3Title: document.getElementById('setAboutVal3Title').value.trim(),
    aboutValue3Desc: document.getElementById('setAboutVal3Desc').value.trim(),
    founderName: document.getElementById('setFounderName').value.trim(),
    founderRole: document.getElementById('setFounderRole').value.trim(),
    founderImage: normalizeImageUrl(document.getElementById('setFounderImage').value),
    founderBio: document.getElementById('setFounderBio').value.trim(),
    founderQuote: document.getElementById('setFounderQuote').value.trim()
  }, 'About page updated successfully.');
});

document.getElementById('contactSettingsForm').addEventListener('submit', e => {
  e.preventDefault();
  saveMergedSettings({
    phoneNumber: document.getElementById('setPhone').value.trim(),
    whatsappNumber: document.getElementById('setWhatsapp').value.trim(),
    contactEmail: document.getElementById('setEmail').value.trim(),
    officeHours: document.getElementById('setOfficeHours').value.trim(),
    officeAddress: document.getElementById('setAddress').value.trim(),
    mapEmbedUrl: document.getElementById('setMapUrl').value.trim()
  }, 'Contact details & Google Map saved.');
});

// --- FAQs Management ---
const DEFAULT_FAQS = [
  { question: 'How do I schedule a property visit?', answer: 'Submit an enquiry with the property name, and our advisor will arrange a convenient visit.' },
  { question: 'Are the listed properties verified?', answer: 'Yes. Our team checks ownership details and key property information before listing.' },
  { question: 'Do you help with financing?', answer: 'We can connect you with trusted home-loan partners and explain available options.' }
];
let adminFaqs = [...DEFAULT_FAQS];

function initAdminFaqsFromSettings(s) {
  if (s && s.faqsJson) {
    try {
      const parsed = JSON.parse(s.faqsJson);
      if (Array.isArray(parsed) && parsed.length) {
        adminFaqs = parsed;
      }
    } catch { /* keep defaults */ }
  }
  renderAdminFaqs();
}

function escapeAttr(str) {
  return String(str || '').replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function renderAdminFaqs() {
  const list = document.getElementById('adminFaqList');
  if (!list) return;
  if (!adminFaqs.length) {
    list.innerHTML = '<div class="admin-empty">No FAQs added yet. Click "+ Add FAQ" to create one.</div>';
    return;
  }
  list.innerHTML = adminFaqs.map((faq, idx) => `
    <div class="admin-faq-item" data-faq-index="${idx}">
      <div class="admin-faq-item-head">
        <strong>FAQ #${idx + 1}</strong>
        <div class="admin-faq-actions">
          <button type="button" class="btn-action-pill" data-faq-move="-1" data-idx="${idx}" ${idx === 0 ? 'disabled' : ''} title="Move Up"><i class="bi bi-arrow-up"></i></button>
          <button type="button" class="btn-action-pill" data-faq-move="1" data-idx="${idx}" ${idx === adminFaqs.length - 1 ? 'disabled' : ''} title="Move Down"><i class="bi bi-arrow-down"></i></button>
          <button type="button" class="btn-action-pill is-danger" data-faq-delete="${idx}" title="Delete FAQ"><i class="bi bi-trash"></i> Delete</button>
        </div>
      </div>
      <div class="row g-2">
        <div class="col-12">
          <label>Question</label>
          <input type="text" class="faq-q-input" value="${escapeAttr(faq.question)}" placeholder="Enter question...">
        </div>
        <div class="col-12">
          <label>Answer</label>
          <textarea rows="2" class="faq-a-input" placeholder="Enter answer...">${escapeAttr(faq.answer)}</textarea>
        </div>
      </div>
    </div>
  `).join('');

  list.querySelectorAll('.admin-faq-item').forEach(card => {
    const idx = Number(card.dataset.faqIndex);
    card.querySelector('.faq-q-input').addEventListener('input', e => { adminFaqs[idx].question = e.target.value; });
    card.querySelector('.faq-a-input').addEventListener('input', e => { adminFaqs[idx].answer = e.target.value; });
  });

  list.querySelectorAll('[data-faq-move]').forEach(btn => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.dataset.idx);
      const dir = Number(btn.dataset.faqMove);
      const target = idx + dir;
      if (target < 0 || target >= adminFaqs.length) return;
      [adminFaqs[idx], adminFaqs[target]] = [adminFaqs[target], adminFaqs[idx]];
      renderAdminFaqs();
    });
  });

  list.querySelectorAll('[data-faq-delete]').forEach(btn => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.dataset.faqDelete);
      adminFaqs.splice(idx, 1);
      renderAdminFaqs();
    });
  });
}

document.getElementById('addFaqBtn').addEventListener('click', () => {
  adminFaqs.push({ question: '', answer: '' });
  renderAdminFaqs();
});

document.getElementById('saveFaqsBtn').addEventListener('click', () => {
  const cleaned = adminFaqs
    .map(f => ({ question: (f.question || '').trim(), answer: (f.answer || '').trim() }))
    .filter(f => f.question && f.answer);
  if (!cleaned.length) {
    setStatus('Please add at least one FAQ with both a question and an answer.', 'error');
    return;
  }
  adminFaqs = cleaned;
  renderAdminFaqs();
  saveMergedSettings({ faqsJson: JSON.stringify(cleaned) }, 'FAQs updated successfully.');
});

// --- Theme Studio ---
function refreshThemePreview() {
  const p = document.getElementById('setThemePrimary').value;
  const a = document.getElementById('setThemeAccent').value;
  const s = document.getElementById('setThemeSurface').value;
  document.getElementById('themePrimaryHex').textContent = p;
  document.getElementById('themeAccentHex').textContent = a;
  document.getElementById('themeSurfaceHex').textContent = s;
  document.getElementById('tlpNav').style.background = p;
  document.getElementById('tlpBtn').style.background = a;
  document.getElementById('tlpBtn').style.color = p;
  document.getElementById('tlpBody').style.background = s;
  document.getElementById('tlpEyebrow').style.color = a;
  document.getElementById('tlpTitle').style.color = p;
  document.getElementById('tlpBadge').style.background = p;
  document.getElementById('tlpBadge').style.color = a;
}

['setThemePrimary', 'setThemeAccent', 'setThemeSurface'].forEach(id => {
  document.getElementById(id).addEventListener('input', refreshThemePreview);
});

document.getElementById('themePresetsGrid').addEventListener('click', e => {
  const btn = e.target.closest('[data-primary]');
  if (!btn) return;
  document.getElementById('setThemePrimary').value = btn.dataset.primary;
  document.getElementById('setThemeAccent').value = btn.dataset.accent;
  document.getElementById('setThemeSurface').value = btn.dataset.surface;
  refreshThemePreview();
});

document.getElementById('resetThemeDefaultBtn').addEventListener('click', () => {
  document.getElementById('setThemePrimary').value = '#10243a';
  document.getElementById('setThemeAccent').value = '#c8a66a';
  document.getElementById('setThemeSurface').value = '#f5f3ee';
  refreshThemePreview();
});

document.getElementById('themeSettingsForm').addEventListener('submit', e => {
  e.preventDefault();
  saveMergedSettings({
    themePrimary: document.getElementById('setThemePrimary').value,
    themeAccent: document.getElementById('setThemeAccent').value,
    themeSurface: document.getElementById('setThemeSurface').value
  }, 'Website color theme saved! Refresh customer pages to see the new palette.');
});

// --- Website Button Labels ---
const DEFAULT_BUTTON_LABELS = {
  navCta: 'Sell Your Property',
  heroPrimaryBtn: 'Explore Properties',
  heroSecondaryBtn: 'Talk to an Expert',
  searchBtn: 'Search',
  browseLocationsBtn: 'Browse all locations',
  loanAdvisorBtn: 'Talk to a home loan advisor',
  viewAllPropertiesBtn: 'View all properties',
  exploreLaunchesBtn: 'Explore all launches',
  viewAllPrebookingsBtn: 'View all pre-bookings',
  explorePuneBtn: 'Explore Pune Properties',
  sellPrimaryBtn: 'Sell Your Property',
  sellWhatsappBtn: 'Chat on WhatsApp',
  newsletterBtn: 'Subscribe',
  footerCtaBtn: 'Get in touch',
  contactSubmitBtn: 'Send Enquiry',
  popupSubmitBtn: 'Request Callback'
};

function initButtonLabelsForm(s) {
  let saved = {};
  if (s && s.buttonLabelsJson) {
    try { saved = JSON.parse(s.buttonLabelsJson) || {}; } catch { saved = {}; }
  }
  Object.keys(DEFAULT_BUTTON_LABELS).forEach(key => {
    const el = document.getElementById(`btnLabel_${key}`);
    if (el) el.value = saved[key] || DEFAULT_BUTTON_LABELS[key];
  });
}

document.getElementById('resetButtonsDefaultBtn').addEventListener('click', () => {
  Object.entries(DEFAULT_BUTTON_LABELS).forEach(([key, val]) => {
    const el = document.getElementById(`btnLabel_${key}`);
    if (el) el.value = val;
  });
});

document.getElementById('buttonLabelsForm').addEventListener('submit', e => {
  e.preventDefault();
  const payload = {};
  Object.keys(DEFAULT_BUTTON_LABELS).forEach(key => {
    const el = document.getElementById(`btnLabel_${key}`);
    payload[key] = (el ? el.value.trim() : '') || DEFAULT_BUTTON_LABELS[key];
  });
  saveMergedSettings({ buttonLabelsJson: JSON.stringify(payload) }, 'Website button labels saved!');
});

// Shared modal close handlers for Hero, Article, Testimonial, Partner modals
function openAdminModal(modalId) {
  const m = document.getElementById(modalId);
  if (!m) return;
  m.hidden = false;
  document.body.style.overflow = 'hidden';
}

function closeAdminModal(modalId) {
  const m = document.getElementById(modalId);
  if (!m) return;
  m.hidden = true;
  document.body.style.overflow = '';
}

document.querySelectorAll('[data-close-modal]').forEach(btn => {
  btn.addEventListener('click', () => closeAdminModal(btn.dataset.closeModal));
});
['heroSlideModal', 'articleModal', 'testimonialModal', 'partnerModal'].forEach(id => {
  const m = document.getElementById(id);
  if (m) m.addEventListener('click', e => { if (e.target === m) closeAdminModal(id); });
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    ['heroSlideModal', 'articleModal', 'testimonialModal', 'partnerModal'].forEach(id => closeAdminModal(id));
  }
});

let heroSlides = [];
const heroSlideList = document.getElementById('heroSlideList');

async function loadHeroSlides() {
  heroSlides = await apiRequest('/api/hero-slides');
  heroSlideList.innerHTML = heroSlides.map(s => {
    const img = normalizeImageUrl(s.image);
    return `
      <article class="admin-property-card">
        <img src="${img}" alt="${s.title}" ${driveFallbackAttr(img)}>
        <div><h3>${s.title}</h3><p>${s.tag} · Order ${s.sortOrder || 0}</p></div>
        <div class="admin-property-actions">
          <button type="button" class="edit-hs btn-action-pill" data-id="${s.id}"><i class="bi bi-pencil"></i> Edit</button>
          <button type="button" class="delete-item delete-hs btn-action-pill" data-id="${s.id}"><i class="bi bi-trash"></i> Delete</button>
        </div>
      </article>`;
  }).join('') || '<div class="admin-empty">No hero slides. Click "Add New Slide" to create one.</div>';
}

document.getElementById('openAddHeroSlideBtn').addEventListener('click', () => {
  document.getElementById('heroSlideForm').reset();
  document.getElementById('heroSlideId').value = '';
  document.getElementById('hsImagePreview').innerHTML = '';
  document.getElementById('heroSlideMode').textContent = 'Add slide';
  document.getElementById('heroSlideModalTitle').textContent = 'Add New Hero Slide';
  openAdminModal('heroSlideModal');
});

document.getElementById('hsImage').addEventListener('input', e => {
  const url = normalizeImageUrl(e.target.value);
  document.getElementById('hsImagePreview').innerHTML = url ? `<img src="${url}" ${driveFallbackAttr(url)}>` : '';
});

document.getElementById('heroSlideForm').addEventListener('submit', async e => {
  e.preventDefault();
  const id = document.getElementById('heroSlideId').value;
  await apiRequest(id ? `/api/hero-slides/${id}` : '/api/hero-slides', {
    method: id ? 'PUT' : 'POST',
    body: JSON.stringify({
      title: document.getElementById('hsTitle').value.trim(),
      sortOrder: Number(document.getElementById('hsOrder').value || 1),
      tag: document.getElementById('hsTag').value.trim(),
      detail: document.getElementById('hsDetail').value.trim(),
      caption: document.getElementById('hsCaption').value.trim(),
      link: document.getElementById('hsLink').value.trim(),
      linkText: document.getElementById('hsLinkText').value.trim(),
      image: normalizeImageUrl(document.getElementById('hsImage').value)
    })
  });
  setStatus(id ? 'Hero slide updated.' : 'Hero slide added.', 'success');
  document.getElementById('heroSlideForm').reset();
  document.getElementById('heroSlideId').value = '';
  document.getElementById('hsImagePreview').innerHTML = '';
  closeAdminModal('heroSlideModal');
  await loadHeroSlides();
});

heroSlideList.addEventListener('click', async e => {
  const edit = e.target.closest('.edit-hs');
  const del = e.target.closest('.delete-hs');
  if (edit) {
    const s = heroSlides.find(x => x.id === Number(edit.dataset.id));
    if (!s) return;
    document.getElementById('heroSlideId').value = s.id;
    document.getElementById('hsTitle').value = s.title || '';
    document.getElementById('hsOrder').value = s.sortOrder || 1;
    document.getElementById('hsTag').value = s.tag || '';
    document.getElementById('hsDetail').value = s.detail || '';
    document.getElementById('hsCaption').value = s.caption || '';
    document.getElementById('hsLink').value = s.link || '';
    document.getElementById('hsLinkText').value = s.linkText || '';
    document.getElementById('hsImage').value = s.image || '';
    document.getElementById('hsImagePreview').innerHTML = s.image ? `<img src="${normalizeImageUrl(s.image)}">` : '';
    document.getElementById('heroSlideMode').textContent = `Editing #${s.id}`;
    document.getElementById('heroSlideModalTitle').textContent = 'Update Hero Slide';
    openAdminModal('heroSlideModal');
  }
  if (del && confirm('Delete this hero slide?')) {
    await apiRequest(`/api/hero-slides/${del.dataset.id}`, { method: 'DELETE' });
    setStatus('Hero slide deleted.', 'success');
    await loadHeroSlides();
  }
});

document.getElementById('resetHeroSlide').addEventListener('click', () => {
  document.getElementById('heroSlideForm').reset();
  document.getElementById('heroSlideId').value = '';
  document.getElementById('hsImagePreview').innerHTML = '';
});

// ========================
// 4. BLOGS & TESTIMONIALS
// ========================
let adminArticles = [];
const articleList = document.getElementById('articleList');

async function loadArticles() {
  adminArticles = await apiRequest('/api/articles');
  articleList.innerHTML = adminArticles.map(a => {
    const img = normalizeImageUrl(a.image);
    return `
      <article class="admin-property-card">
        <img src="${img}" alt="${a.title}" ${driveFallbackAttr(img)}>
        <div><h3>${a.title}</h3><p>${a.category} · ${a.readTime || '4 min read'}</p></div>
        <div class="admin-property-actions">
          <a href="blog.html?id=${a.id}" target="_blank" rel="noopener" class="btn btn-outline-brand btn-action-pill"><i class="bi bi-eye"></i> View</a>
          <button type="button" class="edit-art btn-action-pill" data-id="${a.id}"><i class="bi bi-pencil"></i> Edit</button>
          <button type="button" class="delete-item delete-art btn-action-pill" data-id="${a.id}"><i class="bi bi-trash"></i> Delete</button>
        </div>
      </article>`;
  }).join('') || '<div class="admin-empty">No articles yet. Click "Add New Blog" to publish one.</div>';
}

document.getElementById('openAddArticleBtn').addEventListener('click', () => {
  document.getElementById('articleForm').reset();
  document.getElementById('articleId').value = '';
  document.getElementById('artImagePreview').innerHTML = '';
  document.getElementById('articleMode').textContent = 'Add blog';
  document.getElementById('articleModalTitle').textContent = 'Add New Blog Article';
  openAdminModal('articleModal');
});

document.getElementById('artImage').addEventListener('input', e => {
  const url = normalizeImageUrl(e.target.value);
  document.getElementById('artImagePreview').innerHTML = url ? `<img src="${url}" ${driveFallbackAttr(url)}>` : '';
});

document.getElementById('articleForm').addEventListener('submit', async e => {
  e.preventDefault();
  const id = document.getElementById('articleId').value;
  await apiRequest(id ? `/api/articles/${id}` : '/api/articles', {
    method: id ? 'PUT' : 'POST',
    body: JSON.stringify({
      category: document.getElementById('artCategory').value.trim(),
      readTime: document.getElementById('artReadTime').value.trim(),
      title: document.getElementById('artTitle').value.trim(),
      image: normalizeImageUrl(document.getElementById('artImage').value),
      intro: document.getElementById('artIntro').value.trim(),
      sections: parseLines(document.getElementById('artSections').value)
    })
  });
  setStatus(id ? 'Article updated.' : 'Article published.', 'success');
  document.getElementById('articleForm').reset();
  document.getElementById('articleId').value = '';
  document.getElementById('artImagePreview').innerHTML = '';
  closeAdminModal('articleModal');
  await loadArticles();
});

articleList.addEventListener('click', async e => {
  const edit = e.target.closest('.edit-art');
  const del = e.target.closest('.delete-art');
  if (edit) {
    const a = adminArticles.find(x => x.id === Number(edit.dataset.id));
    if (!a) return;
    document.getElementById('articleId').value = a.id;
    document.getElementById('artCategory').value = a.category || '';
    document.getElementById('artReadTime').value = a.readTime || '';
    document.getElementById('artTitle').value = a.title || '';
    document.getElementById('artImage').value = a.image || '';
    document.getElementById('artIntro').value = a.intro || '';
    document.getElementById('artSections').value = (a.sections || []).join('\n');
    document.getElementById('artImagePreview').innerHTML = a.image ? `<img src="${normalizeImageUrl(a.image)}">` : '';
    document.getElementById('articleMode').textContent = `Editing #${a.id}`;
    document.getElementById('articleModalTitle').textContent = 'Update Blog Article';
    openAdminModal('articleModal');
  }
  if (del && confirm('Delete this article?')) {
    await apiRequest(`/api/articles/${del.dataset.id}`, { method: 'DELETE' });
    setStatus('Article deleted.', 'success');
    await loadArticles();
  }
});

document.getElementById('resetArticle').addEventListener('click', () => {
  document.getElementById('articleForm').reset();
  document.getElementById('articleId').value = '';
  document.getElementById('artImagePreview').innerHTML = '';
});

let adminTestimonials = [];
const testimonialList = document.getElementById('testimonialList');

async function loadTestimonials() {
  adminTestimonials = await apiRequest('/api/testimonials');
  testimonialList.innerHTML = adminTestimonials.map(t => {
    const vid = extractYoutubeId(t.videoUrl || t.videoId || '');
    const customThumb = t.thumbnailUrl ? normalizeImageUrl(t.thumbnailUrl) : '';
    const thumb = customThumb || (vid ? `https://img.youtube.com/vi/${vid}/hqdefault.jpg` : '');
    const isActive = t.active !== false;
    const statusPill = isActive
      ? '<span class="admin-pill-badge is-active">Active</span>'
      : '<span class="admin-pill-badge is-muted">Inactive</span>';
    const videoPill = vid ? '<span class="admin-pill-badge is-video"><i class="bi bi-youtube"></i> Video</span>' : '';
    const thumbHtml = thumb
      ? `<img src="${thumb}" alt="${t.name}" style="width:96px;height:64px;object-fit:cover;border-radius:.75rem;">`
      : `<div style="width:96px;height:64px;border-radius:.75rem;background:#10243a;color:#c8a66a;display:grid;place-items:center;font-weight:800;font-size:1.2rem;">${t.initials || 'FW'}</div>`;
    return `
      <article class="admin-property-card">
        ${thumbHtml}
        <div>
          <h3>${t.reviewTitle || t.name} ${statusPill} ${videoPill}</h3>
          <p>${t.name}${t.role ? ` · ${t.role}` : ''}</p>
          ${t.quote ? `<p class="text-truncate" style="max-width:300px">${t.quote}</p>` : ''}
        </div>
        <div class="admin-property-actions">
          <button type="button" class="edit-test btn-action-pill" data-id="${t.id}"><i class="bi bi-pencil"></i> Edit</button>
          <button type="button" class="delete-item delete-test btn-action-pill" data-id="${t.id}"><i class="bi bi-trash"></i> Delete</button>
        </div>
      </article>`;
  }).join('') || '<div class="admin-empty">No testimonials yet. Click "Add New Review" to add one.</div>';
}

function refreshTestVideoPreview() {
  const input = document.getElementById('testVideoUrl');
  const box = document.getElementById('testVideoPreview');
  if (!input || !box) return;
  const val = input.value.trim();
  if (!val) {
    box.innerHTML = '';
    return;
  }
  const vid = extractYoutubeId(val);
  if (!vid) {
    box.innerHTML = '<div class="text-danger small fw-semibold p-2">Invalid YouTube URL. Please paste a valid watch, youtu.be, or Shorts link.</div>';
    return;
  }
  const embed = `https://www.youtube-nocookie.com/embed/${vid}?rel=0&modestbranding=1&playsinline=1`;
  box.innerHTML = `<iframe src="${embed}" title="Testimonial Video Preview" allowfullscreen></iframe>`;
}

document.getElementById('testVideoUrl').addEventListener('input', refreshTestVideoPreview);

document.getElementById('openAddTestimonialBtn').addEventListener('click', () => {
  document.getElementById('testimonialForm').reset();
  document.getElementById('testimonialId').value = '';
  document.getElementById('testActive').checked = true;
  document.getElementById('testVideoPreview').innerHTML = '';
  document.getElementById('testimonialMode').textContent = 'Add review';
  document.getElementById('testimonialModalTitle').textContent = 'Add New Testimonial';
  openAdminModal('testimonialModal');
});

document.getElementById('testimonialForm').addEventListener('submit', async e => {
  e.preventDefault();
  const id = document.getElementById('testimonialId').value;
  const videoUrl = document.getElementById('testVideoUrl').value.trim();
  if (videoUrl && !extractYoutubeId(videoUrl)) {
    setStatus('Please enter a valid YouTube, youtu.be, or Shorts URL.', 'error');
    return;
  }
  try {
    await apiRequest(id ? `/api/testimonials/${id}` : '/api/testimonials', {
      method: id ? 'PUT' : 'POST',
      body: JSON.stringify({
        name: document.getElementById('testName').value.trim(),
        role: document.getElementById('testRole').value.trim(),
        initials: document.getElementById('testInitials').value.trim(),
        reviewTitle: document.getElementById('testTitle').value.trim(),
        videoUrl,
        thumbnailUrl: normalizeImageUrl(document.getElementById('testThumbUrl').value),
        quote: document.getElementById('testQuote').value.trim(),
        active: document.getElementById('testActive').checked
      })
    });
    try { localStorage.removeItem('flatwale-bootstrap-v1'); } catch { /* ignore */ }
    setStatus(id ? 'Testimonial updated.' : 'Testimonial added.', 'success');
    document.getElementById('testimonialForm').reset();
    document.getElementById('testimonialId').value = '';
    document.getElementById('testVideoPreview').innerHTML = '';
    closeAdminModal('testimonialModal');
    await loadTestimonials();
  } catch (err) {
    setStatus(err.message, 'error');
  }
});

testimonialList.addEventListener('click', async e => {
  const edit = e.target.closest('.edit-test');
  const del = e.target.closest('.delete-test');
  if (edit) {
    const t = adminTestimonials.find(x => x.id === Number(edit.dataset.id));
    if (!t) return;
    document.getElementById('testimonialId').value = t.id;
    document.getElementById('testName').value = t.name || '';
    document.getElementById('testRole').value = t.role || '';
    document.getElementById('testInitials').value = t.initials || '';
    document.getElementById('testTitle').value = t.reviewTitle || '';
    document.getElementById('testVideoUrl').value = t.videoUrl || '';
    document.getElementById('testThumbUrl').value = t.thumbnailUrl || '';
    document.getElementById('testQuote').value = t.quote || '';
    document.getElementById('testActive').checked = t.active !== false;
    refreshTestVideoPreview();
    document.getElementById('testimonialMode').textContent = `Editing #${t.id}`;
    document.getElementById('testimonialModalTitle').textContent = 'Update Testimonial';
    openAdminModal('testimonialModal');
  }
  if (del && confirm('Delete this testimonial?')) {
    await apiRequest(`/api/testimonials/${del.dataset.id}`, { method: 'DELETE' });
    try { localStorage.removeItem('flatwale-bootstrap-v1'); } catch { /* ignore */ }
    setStatus('Testimonial deleted.', 'success');
    await loadTestimonials();
  }
});

document.getElementById('resetTestimonial').addEventListener('click', () => {
  document.getElementById('testimonialForm').reset();
  document.getElementById('testimonialId').value = '';
  document.getElementById('testActive').checked = true;
  document.getElementById('testVideoPreview').innerHTML = '';
});

// ========================
// 5. PARTNERS (BUILDERS & BANKS)
// ========================
let adminPartners = [];
const partnerList = document.getElementById('partnerList');

async function loadPartners() {
  adminPartners = await apiRequest('/api/partners');
  partnerList.innerHTML = adminPartners.map(p => {
    const logo = p.logo ? normalizeImageUrl(p.logo) : (p.domain ? `https://www.google.com/s2/favicons?domain=${encodeURIComponent(p.domain)}&sz=128` : '');
    return `
      <article class="admin-property-card">
        <img src="${logo || 'flatwale-logo.png'}" alt="${p.name}" style="object-fit:contain;padding:8px;">
        <div><h3>${p.name}</h3><p>${p.category} · ${p.tagline || p.domain || ''}</p></div>
        <div class="admin-property-actions">
          <button type="button" class="edit-part btn-action-pill" data-id="${p.id}"><i class="bi bi-pencil"></i> Edit</button>
          <button type="button" class="delete-item delete-part btn-action-pill" data-id="${p.id}"><i class="bi bi-trash"></i> Delete</button>
        </div>
      </article>`;
  }).join('') || '<div class="admin-empty">No partners yet. Click "Add New Partner" to add one.</div>';
}

document.getElementById('openAddPartnerBtn').addEventListener('click', () => {
  document.getElementById('partnerForm').reset();
  document.getElementById('partnerId').value = '';
  document.getElementById('partnerMode').textContent = 'Add partner';
  document.getElementById('partnerModalTitle').textContent = 'Add Developer or Bank Partner';
  openAdminModal('partnerModal');
});

document.getElementById('partnerForm').addEventListener('submit', async e => {
  e.preventDefault();
  const id = document.getElementById('partnerId').value;
  await apiRequest(id ? `/api/partners/${id}` : '/api/partners', {
    method: id ? 'PUT' : 'POST',
    body: JSON.stringify({
      category: document.getElementById('partCategory').value,
      name: document.getElementById('partName').value.trim(),
      domain: document.getElementById('partDomain').value.trim(),
      tagline: document.getElementById('partTagline').value.trim(),
      logo: normalizeImageUrl(document.getElementById('partLogo').value)
    })
  });
  setStatus(id ? 'Partner updated.' : 'Partner added.', 'success');
  document.getElementById('partnerForm').reset();
  document.getElementById('partnerId').value = '';
  closeAdminModal('partnerModal');
  await loadPartners();
});

partnerList.addEventListener('click', async e => {
  const edit = e.target.closest('.edit-part');
  const del = e.target.closest('.delete-part');
  if (edit) {
    const p = adminPartners.find(x => x.id === Number(edit.dataset.id));
    if (!p) return;
    document.getElementById('partnerId').value = p.id;
    document.getElementById('partCategory').value = p.category || 'BUILDER';
    document.getElementById('partName').value = p.name || '';
    document.getElementById('partDomain').value = p.domain || '';
    document.getElementById('partTagline').value = p.tagline || '';
    document.getElementById('partLogo').value = p.logo || '';
    document.getElementById('partnerMode').textContent = `Editing #${p.id}`;
    document.getElementById('partnerModalTitle').textContent = 'Update Partner';
    openAdminModal('partnerModal');
  }
  if (del && confirm('Delete this partner?')) {
    await apiRequest(`/api/partners/${del.dataset.id}`, { method: 'DELETE' });
    setStatus('Partner deleted.', 'success');
    await loadPartners();
  }
});

document.getElementById('resetPartner').addEventListener('click', () => {
  document.getElementById('partnerForm').reset();
  document.getElementById('partnerId').value = '';
});

// ========================
// 6. DATABASE BACKUP & MANAGEMENT
// ========================
const backupHistoryBody = document.getElementById('backupHistoryBody');

function formatBytes(bytes) {
  if (!bytes || bytes <= 0) return '0 B';
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

async function downloadBackupSql(id, filename) {
  try {
    setStatus('Downloading SQL backup...');
    const res = await fetch(`${API_BASE}/api/admin/database/backups/${id}/download`, {
      headers: { Authorization: authorization }
    });
    if (res.status === 401) {
      sessionStorage.removeItem(AUTH_KEY);
      window.location.replace('admin-login.html');
      return;
    }
    if (!res.ok) {
      let msg = `Download failed (${res.status})`;
      try { const j = await res.json(); msg = j.error || j.message || msg; } catch { /* ignore */ }
      throw new Error(msg);
    }
    const blob = await res.blob();
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename || `flatwale-backup-${id}.sql`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    setStatus(`Downloaded ${a.download}`, 'success');
  } catch (err) {
    setStatus(err.message, 'error');
  }
}

async function loadBackupHistory() {
  if (!backupHistoryBody) return;
  try {
    const records = await apiRequest('/api/admin/database/backups');
    if (!records.length) {
      backupHistoryBody.innerHTML = '<tr><td colspan="5" class="text-center text-muted py-4">No backups created yet. Click "Create Full Database Backup" to generate one.</td></tr>';
      return;
    }
    backupHistoryBody.innerHTML = records.map(r => {
      const dt = r.createdAt ? new Date(r.createdAt).toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' }) : '—';
      const ok = (r.status || '').toUpperCase() === 'SUCCESS';
      const badge = ok
        ? '<span class="admin-pill-badge is-active">Success</span>'
        : '<span class="admin-pill-badge is-danger">Failed</span>';
      return `
        <tr>
          <td>${dt}</td>
          <td><code>${r.filename}</code><br><small class="text-muted">${r.tableCount || 0} tables · ${r.recordCount || 0} rows</small></td>
          <td>${formatBytes(r.sizeBytes)}</td>
          <td>${badge}</td>
          <td class="text-end">
            ${ok ? `<button type="button" class="btn-action-pill download-backup-btn" data-id="${r.id}" data-file="${r.filename}"><i class="bi bi-file-earmark-arrow-down"></i> Download .sql</button>` : '—'}
          </td>
        </tr>`;
    }).join('');
  } catch (err) {
    backupHistoryBody.innerHTML = `<tr><td colspan="5" class="text-center text-danger py-3">${err.message}</td></tr>`;
  }
}

async function createAndDownloadBackup() {
  const btn = document.getElementById('createBackupBtn');
  if (btn) btn.disabled = true;
  try {
    setStatus('Generating full database SQL backup...');
    const record = await apiRequest('/api/admin/database/backups', { method: 'POST' });
    await loadBackupHistory();
    if (record && record.id) {
      await downloadBackupSql(record.id, record.filename);
    } else {
      setStatus('Database backup created.', 'success');
    }
  } catch (err) {
    setStatus(err.message, 'error');
  } finally {
    if (btn) btn.disabled = false;
  }
}

document.getElementById('createBackupBtn').addEventListener('click', createAndDownloadBackup);
document.getElementById('backupBeforeClearBtn').addEventListener('click', createAndDownloadBackup);
document.getElementById('refreshBackupsBtn').addEventListener('click', loadBackupHistory);

backupHistoryBody.addEventListener('click', e => {
  const btn = e.target.closest('.download-backup-btn');
  if (!btn) return;
  downloadBackupSql(btn.dataset.id, btn.dataset.file);
});

document.getElementById('clearDatabaseForm').addEventListener('submit', async e => {
  e.preventDefault();
  const password = document.getElementById('clearDbPassword').value;
  const confirmation = document.getElementById('clearDbConfirmText').value.trim();
  const checked = document.getElementById('clearDbConfirmCheck').checked;
  if (!checked || confirmation !== 'CLEAR DATABASE') {
    setStatus('Please check the confirmation box and type CLEAR DATABASE exactly.', 'error');
    return;
  }
  if (!confirm('FINAL WARNING: Are you sure you want to permanently clear all property, lead, blog, review, slide, and partner records?')) {
    return;
  }
  const btn = document.getElementById('clearDbBtn');
  btn.disabled = true;
  try {
    setStatus('Verifying admin credentials and clearing database...');
    const res = await apiRequest('/api/admin/database/clear', {
      method: 'POST',
      body: JSON.stringify({ password, confirmation })
    });
    document.getElementById('clearDatabaseForm').reset();
    try { localStorage.removeItem('flatwale-bootstrap-v1'); } catch { /* ignore */ }
    setStatus(`Database cleared (${res.clearedTables} tables, ${res.deletedRows} records removed). Protected settings & admin auth intact.`, 'success');
    await Promise.allSettled([
      loadProperties(),
      loadLeads(),
      loadHeroSlides(),
      loadArticles(),
      loadTestimonials(),
      loadPartners(),
      loadBackupHistory()
    ]);
  } catch (err) {
    setStatus(err.message, 'error');
  } finally {
    btn.disabled = false;
  }
});

// ========================
// 7. ACCOUNT SECURITY (CHANGE PASSWORD)
// ========================
document.getElementById('changePasswordForm').addEventListener('submit', async e => {
  e.preventDefault();
  const currentPassword = document.getElementById('secCurrentPassword').value;
  const newPassword = document.getElementById('secNewPassword').value;
  const confirmPassword = document.getElementById('secConfirmPassword').value;
  if (newPassword.length < 6) {
    setStatus('New password must be at least 6 characters.', 'error');
    return;
  }
  if (newPassword !== confirmPassword) {
    setStatus('New password and confirmation do not match.', 'error');
    return;
  }
  const btn = document.getElementById('changePasswordBtn');
  btn.disabled = true;
  try {
    setStatus('Updating admin password...');
    await apiRequest('/api/auth/change-password', {
      method: 'POST',
      body: JSON.stringify({ currentPassword, newPassword, confirmPassword })
    });
    const username = sessionStorage.getItem('flatwale-admin-user') || 'admin';
    const nextAuth = `Basic ${btoa(`${username}:${newPassword}`)}`;
    authorization = nextAuth;
    sessionStorage.setItem(AUTH_KEY, nextAuth);
    document.getElementById('changePasswordForm').reset();
    setStatus('Admin password updated successfully!', 'success');
  } catch (err) {
    setStatus(err.message, 'error');
  } finally {
    btn.disabled = false;
  }
});

// Logout
document.querySelectorAll('.js-logout-admin').forEach(btn => {
  btn.addEventListener('click', () => {
    sessionStorage.removeItem(AUTH_KEY);
    sessionStorage.removeItem('flatwale-admin-user');
    window.location.replace('admin-login.html');
  });
});

// ========================
// 8. CUSTOMER MANAGEMENT, WISHLISTS, SUGGESTIONS & EXCEL EXPORT
// ========================
let custPage = 0;
let custSearchTimer = null;

function escHtml(str) {
  return String(str ?? '').replace(/[&<>"']/g, c => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[c]));
}

async function loadCustomers(page = custPage) {
  custPage = Math.max(0, page);
  const tbody = document.getElementById('adminCustomersList');
  if (!tbody) return;
  const q = (document.getElementById('custSearchInput')?.value || '').trim();
  const status = document.getElementById('custStatusFilter')?.value || 'ALL';
  const size = Number(document.getElementById('custPageSize')?.value || 20);

  try {
    const params = new URLSearchParams({ page: String(custPage), size: String(size), status });
    if (q) params.set('q', q);
    const data = await apiRequest(`/api/admin/customers?${params.toString()}`);
    const items = data.items || [];
    const badge = document.getElementById('customersCountBadge');
    if (badge) {
      badge.textContent = data.totalElements ?? items.length;
      badge.hidden = (data.totalElements ?? items.length) === 0;
    }

    if (!items.length) {
      tbody.innerHTML = '<tr><td colspan="8" class="text-center text-muted py-4">No registered customers match your search.</td></tr>';
    } else {
      tbody.innerHTML = items.map(c => `
        <tr>
          <td>#${c.id}</td>
          <td><strong>${escHtml(c.name)}</strong></td>
          <td>${escHtml(c.mobile)}</td>
          <td>${escHtml(c.email)}</td>
          <td>${c.createdAt ? new Date(c.createdAt).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }) : '—'}</td>
          <td><span class="badge bg-light text-dark border">${c.wishlistCount || 0} saved</span></td>
          <td><span class="badge ${c.status === 'ACTIVE' ? 'bg-success' : 'bg-secondary'}">${escHtml(c.status)}</span></td>
          <td class="text-end">
            <div class="d-inline-flex gap-1">
              <button type="button" class="btn btn-sm btn-outline-primary view-cust-btn" data-id="${c.id}" title="View & Manage"><i class="bi bi-eye"></i> View</button>
              <button type="button" class="btn btn-sm btn-outline-danger delete-cust-btn" data-id="${c.id}" data-name="${escHtml(c.name)}" title="Delete Customer"><i class="bi bi-trash"></i></button>
            </div>
          </td>
        </tr>`).join('');
    }

    const pagEl = document.getElementById('custPagination');
    if (pagEl) {
      const totalPages = Math.max(1, data.totalPages || 1);
      pagEl.innerHTML = `
        <span class="small text-muted">Showing ${items.length} of ${data.totalElements || 0} customers (Page ${custPage + 1} of ${totalPages})</span>
        <div class="d-flex gap-2">
          <button type="button" class="btn btn-sm btn-outline-brand" id="custPrevBtn" ${custPage <= 0 ? 'disabled' : ''}>Previous</button>
          <button type="button" class="btn btn-sm btn-outline-brand" id="custNextBtn" ${custPage + 1 >= totalPages ? 'disabled' : ''}>Next</button>
        </div>`;
      const prev = document.getElementById('custPrevBtn');
      const next = document.getElementById('custNextBtn');
      if (prev) prev.onclick = () => loadCustomers(custPage - 1);
      if (next) next.onclick = () => loadCustomers(custPage + 1);
    }
  } catch (err) {
    tbody.innerHTML = `<tr><td colspan="8" class="text-center text-danger py-4">${escHtml(err.message)}</td></tr>`;
  }
}

async function openCustomerDetail(id) {
  const modal = document.getElementById('customerDetailModal');
  const body = document.getElementById('custModalBody');
  const title = document.getElementById('custModalTitle');
  if (!modal || !body) return;
  modal.hidden = false;
  body.innerHTML = '<div class="text-center py-4 text-muted">Loading customer details...</div>';

  try {
    const data = await apiRequest(`/api/admin/customers/${id}`);
    const c = data.customer;
    const wishlist = data.wishlist || [];
    const activity = data.wishlistActivity || [];
    const suggestions = data.suggestions || [];
    const inquiries = data.inquiries || [];
    title.textContent = `${c.name} (#${c.id})`;

    const propOptions = (typeof allProperties !== 'undefined' && Array.isArray(allProperties) ? allProperties : [])
      .map(p => `<option value="${p.id}">${escHtml(p.title)} (${escHtml(p.location)} · ${escHtml(p.price)})</option>`)
      .join('');

    body.innerHTML = `
      <form id="adminEditCustomerForm" class="row g-3 pb-3 mb-3 border-bottom">
        <div class="col-md-4">
          <label class="form-label small fw-bold">Full Name</label>
          <input type="text" class="form-control" name="name" value="${escHtml(c.name)}" required>
        </div>
        <div class="col-md-4">
          <label class="form-label small fw-bold">Mobile</label>
          <input type="text" class="form-control" name="mobile" value="${escHtml(c.mobile)}" required>
        </div>
        <div class="col-md-4">
          <label class="form-label small fw-bold">Email</label>
          <input type="email" class="form-control" name="email" value="${escHtml(c.email)}" required>
        </div>
        <div class="col-md-4">
          <label class="form-label small fw-bold">Status</label>
          <select class="form-select" name="status">
            <option value="ACTIVE" ${c.status === 'ACTIVE' ? 'selected' : ''}>ACTIVE</option>
            <option value="BLOCKED" ${c.status === 'BLOCKED' ? 'selected' : ''}>BLOCKED</option>
          </select>
        </div>
        <div class="col-md-8">
          <label class="form-label small fw-bold">Admin Notes</label>
          <input type="text" class="form-control" name="notes" value="${escHtml(c.notes || '')}" placeholder="Budget, preferences, follow-up notes...">
        </div>
        <div class="col-12 d-flex justify-content-between align-items-center flex-wrap gap-2">
          <span class="small text-muted">Registered: ${c.createdAt ? new Date(c.createdAt).toLocaleString('en-IN') : '—'}</span>
          <button type="submit" class="btn btn-accent btn-sm"><i class="bi bi-check2-circle me-1"></i> Save Customer Changes</button>
        </div>
      </form>

      <div class="row g-4">
        <div class="col-lg-6">
          <h6 class="fw-bold mb-2"><i class="bi bi-heart-fill text-danger me-1"></i> Shortlisted Properties (${wishlist.length})</h6>
          ${wishlist.length ? `<ul class="list-group list-group-flush border rounded">${wishlist.map(w => `
            <li class="list-group-item d-flex justify-content-between align-items-center">
              <div>
                <strong>${escHtml(w.property?.title || 'Property')}</strong>
                <div class="small text-muted">${escHtml(w.property?.location || '')} · ${escHtml(w.property?.price || '')} · ${escHtml(w.property?.bhk || '')}</div>
              </div>
              <a href="property.html?id=${w.property?.id}" target="_blank" class="btn btn-sm btn-outline-secondary">Open</a>
            </li>`).join('')}</ul>` : '<p class="text-muted small">No properties currently in wishlist.</p>'}

          <h6 class="fw-bold mt-4 mb-2"><i class="bi bi-clock-history me-1"></i> Wishlist Activity Log (${activity.length})</h6>
          ${activity.length ? `<ul class="list-group list-group-flush border rounded" style="max-height:200px;overflow-y:auto;">${activity.map(a => `
            <li class="list-group-item d-flex justify-content-between align-items-center py-2">
              <span class="small"><strong>${escHtml(a.propertyTitle)}</strong></span>
              <span class="small">
                <span class="badge ${a.action === 'ADDED' ? 'bg-success' : 'bg-warning text-dark'}">${escHtml(a.action)}</span>
                <span class="text-muted ms-1">${a.createdAt ? new Date(a.createdAt).toLocaleDateString('en-IN') : ''}</span>
              </span>
            </li>`).join('')}</ul>` : '<p class="text-muted small">No wishlist activity recorded yet.</p>'}
        </div>

        <div class="col-lg-6">
          <h6 class="fw-bold mb-2"><i class="bi bi-stars text-warning me-1"></i> Suggest Property to Customer</h6>
          <form id="adminSuggestPropertyForm" class="p-3 bg-light rounded border mb-3">
            <div class="mb-2">
              <select class="form-select form-select-sm" name="propertyId" required>
                <option value="">Select a property to recommend...</option>
                ${propOptions}
              </select>
            </div>
            <div class="mb-2">
              <input type="text" class="form-control form-control-sm" name="note" placeholder="Optional note (e.g., Matches your 3 BHK Baner budget)">
            </div>
            <button type="submit" class="btn btn-accent btn-sm w-100"><i class="bi bi-send me-1"></i> Send Recommendation</button>
          </form>

          <h6 class="fw-bold mb-2">Recommended Properties (${suggestions.length})</h6>
          ${suggestions.length ? `<ul class="list-group list-group-flush border rounded">${suggestions.map(s => `
            <li class="list-group-item d-flex justify-content-between align-items-start gap-2">
              <div>
                <strong>${escHtml(s.property?.title || 'Property')}</strong>
                <div class="small text-muted">Suggested by <strong>${escHtml(s.suggestedByAdmin)}</strong> · ${s.createdAt ? new Date(s.createdAt).toLocaleDateString('en-IN') : ''}</div>
                ${s.note ? `<div class="small fst-italic text-dark mt-1">"${escHtml(s.note)}"</div>` : ''}
              </div>
              <button type="button" class="btn btn-sm btn-outline-danger remove-suggestion-btn" data-cust="${c.id}" data-prop="${s.property?.id}" title="Remove suggestion">&times;</button>
            </li>`).join('')}</ul>` : '<p class="text-muted small">No properties suggested yet.</p>'}

          <h6 class="fw-bold mt-4 mb-2"><i class="bi bi-calendar-check me-1"></i> Visit &amp; Inquiry History (${inquiries.length})</h6>
          ${inquiries.length ? `<ul class="list-group list-group-flush border rounded">${inquiries.map(inq => `
            <li class="list-group-item py-2">
              <div class="d-flex justify-content-between">
                <strong class="small">${escHtml(inq.propertyTitle || inq.interest)}</strong>
                <span class="badge bg-secondary">${escHtml(inq.status)}</span>
              </div>
              <div class="small text-muted">${inq.preferredDate ? `Visit: ${escHtml(inq.preferredDate)} · ` : ''}${inq.createdAt ? new Date(inq.createdAt).toLocaleDateString('en-IN') : ''}</div>
            </li>`).join('')}</ul>` : '<p class="text-muted small">No inquiries linked to this customer.</p>'}
        </div>
      </div>`;

    document.getElementById('adminEditCustomerForm').addEventListener('submit', async e => {
      e.preventDefault();
      const fd = new FormData(e.target);
      try {
        await apiRequest(`/api/admin/customers/${id}`, {
          method: 'PUT',
          body: JSON.stringify({
            name: fd.get('name'),
            mobile: fd.get('mobile'),
            email: fd.get('email'),
            status: fd.get('status'),
            notes: fd.get('notes')
          })
        });
        setStatus('Customer details updated successfully.', 'success');
        await loadCustomers();
        await openCustomerDetail(id);
      } catch (err) {
        setStatus(err.message, 'error');
      }
    });

    document.getElementById('adminSuggestPropertyForm').addEventListener('submit', async e => {
      e.preventDefault();
      const fd = new FormData(e.target);
      try {
        await apiRequest(`/api/admin/customers/${id}/suggestions`, {
          method: 'POST',
          body: JSON.stringify({
            propertyId: Number(fd.get('propertyId')),
            note: fd.get('note')
          })
        });
        setStatus('Property recommendation sent to customer!', 'success');
        await loadCustomers();
        await openCustomerDetail(id);
      } catch (err) {
        setStatus(err.message, 'error');
      }
    });

    body.querySelectorAll('.remove-suggestion-btn').forEach(btn => {
      btn.addEventListener('click', async () => {
        try {
          await apiRequest(`/api/admin/customers/${btn.dataset.cust}/suggestions/${btn.dataset.prop}`, { method: 'DELETE' });
          setStatus('Recommendation removed.', 'success');
          await loadCustomers();
          await openCustomerDetail(id);
        } catch (err) {
          setStatus(err.message, 'error');
        }
      });
    });
  } catch (err) {
    body.innerHTML = `<div class="alert alert-danger">${escHtml(err.message)}</div>`;
  }
}

async function deleteCustomerWithConfirm(id, name) {
  if (!confirm(`Are you sure you want to permanently delete customer "${name}" (#${id})? Their wishlist, activity log, and recommendations will also be removed.`)) {
    return;
  }
  try {
    setStatus(`Deleting customer ${name}...`);
    await apiRequest(`/api/admin/customers/${id}`, { method: 'DELETE' });
    setStatus(`Customer "${name}" deleted successfully.`, 'success');
    await loadCustomers();
  } catch (err) {
    setStatus(err.message, 'error');
  }
}

async function exportCustomersExcel() {
  const btn = document.getElementById('exportCustomersExcelBtn');
  if (btn) btn.disabled = true;
  try {
    setStatus('Generating Excel backup...');
    const res = await fetch(`${API_BASE}/api/admin/customers/export`, {
      headers: { Authorization: authorization }
    });
    if (!res.ok) throw new Error('Failed to export Excel backup.');
    const blob = await res.blob();
    const disp = res.headers.get('Content-Disposition') || '';
    const match = disp.match(/filename="([^"]+)"/);
    const filename = match ? match[1] : `flatwale-customers-backup-${new Date().toISOString().slice(0, 10)}.xlsx`;
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    setStatus(`Excel backup downloaded (${filename}).`, 'success');
  } catch (err) {
    setStatus(err.message, 'error');
  } finally {
    if (btn) btn.disabled = false;
  }
}

const custSearchEl = document.getElementById('custSearchInput');
if (custSearchEl) {
  custSearchEl.addEventListener('input', () => {
    clearTimeout(custSearchTimer);
    custSearchTimer = setTimeout(() => loadCustomers(0), 250);
  });
}
document.getElementById('custStatusFilter')?.addEventListener('change', () => loadCustomers(0));
document.getElementById('custPageSize')?.addEventListener('change', () => loadCustomers(0));
document.getElementById('refreshCustomersBtn')?.addEventListener('click', () => loadCustomers(custPage));
document.getElementById('exportCustomersExcelBtn')?.addEventListener('click', exportCustomersExcel);
document.getElementById('closeCustomerDetailModal')?.addEventListener('click', () => {
  document.getElementById('customerDetailModal').hidden = true;
});
document.getElementById('customerDetailModal')?.addEventListener('click', e => {
  if (e.target.id === 'customerDetailModal') {
    document.getElementById('customerDetailModal').hidden = true;
  }
});
document.getElementById('adminCustomersList')?.addEventListener('click', e => {
  const viewBtn = e.target.closest('.view-cust-btn');
  if (viewBtn) return openCustomerDetail(viewBtn.dataset.id);
  const delBtn = e.target.closest('.delete-cust-btn');
  if (delBtn) return deleteCustomerWithConfirm(delBtn.dataset.id, delBtn.dataset.name);
});

// Initial load
(async () => {
  setStatus('Syncing with backend...');
  await Promise.allSettled([
    loadProperties(),
    loadLeads(),
    loadCustomers(),
    loadSettings(),
    loadHeroSlides(),
    loadArticles(),
    loadTestimonials(),
    loadPartners(),
    loadBackupHistory()
  ]);
  setStatus('Connected to FLATWALE backend.', 'success');
})();
