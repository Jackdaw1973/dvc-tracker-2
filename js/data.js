// ============ DATA MODEL ============
const STORAGE_KEY = 'dvc-tracker-data-v2';   // key unchanged so existing installs keep their data
const SCHEMA_VERSION = 6;                    // absent in stored data = 1
const LOCALE = 'en-GB';                      // L11: one place to change date formatting
const dataNotices = [];                      // shown as a banner by render()
// M4: escape user text before it goes into innerHTML or an attribute.
function esc(v) {
    return String(v === undefined || v === null ? '' : v).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}
const byCheckIn = (a, b) => parseLocalDate(a.checkIn) - parseLocalDate(b.checkIn);
function addNotice(msg) { if (!dataNotices.includes(msg)) dataNotices.push(msg); }
// ===== PERSONAL SEED DATA (M16) =====================================================
// The owner's own memberships, reservations and transactions. Used only on a first
// load with nothing stored. Remove or replace with an empty template before publishing.
const DEFAULT_DATA = {
    memberships: [
        {
            id: '250570117942',
            label: 'Primary',
            contracts: [
                { id: '17584.0', resort: 'Old Key West', points: 280, color: '#4a90d9' },
                { id: '17584.2', resort: 'Boardwalk', points: 62, color: '#7c3aed' },
                { id: '17584.3', resort: 'Saratoga Springs', points: 115, color: '#10b981' },
            ]
        },
        {
            id: '457600152940',
            label: 'Secondary',
            contracts: [
                { id: '51572.0', resort: 'Old Key West', points: 249, color: '#f59e0b' },
            ]
        },
    ],
    useYearStart: { month: 9, day: 1 },
    reservations: [
        { resort: 'Old Key West', checkIn: '2025-10-05', checkOut: '2025-10-18', nights: 13, points: 181, roomType: 'Deluxe Studio', confirmation: '154316628779', status: 'confirmed', notes: '', useYear: 2025, contractId: '17584.0', membershipId: '250570117942' },
        { resort: 'Saratoga Springs', checkIn: '2026-04-25', checkOut: '2026-05-09', nights: 14, points: 198, roomType: 'Deluxe Studio', confirmation: '155154930920', status: 'confirmed', notes: 'Modified — drew from SSR + BWV', useYear: 2025, contractId: '17584.3', membershipId: '250570117942' },
        { resort: 'Old Key West', checkIn: '2026-08-15', checkOut: '2026-08-29', nights: 14, points: 174, roomType: 'Deluxe Studio', confirmation: '619154127090', status: 'confirmed', notes: 'Room 1', useYear: 2025, contractId: '51572.0', membershipId: '457600152940' },
        { resort: 'Old Key West', checkIn: '2026-08-15', checkOut: '2026-08-29', nights: 14, points: 143, roomType: 'Deluxe Studio', confirmation: '613847554526', status: 'confirmed', notes: 'Room 2 (partial — 143 from 51572)', useYear: 2025, contractId: '51572.0', membershipId: '457600152940' },
        { resort: 'Old Key West', checkIn: '2026-08-16', checkOut: '2026-08-30', nights: 14, points: 174, roomType: 'Deluxe Studio', confirmation: '614691996295', status: 'confirmed', notes: 'Room 3', useYear: 2025, contractId: '17584.0', membershipId: '250570117942' },
        { resort: 'Old Key West', checkIn: '2026-08-16', checkOut: '2026-08-30', nights: 14, points: 174, roomType: 'Deluxe Studio', confirmation: '618633630170', status: 'confirmed', notes: 'Room 4', useYear: 2025, contractId: '17584.0', membershipId: '250570117942' },
        { resort: 'Animal Kingdom Kidani Village', checkIn: '2027-02-06', checkOut: '2027-02-20', nights: 14, points: 231, roomType: 'Deluxe Studio Savanna View', confirmation: '614698890991', status: 'confirmed', notes: 'Drew from SSR (114) + BWV (62 + 62 borrowed) + modifications', useYear: 2026, contractId: '17584.3', membershipId: '250570117942' },
        { resort: 'Old Key West', checkIn: '2027-05-07', checkOut: '2027-05-15', nights: 8, points: 92, roomType: 'Deluxe Studio', confirmation: '610071725692', status: 'confirmed', notes: 'Room 1', useYear: 2026, contractId: '17584.0', membershipId: '250570117942' },
        { resort: 'Old Key West', checkIn: '2027-05-07', checkOut: '2027-05-15', nights: 8, points: 92, roomType: 'Deluxe Studio', confirmation: '614601068958', status: 'confirmed', notes: 'Room 2', useYear: 2026, contractId: '17584.0', membershipId: '250570117942' },
    ],
    transactions: [
        // UY2025 transactions
        { type: 'banked_in', points: 181, note: 'Banked from UY2024 (OKW 17584.0)', useYear: 2025, contractId: '17584.0' },
        { type: 'banked_in', points: 99, note: 'Banked from UY2024 (OKW 17584.0)', useYear: 2025, contractId: '17584.0' },
        { type: 'banked_in', points: 20, note: 'Banked from UY2024 (BWV)', useYear: 2025, contractId: '17584.2' },
        { type: 'banked_in', points: 115, note: 'Banked from UY2024 (SSR)', useYear: 2025, contractId: '17584.3' },
        { type: 'banked_in', points: 249, note: 'Banked from UY2024 (51572)', useYear: 2025, contractId: '51572.0' },
        { type: 'banked_out', points: 114, note: 'Banked to UY2026 (SSR)', useYear: 2025, contractId: '17584.3' },
        { type: 'banked_out', points: 181, note: 'Banked to UY2026 (51572)', useYear: 2025, contractId: '51572.0' },
        // UY2026 transactions
        { type: 'banked_in', points: 114, note: 'Banked from UY2025 (SSR)', useYear: 2026, contractId: '17584.3' },
        { type: 'banked_in', points: 181, note: 'Banked from UY2025 (51572)', useYear: 2026, contractId: '51572.0' },
        { type: 'borrowed', points: 62, note: 'Borrowed from UY2027 (BWV)', useYear: 2026, contractId: '17584.2' },
        { type: 'transfer_in', points: 430, note: 'Transferred from 51572 → 250570117942', useYear: 2026, contractId: '17584.0' },
        { type: 'transfer_out', points: 430, note: 'Transferred to 250570117942', useYear: 2026, contractId: '51572.0' },
    ],
};
// ===== END PERSONAL SEED DATA =======================================================
function getAllContracts(data) {
    const d = data || appData;
    return (d.memberships || []).flatMap(m => m.contracts || []);
}
function cloneData(d) { return JSON.parse(JSON.stringify(d)); }
function nextLinkId(txns) {
    let max = 0;
    txns.forEach(t => { const m = /^lnk-(\d+)$/.exec(t.linkId || ''); if (m) max = Math.max(max, parseInt(m[1], 10)); });
    return 'lnk-' + (max + 1);
}
// Give a record its contract (and membership) when the resort has exactly one contract.
function assignRecordContracts(d) {
    const all = getAllContracts(d);
    const membershipOf = id => (d.memberships || []).find(m => (m.contracts || []).some(c => c.id === id));
    (d.reservations || []).forEach(r => {
        if (!r.contractId) {
            const match = all.filter(c => c.resort === r.resort);
            if (match.length === 1) r.contractId = match[0].id;
        }
        if (r.contractId && !r.membershipId) { const m = membershipOf(r.contractId); if (m) r.membershipId = m.id; }
    });
    (d.transactions || []).forEach(t => {
        if (t.contractId && !t.membershipId) { const m = membershipOf(t.contractId); if (m) t.membershipId = m.id; }
    });
}
// v1 -> v2: H4 legacy contracts-only data, H5 single contract list, H6 contract links, L6 journal ids
function migrateToV2(d) {
    if (!Array.isArray(d.reservations)) d.reservations = [];
    if (!Array.isArray(d.transactions)) d.transactions = [];
    const legacy = Array.isArray(d.contracts) ? d.contracts : [];
    if (!Array.isArray(d.memberships) || d.memberships.length === 0) {
        d.memberships = legacy.length ? [{
            id: 'legacy', label: 'Imported',
            contracts: legacy.map((c, i) => Object.assign({}, c, { id: c.id || 'legacy-' + (i + 1) }))
        }] : [];
    } else if (legacy.length) {
        // Fold contracts that only exist in the old list into Primary so no points are lost.
        const have = {}, want = {}, color = {};
        getAllContracts(d).forEach(c => { have[c.resort] = (have[c.resort] || 0) + c.points; });
        legacy.forEach(c => { want[c.resort] = (want[c.resort] || 0) + c.points; if (!color[c.resort]) color[c.resort] = c.color; });
        const primary = d.memberships.find(m => m.label === 'Primary') || d.memberships[0];
        if (!Array.isArray(primary.contracts)) primary.contracts = [];
        const ids = new Set(getAllContracts(d).map(c => c.id));
        let n = 1;
        Object.keys(want).forEach(resort => {
            const extra = want[resort] - (have[resort] || 0);
            if (extra > 0) {
                while (ids.has('legacy-' + n)) n++;
                ids.add('legacy-' + n);
                primary.contracts.push({ id: 'legacy-' + n, resort, points: extra, color: color[resort] });
            }
        });
    }
    delete d.contracts;
    assignRecordContracts(d);
    if (Array.isArray(d.journal)) {
        const ids = new Set(d.journal.map(j => j.id).filter(Boolean));
        let n = 1;
        d.journal.forEach(j => {
            if (!j.id) { while (ids.has('j-' + n)) n++; j.id = 'j-' + n; ids.add(j.id); }
        });
    }
    d.schemaVersion = 2;
}
// v2 -> v3: H8 borrowed_out pairing and bank links, L10 waitlist into reservations
function migrateToV3(d) {
    const tx = d.transactions;
    tx.slice().forEach(t => {
        if (t.type !== 'borrowed' || t.linkId) return;
        const m = /from UY(\d{4})/.exec(t.note || '');
        const lendYear = m ? parseInt(m[1], 10) : t.useYear + 1;
        const linkId = nextLinkId(tx);
        t.linkId = linkId;
        const out = { type: 'borrowed_out', points: t.points, note: 'Lent to UY' + t.useYear + ' (' + (t.note || 'borrowed') + ')', useYear: lendYear, linkId };
        if (t.contractId) out.contractId = t.contractId;
        if (t.membershipId) out.membershipId = t.membershipId;
        tx.push(out);
    });
    tx.filter(o => o.type === 'banked_out' && !o.linkId).forEach(o => {
        const i = tx.find(x => x.type === 'banked_in' && !x.linkId && x.contractId === o.contractId && x.points === o.points && x.useYear === o.useYear + 1);
        if (!i) return;
        const linkId = nextLinkId(tx);
        o.linkId = linkId; i.linkId = linkId;
    });
    if (Array.isArray(d.waitlist)) {
        d.waitlist.forEach(w => {
            const r = Object.assign({}, w, { status: 'waitlist' });
            if (!r.useYear && r.checkIn) r.useYear = useYearFromDate(r.checkIn, 9);
            if (!r.nights && r.checkIn && r.checkOut) r.nights = Math.round((parseLocalDate(r.checkOut) - parseLocalDate(r.checkIn)) / 86400000);
            d.reservations.push(r);
        });
    }
    delete d.waitlist;
    assignRecordContracts(d);
    d.schemaVersion = 3;
}
// v3 -> v4: F4 per-contract use-year month (1-12). Existing contracts get September (v5 -> v6 records it as confirmed).
function migrateToV4(d) {
    (d.memberships || []).forEach(m => (m.contracts || []).forEach(c => {
        const month = Number(c.useYearMonth);
        if (!Number.isInteger(month) || month < 1 || month > 12) c.useYearMonth = 9;
    }));
    d.schemaVersion = 4;
}
// v4 -> v5: F5/F9 settings. Starts empty: no reminder state and no cash rates or dues (the user enters them).
function migrateToV5(d) {
    if (!d.settings || typeof d.settings !== 'object' || Array.isArray(d.settings)) d.settings = {};
    if (!d.settings.reminders || typeof d.settings.reminders !== 'object') d.settings.reminders = {};
    if (!d.settings.cash || typeof d.settings.cash !== 'object') d.settings.cash = {};
    if (!d.settings.cash.perPointByYear || typeof d.settings.cash.perPointByYear !== 'object') d.settings.cash.perPointByYear = {};
    if (!d.settings.cash.duesByContractYear || typeof d.settings.cash.duesByContractYear !== 'object') d.settings.cash.duesByContractYear = {};
    d.schemaVersion = 5;
}
// v5 -> v6: the user confirmed that every contract's use year is September, so the "assumed" flag is dropped and the month is set to 9.
function migrateToV6(d) {
    (d.memberships || []).forEach(m => (m.contracts || []).forEach(c => {
        c.useYearMonth = 9;
        delete c.useYearAssumed;
    }));
    d.schemaVersion = 6;
}
// Returns a migrated copy. Idempotent. Never throws: on failure the input is returned unchanged.
function migrateData(input) {
    if (!input || typeof input !== 'object') return input;
    try {
        const d = cloneData(input);
        let v = Number(d.schemaVersion) || 1;
        if (v < 2) { migrateToV2(d); v = 2; }
        if (v < 3) { migrateToV3(d); v = 3; }
        if (v < 4) { migrateToV4(d); v = 4; }
        if (v < 5) { migrateToV5(d); v = 5; }
        if (v < 6) { migrateToV6(d); v = 6; }
        return d;
    } catch (e) {
        console.warn('migrateData failed, data left unchanged', e);
        addNotice('Your saved data could not be upgraded and was left unchanged. A backup copy was kept.');
        return input;
    }
}
function isUsableData(p) {
    return !!p && typeof p === 'object' && !Array.isArray(p) &&
        ((Array.isArray(p.memberships) && p.memberships.length > 0) || (Array.isArray(p.contracts) && p.contracts.length > 0));
}
// Keep the newest 3 copies of stored data taken before a migration or import.
function snapshotRaw(raw) {
    try {
        const newKey = 'dvc-tracker-backup-' + new Date().toISOString();
        localStorage.setItem(newKey, raw);
        const keys = [];
        for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (k && k.indexOf('dvc-tracker-backup-') === 0) keys.push(k); }
        keys.sort();
        while (keys.length > 3) localStorage.removeItem(keys.shift());
        return newKey;
    } catch (e) { /* quota or private mode: carry on without a snapshot */ }
    return null;
}
function loadData() {
    let raw = null;
    try { raw = localStorage.getItem(STORAGE_KEY); }
    catch (e) { addNotice('Browser storage is unavailable, so changes will not be saved.'); }
    if (raw) {
        let parsed = null;
        try { parsed = JSON.parse(raw); } catch (e) { /* handled below */ }
        if (isUsableData(parsed)) {
            const needsMigration = (Number(parsed.schemaVersion) || 1) < SCHEMA_VERSION;
            if (needsMigration) snapshotRaw(raw);
            const migrated = migrateData(parsed);
            if (needsMigration) saveData(migrated);
            return migrated;
        }
        try { localStorage.setItem('dvc-tracker-corrupt-' + new Date().toISOString(), raw); } catch (e) { /* ignore */ }
        addNotice('Your saved data could not be read. It was kept under a dvc-tracker-corrupt key and the starting data was loaded.');
    }
    // First load, or stored data unusable: start from the personal seed
    const data = migrateData(DEFAULT_DATA);
    saveData(data);
    return data;
}
function saveData(d) {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(d)); return true; }
    catch (e) {
        addNotice('Could not save to browser storage (full or blocked). Export a backup to keep your changes.');
        return false;
    }
}
function renderNotices() {
    return dataNotices.map(n => `<div style="background:var(--orange);color:#fff;padding:0.5rem 0.75rem;border-radius:8px;margin-bottom:0.5rem;font-size:0.8rem">${esc(n)}</div>`).join('');
}
let appData = loadData();
let currentUseYear = getCurrentUseYear();
let darkMode = localStorage.getItem('dvc-dark') === 'true';
if (darkMode) document.documentElement.setAttribute('data-theme', 'dark');

