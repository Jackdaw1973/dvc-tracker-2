// ============ MODALS ============
function showModal(type, editIdx = null) {
    let html = '';
    if (type === 'reservation') {
        const r = editIdx !== null ? appData.reservations[editIdx] : {};
        const modalResorts = [...new Set(getAllContracts().map(c => c.resort).concat(typeof getResortNames === 'function' ? getResortNames() : []))];
        // F2: new reservations price from the chart; records saved before F2 (no pointsSource) open in manual mode
        const manualMode = editIdx !== null && r.pointsSource !== 'chart';
        html = `
        <div class="modal-overlay" onclick="if(event.target===this)closeModal()">
            <div class="modal-content" role="dialog" aria-modal="true" aria-labelledby="modal-title">
                <div class="modal-title" id="modal-title">${editIdx !== null ? 'Edit' : 'Add'} Reservation</div>
                <div class="form-group"><label>Resort</label>
                    <select id="m-resort">
                        <option value="">Select resort...</option>
                        ${modalResorts.map(res => `<option value="${esc(res)}" ${r.resort===res?'selected':''}>${esc(res)}</option>`).join('')}
                        <option value="other" ${r.resort && !modalResorts.includes(r.resort) ? 'selected':''}>Other (type below)</option>
                    </select>
                </div>
                <div class="form-group"><label>Contract (points drawn from)</label>
                    <select id="m-contract">
                        <option value="">${editIdx !== null && !r.contractId ? 'Not assigned...' : 'Select contract...'}</option>
                        ${getAllContracts().map(c => `<option value="${esc(c.id)}" ${r.contractId===c.id?'selected':''}>${esc(c.resort)} (${esc(c.id)}, ${c.points} pts)</option>`).join('')}
                    </select>
                </div>
                <div class="form-group" id="m-resort-other-wrap" style="display:none"><label>Resort Name</label><input id="m-resort-other" value="${esc(r.resort||'')}"/></div>
                <div class="form-row">
                    <div class="form-group"><label>Check-in</label><input type="date" id="m-checkin" value="${esc(r.checkIn||'')}"/></div>
                    <div class="form-group"><label>Check-out</label><input type="date" id="m-checkout" value="${esc(r.checkOut||'')}"/></div>
                </div>
                <div class="form-row">
                    <div class="form-group"><label for="m-points">Points</label><input type="number" id="m-points" value="${esc(r.points||'')}" min="1" step="1" ${manualMode ? '' : 'readonly'}/>
                        <label style="display:flex;align-items:center;gap:0.4rem;font-size:0.78rem;margin-top:0.3rem"><input type="checkbox" id="m-manual" ${manualMode ? 'checked' : ''} style="width:auto"/> Manual override</label>
                        <div id="m-points-hint" style="font-size:0.75rem;color:var(--grey);margin-top:0.2rem"></div></div>
                    <div class="form-group"><label>Room Type</label>
                        <select id="m-room"></select>
                        <input id="m-room-other" placeholder="Room type" style="display:none;margin-top:0.4rem"/>
                    </div>
                </div>
                <div class="form-group"><label>Confirmation #</label><input id="m-conf" value="${esc(r.confirmation||'')}" placeholder="Optional"/></div>
                <div class="form-group"><label>Status</label>
                    <select id="m-status">
                        <option value="confirmed" ${(!r.status||r.status==='confirmed')?'selected':''}>Confirmed</option>
                        <option value="waitlist" ${r.status==='waitlist'?'selected':''}>Waitlist</option>
                    </select>
                </div>
                <div class="form-group"><label>Notes / Tags</label><textarea id="m-notes" placeholder="e.g., anniversary trip, with kids">${esc(r.notes||'')}</textarea></div>
                <div id="m-error" class="form-error" role="alert"></div>
                <div class="modal-actions">
                    <button class="btn btn-secondary" onclick="closeModal()">Cancel</button>
                    <button class="btn btn-primary" onclick="saveReservation(${editIdx})">${editIdx !== null ? 'Update' : 'Add'}</button>
                </div>
            </div>
        </div>`;
    } else if (type === 'transaction') {
        html = `
        <div class="modal-overlay" onclick="if(event.target===this)closeModal()">
            <div class="modal-content" role="dialog" aria-modal="true" aria-labelledby="modal-title">
                <div class="modal-title" id="modal-title">Add Banking / Borrowing</div>
                <div class="form-group"><label>Type</label>
                    <select id="m-txn-type">
                        <option value="borrow_pair">Borrow from next year (adds here, deducts from next year)</option>
                        <option value="bank_pair">Bank to next year (deducts here, adds to next year)</option>
                        <option value="banked_in">Banked In (from previous year)</option>
                        <option value="banked_out">Banked Out (to next year)</option>
                        <option value="borrowed">Borrowed (from next year)</option>
                        <option value="borrowed_out">Lent to an earlier year (borrowed by it)</option>
                    </select>
                </div>
                <div class="form-group"><label>Contract</label>
                    <select id="m-txn-contract">
                        <option value="">Select contract...</option>
                        ${getAllContracts().map(c => `<option value="${esc(c.id)}">${esc(c.resort)} (${esc(c.id)})</option>`).join('')}
                    </select>
                </div>
                <div class="form-group"><label>Points</label><input type="number" id="m-txn-points"/></div>
                <div class="form-group"><label>Note</label><input id="m-txn-note" placeholder="Optional note"/></div>
                <div class="modal-actions">
                    <button class="btn btn-secondary" onclick="closeModal()">Cancel</button>
                    <button class="btn btn-primary" onclick="saveTransaction()">Add</button>
                </div>
            </div>
        </div>`;
    } else if (type === 'contract') {
        // F4: editIdx carries the contract id when editing
        const c = editIdx !== null ? (getAllContracts().find(x => x.id === editIdx) || {}) : {};
        const editing = editIdx !== null && !!c.id;
        const monthNames = ['January','February','March','April','May','June','July','August','September','October','November','December'];
        const curMonth = getUseYearMonth(editing ? c : { useYearMonth: 9 });
        html = `
        <div class="modal-overlay" onclick="if(event.target===this)closeModal()">
            <div class="modal-content" role="dialog" aria-modal="true" aria-labelledby="modal-title">
                <div class="modal-title" id="modal-title">${editing ? 'Edit' : 'Add'} Contract</div>
                <div class="form-group"><label for="m-c-resort">Resort</label><input id="m-c-resort" value="${esc(c.resort||'')}" placeholder="e.g., Riviera, Polynesian"/></div>
                <div class="form-group"><label for="m-c-points">Annual Points</label><input type="number" id="m-c-points" value="${esc(c.points||'')}"/></div>
                <div class="form-group"><label for="m-c-month">Use year starts in</label>
                    <select id="m-c-month">${monthNames.map((n, i) => `<option value="${i + 1}" ${curMonth === i + 1 ? 'selected' : ''}>${n}</option>`).join('')}</select>
                    <div style="font-size:0.75rem;color:var(--grey);margin-top:0.2rem">Confirmed as September for every contract. Changing the month moves this contract's reservations to the matching use year.</div>
                </div>
                <div class="form-group"><label for="m-c-deadline">Banking deadline (optional)</label><input type="date" id="m-c-deadline" value="${esc(c.bankDeadline||'')}"/>
                    <div style="font-size:0.75rem;color:var(--grey);margin-top:0.2rem">Leave empty to use the estimate. Only the month and day are used, for every use year.</div>
                </div>
                <div id="m-error" class="form-error" role="alert"></div>
                <div class="modal-actions">
                    <button class="btn btn-secondary" onclick="closeModal()">Cancel</button>
                    <button class="btn btn-primary" onclick="saveContract(${editing ? esc(JSON.stringify(c.id)) : 'null'})">${editing ? 'Update' : 'Add'}</button>
                </div>
            </div>
        </div>`;
    }
    setModal(html);
    // Resort and dates drive the "other" resort field and the room type list (M17)
    const sel = document.getElementById('m-resort');
    if (sel) {
        const existingRoom = type === 'reservation' && editIdx !== null ? (appData.reservations[editIdx].roomType || '') : '';
        const refresh = keep => {
            document.getElementById('m-resort-other-wrap').style.display = sel.value === 'other' ? 'block' : 'none';
            fillModalRooms(keep);
        };
        sel.addEventListener('change', () => { refresh(''); syncModalPoints(); });
        document.getElementById('m-checkin').addEventListener('change', () => { refresh(document.getElementById('m-room').value); syncModalPoints(); });
        document.getElementById('m-checkout').addEventListener('change', syncModalPoints);
        document.getElementById('m-room').addEventListener('change', () => { syncRoomOther(); syncModalPoints(); });
        document.getElementById('m-manual').addEventListener('change', syncModalPoints);
        refresh(existingRoom);
        syncModalPoints();
    }
}

