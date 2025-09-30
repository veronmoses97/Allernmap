let backendBaseUrl = (window.localStorage.getItem('ALLERNMAP_API') || '').trim() || inferBackendBaseUrl();
document.getElementById('base-url').textContent = backendBaseUrl;

function inferBackendBaseUrl() {
  const { hostname } = window.location;
  // Default FastAPI dev port
  return `http://${hostname}:8000`;
}

function toast(message, type = 'info', timeoutMs = 3000) {
  const root = document.getElementById('toast-root');
  const el = document.createElement('div');
  el.className = `toast ${type}`;
  el.textContent = message;
  root.appendChild(el);
  setTimeout(() => el.remove(), timeoutMs);
}

async function api(path, options = {}) {
  const url = `${backendBaseUrl}${path}`;
  const init = {
    headers: { 'Content-Type': 'application/json', ...(options.headers || {}) },
    ...options,
  };
  const res = await fetch(url, init);
  if (!res.ok) {
    const text = await res.text();
    const err = new Error(`HTTP ${res.status}: ${text}`);
    toast(err.message, 'error');
    throw err;
  }
  const contentType = res.headers.get('content-type') || '';
  if (contentType.includes('application/json')) return res.json();
  return res.text();
}

// Navigation
const views = Array.from(document.querySelectorAll('.view'));
const navButtons = Array.from(document.querySelectorAll('nav .nav-btn'));
navButtons.forEach((btn) => {
  btn.addEventListener('click', () => showView(btn.dataset.view));
});

function showView(viewId) {
  views.forEach((v) => v.classList.toggle('hidden', v.id !== viewId));
  navButtons.forEach((b) => b.setAttribute('aria-current', b.dataset.view === viewId ? 'page' : 'false'));
}

// Health
document.getElementById('btn-health').addEventListener('click', async () => {
  const out = document.getElementById('health-output');
  out.textContent = 'Checking...';
  try {
    const data = await api('/health');
    out.textContent = JSON.stringify(data, null, 2);
    toast('API is reachable', 'success');
  } catch (err) {
    out.textContent = String(err);
  }
});

// Predict
document.getElementById('btn-predict').addEventListener('click', async () => {
  const seq = document.getElementById('sequence').value;
  const btn = document.getElementById('btn-predict');
  const result = document.getElementById('predict-result');
  btn.disabled = true;
  result.textContent = 'Running...';
  try {
    const data = await api('/predict', {
      method: 'POST',
      body: JSON.stringify({ sequence: seq }),
    });
    result.innerHTML = `
      <div><strong>Label:</strong> ${data.label}</div>
      <div><strong>Confidence:</strong> ${data.confidence}</div>
      <div><strong>References:</strong>
        <ul>${(data.references || []).map((r) => `<li>${r}</li>`).join('')}</ul>
      </div>
    `;
    toast('Prediction complete', 'success');
  } catch (err) {
    result.textContent = String(err);
  } finally {
    btn.disabled = false;
  }
});

document.getElementById('btn-sample').addEventListener('click', () => {
  const sample = 'MKWVTFISLLLLFSSAYSRGVFRRDTHKSEIAHRFKDLGEENFKALVLIAFAQYLQQCPFEDHVKLVNEVTEFAK';
  document.getElementById('sequence').value = sample;
});

document.getElementById('btn-copy').addEventListener('click', async () => {
  const html = document.getElementById('predict-result').innerText;
  try {
    await navigator.clipboard.writeText(html);
    toast('Copied result', 'success');
  } catch (e) {
    toast('Copy failed', 'error');
  }
});

// Reports
async function loadReports() {
  const container = document.getElementById('reports-list');
  container.textContent = 'Loading...';
  try {
    let reports = await api('/reports');
    const sort = document.getElementById('reports-sort').value;
    reports = sortReports(reports, sort);
    if (!Array.isArray(reports) || reports.length === 0) {
      container.textContent = 'No reports yet.';
      return;
    }
    container.innerHTML = reports
      .map(
        (r) => `
        <div class="item">
          <div><strong>#${r.id}</strong> • ${r.region} • ${r.allergen} • ${r.severity || '-'} • ${new Date(r.created_at).toLocaleString()}</div>
          <div>Lat: ${r.latitude}, Long: ${r.longitude}</div>
          ${r.source ? `<div>Source: ${r.source}</div>` : ''}
          ${r.reference ? `<div>Ref: ${r.reference}</div>` : ''}
        </div>`
      )
      .join('');
  } catch (err) {
    container.textContent = String(err);
  }
}