// F4: each contract has its own use-year start month (1-12, default 9). Without a contract the first contract's month is used.
function getContractForUseYear(contractOrId) {
    if (contractOrId && typeof contractOrId === 'object') return contractOrId;
    const all = getAllContracts();
    return (contractOrId && all.find(c => c.id === contractOrId)) || all[0] || null;
}
function getUseYearMonth(contractOrId) {
    const c = getContractForUseYear(contractOrId);
    const m = c ? Number(c.useYearMonth) : NaN;
    return Number.isInteger(m) && m >= 1 && m <= 12 ? m : 9;
}
function useYearFromDate(dateStr, month) {
    const d = parseLocalDate(dateStr);
    return d.getMonth() + 1 >= month ? d.getFullYear() : d.getFullYear() - 1;
}
function getCurrentUseYear(contractOrId) {
    const now = new Date();
    return now.getMonth() + 1 >= getUseYearMonth(contractOrId) ? now.getFullYear() : now.getFullYear() - 1;
}
function getUseYearLabel(uy) { return `${uy}/${(uy+1).toString().slice(-2)}`; }
function getTotalPoints() {
    return getAllContracts().reduce((s, c) => s + c.points, 0);
}

function getUseYearForDate(dateStr, contractOrId) {
    return useYearFromDate(dateStr, getUseYearMonth(contractOrId));
}