// Room types for the chosen resort come from its point chart; "other" lets the user type one.
function fillModalRooms(selected) {
    const sel = document.getElementById('m-room');
    const resort = document.getElementById('m-resort').value;
    const keys = chartRoomTypes(resort, document.getElementById('m-checkin').value);
    const labels = keys.map(formatRoomType);
    let html = '<option value="">Select...</option>' + keys.map((k, i) => `<option value="${esc(labels[i])}" data-key="${esc(k)}" ${selected === labels[i] ? 'selected' : ''}>${esc(labels[i])}</option>`).join('');
    if (selected && !labels.includes(selected)) html += `<option value="${esc(selected)}" selected>${esc(selected)} (current)</option>`;
    html += '<option value="__other">Other (type below)</option>';
    sel.innerHTML = html;
    syncRoomOther();
}
function syncRoomOther() {
    document.getElementById('m-room-other').style.display = document.getElementById('m-room').value === '__other' ? 'block' : 'none';
}
// F2: chart key of the room chosen in the reservation form ('' when the room is free text or "other")
function selectedRoomKey() {
    const sel = document.getElementById('m-room');
    const opt = sel && sel.options[sel.selectedIndex];
    return opt && opt.dataset.key ? opt.dataset.key : '';
}
function modalResortName() {
    const v = document.getElementById('m-resort').value;
    return (v === 'other' ? document.getElementById('m-resort-other').value : v).trim();
}
// F2: price the stay from the chart; returns calculatePointsDetailed's result, or {reason} when inputs are missing
function priceModalStay() {
    const resort = modalResortName(), key = selectedRoomKey();
    const ci = document.getElementById('m-checkin').value, co = document.getElementById('m-checkout').value;
    if (!resort || !key || !ci || !co) return { points: null, reason: 'Choose a resort, a room and both dates to price from the chart.' };
    return calculatePointsDetailed(resort, parseLocalDate(ci).getFullYear(), key, ci, co);
}
function syncModalPoints() {
    const manual = document.getElementById('m-manual').checked;
    const pointsEl = document.getElementById('m-points'), hint = document.getElementById('m-points-hint');
    pointsEl.readOnly = !manual;
    if (manual) { hint.textContent = 'Entering points yourself.'; return; }
    const calc = priceModalStay();
    if (calc.reason) { pointsEl.value = ''; hint.textContent = calc.reason + ' Tick Manual override to type the points yourself.'; return; }
    pointsEl.value = calc.points;
    hint.textContent = 'Priced from the chart for ' + calc.nights.length + ' night' + (calc.nights.length === 1 ? '' : 's') + '.';
}
function showFormError(msg) {
    const el = document.getElementById('m-error');
    if (el) el.textContent = msg; else alert(msg);
}

