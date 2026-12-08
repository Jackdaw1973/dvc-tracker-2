// ============ RENDER ============
// H2/L5: keep scroll position and the calculator across a full re-render.
function render() {
    const scrollY = window.scrollY;
    const ids = ['calc-resort', 'calc-room', 'calc-checkin', 'calc-checkout'];
    const filterIds = ['best-size', 'best-view', 'best-party'];
    const saved = {};
    ids.concat(filterIds).forEach(id => { const el = document.getElementById(id); if (el) saved[id] = el.value; });
    const resultEl = document.getElementById('calc-result');
    const hadResult = !!(resultEl && resultEl.innerHTML.trim());
    renderApp();
    ['calc-resort', 'calc-checkin', 'calc-checkout'].concat(filterIds).forEach(id => {
        const el = document.getElementById(id);
        if (el && saved[id] !== undefined) el.value = saved[id];
    });
    updateRoomTypes(saved['calc-room']);
    if (hadResult && ids.every(id => saved[id])) doCalculate();
    window.scrollTo(0, scrollY);
    notifyDueWindows();
}
function renderApp() {
    const pts = getPointsForYear(currentUseYear);
    const reservations = appData.reservations.filter(r => r.useYear === currentUseYear && r.status !== 'waitlist').sort(byCheckIn);
    const pctUsed = pts.totalAvailable > 0 ? (pts.used / pts.totalAvailable * 100) : 0;
    const bankInfo = getBankDeadlineInfo(currentUseYear);
    const bankDeadline = bankInfo.date;
    const daysToBank = daysUntil(bankDeadline);
    const waitlistItems = appData.reservations.filter(r => r.status === 'waitlist' && r.useYear === currentUseYear);

    // Donut chart SVG
    const yearBounds = getYearBounds();
    const donutSvg = buildDonutSvg();
    const allContracts = getAllContracts();
    // Burn chart
    const burnHtml = buildBurnChart();
    // Calendar
    const calendarHtml = buildCalendar();

    document.getElementById('app').innerHTML = `
    <a class="skip-link" href="#main">Skip to main content</a>
    ${renderNotices()}
    <div class="header">
        <div>
            <h1>🏰 DVC Points Tracker</h1>
            <div class="subtitle">${getTotalPoints()} pts/year | ${getUseYearRangeText()} | ${esc([...new Set(getAllContracts().map(c => c.resort))].join(', '))}</div>
        </div>
        <div class="header-right">
            <div class="year-nav">
                <button onclick="prevYear()" aria-label="Previous use year" ${currentUseYear <= yearBounds.lo ? 'disabled title="No point charts or records before ' + getUseYearLabel(yearBounds.lo) + '"' : ''}>◀</button>
                <span class="current-year" tabindex="0" role="status" aria-label="Use year ${getUseYearLabel(currentUseYear)}">${getUseYearLabel(currentUseYear)}</span>
                <button onclick="nextYear()" aria-label="Next use year" ${currentUseYear >= yearBounds.hi ? 'disabled title="No point charts or records after ' + getUseYearLabel(yearBounds.hi) + '"' : ''}>▶</button>
            </div>
            <button class="theme-toggle" onclick="toggleTheme()" aria-label="${darkMode ? 'Switch to light mode' : 'Switch to dark mode'}">${darkMode ? '☀️' : '🌙'}</button>
        </div>
    </div>
    ${currentUseYear <= yearBounds.lo || currentUseYear >= yearBounds.hi ? `<div style="font-size:0.75rem;color:var(--grey);text-align:center;margin:0.4rem 0">${getUseYearLabel(yearBounds.lo)} to ${getUseYearLabel(yearBounds.hi)} is the range with point charts or records. Earlier or later years would be empty.</div>` : ''}

    <div class="container" id="main" tabindex="-1">
        ${windowsBannerHtml()}
        <!-- Next Trip Countdown -->
        ${(() => {
            const upcoming = appData.reservations.filter(r => parseLocalDate(r.checkIn) > new Date() && r.status !== 'waitlist').sort(byCheckIn);
            if (upcoming.length === 0) return '';
            const next = upcoming[0];
            const daysTo = daysUntil(next.checkIn);
            return `<div style="background:linear-gradient(135deg,#1a1a2e,#0f3460);border-radius:var(--radius);padding:1rem 1.5rem;margin-bottom:1.5rem;display:flex;align-items:center;justify-content:space-between;color:white">
                <div>
                    <div style="font-size:0.75rem;text-transform:uppercase;letter-spacing:1px;opacity:0.7">Next Trip</div>
                    <div style="font-size:1.2rem;font-weight:700">🏰 ${esc(next.resort)}</div>
                    <div style="font-size:0.85rem;opacity:0.8">${formatDate(next.checkIn)} — ${next.nights} nights | ${esc(next.roomType || 'Studio')}</div>
                </div>
                <div style="text-align:center">
                    <div style="font-size:2.2rem;font-weight:800">${daysTo}</div>
                    <div style="font-size:0.75rem;text-transform:uppercase;letter-spacing:1px;opacity:0.7">${daysTo === 1 ? 'day' : 'days'} to go</div>
                </div>
            </div>`;
        })()}
        <!-- Deadline Banner -->
        ${pts.remaining > 0 && daysToBank > 0 && daysToBank < 120 ? `
        <div class="deadline-banner ${daysToBank < 30 ? 'urgent' : ''}">
            <span class="deadline-icon">⏰</span>
            <div class="deadline-text"><strong>Banking Deadline (${bankInfo.estimated ? 'estimated, confirm with Disney' : 'your date'}):</strong> ${formatDate(bankDeadline)} (${daysToBank} days). You have ${pts.remaining} points that must be used or banked.</div>
        </div>` : ''}

        <!-- KPIs -->
        <div class="kpi-row">
            <div class="kpi-card"><div class="kpi-label">Allocated</div><div class="kpi-value">${pts.allocated}</div></div>
            <div class="kpi-card"><div class="kpi-label">Banked In</div><div class="kpi-value green">+${pts.bankedIn}</div></div>
            <div class="kpi-card"><div class="kpi-label">Borrowed</div><div class="kpi-value orange">${fmtSigned(pts.borrowed - pts.borrowedOut)}</div></div>
            <div class="kpi-card"><div class="kpi-label">Banked Out</div><div class="kpi-value red">-${pts.bankedOut}</div></div>
            <div class="kpi-card highlight"><div class="kpi-label">Available</div><div class="kpi-value">${pts.totalAvailable}</div></div>
            <div class="kpi-card"><div class="kpi-label">Used</div><div class="kpi-value">${pts.used}</div></div>
            <div class="kpi-card ${pts.remaining < 50 ? 'warning' : ''}"><div class="kpi-label">Remaining</div><div class="kpi-value ${pts.remaining < 0 ? 'red' : 'green'}">${pts.remaining}</div></div>
        </div>

        <!-- Progress -->
        <div class="progress-section">
            <div class="progress-header"><span>Points Usage — ${getUseYearLabel(currentUseYear)}</span><span>${pctUsed.toFixed(0)}% used</span></div>
            <div class="progress-bar"><div class="progress-fill used" style="width:${Math.min(pctUsed,100)}%"></div></div>
            <div class="progress-legend">
                <span><span class="dot used"></span>Used (${pts.used})</span>
                <span><span class="dot remaining"></span>Remaining (${pts.remaining})</span>
            </div>
        </div>

        <!-- Banking Advisor -->
        <div class="section" style="border-left:3px solid var(--purple);padding-left:1rem">
            <strong style="font-size:0.85rem;color:var(--purple)">🧠 Banking Advisor</strong>
            <p style="font-size:0.85rem;margin-top:0.3rem">${typeof getBankingAdvice === 'function' ? getBankingAdvice() : ''}</p>
        </div>

        <!-- Charts Row -->
        <div class="section">
            <h2>Points by Contract</h2>
            <div class="chart-container">
                ${donutSvg}
                <div class="chart-legend">
                    ${allContracts.map(c => `<div class="chart-legend-item"><div class="legend-dot" style="background:${esc(c.color)}"></div>${esc(c.resort)} (${esc(c.id || '')}): ${c.points} pts</div>`).join('')}
                </div>
            </div>
        </div>

        <!-- Burn Chart -->
        <div class="section">
            <h2>Points Burn-Down</h2>
            ${burnHtml}
        </div>

        <!-- Calendar -->
        <div class="section">
            <h2>Reservation Calendar</h2>
            ${calendarHtml}
        </div>

        <!-- Reservations -->
        <div class="section">
            <div class="section-header">
                <h2>Reservations (${reservations.length})</h2>
                <div class="btn-group">
                    <button class="btn btn-primary" onclick="showModal('reservation')">+ Add Reservation</button>
                </div>
            </div>
            ${reservations.length === 0 ? '<p class="empty">No reservations for this use year. Click + Add to get started.</p>' : ''}
            ${reservations.map(r => {
                const idx = appData.reservations.indexOf(r);
                const isPast = parseLocalDate(r.checkOut) < new Date();
                const ppn = r.nights > 0 ? (r.points / r.nights).toFixed(1) : 0;
                return `
                <div class="reservation-card ${isPast ? 'past' : ''}">
                    <div>
                        <div class="res-resort">${esc(r.resort)} ${r.status === 'waitlist' ? '⏳' : ''}</div>
                        <div class="res-dates">${formatDate(r.checkIn)} → ${formatDate(r.checkOut)} (${r.nights} nights)</div>
                        <div class="res-room">${esc(r.roomType || '')} ${r.confirmation ? '| Conf: ' + esc(r.confirmation) : ''}</div>
                        ${r.contractId ? `<div class="res-conf">Contract: ${esc(r.contractId)} ${r.membershipId ? '('+esc(r.membershipId)+')' : ''}</div>` : `<div class="res-conf" style="color:var(--orange)">⚠ No contract assigned. Edit to assign one.</div>`}
                        ${r.notes ? `<div class="res-notes">${esc(r.notes)}</div>` : ''}
                        <div class="res-ppn">${ppn} pts/night</div>
                        ${windowLine(r)}
                    </div>
                    <div class="res-points">
                        <div class="res-pts-value">${r.points} pts</div>
                        <div class="res-status ${isPast ? 'status-past' : r.status === 'waitlist' ? 'status-waitlist' : 'status-upcoming'}">${isPast ? 'Completed' : r.status === 'waitlist' ? 'Waitlist' : 'Upcoming'}</div>
                    </div>
                    <div class="btn-group" style="flex-direction:column">
                        <button class="btn-icon" aria-label="Edit reservation" title="Edit reservation" onclick="editReservation(${idx})">✏️</button>
                        <button class="btn-icon" aria-label="Download this trip as .ics" title="Download this trip as .ics" onclick="downloadTripIcs(${idx})">📅</button>
                        <button class="btn-icon" aria-label="Share this trip" title="Share this trip" onclick="shareTrip(${idx}, this)">🔗</button>
                        <button class="btn-icon" aria-label="Remove reservation" title="Remove reservation" onclick="removeReservation(${idx})">✕</button>
                    </div>
                </div>`;
            }).join('')}
        </div>

        <!-- Waitlist -->
        ${waitlistItems.length > 0 ? `
        <div class="section">
            <div class="section-header"><h2>Waitlist</h2></div>
            ${waitlistItems.map(w => {
                const idx = appData.reservations.indexOf(w);
                return `<div class="reservation-card"><div><div class="res-resort">${esc(w.resort)} ⏳</div><div class="res-dates">${formatDate(w.checkIn)} → ${formatDate(w.checkOut)}</div><div class="res-room">${esc(w.roomType || '')} ${esc(w.notes || '')}</div>${windowLine(w)}</div><div class="res-points"><div class="res-pts-value">${w.points} pts</div><div class="res-status status-waitlist">Waitlist</div></div><button class="btn-icon" onclick="removeWaitlist(${idx})">✕</button></div>`;
            }).join('')}
        </div>` : ''}

        ${upcomingWindowsHtml()}
        <!-- Banking & Borrowing -->
        <div class="section">
            <div class="section-header"><h2>Banking & Borrowing</h2><button class="btn btn-small" onclick="showModal('transaction')">+ Add</button></div>
            ${appData.transactions.filter(t => t.useYear === currentUseYear).length === 0 ? '<p class="empty">No transactions.</p>' : ''}
            ${appData.transactions.filter(t => t.useYear === currentUseYear).map(t => {
                const idx = appData.transactions.indexOf(t);
                const labels = { banked_in: '📥 Banked In', banked_out: '📤 Banked Out', borrowed: '🔄 Borrowed', borrowed_out: '↩ Lent to earlier year' };
                return `<div class="transaction-row"><span class="txn-type">${labels[t.type]||t.type}</span><span class="txn-points">${t.points} pts</span><span class="txn-note">${esc(t.note||'')}${t.contractId ? '' : ' ⚠ no contract'}</span><button class="btn-icon" aria-label="Remove transaction" title="Remove transaction" onclick="removeTransaction(${idx})">✕</button></div>`;
            }).join('')}
        </div>

        <!-- Contracts & Memberships -->
        <div class="section">
            <div class="section-header"><h2>Contracts & Memberships</h2><button class="btn btn-small" onclick="showModal('contract')">+ Add</button></div>
            ${appData.memberships.map(m => `
                <div style="margin-bottom:1rem">
                    <div style="font-size:0.8rem;color:var(--grey);margin-bottom:0.3rem">Membership ${esc(m.id)} (${esc(m.label)})</div>
                    <div class="contracts-grid">
                        ${m.contracts.map(c => {
                            const cp = getContractPointsForYear(c.id, currentUseYear);
                            return `<div class="contract-card" style="flex-direction:column;align-items:flex-start;gap:0.3rem;min-width:200px">
                                <div style="display:flex;align-items:center;gap:0.5rem;width:100%">
                                    <div class="legend-dot" style="background:${esc(c.color)}"></div>
                                    <div class="contract-resort">${esc(c.resort)}</div>
                                    <div class="contract-points">${c.points}/yr</div>
                                </div>
                                <div style="font-size:0.75rem;color:var(--grey);width:100%">Use year from ${new Date(2003, getUseYearMonth(c) - 1, 1).toLocaleString('en-GB', { month: 'long' })}${getUseYearMonth(c) === 9 ? ' <span class="green" title="Confirmed with the contract holder">(confirmed)</span>' : ''}${c.bankDeadline ? ' | Bank by ' + esc(formatDate(getBankDeadline(currentUseYear, c))) : ''}
                                    <button class="btn-icon" aria-label="Edit contract ${esc(c.resort)}" title="Edit contract" onclick="showModal('contract', ${esc(JSON.stringify(c.id))})">✏</button></div>
                                ${cp ? `<div style="font-size:0.75rem;color:var(--grey);width:100%">
                                    Avail: ${cp.totalAvailable} | Used: ${cp.used} | <span class="${cp.remaining<0?'red':'green'}">${cp.remaining} left</span>
                                </div>` : ''}
                            </div>`;
                        }).join('')}
                    </div>
                </div>
            `).join('')}
            <div style="font-size:0.8rem;color:var(--grey);margin-top:0.5rem;border-top:1px solid var(--border);padding-top:0.5rem">
                Combined: ${getTotalPoints()} pts/yr across ${appData.memberships.reduce((s,m) => s + m.contracts.length, 0)} contracts
            </div>
        </div>

        <!-- Multi-Year -->
        <div class="section">
            <h2>Multi-Year Overview</h2>
            <div class="year-table">
                <div class="year-table-header"><span>Use Year</span><span>Alloc</span><span>Bank In</span><span>Borrow</span><span>Xfer In</span><span>Used</span><span>Remain</span></div>
                ${[currentUseYear-1, currentUseYear, currentUseYear+1, currentUseYear+2].map(uy => {
                    const p = getPointsForYear(uy);
                    return `<div class="year-table-row ${uy===currentUseYear?'current':''}"><span>${getUseYearLabel(uy)}</span><span>${p.allocated}</span><span class="green">+${p.bankedIn}</span><span class="orange">${fmtSigned(p.borrowed - p.borrowedOut)}</span><span class="green">+${p.transferIn}</span><span>${p.used}</span><span class="${p.remaining<0?'red':'green'}">${p.remaining}</span></div>`;
                }).join('')}
            </div>

            <!-- Per-contract detail for current year -->
            <div style="margin-top:1rem">
                <div style="font-size:0.85rem;font-weight:600;margin-bottom:0.5rem">Contract Detail — ${getUseYearLabel(currentUseYear)}</div>
                <div class="year-table">
                    <div class="year-table-header"><span>Contract</span><span>Alloc</span><span>Bank In</span><span>Borrow</span><span>Xfer</span><span>Used</span><span>Remain</span></div>
                    ${appData.memberships.flatMap(m => m.contracts).map(c => {
                        const cp = getContractPointsForYear(c.id, currentUseYear);
                        if (!cp) return '';
                        const xfer = cp.transferIn - cp.transferOut;
                        return `<div class="year-table-row"><span>${esc(c.resort)} (${esc(c.id)})</span><span>${cp.allocated}</span><span class="green">+${cp.bankedIn}</span><span class="orange">${fmtSigned(cp.borrowed - cp.borrowedOut)}</span><span class="${xfer>=0?'green':'red'}">${xfer>=0?'+':''}${xfer}</span><span>${cp.used}</span><span class="${cp.remaining<0?'red':'green'}">${cp.remaining}</span></div>`;
                    }).join('')}
                </div>
            </div>
        </div>

        <!-- Park Planner -->
        <div class="section">
            <div class="section-header"><h2>🎢 Park Planner</h2></div>
            ${(() => {
                const upcoming = appData.reservations.filter(r => parseLocalDate(r.checkIn) > new Date() && r.status !== 'waitlist').sort(byCheckIn);
                if (upcoming.length === 0) return '<p class="empty">Book a trip to see park planning suggestions here.</p>';
                const trip = upcoming[0];
                const transport = getTransportForResort(trip.resort);
                const dining = getDiningForResort(trip.resort);
                const events = getEventsForTrip(trip.checkIn, trip.checkOut);
                const crowdMonth = parseLocalDate(trip.checkIn).getMonth() + 1;
                const crowd = getCrowdLevel(crowdMonth);
                const crowdInfo = getCrowdLabel(crowd);
                const parkDays = suggestParkDays(trip.checkIn, trip.checkOut);

                let html = `<div style="margin-bottom:1rem;padding:0.75rem 1rem;background:linear-gradient(135deg,rgba(139,92,246,0.05),rgba(91,141,239,0.05));border-radius:12px;border:1px solid rgba(139,92,246,0.2)">
                    <strong>${esc(trip.resort)}</strong> | ${formatDate(trip.checkIn)} → ${formatDate(trip.checkOut)} (${trip.nights} nights)
                    <span style="float:right;font-size:0.8rem;padding:0.2rem 0.6rem;border-radius:20px;background:${crowdInfo.color};color:white;font-weight:600">${crowdInfo.text} Crowds</span>
                </div>`;

                // Transport
                if (transport) {
                    html += `<div style="margin-bottom:1rem"><strong style="font-size:0.85rem;color:var(--navy)">🚌 Getting to the Parks</strong>
                    <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:0.5rem;margin-top:0.5rem">`;
                    for (const [park, info] of Object.entries(transport.parks)) {
                        const icon = PARKS[park]?.icon || '🎢';
                        html += `<div style="padding:0.5rem;background:var(--light);border-radius:8px;font-size:0.8rem">
                            ${icon} <strong>${park}</strong><br><span style="color:var(--grey)">${info.method} — ${info.time}</span></div>`;
                    }
                    html += `</div>`;
                    if (transport.walkable.length > 0) {
                        html += `<div style="font-size:0.8rem;color:var(--green);margin-top:0.4rem">🚶 Walkable: ${transport.walkable.join(', ')}</div>`;
                    }
                    html += `</div>`;
                }

                // Events during trip
                if (events.length > 0) {
                    html += `<div style="margin-bottom:1rem"><strong style="font-size:0.85rem;color:var(--navy)">🎉 Events During Your Stay</strong>
                    <div style="margin-top:0.4rem">`;
                    events.forEach(e => {
                        html += `<div style="padding:0.4rem 0.75rem;background:var(--light);border-radius:8px;margin-bottom:0.3rem;font-size:0.8rem">${e.icon} <strong>${e.name}</strong> at ${e.park} ${e.notes ? '<span style=\"color:var(--grey)\"> — '+e.notes+'</span>' : ''}</div>`;
                    });
                    html += `</div></div>`;
                }

                // Suggested park days
                // Daily Schedule with hours, events, parades
                const schedule = typeof getDailySchedule === 'function' ? getDailySchedule(trip.checkIn, trip.checkOut, trip.resort) : [];
                
                html += `<div style="margin-bottom:1rem"><strong style="font-size:0.85rem;color:var(--navy)">📅 Daily Park Hours & Schedule</strong>
                <div style="font-size:0.75rem;color:var(--grey);margin:0.3rem 0 0.5rem">Hours are smart defaults by season. Confirm on My Disney Experience ~60 days out.${getEventDataNotice(trip.checkIn, trip.checkOut) ? ' ' + esc(getEventDataNotice(trip.checkIn, trip.checkOut)) : ''}</div>
                <div style="overflow-x:auto"><table style="width:100%;border-collapse:collapse;font-size:0.75rem">
                    <thead><tr style="background:linear-gradient(135deg,var(--navy),var(--accent));color:white">
                        <th style="padding:0.5rem;text-align:left">Day</th>
                        <th style="padding:0.5rem;text-align:center">🏰 MK</th>
                        <th style="padding:0.5rem;text-align:center">🌍 EPCOT</th>
                        <th style="padding:0.5rem;text-align:center">🎬 Studios</th>
                        <th style="padding:0.5rem;text-align:center">🦁 AK</th>
                        <th style="padding:0.5rem;text-align:center">⭐ Pick</th>
                        <th style="padding:0.5rem;text-align:left">Notes</th>
                    </tr></thead><tbody>`;
                
                schedule.forEach((d, i) => {
                    const dateLabel = parseLocalDate(d.date).toLocaleDateString(LOCALE, { weekday: 'short', day: 'numeric', month: 'short' });
                    const mk = d.parkHours['Magic Kingdom'] || {};
                    const ep = d.parkHours['EPCOT'] || {};
                    const hs = d.parkHours['Hollywood Studios'] || {};
                    const ak = d.parkHours['Animal Kingdom'] || {};
                    let notes = [];
                    if (d.extendedEvening) notes.push('🌙 EEH: ' + d.extendedEvening.park);
                    if (d.eventNight) notes.push('🎃 ' + d.eventNight.key);
                    const rowBg = i % 2 === 0 ? 'var(--light)' : 'var(--white)';
                    const border = d.eventNight ? 'border-left:3px solid var(--orange)' : '';
                    html += `<tr style="background:${rowBg};${border}">
                        <td style="padding:0.4rem 0.5rem;font-weight:600;white-space:nowrap">${dateLabel}</td>
                        <td style="padding:0.4rem;text-align:center;font-size:0.75rem">${mk.open||''}-${mk.close||''}</td>
                        <td style="padding:0.4rem;text-align:center;font-size:0.75rem">${ep.open||''}-${ep.close||''}</td>
                        <td style="padding:0.4rem;text-align:center;font-size:0.75rem">${hs.open||''}-${hs.close||''}</td>
                        <td style="padding:0.4rem;text-align:center;font-size:0.75rem">${ak.open||''}-${ak.close||''}</td>
                        <td style="padding:0.4rem;text-align:center;font-weight:700;color:var(--purple)">${d.suggestedPark.replace('Hollywood Studios','Studios').replace('Magic Kingdom','MK').replace('Animal Kingdom','AK')}</td>
                        <td style="padding:0.4rem;font-size:0.75rem;color:var(--grey)">${notes.join(' | ') || '—'}</td>
                    </tr>`;
                });
                html += `</tbody></table></div>
                <div style="font-size:0.75rem;color:var(--grey);margin-top:0.4rem">🌅 Early Entry: 30 min before posted open (all parks, all DVC guests) | 🌙 EEH = Extended Evening Hours (deluxe resort perk, select nights)<br>${esc(typeof PARK_DATA_NOTE === 'string' ? PARK_DATA_NOTE : '')}</div></div>`;

                // Parades & Shows
                html += `<div style="margin-bottom:1rem"><strong style="font-size:0.85rem;color:var(--navy)">🎭 Parades, Shows & Fireworks</strong>
                <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:0.5rem;margin-top:0.5rem">`;
                if (typeof PARADES_AND_SHOWS !== 'undefined') {
                    Object.entries(PARADES_AND_SHOWS).forEach(([park, shows]) => {
                        const icon = PARKS[park]?.icon || '🎢';
                        html += `<div style="padding:0.75rem;background:var(--light);border-radius:10px;border:1px solid var(--border)">
                            <div style="font-weight:700;font-size:0.82rem;margin-bottom:0.4rem">${icon} ${park}</div>`;
                        shows.forEach(s => {
                            html += `<div style="font-size:0.75rem;margin-bottom:0.3rem;padding-left:0.5rem;border-left:2px solid var(--purple)">
                                <strong>${s.name}</strong> — ${s.time}
                                <br><span style="color:var(--grey);font-size:0.75rem">${s.notes || ''}</span>
                            </div>`;
                        });
                        html += `</div>`;
                    });
                }
                html += `</div></div>`;

                if (dining) {
                    html += `<div style="margin-bottom:1rem"><strong style="font-size:0.85rem;color:var(--navy)">🍽️ Dining at ${esc(trip.resort)}</strong>
                    <div style="margin-top:0.4rem">`;
                    dining.onSite.forEach(d => {
                        html += `<div style="display:flex;justify-content:space-between;padding:0.4rem 0;border-bottom:1px solid var(--border);font-size:0.82rem">
                            <span><strong>${d.name}</strong> <span style="color:var(--grey)">(${d.type})</span></span>
                            <span>${d.dvcDiscount ? '🏷️ DVC Discount' : ''} ${d.reservations === 'No' ? '' : '📋 ' + d.reservations}</span>
                        </div>`;
                    });
                    if (dining.nearby) {
                        html += `<div style="font-size:0.78rem;color:var(--grey);margin-top:0.4rem">📍 Nearby: ${dining.nearby.join(' | ')}</div>`;
                    }
                    html += `</div></div>`;
                }

                // DVC Perks reminder
                html += `<div><strong style="font-size:0.85rem;color:var(--navy)">✨ DVC Member Perks</strong>
                <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:0.3rem;margin-top:0.4rem">`;
                DVC_PERKS.slice(0, 6).forEach(p => {
                    html += `<div style="font-size:0.78rem;padding:0.3rem 0"><strong>${p.name}</strong> — <span style="color:var(--grey)">${p.description}</span></div>`;
                });
                html += `</div></div>`;

                return html;
            })()}
        </div>

        <!-- Park Quick Reference -->
        <div class="section">
            <div class="section-header"><h2>🗺️ Parks Quick Reference</h2></div>
            <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:0.75rem">
                ${Object.entries(PARKS).map(([name, park]) => `
                    <div style="padding:1rem;background:var(--light);border-radius:12px;border:1px solid var(--border)">
                        <div style="font-size:1.5rem;margin-bottom:0.3rem">${park.icon}</div>
                        <div style="font-weight:700;font-size:0.95rem;margin-bottom:0.2rem">${name}</div>
                        <div style="font-size:0.75rem;color:var(--grey);margin-bottom:0.5rem">${park.description}</div>
                        <div style="font-size:0.75rem">
                            <span style="color:var(--green)">⏰ ${park.typicalHours.open} - ${park.typicalHours.close}</span><br>
                            <span style="color:var(--purple)">🌅 Early Entry: ${park.earlyEntry}</span><br>
                            <span style="color:var(--grey)">📊 Best days: ${park.bestDays.join(', ')}</span><br>
                            ${park.fireworks ? `<span>🎆 ${park.fireworks.name} (${park.fireworks.time})</span>` : '<span style="color:var(--grey)">No evening show</span>'}
                        </div>
                    </div>
                `).join('')}
            </div>
        </div>

        <!-- Ride Checklist -->
        <div class="section">
            <div class="section-header">
                <h2>🎢 Ride Checklist</h2>
                <span style="font-size:0.85rem;color:var(--purple);font-weight:600">${typeof getRideStats === 'function' ? (() => { const s = getRideStats(); return s.done + '/' + s.total + ' (' + s.pct + '%)'; })() : ''}</span>
            </div>
            <div style="margin-bottom:0.75rem">
                <div class="progress-bar" style="height:12px">
                    <div class="progress-fill used" style="width:${typeof getRideStats === 'function' ? getRideStats().pct : 0}%"></div>
                </div>
            </div>
            ${typeof ALL_RIDES !== 'undefined' ? Object.entries(ALL_RIDES).map(([parkName, rides]) => {
                const checklist = typeof getRideChecklist === 'function' ? getRideChecklist() : {};
                const parkIcon = PARKS[parkName]?.icon || '🎢';
                return `<div style="margin-bottom:1rem">
                    <div style="font-weight:700;font-size:0.9rem;margin-bottom:0.4rem">${parkIcon} ${parkName}</div>
                    <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:0.3rem">
                        ${rides.map(r => {
                            const key = parkName + '|' + r.name;
                            const done = checklist[key];
                            return `<div role="button" tabindex="0" aria-pressed="${done ? 'true' : 'false'}" onclick="toggleRide('${parkName}','${r.name.replace(/'/g, "\\'")}')" 
                                style="padding:0.4rem 0.6rem;border-radius:8px;font-size:0.78rem;cursor:pointer;display:flex;align-items:center;gap:0.5rem;
                                background:${done ? 'linear-gradient(135deg,rgba(16,185,129,0.1),rgba(16,185,129,0.05))' : 'var(--light)'};
                                border:1px solid ${done ? 'var(--green)' : 'var(--border)'};transition:all 0.15s">
                                <span style="font-size:1rem">${done ? '✅' : '⬜'}</span>
                                <div>
                                    <div style="font-weight:${done ? '400' : '600'};${done ? 'text-decoration:line-through;opacity:0.6' : ''}">${r.name}</div>
                                    <div style="font-size:0.75rem;color:var(--grey)">${r.type}${r.height ? ' | ' + r.height + ' min' : ''}${r.lightning ? ' | ⚡LL' : ''}</div>
                                </div>
                            </div>`;
                        }).join('')}
                    </div>
                </div>`;
            }).join('') : ''}
        </div>

        <!-- Points Calculator -->
        <div class="section">
            <div class="section-header"><h2>🔍 Points Calculator</h2></div>
            <p style="font-size:0.85rem;color:var(--grey);margin-bottom:0.75rem">Enter dates and room type to auto-calculate points from the official charts.</p>
            <div style="display:grid;grid-template-columns:1fr 1fr 1fr 1fr auto;gap:0.5rem;align-items:end;margin-bottom:1rem">
                <div><label for="calc-resort" style="font-size:0.75rem;color:var(--grey)">Resort</label><select id="calc-resort" style="width:100%;padding:0.4rem;border-radius:6px;border:1px solid var(--border);font-size:0.82rem" onchange="updateRoomTypes()">
                    ${typeof getResortNames === 'function' ? getResortNames().map(r => '<option value=\"'+r+'\">'+r+'</option>').join('') : '<option>Loading...</option>'}
                </select></div>
                <div><label for="calc-room" style="font-size:0.75rem;color:var(--grey)">Room Type</label><select id="calc-room" style="width:100%;padding:0.4rem;border-radius:6px;border:1px solid var(--border);font-size:0.82rem"></select></div>
                <div><label for="calc-checkin" style="font-size:0.75rem;color:var(--grey)">Check-in</label><input type="date" id="calc-checkin" onchange="updateRoomTypes()" style="width:100%;padding:0.4rem;border-radius:6px;border:1px solid var(--border);font-size:0.82rem"/></div>
                <div><label for="calc-checkout" style="font-size:0.75rem;color:var(--grey)">Check-out</label><input type="date" id="calc-checkout" style="width:100%;padding:0.4rem;border-radius:6px;border:1px solid var(--border);font-size:0.82rem"/></div>
                <button class="btn btn-primary" onclick="doCalculate()">Calculate</button>
            </div>
            <div id="calc-result" style="font-size:0.9rem" role="status" aria-live="polite" aria-atomic="true"></div>
        </div>

        <!-- Resort Comparison -->
        <div class="section">
            <div class="section-header"><h2>⚡ Best Options (for your dates)</h2></div>
            <p style="font-size:0.85rem;color:var(--grey);margin-bottom:0.5rem">You have <strong>${pts.remaining} points</strong> remaining. Enter dates above and click Calculate to see cheapest options across all resorts.</p>
            <div style="display:flex;flex-wrap:wrap;gap:0.5rem;margin-bottom:0.5rem">
                <div><label for="best-size" style="font-size:0.75rem;color:var(--grey)">Room size</label><br><select id="best-size" onchange="renderBestOptions()" style="padding:0.4rem;border-radius:6px;border:1px solid var(--border);font-size:0.82rem">
                    <option value="">Any size</option><option value="studio">Studio</option><option value="1br">1 Bedroom</option><option value="2br">2 Bedroom</option><option value="3br">3 Bedroom / Grand Villa</option><option value="other">Cabin, Bungalow, Treehouse</option></select></div>
                <div><label for="best-view" style="font-size:0.75rem;color:var(--grey)">View</label><br><select id="best-view" onchange="renderBestOptions()" style="padding:0.4rem;border-radius:6px;border:1px solid var(--border);font-size:0.82rem">
                    <option value="">Any view</option>${['standard','preferred','lake','mk','value','savanna','concierge','theme-park','premium'].map(v => `<option value="${v}">${esc(({ standard: 'Standard', preferred: 'Preferred', lake: 'Lake', mk: 'Magic Kingdom', value: 'Value', savanna: 'Savanna', concierge: 'Concierge', 'theme-park': 'Theme Park', premium: 'Premium' })[v])}</option>`).join('')}</select></div>
                <div><label for="best-party" style="font-size:0.75rem;color:var(--grey)">Party size</label><br><input type="number" id="best-party" min="1" max="12" step="1" placeholder="people" onchange="renderBestOptions()" style="width:5.5rem;padding:0.4rem;border-radius:6px;border:1px solid var(--border);font-size:0.82rem"/></div>
            </div>
            <div id="best-options"></div>
        </div>

        <!-- Lifetime Stats -->
        <div class="section" style="background:linear-gradient(135deg,var(--light),var(--white));border:none">
            <h2 style="font-size:0.9rem;margin-bottom:0.75rem">📊 Lifetime Stats</h2>
            ${(() => {
                const allRes = appData.reservations.filter(r => r.status !== 'waitlist');
                const completed = allRes.filter(r => parseLocalDate(r.checkOut) < new Date());
                const totalPtsUsed = allRes.reduce((s,r) => s + r.points, 0);
                const totalNights = allRes.reduce((s,r) => s + r.nights, 0);
                const resorts = {};
                allRes.forEach(r => { resorts[r.resort] = (resorts[r.resort]||0) + 1; });
                const favResort = Object.entries(resorts).sort((a,b) => b[1]-a[1])[0];
                const avgPpn = totalNights > 0 ? (totalPtsUsed / totalNights).toFixed(1) : 0;
                // Cash value uses the rate the user entered for each use year (F9). No default rate: years without one are left out.
                let estValue = 0, unpricedPts = 0, pricedYears = 0;
                allRes.forEach(r => { const rate = getCashRate(r.useYear); if (rate === null) unpricedPts += r.points; else { estValue += r.points * rate; pricedYears++; } });
                const valueHtml = pricedYears > 0
                    ? `<strong>${fmtMoney(estValue)}</strong> <span style="font-size:0.75rem;color:var(--grey)">(at your rates${unpricedPts ? '; ' + unpricedPts.toLocaleString() + ' pts in years with no rate not counted' : ''})</span>`
                    : `<span id="lifetime-value-prompt" style="font-size:0.8rem;color:var(--orange)">Set your cash value per point to see this</span> <a href="#cash-view" style="font-size:0.75rem">set a rate</a>`;
                return `<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:0.75rem;font-size:0.85rem">
                    <div><span style="color:var(--grey)">Trips Taken</span><br><strong>${completed.length}</strong></div>
                    <div><span style="color:var(--grey)">Total Nights</span><br><strong>${totalNights}</strong></div>
                    <div><span style="color:var(--grey)">Points Used</span><br><strong>${totalPtsUsed.toLocaleString()}</strong></div>
                    <div><span style="color:var(--grey)">Avg Pts/Night</span><br><strong>${avgPpn}</strong></div>
                    <div id="lifetime-value"><span style="color:var(--grey)">Cash Value of Points Used</span><br>${valueHtml}</div>
                    <div><span style="color:var(--grey)">Favourite Resort</span><br><strong>${favResort ? esc(favResort[0]) : '—'}</strong></div>
                </div>`;
            })()}
        </div>

        <!-- Points Strategy: Cost Analysis -->
        <div class="section">
            <div class="section-header"><h2>💰 Points Strategy</h2></div>
            ${(() => {
                // Points-only figures. Maintenance fee and resale rates are not shown: the app holds no
                // verified rate for the user's contracts, and a made-up rate gives a made-up cost.
                const yearRes = appData.reservations.filter(r => r.useYear === currentUseYear && r.status !== 'waitlist');
                const yearNights = yearRes.reduce((s,r) => s + r.nights, 0);
                const yearPpn = yearNights > 0 ? (pts.used / yearNights).toFixed(1) : '0';
                const usedPct = pts.totalAvailable > 0 ? Math.round(pts.used / pts.totalAvailable * 100) : 0;
                return `<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:1rem">
                    <div style="padding:0.75rem;background:var(--light);border-radius:10px">
                        <div style="font-size:0.75rem;color:var(--grey);text-transform:uppercase">Annual Allocation</div>
                        <div style="font-size:1.3rem;font-weight:800;color:var(--navy)">${getTotalPoints()} pts</div>
                        <div style="font-size:0.75rem;color:var(--grey);margin-top:0.3rem">
                            ${getAllContracts().map(c => `${esc(c.resort)}: ${c.points}`).join(' | ')}
                        </div>
                    </div>
                    <div style="padding:0.75rem;background:var(--light);border-radius:10px">
                        <div style="font-size:0.75rem;color:var(--grey);text-transform:uppercase">Used in ${getUseYearLabel(currentUseYear)}</div>
                        <div style="font-size:1.3rem;font-weight:800;color:var(--green)">${pts.used} of ${pts.totalAvailable} pts</div>
                        <div style="font-size:0.75rem;color:var(--grey)">${usedPct}% used, ${pts.remaining} remaining</div>
                    </div>
                    <div style="padding:0.75rem;background:var(--light);border-radius:10px">
                        <div style="font-size:0.75rem;color:var(--grey);text-transform:uppercase">Points Per Night, ${getUseYearLabel(currentUseYear)}</div>
                        <div style="font-size:1.3rem;font-weight:800;color:var(--purple)">${yearPpn}</div>
                        <div style="font-size:0.75rem;color:var(--grey)">${pts.used} pts over ${yearNights} booked nights</div>
                    </div>
                </div>
                <div style="font-size:0.75rem;color:var(--grey);margin-top:0.5rem">The app has no verified rates for your contracts, so dollar figures only use the rates you enter below.</div>
                ${buildCashHtml()}`;
            })()}
        </div>

        <!-- Achievement Badges -->
        <div class="section">
            <div class="section-header"><h2>🏆 Achievements</h2></div>
            ${(() => {
                const allRes = appData.reservations.filter(r => r.status !== 'waitlist');
                const completed = allRes.filter(r => parseLocalDate(r.checkOut) < new Date());
                const totalNights = allRes.reduce((s,r) => s + r.nights, 0);
                const totalPts = allRes.reduce((s,r) => s + r.points, 0);
                const uniqueResorts = new Set(allRes.map(r => r.resort)).size;
                const rideStats = typeof getRideStats === 'function' ? getRideStats() : { done: 0, total: 1 };

                const badges = [
                    { icon: '🏰', name: 'First Trip', desc: 'Complete your first DVC stay', earned: completed.length >= 1 },
                    { icon: '🎉', name: 'Frequent Flyer', desc: '5+ trips completed', earned: completed.length >= 5 },
                    { icon: '🌟', name: 'DVC Veteran', desc: '10+ trips completed', earned: completed.length >= 10 },
                    { icon: '🗺️', name: 'Resort Explorer', desc: 'Stay at 3+ different resorts', earned: uniqueResorts >= 3 },
                    { icon: '🏨', name: 'Resort Collector', desc: 'Stay at 5+ different resorts', earned: uniqueResorts >= 5 },
                    { icon: '🌙', name: 'Night Owl', desc: '50+ total nights', earned: totalNights >= 50 },
                    { icon: '💯', name: 'Century Club', desc: '100+ total nights', earned: totalNights >= 100 },
                    { icon: '🎢', name: 'Thrill Seeker', desc: 'Ride 10+ attractions', earned: rideStats.done >= 10 },
                    { icon: '⭐', name: 'Completionist', desc: 'Ride every attraction', earned: rideStats.done >= rideStats.total && rideStats.total > 0 },
                    { icon: '📊', name: 'Points Master', desc: 'Use 1000+ points total', earned: totalPts >= 1000 },
                    { icon: '💎', name: 'Diamond Member', desc: 'Use 5000+ points total', earned: totalPts >= 5000 },
                    { icon: '🏠', name: 'Home Away From Home', desc: 'Stay at your home resort 5+ times', earned: allRes.filter(r => r.resort === 'Old Key West').length >= 5 },
                ];

                const earned = badges.filter(b => b.earned).length;
                return `<div style="font-size:0.82rem;color:var(--grey);margin-bottom:0.75rem">${earned}/${badges.length} unlocked</div>
                <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(160px,1fr));gap:0.5rem">
                    ${badges.map(b => `<div style="padding:0.6rem;border-radius:10px;text-align:center;
                        background:${b.earned ? 'linear-gradient(135deg,rgba(139,92,246,0.08),rgba(245,176,65,0.08))' : 'var(--light)'};
                        border:1px solid ${b.earned ? 'var(--gold)' : 'var(--border)'};
                        opacity:${b.earned ? '1' : '0.5'};transition:all 0.2s">
                        <div style="font-size:1.5rem;${b.earned ? '' : 'filter:grayscale(1)'}">${b.icon}</div>
                        <div style="font-size:0.78rem;font-weight:700;margin-top:0.2rem">${b.name}</div>
                        <div style="font-size:0.75rem;color:var(--grey)">${b.desc}</div>
                        ${b.earned ? '<div style="font-size:0.75rem;color:var(--gold);margin-top:0.2rem">✨ Unlocked!</div>' : ''}
                    </div>`).join('')}
                </div>`;
            })()}
        </div>

        <!-- Trip Journal -->
        <div class="section">
            <div class="section-header"><h2>📔 Trip Journal</h2><button class="btn btn-small" onclick="showJournalModal()">+ Add Entry</button></div>
            ${(() => {
                const journal = appData.journal || [];
                if (journal.length === 0) return '<p class="empty">No journal entries yet. Add memories after each trip!</p>';
                return journal.slice().sort((a,b) => parseLocalDate(b.date) - parseLocalDate(a.date)).map(j => `
                    <div style="padding:0.75rem;border-left:3px solid var(--gold);margin-bottom:0.6rem;background:var(--light);border-radius:0 8px 8px 0">
                        <div style="display:flex;justify-content:space-between;align-items:center">
                            <strong style="font-size:0.85rem">${esc(j.title)}</strong>
                            <span style="font-size:0.75rem;color:var(--grey)">${formatDate(j.date)}</span>
                        </div>
                        <div style="font-size:0.8rem;color:var(--grey);margin-top:0.3rem">${esc(j.entry)}</div>
                        ${Array.isArray(j.highlights) && j.highlights.length ? `<div style="font-size:0.75rem;margin-top:0.3rem">${j.highlights.map(h => '<span style="background:var(--gold-light);padding:0.1rem 0.4rem;border-radius:4px;font-size:0.75rem;margin-right:0.3rem">'+esc(h)+'</span>').join('')}</div>` : ''}
                    </div>
                `).join('');
            })()}
        </div>

        <!-- Share Link -->
        <div class="section">
            <div class="section-header"><h2>🔗 Share Trip Plan</h2></div>
            <p style="font-size:0.82rem;color:var(--grey);margin-bottom:0.5rem">Generate a link to share your upcoming trips with family (no login needed).</p>
            <button class="btn btn-secondary" onclick="generateShareLink()">Generate Share Link</button>
            <div id="share-link-output" style="margin-top:0.5rem;font-size:0.8rem;word-break:break-all"></div>
        </div>

        <!-- Toolbar -->
        <div class="toolbar">
            <button class="btn btn-secondary" onclick="exportCalendar()">📅 Export to Calendar (.ics)</button>
            <button class="btn btn-secondary" onclick="exportData()">📥 Export JSON</button>
            <button class="btn btn-secondary" onclick="importData()">📤 Import JSON</button>
            <button class="btn btn-secondary" onclick="showBackupsModal()">🗂 Backups</button>
            <button class="btn btn-secondary" onclick="window.print()">🖨️ Print</button>
        </div>
    </div>

    <div id="modal-root"></div>
    `;
}
