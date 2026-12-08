// ============ ACTIONS ============
function prevYear() { if (currentUseYear > getYearBounds().lo) { currentUseYear--; render(); } }
function nextYear() { if (currentUseYear < getYearBounds().hi) { currentUseYear++; render(); } }
function toggleTheme() {
    darkMode = !darkMode;
    document.documentElement.setAttribute('data-theme', darkMode ? 'dark' : '');
    localStorage.setItem('dvc-dark', darkMode);
    render();
}

function editReservation(idx) { showModal('reservation', idx); }
function removeReservation(idx) { if (confirm('Remove this reservation?')) { appData.reservations.splice(idx, 1); saveData(appData); render(); } }
function removeTransaction(idx) {
    const t = appData.transactions[idx];
    if (!t) return;
    const pair = t.linkId ? appData.transactions.filter(x => x.linkId === t.linkId) : [t];
    const msg = pair.length > 1 ? 'Remove both linked entries (' + pair.map(x => x.type.replace('_', ' ') + ' ' + x.points + ' pts in UY' + x.useYear).join(' and ') + ')?' : 'Remove?';
    if (!confirm(msg)) return;
    appData.transactions = appData.transactions.filter(x => pair.indexOf(x) === -1);
    saveData(appData); render();
}
function removeContract(contractId) {
    if (!confirm('Remove this contract?')) return;
    appData.memberships.forEach(m => { m.contracts = m.contracts.filter(c => c.id !== contractId); });
    saveData(appData); render();
}
function removeWaitlist(idx) { if (confirm('Remove?')) { appData.reservations.splice(idx, 1); saveData(appData); render(); } }