// F11: modal focus handling. setModal remembers the opener, moves focus into the dialog and closeModal returns it.
let modalOpener = null;
const FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';
function setModal(html) {
    const root = document.getElementById('modal-root');
    if (!root.firstElementChild) modalOpener = document.activeElement;
    root.innerHTML = html;
    const dlg = root.querySelector('[role="dialog"]');
    if (dlg) {
        dlg.setAttribute('tabindex', '-1');
        const first = dlg.querySelector(FOCUSABLE);
        (first || dlg).focus();
    }
}
function closeModal() {
    document.getElementById('modal-root').innerHTML = '';
    const op = modalOpener;
    modalOpener = null;
    if (op && op.isConnected && typeof op.focus === 'function') op.focus();
}
document.addEventListener('keydown', ev => {
    const dlg = document.querySelector('#modal-root [role="dialog"]');
    if (dlg) {
        if (ev.key === 'Escape') { ev.preventDefault(); closeModal(); return; }
        if (ev.key === 'Tab') {
            const items = Array.from(dlg.querySelectorAll(FOCUSABLE)).filter(el => el.offsetParent !== null || el === document.activeElement);
            if (!items.length) { ev.preventDefault(); dlg.focus(); return; }
            const first = items[0], last = items[items.length - 1], a = document.activeElement;
            if (ev.shiftKey && (a === first || a === dlg)) { ev.preventDefault(); last.focus(); }
            else if (!ev.shiftKey && a === last) { ev.preventDefault(); first.focus(); }
            else if (!dlg.contains(a)) { ev.preventDefault(); first.focus(); }
        }
        return;
    }
    // Arrow keys change the use year while focus is in the year switcher
    const t = ev.target;
    if ((ev.key === 'ArrowLeft' || ev.key === 'ArrowRight') && t && t.closest && t.closest('.year-nav')) {
        ev.preventDefault();
        if (ev.key === 'ArrowLeft') prevYear(); else nextYear();
        const cur = document.querySelector('.year-nav .current-year');
        if (cur) cur.focus();
    }
});