function getPointsForYear(uy) {
    const allocated = getTotalPoints();
    const txns = appData.transactions.filter(t => t.useYear === uy);
    let bankedIn = 0, bankedOut = 0, borrowed = 0, borrowedOut = 0, transferIn = 0, transferOut = 0;
    txns.forEach(t => {
        if (t.type === 'banked_in') bankedIn += t.points;
        if (t.type === 'banked_out') bankedOut += t.points;
        if (t.type === 'borrowed') borrowed += t.points;
        if (t.type === 'borrowed_out') borrowedOut += t.points;
        if (t.type === 'transfer_in') transferIn += t.points;
        if (t.type === 'transfer_out') transferOut += t.points;
    });
    const totalAvailable = allocated + bankedIn + borrowed - borrowedOut + transferIn - bankedOut - transferOut;
    const used = appData.reservations.filter(r => r.useYear === uy && r.status !== 'waitlist').reduce((s, r) => s + r.points, 0);
    return { allocated, bankedIn, bankedOut, borrowed, borrowedOut, transferIn, transferOut, totalAvailable, used, remaining: totalAvailable - used };
}

// Per-contract breakdown for the detail view
function getContractPointsForYear(contractId, uy) {
    const contract = getAllContracts().find(c => c.id === contractId);
    if (!contract) return null;

    const allocated = contract.points;
    const txns = appData.transactions.filter(t => t.useYear === uy && t.contractId === contractId);
    let bankedIn = 0, bankedOut = 0, borrowed = 0, borrowedOut = 0, transferIn = 0, transferOut = 0;
    txns.forEach(t => {
        if (t.type === 'banked_in') bankedIn += t.points;
        if (t.type === 'banked_out') bankedOut += t.points;
        if (t.type === 'borrowed') borrowed += t.points;
        if (t.type === 'borrowed_out') borrowedOut += t.points;
        if (t.type === 'transfer_in') transferIn += t.points;
        if (t.type === 'transfer_out') transferOut += t.points;
    });
    const totalAvailable = allocated + bankedIn + borrowed - borrowedOut + transferIn - bankedOut - transferOut;
    const used = appData.reservations.filter(r => r.useYear === uy && r.contractId === contractId && r.status !== 'waitlist').reduce((s, r) => s + r.points, 0);
    return { contractId, resort: contract.resort, allocated, bankedIn, bankedOut, borrowed, borrowedOut, transferIn, transferOut, totalAvailable, used, remaining: totalAvailable - used };
}