function exportData() {
    const blob = new Blob([JSON.stringify(appData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = `dvc-tracker-backup-${toISODate(new Date())}.json`;
    a.click(); URL.revokeObjectURL(url);
}

// Returns a problem description, or '' when the object looks like DVC Tracker data (current or legacy shape).
function validateImport(d) {
    if (!d || typeof d !== 'object' || Array.isArray(d)) return 'the file is not a DVC Tracker backup.';
    const hasMem = Array.isArray(d.memberships) && d.memberships.length > 0;
    const hasLegacy = Array.isArray(d.contracts) && d.contracts.length > 0;
    if (!hasMem && !hasLegacy) return 'no contracts found.';
    if (!Array.isArray(d.reservations)) return 'no reservations list found.';
    if (d.transactions !== undefined && !Array.isArray(d.transactions)) return 'transactions is not a list.';
    const contracts = hasMem ? d.memberships.flatMap(m => (m && Array.isArray(m.contracts)) ? m.contracts : []) : d.contracts;
    if (contracts.some(c => !c || typeof c.points !== 'number' || !isFinite(c.points))) return 'a contract has non-numeric points.';
    if (d.reservations.some(r => !r || typeof r.points !== 'number' || !isFinite(r.points))) return 'a reservation has non-numeric points.';
    if ((d.transactions || []).some(x => !x || typeof x.points !== 'number' || !isFinite(x.points))) return 'a transaction has non-numeric points.';
    return '';
}
// F6: snapshots are the dvc-tracker-backup-<ISO time> keys written before a migration or import (newest 3 kept).
function listSnapshots() {
    const out = [];
    try {
        for (let i = 0; i < localStorage.length; i++) {
            const k = localStorage.key(i);
            if (k && k.indexOf('dvc-tracker-backup-') === 0) out.push({ key: k, time: k.slice('dvc-tracker-backup-'.length), raw: localStorage.getItem(k) });
        }
    } catch (e) { /* storage unavailable */ }
    return out.sort((a, b) => a.key < b.key ? 1 : a.key > b.key ? -1 : 0);
}
function summarizeData(d) {
    const count = a => Array.isArray(a) ? a.length : 0;
    return { contracts: getAllContracts(d).length || count(d && d.contracts), reservations: count(d && d.reservations), transactions: count(d && d.transactions), journal: count(d && d.journal) };
}
function summarizeRaw(raw) {
    try { return summarizeData(JSON.parse(raw)); } catch (e) { return null; }
}
// Snapshot of the data as currently stored (falls back to the in-memory data).
function snapshotNow() {
    let raw = null;
    try { raw = localStorage.getItem(STORAGE_KEY); } catch (e) { /* ignore */ }
    return snapshotRaw(raw || JSON.stringify(appData));
}
// Puts a snapshot back exactly as it was stored. The current data is snapshotted first so the restore can be undone.
function restoreSnapshot(key) {
    let raw = null;
    try { raw = localStorage.getItem(key); } catch (e) { /* ignore */ }
    if (!raw) return false;
    let parsed = null;
    try { parsed = JSON.parse(raw); } catch (e) { /* handled below */ }
    if (!isUsableData(parsed)) return false;
    snapshotNow();
    try { localStorage.setItem(STORAGE_KEY, raw); }
    catch (e) { addNotice('Could not restore: browser storage is full or blocked.'); return false; }
    appData = migrateData(parsed);   // older snapshots are upgraded in memory; storage keeps the original bytes until the next save
    currentUseYear = getCurrentUseYear();
    return true;
}
function downloadSnapshot(key) {
    const raw = localStorage.getItem(key);
    if (!raw) return;
    const blob = new Blob([raw], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = key.replace(/[:.]/g, '-') + '.json';
    a.click();
}
function showBackupsModal() {
    const snaps = listSnapshots();
    const rows = snaps.map((sn, i) => {
        const sum = summarizeRaw(sn.raw);
        return `<div class="reservation-card" style="margin-bottom:0.5rem"><div><div class="res-resort">${esc(sn.time.replace('T', ' ').replace(/\.\d+Z$/, ' UTC'))}</div>
            <div class="res-room">${sum ? `${sum.contracts} contracts, ${sum.reservations} reservations, ${sum.transactions} transactions, ${sum.journal} journal` : 'unreadable'} | ${sn.raw.length} bytes</div></div>
            <div class="btn-group"><button class="btn btn-secondary btn-small" data-snap-restore="${i}">Restore</button><button class="btn btn-secondary btn-small" data-snap-download="${i}">Download</button></div></div>`;
    }).join('');
    setModal(`
    <div class="modal-overlay" onclick="if(event.target===this)closeModal()">
        <div class="modal-content" role="dialog" aria-modal="true" aria-labelledby="modal-title">
            <div class="modal-title" id="modal-title">🗂 Backups</div>
            <p style="font-size:0.8rem;color:var(--grey);margin-bottom:0.75rem">The newest 3 snapshots are kept in this browser, taken before an upgrade or an import. Restoring one first snapshots your current data.</p>
            ${rows || '<p class="empty" id="snap-empty">No snapshots yet. Use Snapshot now to make one.</p>'}
            <div class="form-actions"><button class="btn btn-secondary" id="snap-now">Snapshot now</button><button class="btn btn-secondary" onclick="closeModal()">Close</button></div>
        </div>
    </div>`);
    document.getElementById('snap-now').addEventListener('click', () => {
        if (!snapshotNow()) addNotice('Could not save a snapshot (browser storage is full or blocked).');
        showBackupsModal();
    });
    document.querySelectorAll('[data-snap-restore]').forEach(b => b.addEventListener('click', () => {
        const sn = snaps[Number(b.getAttribute('data-snap-restore'))];
        if (confirm('Restore the snapshot from ' + sn.time + '? Your current data is snapshotted first.')) {
            if (restoreSnapshot(sn.key)) { closeModal(); render(); } else { alert('That snapshot could not be restored.'); }
        }
    }));
    document.querySelectorAll('[data-snap-download]').forEach(b => b.addEventListener('click', () => downloadSnapshot(snaps[Number(b.getAttribute('data-snap-download'))].key)));
}
// F6: show what an import would change (counts now vs in the file) and only replace the data when the user confirms.
function showImportPreview(migrated) {
    const cur = summarizeData(appData), inc = summarizeData(migrated);
    const rows = [['Contracts', 'contracts'], ['Reservations', 'reservations'], ['Transactions', 'transactions'], ['Journal entries', 'journal']].map(([label, k]) => {
        const d = inc[k] - cur[k];
        return `<tr><td>${label}</td><td>${cur[k]}</td><td>${inc[k]}</td><td>${d > 0 ? '+' : ''}${d}</td></tr>`;
    }).join('');
    setModal(`
    <div class="modal-overlay" onclick="if(event.target===this)closeModal()">
        <div class="modal-content" role="dialog" aria-modal="true" aria-labelledby="modal-title">
            <div class="modal-title" id="modal-title">📤 Import preview</div>
            <table id="import-preview" style="width:100%;font-size:0.85rem;margin-bottom:0.75rem"><thead><tr><th align="left">Item</th><th align="left">Now</th><th align="left">In file</th><th align="left">Change</th></tr></thead><tbody>${rows}</tbody></table>
            <p style="font-size:0.8rem;color:var(--grey)">Importing replaces all current data. A snapshot of the current data is kept first and can be restored from Backups.</p>
            <div class="form-actions"><button class="btn btn-secondary" onclick="closeModal()">Cancel</button><button class="btn btn-primary" id="import-confirm">Replace my data</button></div>
        </div>
    </div>`);
    document.getElementById('import-confirm').addEventListener('click', () => applyImport(migrated));
}
function applyImport(migrated) {
    snapshotNow();
    appData = migrated;
    currentUseYear = getCurrentUseYear();
    saveData(appData);
    closeModal();
    render();
}
function importData() {
    const input = document.createElement('input');
    input.type = 'file'; input.accept = '.json';
    input.onchange = e => {
        const file = e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = ev => {
            try {
                const imported = JSON.parse(ev.target.result);
                const problem = validateImport(imported);
                if (problem) { alert('Cannot import: ' + problem); return; }
                showImportPreview(migrateData(imported));
            } catch (e) { alert('Error reading file: ' + e.message); }
        };
        reader.readAsText(file);
    };
    input.click();
}
// ============ CALCULATOR & SMART FEATURES ============
// Register Service Worker for PWA
// F10: "Update available" bar. A new worker waits until the user taps Reload, which posts SKIP_WAITING.
// The page reloads once, on the controllerchange that follows that tap (never on the first-visit claim).
let updateRequested = false, reloadingForUpdate = false;
function reloadForUpdate() {
    if (reloadingForUpdate) return;
    reloadingForUpdate = true;
    location.reload();
}
function applyUpdate(reg) {
    updateRequested = true;
    const w = reg && reg.waiting;
    // No waiting worker (another tab already applied it, or it was replaced): reload to pick up the active one.
    if (!w) { reloadForUpdate(); return; }
    // A worker that turns redundant never takes over, so reload instead of waiting for controllerchange.
    w.addEventListener('statechange', () => { if (w.state === 'redundant') reloadForUpdate(); });
    w.postMessage({ type: 'SKIP_WAITING' });
}
function showUpdateBar(reg) {
    if (document.getElementById('update-bar')) return;
    const bar = document.createElement('div');
    bar.id = 'update-bar';
    bar.className = 'update-bar';
    bar.setAttribute('role', 'status');
    bar.innerHTML = '<span>Update available.</span><button type="button">Reload</button>';
    bar.querySelector('button').addEventListener('click', () => applyUpdate(reg));
    document.body.appendChild(bar);
}
// Show the bar only for a worker that is waiting while another worker controls this page.
function watchServiceWorker(reg) {
    if (reg.waiting && navigator.serviceWorker.controller) showUpdateBar(reg);
    reg.addEventListener('updatefound', () => {
        const w = reg.installing;
        if (!w) return;
        w.addEventListener('statechange', () => {
            if (w.state === 'installed' && navigator.serviceWorker.controller) showUpdateBar(reg);
        });
    });
}
if ('serviceWorker' in navigator) {
    navigator.serviceWorker.addEventListener('controllerchange', () => {
        if (updateRequested) reloadForUpdate();
    });
    navigator.serviceWorker.register('sw.js').then(watchServiceWorker).catch(e => {
        // L7: make registration failures visible (offline support is off)
        console.warn('Service worker registration failed; offline mode unavailable', e);
        if (location.protocol !== 'file:') {
            addNotice('Offline mode is unavailable: the service worker could not be registered.');
            if (typeof render === 'function') render();
        }
    });
}
// Keyboard support for clickable elements marked role="button" (Enter or Space)
{
    document.addEventListener('keydown', ev => {
        const t = ev.target;
        if (t && t.getAttribute && t.getAttribute('role') === 'button' && t.tagName !== 'BUTTON' && (ev.key === 'Enter' || ev.key === ' ')) {
            ev.preventDefault();
            t.click();
        }
    });
}

// Trip Journal
function showJournalModal() {
    const html = `
    <div class="modal-overlay" onclick="if(event.target===this)closeModal()">
        <div class="modal-content" role="dialog" aria-modal="true" aria-labelledby="modal-title">
            <div class="modal-title" id="modal-title">📔 Add Journal Entry</div>
            <div class="form-group"><label>Trip / Title</label><input id="j-title" placeholder="e.g., August 2026 Family Trip"/></div>
            <div class="form-group"><label>Date</label><input type="date" id="j-date"/></div>
            <div class="form-group"><label>Journal Entry</label><textarea id="j-entry" placeholder="Best moments, favourite meals, funny stories..."></textarea></div>
            <div class="form-group"><label>Highlights (comma-separated tags)</label><input id="j-highlights" placeholder="e.g., Space Mountain, Ohana breakfast, fireworks"/></div>
            <div class="modal-actions">
                <button class="btn btn-secondary" onclick="closeModal()">Cancel</button>
                <button class="btn btn-primary" onclick="saveJournal()">Save</button>
            </div>
        </div>
    </div>`;
    setModal(html);
}

function saveJournal() {
    const title = document.getElementById('j-title').value;
    const date = document.getElementById('j-date').value;
    const entry = document.getElementById('j-entry').value;
    const highlights = document.getElementById('j-highlights').value.split(',').map(h => h.trim()).filter(h => h);
    if (!title || !entry) { alert('Add a title and entry.'); return; }
    if (!appData.journal) appData.journal = [];
    appData.journal.push({ id: 'j-' + Date.now().toString(36), title, date: date || toISODate(new Date()), entry, highlights });
    saveData(appData);
    closeModal();
    render();
}

// Chart room type keys for a resort. Uses the check-in year's chart; if that year has none, the first year that does.
function chartRoomTypes(resort, checkIn) {
    if (!resort || typeof getRoomTypes !== 'function') return [];
    const years = [checkIn ? parseLocalDate(checkIn).getFullYear() : currentUseYear, 2026, 2027, 2028];
    const chartYear = years.find(y => getRoomTypes(resort, y).length > 0);
    return chartYear ? getRoomTypes(resort, chartYear) : [];
}
// preferred: room key to select after the list is rebuilt (default: keep the current selection)
function updateRoomTypes(preferred) {
    const resort = document.getElementById('calc-resort')?.value;
    const roomSelect = document.getElementById('calc-room');
    if (!resort || !roomSelect) return;
    const types = chartRoomTypes(resort, document.getElementById('calc-checkin')?.value);
    const previous = typeof preferred === 'string' ? preferred : roomSelect.value;
    roomSelect.innerHTML = types.map(t => `<option value="${esc(t)}">${esc(formatRoomType(t))}</option>`).join('');
    if (types.includes(previous)) roomSelect.value = previous;
}

function formatRoomType(rt) {
    const labels = { studio: 'Studio', '1br': '1 Bedroom', '2br': '2 Bedroom', '3br': '3 Bedroom/Grand Villa',
        'studio-s': 'Studio (Standard)', 'studio-p': 'Studio (Preferred)', 'studio-l': 'Studio (Lake)',
        'studio-mk': 'Studio (MK View)', 'studio-v': 'Studio (Value)', 'studio-sv': 'Studio (Savanna)',
        'studio-c': 'Studio (Concierge)', '1br-s': '1BR (Standard)', '1br-p': '1BR (Preferred)',
        '1br-l': '1BR (Lake)', '1br-mk': '1BR (MK View)', '1br-v': '1BR (Value)', '1br-sv': '1BR (Savanna)',
        '1br-c': '1BR (Concierge)', '2br-s': '2BR (Standard)', '2br-p': '2BR (Preferred)',
        '2br-l': '2BR (Lake)', '2br-mk': '2BR (MK View)', '2br-v': '2BR (Value)', '2br-sv': '2BR (Savanna)',
        '2br-c': '2BR (Concierge)', '3br-l': '3BR (Lake)', '3br-mk': '3BR (MK View)',
        '3br-s': '3BR (Standard)', '3br-p': '3BR (Preferred)', '3br-sv': '3BR (Savanna)',
        'tower-studio': 'Tower Studio', 'tower-studio-s': 'Tower Studio (Std)', 'tower-studio-p': 'Tower Studio (Pref)',
        'tower-1br-s': 'Tower 1BR (Std)', 'tower-1br-p': 'Tower 1BR (Pref)',
        'tower-2br-s': 'Tower 2BR (Std)', 'tower-2br-p': 'Tower 2BR (Pref)',
        'resort-studio-p': 'Resort Studio (Preferred)', 'resort-studio-tp': 'Resort Studio (Theme Park)',
        'tower-duo-s': 'Tower Duo Studio (Std)', 'tower-duo-p': 'Tower Duo Studio (Pref)', 'tower-duo-pm': 'Tower Duo Studio (Premium)',
        'tower-studio-tp': 'Tower Studio (Theme Park)', 'tower-1br-tp': 'Tower 1BR (Theme Park)', 'tower-2br-tp': 'Tower 2BR (Theme Park)',
        'tower-penthouse-p': 'Tower 2BR Penthouse (Pref)', 'tower-penthouse-tp': 'Tower 2BR Penthouse (Theme Park)',
        cabin: 'Cabin', treehouse: 'Treehouse', bungalow: 'Bungalow', 'resort-studio': 'Resort Studio' };
    return labels[rt] || rt;
}

// F1: badge with the source status of the chart used for each year of a stay.
function chartBadgeHtml(resort, year) {
    const meta = typeof getChartMeta === 'function' ? getChartMeta(resort, year) : null;
    const status = meta ? meta.status : 'unverified';
    const text = { confirmed: 'official chart', provisional: 'provisional', 'single-source': 'single-source', unverified: 'unverified' }[status] || status;
    const color = status === 'confirmed' ? 'var(--green)' : 'var(--orange)';
    const title = meta ? `${meta.source}, retrieved ${meta.retrieved}` : 'No source recorded';
    const label = `${year} chart: ${text}${meta ? ' (as of ' + meta.retrieved + ')' : ''}`;
    const inner = `<span class="chart-badge" data-status="${esc(status)}" title="${esc(title)}" style="display:inline-block;font-size:0.72rem;padding:0.1rem 0.5rem;border-radius:10px;border:1px solid ${color};color:${color}">${esc(label)}</span>`;
    return meta && /^https?:\/\//.test(meta.sourceUrl) ? `<a href="${esc(meta.sourceUrl)}" target="_blank" rel="noopener" style="text-decoration:none">${inner}</a>` : inner;
}
// F7: the same room and the same calendar dates (same number of nights) priced in each chart year, with the delta to the stay entered.
const COMPARE_YEARS = [2026, 2027, 2028];
function buildYearComparison(resort, roomType, checkIn, checkOut, basePoints) {
    const ci = parseLocalDate(checkIn), co = parseLocalDate(checkOut);
    const nights = Math.round((co - ci) / 86400000);
    const baseYear = ci.getFullYear();
    const rows = COMPARE_YEARS.map(y => {
        const start = new Date(y, ci.getMonth(), ci.getDate());
        const end = new Date(y, ci.getMonth(), ci.getDate() + nights);
        const calc = calculatePointsDetailed(resort, y, roomType, toISODate(start), toISODate(end));
        let cell, delta;
        if (calc.reason) { cell = '<span class="orange">Unavailable</span>'; delta = '–'; }
        else { cell = `<strong>${calc.points}</strong> pts`; delta = y === baseYear ? 'entered stay' : fmtSigned(calc.points - basePoints) + ' pts'; }
        return `<tr${y === baseYear ? ' style="font-weight:600"' : ''}><td>${esc(formatDate(toISODate(start)))} – ${esc(formatDate(toISODate(end)))}</td><td>${y}</td><td>${cell}</td><td>${delta}</td><td>${chartBadgeHtml(resort, y)}</td></tr>`;
    });
    return `<table id="calc-compare" style="width:100%;border-collapse:collapse;font-size:0.8rem;margin-top:0.75rem">
        <caption style="text-align:left;font-size:0.8rem;color:var(--grey);padding-bottom:0.25rem">Same room and dates in each chart year (${nights} night${nights === 1 ? '' : 's'})</caption>
        <thead><tr style="text-align:left;color:var(--grey)"><th scope="col">Dates</th><th scope="col">Year</th><th scope="col">Points</th><th scope="col">Change</th><th scope="col">Chart</th></tr></thead>
        <tbody>${rows.join('')}</tbody></table>`;
}
function doCalculate() {
    const resort = document.getElementById('calc-resort').value;
    const roomType = document.getElementById('calc-room').value;
    const checkIn = document.getElementById('calc-checkin').value;
    const checkOut = document.getElementById('calc-checkout').value;
    const out = document.getElementById('calc-result');
    const optionsEl = document.getElementById('best-options');
    const problem = msg => {
        out.innerHTML = `<div style="padding:0.75rem;background:var(--bad-bg);border-radius:8px">❌ ${esc(msg)}</div>`;
        if (optionsEl) optionsEl.innerHTML = '';
    };
    if (!resort || !roomType || !checkIn || !checkOut) { problem('Choose a resort and room type, and enter both dates.'); return; }

    const calc = calculatePointsDetailed(resort, parseLocalDate(checkIn).getFullYear(), roomType, checkIn, checkOut);
    if (calc.reason) { problem(calc.reason); return; }
    const points = calc.points;
    const nights = calc.nights.length;
    // Seasons in the order they are met, one label per run of nights (M12)
    const seasons = calc.nights.map(n => n.season).filter((n, i, a) => i === 0 || n !== a[i - 1]).join(' → ');
    const budgetYear = getUseYearForDate(checkIn);
    const pts = getPointsForYear(budgetYear);

    const ppn = (points / nights).toFixed(1);
    const affordable = points <= pts.remaining;
    out.innerHTML = `<div style="padding:0.75rem;background:${affordable?'var(--ok-bg)':'var(--bad-bg)'};border-radius:8px;border:1px solid ${affordable?'var(--green)':'var(--red)'}">
        <strong>${esc(resort)} — ${esc(formatRoomType(roomType))}</strong><br>
        ${nights} nights | Season: ${esc(seasons)}<br>
        <span id="calc-badges">${[...new Set(calc.nights.map(n => Number(n.date.slice(0, 4))))].map(y => chartBadgeHtml(resort, y)).join(' ')}</span><br>
        <strong style="font-size:1.2rem;color:${affordable?'var(--green)':'var(--red)'}">${points} points</strong> (${ppn} pts/night)<br>
        ${affordable ? `✅ You can afford this (${pts.remaining - points} pts left in ${getUseYearLabel(budgetYear)} after)` : `❌ Over budget by ${points - pts.remaining} pts (${pts.remaining} pts remaining in ${getUseYearLabel(budgetYear)})`}
    </div>${buildYearComparison(resort, roomType, checkIn, checkOut, points)}`;
    renderBestOptions();
}
// F8: best options for the dates in the calculator, narrowed by the size, view and party-size filters.
function renderBestOptions() {
    const optionsEl = document.getElementById('best-options');
    const ci = document.getElementById('calc-checkin'), co = document.getElementById('calc-checkout');
    if (!optionsEl || !ci || !co || !ci.value || !co.value) return;
    const nights = Math.round((parseLocalDate(co.value) - parseLocalDate(ci.value)) / 86400000);
    if (!(nights >= 1)) { optionsEl.innerHTML = ''; return; }
    const remaining = getPointsForYear(getUseYearForDate(ci.value)).remaining;
    const val = id => (document.getElementById(id) || {}).value || '';
    const party = parseInt(val('best-party'), 10);
    const best = findBestOptions(ci.value, co.value, remaining, null, { size: val('best-size'), view: val('best-view'), partySize: party > 0 ? party : 0 });
    const bestHtml = best.slice(0, 10).map((b, i) => {
        const detail = `${b.perNight.toFixed(1)}/night` + (b.perPerson !== undefined ? `, ${b.perPerson.toFixed(1)}/person` : '');
        return `<div style="display:flex;justify-content:space-between;padding:0.4rem 0.75rem;${i%2===0?'background:var(--light);border-radius:4px':''}">
            <span>${esc(b.resort)} — ${esc(formatRoomType(b.roomType))}</span>
            <span><strong>${b.points} pts</strong> (${detail})</span>
        </div>`;
    }).join('');
    optionsEl.innerHTML = best.length > 0 ? bestHtml : '<p class="empty">No options within your remaining points for these dates and filters.</p>';
}
// Calendar export (.ics)
// M15: RFC 5545 text helpers
function icsEscape(v) {
    return String(v === undefined || v === null ? '' : v).replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\r\n|\r|\n/g, '\\n');
}
// Fold a content line to at most 75 octets (UTF-8), continuation lines start with one space.
function icsFold(line) {
    const enc = new TextEncoder();
    const out = [];
    let cur = '', len = 0, limit = 75;
    for (const ch of line) {
        const n = enc.encode(ch).length;
        if (len + n > limit) { out.push(cur); cur = ' '; len = 1; limit = 75; }
        cur += ch; len += n;
    }
    out.push(cur);
    return out.join('\r\n');
}
function icsDate(ds) { return ds.replace(/-/g, '').slice(0, 8); }
function buildIcs(reservations, now) {
    now = now || new Date();
    const stamp = now.toISOString().replace(/[-:]/g, '').replace(/\.\d+Z$/, 'Z');
    const lines = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//DVC Tracker//Reservations//EN', 'CALSCALE:GREGORIAN'];
    reservations.forEach((r, i) => {
        // DTEND is exclusive for all-day events, so the check-out date itself is the right end
        lines.push('BEGIN:VEVENT',
            'UID:' + (String(r.confirmation || ('res-' + (i + 1))).replace(/[^A-Za-z0-9._-]/g, '') || ('res-' + (i + 1))) + '-' + icsDate(r.checkIn) + '@dvc-tracker',
            'DTSTAMP:' + stamp,
            'DTSTART;VALUE=DATE:' + icsDate(r.checkIn),
            'DTEND;VALUE=DATE:' + icsDate(r.checkOut),
            'SUMMARY:' + icsEscape('DVC: ' + r.resort + ' (' + r.points + ' pts)'),
            'DESCRIPTION:' + icsEscape('Room: ' + (r.roomType || 'TBC') + '\nPoints: ' + r.points + '\nConf: ' + (r.confirmation || 'N/A') + (r.notes ? '\n' + r.notes : '')),
            'LOCATION:' + icsEscape(r.resort + ', Walt Disney World'),
            'END:VEVENT');
    });
    lines.push('END:VCALENDAR');
    return lines.map(icsFold).join('\r\n') + '\r\n';
}
function downloadIcs(text, filename) {
    const blob = new Blob([text], { type: 'text/calendar;charset=utf-8' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = filename;
    a.click();
}
function exportCalendar() {
    const reservations = appData.reservations.filter(r => r.status !== 'waitlist' && r.checkIn && r.checkOut);
    if (reservations.length === 0) { alert('No confirmed reservations to export.'); return; }
    downloadIcs(buildIcs(reservations), 'dvc-reservations.ics');
}
// F12: one trip as .ics (same RFC 5545 builder as the full export) and as share text.
function downloadTripIcs(idx) {
    const r = appData.reservations[idx];
    if (!r || !r.checkIn || !r.checkOut) { alert('This trip has no dates to export.'); return; }
    downloadIcs(buildIcs([r]), 'dvc-trip-' + r.checkIn + '.ics');
}
function tripShareText(r) {
    return `🏰 ${r.resort} | ${formatDate(r.checkIn)} → ${formatDate(r.checkOut)} (${r.nights}n)${r.roomType ? ' | ' + r.roomType : ''}`;
}
// Share through the system share sheet when there is one, otherwise copy to the clipboard. The text is captured in a closure, never put in markup.
function shareText(text, title, btn) {
    const say = msg => { if (btn) btn.textContent = msg; };
    if (navigator.share) {
        return navigator.share({ title: title, text: text }).catch(e => { if (e && e.name !== 'AbortError') say('Share failed'); });
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
        return navigator.clipboard.writeText(text).then(() => say('✅'), () => { say('⚠'); prompt('Copy this trip:', text); });
    }
    prompt('Copy this trip:', text);
    return Promise.resolve();
}
function shareTrip(idx, btn) {
    const r = appData.reservations[idx];
    if (!r) return Promise.resolve();
    return shareText(tripShareText(r), 'DVC trip: ' + r.resort, btn);
}
// F5: all-day reminder events on each booking window date, each with a display alarm the day before (works offline in any calendar app).
function buildWindowsIcs(windows, now) {
    now = now || new Date();
    const stamp = now.toISOString().replace(/[-:]/g, '').replace(/\.\d+Z$/, 'Z');
    const lines = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//DVC Tracker//Booking windows//EN', 'CALSCALE:GREGORIAN'];
    windows.forEach(w => {
        const text = 'DVC ' + (w.kind === 'home' ? '11-month home resort' : '7-month any resort') + ' window opens: ' + w.resort + ', check-in ' + w.checkIn;
        lines.push('BEGIN:VEVENT',
            'UID:window-' + w.kind + '-' + icsDate(w.checkIn) + '-' + (String(w.resort).replace(/[^A-Za-z0-9]/g, '') || 'resort') + '@dvc-tracker',
            'DTSTAMP:' + stamp,
            'DTSTART;VALUE=DATE:' + icsDate(w.date),
            'DTEND;VALUE=DATE:' + icsDate(addDaysIso(w.date, 1)),
            'SUMMARY:' + icsEscape(text),
            'DESCRIPTION:' + icsEscape('Booking window for ' + w.resort + ' stay starting ' + w.checkIn + '.'),
            'BEGIN:VALARM', 'ACTION:DISPLAY', 'DESCRIPTION:' + icsEscape(text), 'TRIGGER:-P1D', 'END:VALARM',
            'END:VEVENT');
    });
    lines.push('END:VCALENDAR');
    return lines.map(icsFold).join('\r\n') + '\r\n';
}
function addDaysIso(ds, n) { const d = parseLocalDate(ds); d.setDate(d.getDate() + n); return toISODate(d); }
function exportWindowsIcs() {
    const list = getUpcomingWindows();
    if (list.length === 0) { alert('No booking windows to export.'); return; }
    downloadIcs(buildWindowsIcs(list), 'dvc-booking-windows.ics');
}
// Banking advisor
function getBankingAdvice() {
    const pts = getPointsForYear(currentUseYear);
    const nextPts = getPointsForYear(currentUseYear + 1);
    const reservations = appData.reservations.filter(r => r.useYear === currentUseYear);
    const upcoming = reservations.filter(r => parseLocalDate(r.checkIn) > new Date());
    const unusedAfterBookings = pts.remaining;
    const bankInfo = getBankDeadlineInfo(currentUseYear);
    const daysToBank = daysUntil(bankInfo.date);

    let advice = '';

    // Check for banked-in points that will expire (banked points expire end of use year)
    const bankedInTxns = appData.transactions.filter(t => t.useYear === currentUseYear && t.type === 'banked_in');
    const totalBankedIn = bankedInTxns.reduce((s,t) => s + t.points, 0);
    if (totalBankedIn > 0 && pts.remaining > 0) {
        const uyEnd = getUseYearEnd(currentUseYear);
        const daysToExpiry = Math.ceil((uyEnd - new Date()) / 86400000);
        if (daysToExpiry < 180 && daysToExpiry > 0) {
            advice += `⚠️ ${totalBankedIn} banked-in points expire ${formatDate(getUseYearEnd(currentUseYear))} (${daysToExpiry} days). Use them or lose them! `;
        }
    }

    // Banked-in points cannot be banked again and borrowed points cannot be banked; points already
    // banked out or lent out use up the year's own allocation.
    const bankable = Math.max(0, Math.min(pts.remaining - pts.borrowed, pts.allocated - pts.bankedOut - pts.borrowedOut));
    if (unusedAfterBookings > 100) {
        advice += `💡 You have ${unusedAfterBookings} pts remaining. `;
        if (daysToBank <= 0) {
            advice += `The ${bankInfo.estimated ? 'estimated ' : ''}banking deadline (${formatDate(bankInfo.date)}) has passed, so book another trip or the points are lost at the end of the use year.`;
        } else if (bankable > 0) {
            advice += `Consider booking another trip or banking up to ${bankable} pts to ${getUseYearLabel(currentUseYear + 1)} by ${bankInfo.estimated ? 'about ' : ''}${formatDate(bankInfo.date)} (${bankInfo.estimated ? 'estimated, confirm with Disney' : 'your date'}) (it would then have ${nextPts.totalAvailable + bankable} pts available${nextPts.borrowedOut ? ', after the ' + nextPts.borrowedOut + ' pts lent to this year' : ''}).`;
        } else {
            advice += `None of them can be banked (banked-in and borrowed points cannot be banked again), so book another trip.`;
        }
    } else if (pts.remaining < 0) {
        advice += `⚠️ You're ${Math.abs(pts.remaining)} pts over! Consider borrowing from next year or cancelling a reservation.`;
    } else if (unusedAfterBookings > 0) {
        advice += `✅ ${pts.remaining} pts remaining with ${upcoming.length} upcoming trip${upcoming.length !== 1 ? 's' : ''}. Looking good!`;
    } else {
        advice += `✅ Points fully allocated. All booked up!`;
    }
    return advice;
}

// Share link generator
function generateShareLink() {
    const upcoming = appData.reservations.filter(r => parseLocalDate(r.checkIn) > new Date() && r.status !== 'waitlist').sort(byCheckIn);
    if (upcoming.length === 0) { 
        document.getElementById('share-link-output').innerHTML = '<span style="color:var(--grey)">No upcoming trips to share.</span>';
        return;
    }
    const allText = upcoming.map(r => `🏰 ${r.resort} | ${formatDate(r.checkIn)} → ${formatDate(r.checkOut)} (${r.nights}n)`).join('\n');

    const output = document.getElementById('share-link-output');
    output.innerHTML = `<div style="background:var(--light);padding:0.75rem;border-radius:6px;border:1px solid var(--border)">
        <strong>Share this with family:</strong><br><br>
        <div style="white-space:pre-line;margin-bottom:0.5rem">${esc(allText)}</div>
        <button class="btn btn-small" id="share-copy">📋 Share or copy</button>
    </div>`;
    const btn = document.getElementById('share-copy');
    btn.addEventListener('click', () => {
        if (navigator.share) { shareText(allText, 'DVC trips', btn); return; }
        navigator.clipboard.writeText(allText).then(() => { btn.textContent = '✅ Copied'; }, () => { btn.textContent = 'Copy failed: select the text above'; });
    });
}

// ============ INIT ============
render();
