// ============ CHARTS ============
function buildDonutSvg() {
    const allContracts = getAllContracts();
    const total = allContracts.reduce((s, c) => s + c.points, 0);
    let cumAngle = 0;
    const paths = allContracts.map(c => {
        const pct = total > 0 ? c.points / total : 0;
        const startAngle = cumAngle;
        cumAngle += pct * 360;
        const endAngle = cumAngle;
        return describeArc(70, 70, 50, startAngle, endAngle, c.color, c.resort + ' (' + (c.id || '') + '): ' + c.points + ' pts');
    });
    return `<svg class="donut-svg" viewBox="0 0 140 140" role="img" aria-label="Points by contract">${paths.join('')}<circle cx="70" cy="70" r="30" fill="var(--white)"/><text x="70" y="67" text-anchor="middle" font-size="14" font-weight="700" fill="currentColor">${total}</text><text x="70" y="82" text-anchor="middle" font-size="8" fill="var(--grey)">pts/yr</text></svg>`;
}

function describeArc(cx, cy, r, startAngle, endAngle, color, label) {
    if (endAngle - startAngle >= 360) endAngle = startAngle + 359.99;
    const s = polarToCartesian(cx, cy, r, startAngle);
    const e = polarToCartesian(cx, cy, r, endAngle);
    const large = endAngle - startAngle > 180 ? 1 : 0;
    return `<path d="M${cx},${cy} L${s.x},${s.y} A${r},${r} 0 ${large} 1 ${e.x},${e.y} Z" fill="${esc(color)}" opacity="0.85"><title>${esc(label)}</title></path>`;
}

function polarToCartesian(cx, cy, r, angle) {
    const rad = (angle - 90) * Math.PI / 180;
    return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) };
}

function buildBurnChart() {
    const reservations = appData.reservations.filter(r => r.useYear === currentUseYear && r.status !== 'waitlist').sort(byCheckIn);
    if (reservations.length === 0) return '<p class="empty">No reservations to chart.</p>';
    
    const pts = getPointsForYear(currentUseYear);
    const total = pts.totalAvailable;
    let remaining = total;
    const bars = reservations.map(r => {
        remaining -= r.points;
        return { label: r.resort, short: r.resort.substring(0, 8), date: r.checkIn, remaining, used: r.points };
    });

    const maxH = 180;
    const barW = Math.min(60, Math.floor(800 / (bars.length + 1)));
    const chartW = (bars.length + 1) * (barW + 10);
    
    let html = `<div style="overflow-x:auto"><div class="burn-chart" style="width:${Math.max(chartW, 300)}px; height:${maxH}px">`;
    // Starting bar (full)
    html += `<div class="burn-bar" style="left:10px; height:${maxH-10}px; width:${barW}px; background:var(--green); opacity:0.3"></div>`;
    
    bars.forEach((b, i) => {
        const h = Math.max(5, total > 0 ? (b.remaining / total) * (maxH - 10) : 0);
        const left = (i + 1) * (barW + 10) + 10;
        const color = b.remaining < 0 ? 'var(--red)' : b.remaining < 100 ? 'var(--orange)' : 'var(--blue)';
        html += `<div class="burn-bar" style="left:${left}px; height:${h}px; width:${barW}px; background:${color}" title="${esc(b.label)}, ${esc(formatDate(b.date))}: ${b.remaining} pts remaining"></div>`;
    });
    html += `</div><div class="burn-labels" style="width:${Math.max(chartW,300)}px"><span>Start (${total})</span>`;
    bars.forEach(b => html += `<span title="${esc(b.label)}">${esc(b.short)}<br>${b.remaining}</span>`);
    html += '</div></div>';
    return html;
}

function buildCalendar() {
    const monthNames = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
    const startMonth = getUseYearMonth() - 1; // 0-based
    const months = monthNames.slice(startMonth).concat(monthNames.slice(0, startMonth));
    const reservations = appData.reservations.filter(r => r.useYear === currentUseYear);
    
    let html = '<div class="calendar-grid">';
    months.forEach((m, i) => {
        const monthNum = (i + startMonth) % 12;
        const year = i + startMonth < 12 ? currentUseYear : currentUseYear + 1;
        const hasRes = reservations.some(r => {
            const ci = parseLocalDate(r.checkIn);
            const co = parseLocalDate(r.checkOut);
            const monthStart = new Date(year, monthNum, 1);
            const monthEnd = new Date(year, monthNum + 1, 0);
            return ci <= monthEnd && co >= monthStart;
        });
        const resInMonth = reservations.filter(r => {
            const ci = parseLocalDate(r.checkIn);
            return ci.getMonth() === monthNum && ci.getFullYear() === year;
        });
        html += `<div class="cal-month ${hasRes ? 'has-res' : ''}"><div class="cal-month-label">${m}</div>`;
        resInMonth.forEach(() => html += '<span class="cal-res-dot"></span>');
        html += '</div>';
    });
    html += '</div>';
    return html;
}