function fmtSigned(n) { return (n >= 0 ? '+' : '') + n; }
function getUseYearRangeText() {
    const months = [...new Set(getAllContracts().map(c => getUseYearMonth(c)))];
    if (months.length > 1) return 'use year varies by contract';
    const m = getUseYearMonth();
    const name = i => new Date(2003, i, 1).toLocaleString('en-GB', { month: 'short' });
    return `${name(m - 1)} 1 – ${name((m + 10) % 12)} ${new Date(2003, m - 1, 0).getDate()}`;
}
// Last day of use year uy for a contract (31 Aug of uy+1 for a September use year).
function getUseYearEnd(uy, contractOrId) {
    return new Date(uy + 1, getUseYearMonth(contractOrId) - 1, 0);
}
// F4: banking deadline. Default estimate: last day of the 8th month of the use year (30 April for a September use year).
// A contract's optional bankDeadline (YYYY-MM-DD) replaces the estimate: its month and day are applied to the estimate's year.
// With no contract given, the earliest deadline across all contracts is used.
function getBankDeadlineInfo(uy, contractOrId) {
    const one = c => {
        const m = getUseYearMonth(c);
        const est = new Date(uy, m + 7, 0);
        const user = c && typeof c === 'object' && /^\d{4}-\d{2}-\d{2}$/.test(c.bankDeadline || '') ? parseLocalDate(c.bankDeadline) : null;
        if (user && !isNaN(user)) return { date: new Date(est.getFullYear(), user.getMonth(), user.getDate()), estimated: false };
        return { date: est, estimated: true };
    };
    if (contractOrId) return one(getContractForUseYear(contractOrId));
    const infos = getAllContracts().map(one);
    if (infos.length === 0) return one(null);
    return infos.reduce((a, b) => (b.date < a.date ? b : a));
}
function getBankDeadline(uy, contractOrId) {
    return getBankDeadlineInfo(uy, contractOrId).date;
}
// L4: the use years the app has something for: chart years (a chart year covers use years Y-1 and Y) and years with records.
function getYearBounds() {
    const chartYears = [];
    Object.keys(POINT_CHARTS).forEach(r => Object.keys(POINT_CHARTS[r]).forEach(y => chartYears.push(Number(y))));
    const dataYears = [currentUseYear, getCurrentUseYear()]
        .concat(appData.reservations.map(r => r.useYear), appData.transactions.map(t => t.useYear)).filter(Number.isFinite);
    return { lo: Math.min.apply(null, dataYears.concat(Math.min.apply(null, chartYears) - 1)), hi: Math.max.apply(null, dataYears.concat(Math.max.apply(null, chartYears))) };
}