function saveReservation(editIdx) {
    const resortSel = document.getElementById('m-resort').value;
    const resort = (resortSel === 'other' ? document.getElementById('m-resort-other').value : resortSel).trim();
    const checkIn = document.getElementById('m-checkin').value;
    const checkOut = document.getElementById('m-checkout').value;
    const manual = document.getElementById('m-manual').checked;
    let pointsText = document.getElementById('m-points').value.trim();
    let points = Number(pointsText);
    const roomSel = document.getElementById('m-room').value;
    const roomType = roomSel === '__other' ? document.getElementById('m-room-other').value.trim() : roomSel;
    const confirmation = document.getElementById('m-conf').value;
    const status = document.getElementById('m-status').value;
    const notes = document.getElementById('m-notes').value;

    const contractId = document.getElementById('m-contract').value;
    const existing = editIdx !== null ? appData.reservations[editIdx] : null;
    showFormError('');
    if (!resort) { showFormError('Choose a resort, or type its name.'); return; }
    if (!checkIn || !checkOut) { showFormError('Enter both the check-in and check-out dates.'); return; }
    const nights = Math.round((parseLocalDate(checkOut) - parseLocalDate(checkIn)) / 86400000);
    if (isNaN(nights) || nights < 1) { showFormError('Check-out must be after check-in (at least 1 night).'); return; }
    if (!contractId && !(existing && !existing.contractId)) { showFormError('Choose the contract the points come from.'); return; }
    if (!manual) {
        const calc = priceModalStay();
        if (calc.reason) { showFormError(calc.reason + ' Tick Manual override to type the points yourself.'); return; }
        points = calc.points; pointsText = String(points);
    }
    if (!pointsText || !Number.isInteger(points) || points <= 0) { showFormError('Points must be a whole number greater than 0.'); return; }
    // Keep the stored use year when the check-in date did not change.
    const useYear = existing && existing.useYear && existing.checkIn === checkIn && (!contractId || existing.contractId === contractId) ? existing.useYear : getUseYearForDate(checkIn, contractId || (existing && existing.contractId));
    // Start from the existing record so fields this form does not show are preserved.
    const entry = Object.assign({}, existing || {}, { resort, checkIn, checkOut, nights, points, roomType, confirmation, status, notes, useYear, pointsSource: manual ? 'manual' : 'chart' });
    const roomKey = selectedRoomKey();
    if (roomKey) entry.roomKey = roomKey; else delete entry.roomKey;
    if (contractId) {
        entry.contractId = contractId;
        const m = appData.memberships.find(m => m.contracts.some(c => c.id === contractId));
        if (m) entry.membershipId = m.id;
    }
    if (editIdx !== null) {
        appData.reservations[editIdx] = entry;
    } else {
        appData.reservations.push(entry);
    }
    saveData(appData);
    closeModal();
    render();
}