function sortReports(items, mode) {
  const arr = [...(items || [])];
  switch (mode) {
    case 'created_at_asc':
      return arr.sort((a, b) => new Date(a.created_at) - new Date(b.created_at));
    case 'region_asc':
      return arr.sort((a, b) => (a.region || '').localeCompare(b.region || ''));
    case 'region_desc':
      return arr.sort((a, b) => (b.region || '').localeCompare(a.region || ''));
    case 'created_at_desc':
    default:
      return arr.sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
  }
}

document.getElementById('report-form').addEventListener('submit', async (e) => {
  e.preventDefault();
  const form = e.currentTarget;
  const btn = form.querySelector('button[type="submit"]');
  btn.disabled = true;
  try {
    const formData = new FormData(form);
    const payload = Object.fromEntries(formData.entries());
    // Convert numeric fields
    payload.lat = Number(payload.lat);
    payload.long = Number(payload.long);
    if (!payload.date) payload.date = null; // optional
    if (Number.isNaN(payload.lat) || Number.isNaN(payload.long)) {
      throw new Error('Latitude and Longitude must be numbers');
    }
    const created = await api('/reports', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
    form.reset();
    await loadReports();
    toast('Report submitted', 'success');
  } catch (err) {
    toast(String(err), 'error');
  } finally {
    btn.disabled = false;
  }
});

// Load reports when the Reports view is shown
const reportsBtn = Array.from(document.querySelectorAll('nav .nav-btn')).find((b) => b.dataset.view === 'reports');
reportsBtn.addEventListener('click', loadReports);
document.getElementById('btn-refresh-reports').addEventListener('click', loadReports);
document.getElementById('reports-sort').addEventListener('change', loadReports);

// Explore
document.getElementById('btn-explore').addEventListener('click', async () => {
  const term = document.getElementById('explore-term').value.trim();
  const container = document.getElementById('explore-results');
  container.textContent = 'Searching...';
  try {
    const results = await api('/db/explore', {
      method: 'POST',
      body: JSON.stringify({ term }),
    });
    if (!Array.isArray(results) || results.length === 0) {
      container.textContent = 'No matches found.';
      return;
    }
    container.innerHTML = results
      .map((x) => `
        <div class="item">
          <div><strong>${x.name}</strong> ${x.family ? `• ${x.family}` : ''}</div>
          <div>${x.source_organism || ''}</div>
          ${x.sequence ? `<details><summary>Sequence</summary><pre>${x.sequence}</pre></details>` : ''}
          ${x.known_epitopes ? `<details><summary>Known epitopes</summary><pre>${x.known_epitopes}</pre></details>` : ''}
        </div>
      `)
      .join('');
  } catch (err) {
    container.textContent = String(err);
  }
});

// Settings modal
const settingsModal = document.getElementById('settings-modal');
document.getElementById('btn-settings').addEventListener('click', () => {
  document.getElementById('input-api-url').value = backendBaseUrl;
  settingsModal.classList.remove('hidden');
});
document.getElementById('btn-close-settings').addEventListener('click', () => {
  settingsModal.classList.add('hidden');
});
document.getElementById('btn-save-settings').addEventListener('click', () => {
  const val = (document.getElementById('input-api-url').value || '').trim();
  if (!val) {
    toast('Please enter an API URL', 'error');
    return;
  }
  backendBaseUrl = val;
  window.localStorage.setItem('ALLERNMAP_API', backendBaseUrl);
  document.getElementById('base-url').textContent = backendBaseUrl;
  settingsModal.classList.add('hidden');
  toast('Settings saved', 'success');
});

// Default view
showView('health');