function formatDate(ds) {
    if (!ds) return '';
    const d = parseLocalDate(ds);
    return d.toLocaleDateString(LOCALE, { day: 'numeric', month: 'short', year: 'numeric' });
}
function daysUntil(dateStr) {
    return Math.ceil((parseLocalDate(dateStr) - new Date()) / 86400000);
}
// F5/F9: settings live in appData.settings (added by migrateToV5). Created on demand if an object lacks it.
function getSettings() {
    if (!appData.settings) migrateToV5(appData);
    return appData.settings;
}
// F5: add a number of months to a YYYY-MM-DD date, clamping to the last day of a shorter month (31 Jan - 11 months stays valid).
function addMonthsClamped(dateStr, months) {
    const d = parseLocalDate(dateStr);
    const total = d.getFullYear() * 12 + d.getMonth() + months;
    const y = Math.floor(total / 12), m = total % 12;
    const last = new Date(y, m + 1, 0).getDate();
    return toISODate(new Date(y, m, Math.min(d.getDate(), last)));
}
// F5: booking windows for a stay. Home resort (a resort you own a contract at) opens 11 months before check-in, any resort 7 months before.
function getBookingWindows(checkIn, resort) {
    return {
        home: addMonthsClamped(checkIn, -11),
        any: addMonthsClamped(checkIn, -7),
        isHome: getAllContracts().some(c => c.resort === resort)
    };
}
// F5: windows still to open (or open today) for reservations and waitlist trips, soonest first.
function getUpcomingWindows(today) {
    const todayStr = toISODate(today || new Date());
    const out = [];
    appData.reservations.forEach((r, idx) => {
        if (!r.checkIn || r.checkIn <= todayStr) return;
        const w = getBookingWindows(r.checkIn, r.resort);
        const add = (kind, date, label) => { if (date >= todayStr) out.push({ idx, kind, date, label, resort: r.resort, checkIn: r.checkIn, status: r.status, days: Math.round((parseLocalDate(date) - parseLocalDate(todayStr)) / 86400000) }); };
        if (w.isHome) add('home', w.home, '11-month home resort window');
        add('any', w.any, '7-month any resort window');
    });
    return out.sort((a, b) => a.date < b.date ? -1 : a.date > b.date ? 1 : a.idx - b.idx);
}
function windowLine(r) {
    if (!r.checkIn || r.checkIn <= toISODate(new Date())) return '';
    const w = getBookingWindows(r.checkIn, r.resort);
    return `<div class="res-conf" data-windows="${esc(r.checkIn)}">📅 Booking windows: ${w.isHome ? `11 months (home resort) ${formatDate(w.home)} | ` : ''}7 months (any resort) ${formatDate(w.any)}</div>`;
}
function windowsBannerHtml() {
    const soon = getUpcomingWindows().filter(w => w.days <= 14);
    if (soon.length === 0) return '';
    return soon.map(w => `<div class="deadline-banner ${w.days <= 3 ? 'urgent' : ''}" data-window-banner><span class="deadline-icon">🔔</span><div class="deadline-text"><strong>${w.days === 0 ? 'Window opens today' : 'Window opens in ' + w.days + ' day' + (w.days === 1 ? '' : 's')}:</strong> ${esc(w.label)} for ${esc(w.resort)} (check-in ${formatDate(w.checkIn)}) on ${formatDate(w.date)}.</div></div>`).join('');
}
function upcomingWindowsHtml() {
    const list = getUpcomingWindows();
    const perm = typeof Notification !== 'undefined' ? Notification.permission : 'unsupported';
    return `<div class="section" id="upcoming-windows">
        <div class="section-header"><h2>🔔 Upcoming windows</h2>
            <div class="btn-group">
                ${list.length ? '<button class="btn btn-secondary btn-small" onclick="exportWindowsIcs()">📅 Reminders (.ics)</button>' : ''}
                ${perm === 'default' ? '<button class="btn btn-secondary btn-small" onclick="enableNotifications()">Notify me while the app is open</button>' : ''}
            </div></div>
        ${list.length === 0 ? '<p class="empty">No booking windows still to open for your reservations or waitlist trips.</p>' : list.map(w => `<div class="res-conf" style="margin:0.3rem 0"><strong>${formatDate(w.date)}</strong> (${w.days === 0 ? 'today' : 'in ' + w.days + ' days'}): ${esc(w.label)} for ${esc(w.resort)}, check-in ${formatDate(w.checkIn)}${w.status === 'waitlist' ? ' (waitlist)' : ''}</div>`).join('')}
        <div style="font-size:0.75rem;color:var(--grey);margin-top:0.5rem">Reminders only show while the app is open. Background alerts need a server, so use the .ics file to get a calendar alert the day before each window.${perm === 'granted' ? ' Notifications are on.' : perm === 'denied' ? ' Notifications are blocked in this browser.' : ''}</div>
    </div>`;
}
// F9: cash figures. Everything comes from appData.settings.cash, which the user fills in. There are no default rates.
function cashNum(v) { const n = parseFloat(v); return isFinite(n) && n >= 0 ? n : null; }
function getCashRate(uy) { return cashNum(getSettings().cash.perPointByYear[String(uy)]); }
function getDues(contractId, uy) { return cashNum(getSettings().cash.duesByContractYear[contractId + '|' + uy]); }
function fmtMoney(n) { return '$' + n.toLocaleString(LOCALE, { minimumFractionDigits: 2, maximumFractionDigits: 2 }); }
function hasCashSettings() {
    const c = getSettings().cash;
    return Object.keys(c.perPointByYear).some(k => cashNum(c.perPointByYear[k]) !== null) || Object.keys(c.duesByContractYear).some(k => cashNum(c.duesByContractYear[k]) !== null);
}
// One use year: points used, their cash equivalent at the entered rate, dues entered for that year, and dues per point used.
function getYearCash(uy) {
    const used = getPointsForYear(uy).used;
    const rate = getCashRate(uy);
    const contracts = getAllContracts();
    const dueList = contracts.map(c => getDues(c.id, uy)).filter(v => v !== null);
    const dues = dueList.length ? dueList.reduce((a, b) => a + b, 0) : null;
    return { uy, used, rate, cashValue: rate !== null ? used * rate : null, dues, duesMissing: contracts.length - dueList.length, perPointUsed: dues !== null && used > 0 ? dues / used : null };
}
function saveCashSettings() {
    const c = getSettings().cash;
    const rate = document.getElementById('cash-rate').value.trim();
    if (rate === '') delete c.perPointByYear[String(currentUseYear)];
    else if (cashNum(rate) === null) { showCashError('Cash rate must be a number of 0 or more.'); return; }
    else c.perPointByYear[String(currentUseYear)] = cashNum(rate);
    let bad = false;
    getAllContracts().forEach((ct, i) => {
        const v = document.getElementById('cash-dues-' + i).value.trim();
        const key = ct.id + '|' + currentUseYear;
        if (v === '') delete c.duesByContractYear[key];
        else if (cashNum(v) === null) bad = true;
        else c.duesByContractYear[key] = cashNum(v);
    });
    if (bad) { showCashError('Dues must be numbers of 0 or more.'); return; }
    saveData(appData); render();
}
function showCashError(msg) { const el = document.getElementById('cash-error'); if (el) el.textContent = msg; }
function buildCashHtml() {
    const uy = currentUseYear, c = getSettings().cash;
    const contracts = getAllContracts();
    const rate = getCashRate(uy);
    const form = `<details ${hasCashSettings() ? '' : 'open'} style="margin-top:0.75rem"><summary style="cursor:pointer;font-size:0.85rem;font-weight:600">Your rates for ${getUseYearLabel(uy)}</summary>
        <div class="form-group"><label for="cash-rate">Cash value per point (US$)</label><input id="cash-rate" type="number" min="0" step="0.01" value="${rate !== null ? rate : ''}"/></div>
        ${contracts.map((ct, i) => `<div class="form-group"><label for="cash-dues-${i}">Annual dues, contract ${esc(ct.id)} (${esc(ct.resort)}) (US$)</label><input id="cash-dues-${i}" type="number" min="0" step="0.01" value="${getDues(ct.id, uy) !== null ? getDues(ct.id, uy) : ''}"/></div>`).join('')}
        <div id="cash-error" style="color:var(--red);font-size:0.8rem"></div>
        <button class="btn btn-primary btn-small" onclick="saveCashSettings()">Save my rates</button></details>`;
    if (!hasCashSettings()) {
        return `<div id="cash-view" style="margin-top:1rem"><div class="empty" id="cash-empty">Enter your rates to see points against cash. The app does not know your dues or what a point is worth to you, so nothing is pre-filled.</div>${form}</div>`;
    }
    const y = getYearCash(uy);
    const yearsSet = new Set([uy]);
    appData.reservations.forEach(r => { if (Number.isFinite(r.useYear)) yearsSet.add(r.useYear); });
    Object.keys(c.perPointByYear).forEach(k => yearsSet.add(Number(k)));
    Object.keys(c.duesByContractYear).forEach(k => yearsSet.add(Number(k.split('|')[1])));
    const years = [...yearsSet].filter(Number.isFinite).sort();
    const stays = appData.reservations.filter(r => r.useYear === uy && r.status !== 'waitlist').sort(byCheckIn);
    const dash = '<span style="color:var(--grey)">enter your rates</span>';
    return `<div id="cash-view" style="margin-top:1rem">
        <div style="font-size:0.75rem;color:var(--grey);margin-bottom:0.4rem">Your figures: nothing here comes from Disney or a market price.</div>
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:1rem">
            <div style="padding:0.75rem;background:var(--light);border-radius:10px"><div style="font-size:0.75rem;color:var(--grey);text-transform:uppercase">Cash value of points used, ${getUseYearLabel(uy)}</div><div style="font-size:1.3rem;font-weight:800" id="cash-value">${y.cashValue !== null ? fmtMoney(y.cashValue) : dash}</div><div style="font-size:0.75rem;color:var(--grey)">${y.used} pts${y.rate !== null ? ' at ' + fmtMoney(y.rate) + ' per point' : ''}</div></div>
            <div style="padding:0.75rem;background:var(--light);border-radius:10px"><div style="font-size:0.75rem;color:var(--grey);text-transform:uppercase">Dues, ${getUseYearLabel(uy)}</div><div style="font-size:1.3rem;font-weight:800" id="cash-dues">${y.dues !== null ? fmtMoney(y.dues) : dash}</div><div style="font-size:0.75rem;color:var(--grey)">${y.dues !== null && y.duesMissing ? y.duesMissing + ' contract(s) have no dues entered' : ''}</div></div>
            <div style="padding:0.75rem;background:var(--light);border-radius:10px"><div style="font-size:0.75rem;color:var(--grey);text-transform:uppercase">Dues per point used</div><div style="font-size:1.3rem;font-weight:800" id="cash-perpoint">${y.perPointUsed !== null ? fmtMoney(y.perPointUsed) : dash}</div><div style="font-size:0.75rem;color:var(--grey)">${y.perPointUsed !== null && y.rate !== null ? (y.perPointUsed <= y.rate ? 'below' : 'above') + ' your ' + fmtMoney(y.rate) + ' value per point' : ''}</div></div>
        </div>
        ${stays.length ? `<table style="width:100%;font-size:0.8rem;margin-top:0.75rem"><thead><tr><th align="left">Stay</th><th align="right">Points</th><th align="right">Cash value</th></tr></thead><tbody>${stays.map(r => `<tr><td>${esc(r.resort)} ${formatDate(r.checkIn)}</td><td align="right">${r.points}</td><td align="right">${rate !== null ? fmtMoney(r.points * rate) : '-'}</td></tr>`).join('')}</tbody></table>` : ''}
        <table id="cash-years" style="width:100%;font-size:0.8rem;margin-top:0.75rem"><thead><tr><th align="left">Use year</th><th align="right">Points used</th><th align="right">Cash value</th><th align="right">Dues</th><th align="right">Dues per point</th></tr></thead><tbody>${years.map(yr => { const z = getYearCash(yr); return `<tr><td>${getUseYearLabel(yr)}</td><td align="right">${z.used}</td><td align="right">${z.cashValue !== null ? fmtMoney(z.cashValue) : '-'}</td><td align="right">${z.dues !== null ? fmtMoney(z.dues) : '-'}</td><td align="right">${z.perPointUsed !== null ? fmtMoney(z.perPointUsed) : '-'}</td></tr>`; }).join('')}</tbody></table>
        ${form}</div>`;
}
// Browser notification, only while the app is open. Each window is announced once (remembered in settings.reminders.notified).
function notifyDueWindows() {
    if (typeof Notification === 'undefined' || Notification.permission !== 'granted') return;
    const rem = getSettings().reminders;
    if (!rem.notify) return;
    rem.notified = rem.notified || {};
    let changed = false;
    getUpcomingWindows().filter(w => w.days <= 14).forEach(w => {
        const key = w.kind + '|' + w.checkIn + '|' + w.resort;
        if (rem.notified[key]) return;
        rem.notified[key] = true; changed = true;
        try { new Notification('DVC booking window', { body: w.label + ' for ' + w.resort + ' opens ' + formatDate(w.date) }); } catch (e) { /* ignore */ }
    });
    if (changed) saveData(appData);
}
function enableNotifications() {
    if (typeof Notification === 'undefined') { addNotice('This browser does not support notifications.'); render(); return; }
    Notification.requestPermission().then(p => {
        if (p === 'granted') { getSettings().reminders.notify = true; saveData(appData); notifyDueWindows(); }
        render();
    });
}