function saveTransaction() {
    const type = document.getElementById('m-txn-type').value;
    const points = parseInt(document.getElementById('m-txn-points').value);
    const note = document.getElementById('m-txn-note').value;
    const contractId = document.getElementById('m-txn-contract').value;
    if (isNaN(points) || points <= 0) { alert('Enter valid points.'); return; }
    if (!contractId) { alert('Choose the contract.'); return; }
    const owner = appData.memberships.find(m => m.contracts.some(c => c.id === contractId));
    const make = (t, uy, n, linkId) => {
        const txn = { type: t, points, note: n, useYear: uy, contractId };
        if (owner) txn.membershipId = owner.id;
        if (linkId) txn.linkId = linkId;
        return txn;
    };
    const uy = currentUseYear;
    if (type === 'borrow_pair' || type === 'bank_pair') {
        // F3: both sides are written together with a shared linkId
        const linkId = nextLinkId(appData.transactions);
        const extra = note ? ' - ' + note : '';
        if (type === 'borrow_pair') {
            appData.transactions.push(make('borrowed', uy, 'Borrowed from UY' + (uy + 1) + extra, linkId), make('borrowed_out', uy + 1, 'Lent to UY' + uy + extra, linkId));
        } else {
            appData.transactions.push(make('banked_out', uy, 'Banked to UY' + (uy + 1) + extra, linkId), make('banked_in', uy + 1, 'Banked from UY' + uy + extra, linkId));
        }
    } else {
        appData.transactions.push(make(type, uy, note));
    }
    saveData(appData);
    closeModal();
    render();
}

function saveContract(editId) {
    const resort = document.getElementById('m-c-resort').value.trim();
    const points = parseInt(document.getElementById('m-c-points').value);
    const month = parseInt(document.getElementById('m-c-month').value, 10);
    const deadline = document.getElementById('m-c-deadline').value;
    if (!resort || isNaN(points)) { showFormError('Enter resort and points.'); return; }
    const fields = { useYearMonth: month };
    if (deadline) fields.bankDeadline = deadline;
    if (editId) {
        const c = getAllContracts().find(x => x.id === editId);
        if (!c) { closeModal(); return; }
        const oldMonth = getUseYearMonth(c);
        Object.assign(c, { resort, points }, fields);
        if (!deadline) delete c.bankDeadline;
        if (oldMonth !== month) {
            appData.reservations.forEach(r => { if (r.contractId === c.id && r.checkIn) r.useYear = getUseYearForDate(r.checkIn, c); });
        }
        saveData(appData);
        closeModal();
        render();
        return;
    }
    const colors = ['#4a90d9','#7c3aed','#10b981','#f59e0b','#ef4444','#06b6d4','#ec4899'];
    const all = getAllContracts();
    const color = colors[all.length % colors.length];
    const owner = appData.memberships[0];
    if (!owner) { showFormError('No membership to add the contract to.'); return; }
    let n = 1;
    while (all.some(c => c.id === 'added-' + n)) n++;
    owner.contracts.push(Object.assign({ id: 'added-' + n, resort, points, color }, fields));
    saveData(appData);
    closeModal();
    render();
}
