// ============================================================
// WALT DISNEY WORLD PARK DATA
// ============================================================

const PARKS = {
    'Magic Kingdom': {
        icon: '🏰',
        area: 'Magic Kingdom Area',
        typicalHours: { open: '9:00 AM', close: '10:00 PM' },
        earlyEntry: '8:30 AM', // DVC/Resort guest perk
        description: 'The most iconic Disney park — Cinderella Castle, classic rides, fireworks.',
        lands: ['Main Street U.S.A.', 'Adventureland', 'Frontierland', 'Liberty Square', 'Fantasyland', 'Tomorrowland'],
        topRides: [
            { name: 'Space Mountain', type: 'Thrill', height: '44"', lightning: true, tier: 'Individual' },
            { name: 'Big Thunder Mountain', type: 'Thrill', height: '40"', lightning: true, tier: 'Individual' },
            { name: 'Seven Dwarfs Mine Train', type: 'Thrill', height: '38"', lightning: true, tier: 'Individual' },
            { name: 'Pirates of the Caribbean', type: 'Classic', height: null, lightning: true, tier: 'Multi' },
            { name: 'Haunted Mansion', type: 'Classic', height: null, lightning: true, tier: 'Multi' },
            { name: 'Jungle Cruise', type: 'Classic', height: null, lightning: true, tier: 'Multi' },
            { name: 'TRON Lightcycle / Run', type: 'Thrill', height: '48"', lightning: true, tier: 'Individual' },
            { name: "Tiana's Bayou Adventure", type: 'Thrill', height: '40"', lightning: true, tier: 'Individual' },
            { name: "it's a small world", type: 'Family', height: null, lightning: false, tier: null },
            { name: 'Peter Pan\'s Flight', type: 'Classic', height: null, lightning: true, tier: 'Multi' },
            { name: 'Buzz Lightyear', type: 'Family', height: null, lightning: true, tier: 'Multi' },
        ],
        fireworks: { name: 'Happily Ever After', time: '9:00 PM or 10:00 PM', notes: 'Check schedule — varies by season' },
        bestDays: ['Tuesday', 'Wednesday', 'Thursday'],
        busiestDays: ['Saturday', 'Monday'],
    },
    'EPCOT': {
        icon: '🌍',
        area: 'EPCOT Area',
        typicalHours: { open: '9:00 AM', close: '9:00 PM' },
        earlyEntry: '8:30 AM',
        description: 'Future World + World Showcase. Amazing food, festivals, and Guardians of the Galaxy.',
        lands: ['World Celebration', 'World Discovery', 'World Nature', 'World Showcase'],
        topRides: [
            { name: 'Guardians of the Galaxy: Cosmic Rewind', type: 'Thrill', height: '42"', lightning: true, tier: 'Individual' },
            { name: 'Test Track', type: 'Thrill', height: '40"', lightning: true, tier: 'Individual' },
            { name: 'Frozen Ever After', type: 'Family', height: null, lightning: true, tier: 'Individual' },
            { name: 'Remy\'s Ratatouille Adventure', type: 'Family', height: null, lightning: true, tier: 'Multi' },
            { name: 'Soarin\' Around the World', type: 'Family', height: '40"', lightning: true, tier: 'Multi' },
            { name: 'Spaceship Earth', type: 'Classic', height: null, lightning: true, tier: 'Multi' },
            { name: 'Living with the Land', type: 'Family', height: null, lightning: true, tier: 'Multi' },
            { name: 'Journey of Water', type: 'Walk-through', height: null, lightning: false, tier: null },
        ],
        fireworks: { name: 'Luminous', time: '9:00 PM', notes: 'World Showcase Lagoon' },
        bestDays: ['Tuesday', 'Wednesday'],
        busiestDays: ['Saturday', 'Friday'],
        festivals: [
            { name: 'Festival of the Arts', months: [1, 2], dates: 'Mid-Jan to Mid-Feb' },
            { name: 'Flower & Garden Festival', months: [3, 4, 5, 6], dates: 'Mar to early Jul' },
            { name: 'Food & Wine Festival', months: [7, 8, 9, 10, 11], dates: 'Late Jul to Nov' },
            { name: 'Festival of the Holidays', months: [11, 12], dates: 'Late Nov to Dec 30' },
        ],
    },
    'Hollywood Studios': {
        icon: '🎬',
        area: 'EPCOT Area',
        typicalHours: { open: '8:30 AM', close: '9:00 PM' },
        earlyEntry: '8:00 AM',
        description: 'Star Wars, Toy Story, Tower of Terror. Compact park, big rides.',
        lands: ['Hollywood Boulevard', 'Sunset Boulevard', 'Toy Story Land', 'Star Wars: Galaxy\'s Edge', 'Animation Courtyard'],
        topRides: [
            { name: 'Star Wars: Rise of the Resistance', type: 'Thrill', height: '40"', lightning: true, tier: 'Individual' },
            { name: 'Tower of Terror', type: 'Thrill', height: '40"', lightning: true, tier: 'Individual' },
            { name: 'Slinky Dog Dash', type: 'Thrill', height: '38"', lightning: true, tier: 'Individual' },
            { name: 'Millennium Falcon: Smugglers Run', type: 'Thrill', height: '38"', lightning: true, tier: 'Multi' },
            { name: 'Rock \'n\' Roller Coaster', type: 'Thrill', height: '48"', lightning: true, tier: 'Individual' },
            { name: 'Mickey & Minnie\'s Runaway Railway', type: 'Family', height: null, lightning: true, tier: 'Multi' },
            { name: 'Toy Story Mania!', type: 'Family', height: null, lightning: true, tier: 'Multi' },
            { name: 'Alien Swirling Saucers', type: 'Family', height: '32"', lightning: false, tier: null },
        ],
        fireworks: { name: 'Fantasmic!', time: '8:00 PM or 9:30 PM', notes: 'Not nightly — check schedule' },
        bestDays: ['Wednesday', 'Thursday'],
        busiestDays: ['Saturday', 'Sunday'],
    },
    'Animal Kingdom': {
        icon: '🦁',
        area: 'Animal Kingdom Area',
        typicalHours: { open: '8:00 AM', close: '7:00 PM' },
        earlyEntry: '7:30 AM',
        description: 'Avatar, safari, nature. Usually a half-day park unless you love the theming.',
        lands: ['Discovery Island', 'Pandora - The World of Avatar', 'Africa', 'Asia', 'DinoLand U.S.A.'],
        topRides: [
            { name: 'Avatar Flight of Passage', type: 'Thrill', height: '44"', lightning: true, tier: 'Individual' },
            { name: 'Kilimanjaro Safaris', type: 'Family', height: null, lightning: true, tier: 'Multi' },
            { name: 'Expedition Everest', type: 'Thrill', height: '44"', lightning: true, tier: 'Individual' },
            { name: 'Na\'vi River Journey', type: 'Family', height: null, lightning: true, tier: 'Multi' },
            { name: 'Dinosaur', type: 'Thrill', height: '40"', lightning: true, tier: 'Multi' },
            { name: 'Kali River Rapids', type: 'Thrill', height: '38"', lightning: true, tier: 'Multi' },
            { name: 'Festival of the Lion King', type: 'Show', height: null, lightning: true, tier: 'Multi' },
        ],
        fireworks: null,
        bestDays: ['Wednesday', 'Thursday', 'Friday'],
        busiestDays: ['Saturday', 'Monday'],
    },
};

// ============================================================
// RESORT → PARK TRANSPORTATION
// ============================================================
const RESORT_TRANSPORT = {
    'Old Key West': {
        parks: {
            'Magic Kingdom': { method: 'Bus', time: '15-20 min' },
            'EPCOT': { method: 'Bus', time: '15 min' },
            'Hollywood Studios': { method: 'Bus', time: '15 min' },
            'Animal Kingdom': { method: 'Bus', time: '20 min' },
            'Disney Springs': { method: 'Boat / Bus', time: '10-15 min' },
        },
        walkable: ['Disney Springs (boat)'],
        perks: ['Boat to Disney Springs', 'Quiet/relaxed resort', 'Large rooms', 'Community Hall activities'],
    },
    'Boardwalk': {
        parks: {
            'Magic Kingdom': { method: 'Bus', time: '15-20 min' },
            'EPCOT': { method: 'Walk / Boat', time: '5-10 min walk' },
            'Hollywood Studios': { method: 'Walk / Boat', time: '10-15 min walk' },
            'Animal Kingdom': { method: 'Bus', time: '20 min' },
            'Disney Springs': { method: 'Bus', time: '15 min' },
        },
        walkable: ['EPCOT (International Gateway)', 'Hollywood Studios'],
        perks: ['Walk to EPCOT & Studios', 'Boardwalk entertainment', 'Crescent Lake location', 'Near Beach Club pool'],
    },
    'Saratoga Springs': {
        parks: {
            'Magic Kingdom': { method: 'Bus', time: '15-20 min' },
            'EPCOT': { method: 'Bus', time: '15 min' },
            'Hollywood Studios': { method: 'Bus', time: '15 min' },
            'Animal Kingdom': { method: 'Bus', time: '20 min' },
            'Disney Springs': { method: 'Walk / Boat', time: '5-10 min' },
        },
        walkable: ['Disney Springs'],
        perks: ['Walk to Disney Springs', 'Largest DVC resort', 'Spa', 'Treehouse Villas option'],
    },
    'Animal Kingdom Kidani Village': {
        parks: {
            'Magic Kingdom': { method: 'Bus', time: '20-25 min' },
            'EPCOT': { method: 'Bus', time: '20 min' },
            'Hollywood Studios': { method: 'Bus', time: '20 min' },
            'Animal Kingdom': { method: 'Bus / Walk', time: '5 min' },
            'Disney Springs': { method: 'Bus', time: '20 min' },
        },
        walkable: ['Animal Kingdom (short bus/walk to Jambo)'],
        perks: ['Savanna views from room', 'Closest to Animal Kingdom', 'Sanaa restaurant', 'Animal programs'],
    },
    'Bay Lake Tower': {
        parks: {
            'Magic Kingdom': { method: 'Walk / Monorail', time: '5 min walk' },
            'EPCOT': { method: 'Monorail', time: '15 min' },
            'Hollywood Studios': { method: 'Bus', time: '20 min' },
            'Animal Kingdom': { method: 'Bus', time: '20 min' },
            'Disney Springs': { method: 'Bus', time: '20 min' },
        },
        walkable: ['Magic Kingdom'],
        perks: ['Walk to Magic Kingdom', 'Monorail access', 'Top of the World Lounge (DVC exclusive)', 'Contemporary pool'],
    },
    'Polynesian': {
        parks: {
            'Magic Kingdom': { method: 'Monorail / Walk / Boat', time: '5-10 min' },
            'EPCOT': { method: 'Monorail', time: '10-15 min' },
            'Hollywood Studios': { method: 'Bus', time: '20 min' },
            'Animal Kingdom': { method: 'Bus', time: '20 min' },
            'Disney Springs': { method: 'Bus', time: '20 min' },
        },
        walkable: ['Magic Kingdom (walk/monorail)', 'Grand Floridian (walk)'],
        perks: ['Monorail resort', 'Beach with MK fireworks view', 'Trader Sam\'s', 'Polynesian theming'],
    },
    'Riviera': {
        parks: {
            'Magic Kingdom': { method: 'Bus', time: '20 min' },
            'EPCOT': { method: 'Skyliner / Walk', time: '5-10 min' },
            'Hollywood Studios': { method: 'Skyliner', time: '10 min' },
            'Animal Kingdom': { method: 'Bus', time: '20 min' },
            'Disney Springs': { method: 'Bus', time: '15 min' },
        },
        walkable: ['EPCOT (via Skyliner or walk)'],
        perks: ['Skyliner to EPCOT & Studios', 'Rooftop restaurant (Topolino\'s)', 'Newest DVC resort', 'European theming'],
    },
    'Beach Club Villas': {
        parks: {
            'Magic Kingdom': { method: 'Bus', time: '15-20 min' },
            'EPCOT': { method: 'Walk / Boat', time: '5 min walk' },
            'Hollywood Studios': { method: 'Walk / Boat', time: '15 min walk' },
            'Animal Kingdom': { method: 'Bus', time: '20 min' },
            'Disney Springs': { method: 'Bus', time: '15 min' },
        },
        walkable: ['EPCOT (International Gateway)', 'Hollywood Studios'],
        perks: ['Stormalong Bay (best pool on property)', 'Walk to EPCOT', 'Walk to Boardwalk entertainment'],
    },
    'Boulder Ridge': {
        parks: {
            'Magic Kingdom': { method: 'Boat / Bus', time: '10-15 min' },
            'EPCOT': { method: 'Bus', time: '20 min' },
            'Hollywood Studios': { method: 'Bus', time: '20 min' },
            'Animal Kingdom': { method: 'Bus', time: '15 min' },
            'Disney Springs': { method: 'Bus', time: '20 min' },
        },
        walkable: ['Wilderness Lodge restaurants & pool'],
        perks: ['Boat to Magic Kingdom', 'Beautiful lodge theming', 'Geyser Point Bar', 'Quiet/nature setting'],
    },
    'Copper Creek': {
        parks: {
            'Magic Kingdom': { method: 'Boat / Bus', time: '10-15 min' },
            'EPCOT': { method: 'Bus', time: '20 min' },
            'Hollywood Studios': { method: 'Bus', time: '20 min' },
            'Animal Kingdom': { method: 'Bus', time: '15 min' },
            'Disney Springs': { method: 'Bus', time: '20 min' },
        },
        walkable: ['Wilderness Lodge restaurants & pool'],
        perks: ['Boat to Magic Kingdom', 'Cabin option', 'Boulder Ridge pool', 'Nature setting'],
    },
};

// ============================================================
// DINING HIGHLIGHTS
// ============================================================
const DINING = {
    'Old Key West': {
        onSite: [
            { name: 'Olivia\'s Cafe', type: 'Table Service', cuisine: 'American/Southern', reservations: 'Recommended', dvcDiscount: true },
            { name: 'Good\'s Food to Go', type: 'Quick Service', cuisine: 'American', reservations: 'No', dvcDiscount: false },
            { name: 'Gurgling Suitcase', type: 'Lounge', cuisine: 'Bar/Snacks', reservations: 'No', dvcDiscount: false },
        ],
        nearby: ['Disney Springs (5 min boat) — 60+ restaurants'],
    },
    'Boardwalk': {
        onSite: [
            { name: 'Trattoria al Forno', type: 'Table Service', cuisine: 'Italian', reservations: 'Recommended', dvcDiscount: true },
            { name: 'BoardWalk Deli', type: 'Quick Service', cuisine: 'Sandwiches/Pizza', reservations: 'No', dvcDiscount: false },
            { name: 'AbracadaBar', type: 'Lounge', cuisine: 'Cocktails', reservations: 'No', dvcDiscount: false },
            { name: 'BoardWalk Ice Cream', type: 'Quick Service', cuisine: 'Desserts', reservations: 'No', dvcDiscount: false },
        ],
        nearby: ['EPCOT World Showcase (walk)', 'Beach Club/Yacht Club restaurants', 'Swan & Dolphin'],
    },
    'Saratoga Springs': {
        onSite: [
            { name: 'The Turf Club', type: 'Table Service', cuisine: 'American', reservations: 'Recommended', dvcDiscount: true },
            { name: 'The Artist\'s Palette', type: 'Quick Service', cuisine: 'Various', reservations: 'No', dvcDiscount: false },
        ],
        nearby: ['Disney Springs (walk) — 60+ restaurants including Morimoto, The Boathouse, Wine Bar George'],
    },
    'Animal Kingdom Kidani Village': {
        onSite: [
            { name: 'Sanaa', type: 'Table Service', cuisine: 'Indian/African', reservations: 'Highly Recommended', dvcDiscount: true },
            { name: 'The Mara (Jambo House)', type: 'Quick Service', cuisine: 'African/American', reservations: 'No', dvcDiscount: false },
            { name: 'Jiko (Jambo House)', type: 'Signature', cuisine: 'African-inspired', reservations: 'Required', dvcDiscount: true },
        ],
        nearby: ['Animal Kingdom dining (Yak & Yeti, Flame Tree BBQ)'],
    },
};

// ============================================================
// SPECIAL EVENTS & SEASONAL
// ============================================================
const SPECIAL_EVENTS = {
    2026: [
        { name: 'EPCOT Festival of the Arts', startMonth: 1, endMonth: 2, park: 'EPCOT', icon: '🎨' },
        { name: 'EPCOT Flower & Garden', startMonth: 3, endMonth: 6, park: 'EPCOT', icon: '🌸' },
        { name: 'EPCOT Food & Wine Festival', startMonth: 7, endMonth: 11, park: 'EPCOT', icon: '🍷' },
        { name: "Mickey's Not-So-Scary Halloween Party", startMonth: 8, endMonth: 10, park: 'Magic Kingdom', icon: '🎃', notes: 'Separate ticket, select nights Aug-Oct' },
        { name: "Mickey's Very Merry Christmas Party", startMonth: 11, endMonth: 12, park: 'Magic Kingdom', icon: '🎄', notes: 'Separate ticket, select nights Nov-Dec' },
        { name: 'EPCOT Festival of the Holidays', startMonth: 11, endMonth: 12, park: 'EPCOT', icon: '🕯️' },
    ],
    // 2027 and 2028: festival and party dates are not published or verified yet, so no events are listed.
    // See EVENT_DATA_UNAVAILABLE. Do not copy 2026 dates here.
    2027: [],
    2028: [],
};

// Years whose event data is unavailable (shown in the Park Planner instead of guessed dates)
const EVENT_DATA_UNAVAILABLE = {
    2027: 'Unavailable: 2027 festival and party dates have not been published.',
    2028: 'Unavailable: 2028 festival and party dates have not been published.',
};

// ============================================================
// CROWD CALENDAR (simplified 1-10 scale by month)
// ============================================================
const CROWD_LEVELS = {
    1: 3, 2: 6, 3: 8, 4: 7, 5: 5, 6: 7, 7: 8, 8: 7, 9: 4, 10: 7, 11: 6, 12: 9
    // Jan:3, Feb:6(Presidents), Mar:8(Spring Break), Apr:7, May:5, Jun:7, Jul:8, Aug:7, Sep:4(lowest), Oct:7(Halloween), Nov:6, Dec:9(Holidays)
};

// ============================================================
// DVC MEMBER PERKS
// ============================================================
const DVC_PERKS = [
    { name: 'Early Theme Park Entry', description: '30 min before public opening, every day at all 4 parks' },
    { name: 'Extended Evening Hours', description: 'Extra 2 hours at select parks on select nights (deluxe resort perk)' },
    { name: 'DVC Moonlight Magic', description: 'Exclusive after-hours events at parks (free, select dates)' },
    { name: 'DVC Member Lounge', description: 'Exclusive lounge at EPCOT (Imagination pavilion)' },
    { name: 'Dining Discounts', description: 'Up to 20% off at select table-service restaurants (Mon-Thu)' },
    { name: 'Spa Discounts', description: '15% off services at select resort spas' },
    { name: 'Merchandise Discounts', description: '10-20% at select shops' },
    { name: 'Annual Pass Discount', description: 'Discount on WDW Annual Passes' },
    { name: 'Top of the World Lounge', description: 'Exclusive rooftop bar at Bay Lake Tower (DVC members only)' },
];

// ============================================================
// HELPER FUNCTIONS
// ============================================================

function getEventsForTrip(checkIn, checkOut) {
    const ci = parseLocalDate(checkIn);
    const co = parseLocalDate(checkOut);
    const events = [];
    // A stay can cross 31 Dec, so look at every calendar year from check-in to check-out.
    for (let year = ci.getFullYear(); year <= co.getFullYear(); year++) {
        (SPECIAL_EVENTS[year] || []).forEach(e => {
            const eventStart = new Date(year, e.startMonth - 1, 1);
            const eventEnd = new Date(year, e.endMonth, 0); // Last day of end month
            if (ci <= eventEnd && co >= eventStart) events.push(e);
        });
    }
    return events;
}
// Notice text for every calendar year of the stay that has no event data (checkOut optional).
function getEventDataNotice(checkIn, checkOut) {
    const first = parseLocalDate(checkIn).getFullYear();
    const last = checkOut ? parseLocalDate(checkOut).getFullYear() : first;
    const notes = [];
    for (let year = first; year <= last; year++) {
        if (EVENT_DATA_UNAVAILABLE[year]) notes.push(EVENT_DATA_UNAVAILABLE[year]);
    }
    return notes.length ? notes.join(' ') : null;
}
function getCrowdLevel(month) {
    return CROWD_LEVELS[month] || 5;
}

function getCrowdLabel(level) {
    if (level <= 3) return { text: 'Low', color: '#10b981' };
    if (level <= 5) return { text: 'Moderate', color: '#F59E0B' };
    if (level <= 7) return { text: 'Busy', color: '#F97316' };
    return { text: 'Very Busy', color: '#EF4444' };
}

function getTransportForResort(resort) {
    // Try exact match first, then partial
    if (RESORT_TRANSPORT[resort]) return RESORT_TRANSPORT[resort];
    for (const key of Object.keys(RESORT_TRANSPORT)) {
        if (resort.includes(key) || key.includes(resort)) return RESORT_TRANSPORT[key];
    }
    return null;
}

function getDiningForResort(resort) {
    if (DINING[resort]) return DINING[resort];
    for (const key of Object.keys(DINING)) {
        if (resort.includes(key) || key.includes(resort)) return DINING[key];
    }
    return null;
}

function suggestParkDays(checkIn, checkOut) {
    const days = [];
    let current = parseLocalDate(checkIn);
    const end = parseLocalDate(checkOut);
    const parkOrder = ['Magic Kingdom', 'EPCOT', 'Hollywood Studios', 'Animal Kingdom'];
    let parkIdx = 0;

    while (current < end) {
        const dayOfWeek = current.toLocaleDateString('en-US', { weekday: 'long' });
        const dayNum = current.getDay();

        // Smart park suggestions based on crowd patterns
        let suggestedPark;
        if (dayNum === 2 || dayNum === 3) suggestedPark = 'Magic Kingdom'; // Tue/Wed = best for MK
        else if (dayNum === 4) suggestedPark = 'Hollywood Studios';
        else if (dayNum === 5) suggestedPark = 'EPCOT'; // Friday = Food & Wine evening
        else if (dayNum === 1) suggestedPark = 'Animal Kingdom'; // Monday = early start, AK opens earliest
        else suggestedPark = parkOrder[parkIdx % 4];

        days.push({
            date: toISODate(current),
            dayOfWeek,
            suggestedPark,
            icon: PARKS[suggestedPark]?.icon || '🎢',
        });

        parkIdx++;
        current = new Date(current);
        current.setDate(current.getDate() + 1);
    }
    return days;
}


// ============================================================
// MISSING RESORT: GRAND FLORIDIAN
// ============================================================
RESORT_TRANSPORT['Grand Floridian'] = {
    parks: {
        'Magic Kingdom': { method: 'Monorail / Walk / Boat', time: '5 min' },
        'EPCOT': { method: 'Monorail', time: '10-15 min' },
        'Hollywood Studios': { method: 'Bus', time: '20 min' },
        'Animal Kingdom': { method: 'Bus', time: '20 min' },
        'Disney Springs': { method: 'Bus', time: '20 min' },
    },
    walkable: ['Magic Kingdom (walk/monorail)', 'Polynesian (walk)'],
    perks: ['Monorail resort', 'Walk to Magic Kingdom', 'Flagship Disney resort', 'Victoria & Albert\'s', 'Grand 1 yacht'],
};

RESORT_TRANSPORT['Animal Kingdom Kidani Village'] = RESORT_TRANSPORT['Animal Kingdom Kidani Village'] || {
    parks: {
        'Magic Kingdom': { method: 'Bus', time: '20-25 min' },
        'EPCOT': { method: 'Bus', time: '20 min' },
        'Hollywood Studios': { method: 'Bus', time: '20 min' },
        'Animal Kingdom': { method: 'Bus / Walk', time: '5 min' },
        'Disney Springs': { method: 'Bus', time: '20 min' },
    },
    walkable: ['Animal Kingdom (short bus)'],
    perks: ['Savanna views', 'Closest to Animal Kingdom', 'Sanaa restaurant', 'Animal programs'],
};

DINING['Grand Floridian'] = {
    onSite: [
        { name: "Victoria & Albert's", type: 'Signature (Fine Dining)', cuisine: 'Prix Fixe', reservations: 'Required (60 days)', dvcDiscount: false },
        { name: 'Narcoossee\'s', type: 'Signature', cuisine: 'Seafood', reservations: 'Highly Recommended', dvcDiscount: true },
        { name: 'Citricos', type: 'Signature', cuisine: 'Mediterranean', reservations: 'Recommended', dvcDiscount: true },
        { name: '1900 Park Fare', type: 'Character Dining', cuisine: 'Buffet', reservations: 'Required', dvcDiscount: false },
        { name: 'Grand Floridian Cafe', type: 'Table Service', cuisine: 'American', reservations: 'Recommended', dvcDiscount: true },
        { name: 'Enchanted Rose', type: 'Lounge', cuisine: 'Cocktails/Small Plates', reservations: 'Walk-up', dvcDiscount: false },
    ],
    nearby: ['Polynesian (monorail/walk)', 'Contemporary (monorail)', 'Magic Kingdom dining'],
};

// ============================================================
// RIDE CHECKLIST FEATURE
// ============================================================
const ALL_RIDES = {};
Object.entries(PARKS).forEach(([parkName, park]) => {
    ALL_RIDES[parkName] = park.topRides.filter(r => r.type !== 'Closed').map(r => ({
        ...r,
        park: parkName,
        parkIcon: park.icon,
    }));
});

function getRideChecklist() {
    const saved = localStorage.getItem('dvc-ride-checklist');
    return saved ? JSON.parse(saved) : {};
}

function saveRideChecklist(checklist) {
    localStorage.setItem('dvc-ride-checklist', JSON.stringify(checklist));
}

function toggleRide(park, rideName) {
    const checklist = getRideChecklist();
    const key = `${park}|${rideName}`;
    checklist[key] = !checklist[key];
    saveRideChecklist(checklist);
    // Re-render if function exists
    if (typeof render === 'function') render();
}

function getRideStats() {
    const checklist = getRideChecklist();
    const total = Object.values(ALL_RIDES).flat().length;
    const done = Object.values(checklist).filter(v => v).length;
    return { total, done, pct: total > 0 ? Math.round(done / total * 100) : 0 };
}

// ============================================================
// LIGHTNING LANE PRICING (approximate, varies by date)
// ============================================================
// L1: unverified placeholders, not current Disney prices. Confirm in My Disney Experience.
const PARK_DATA_NOTE = 'Typical patterns only, not verified for 2027 or 2028. Hours, Lightning Lane and event data may be out of date. Confirm in My Disney Experience.';
const LIGHTNING_LANE_PRICES = {
    'Individual': { min: 12, max: 35, note: 'Lightning Lane Single Pass. Price varies by date and demand (unverified)' },
    'Multi': { price: 15, note: 'Lightning Lane Multi Pass (unverified price)' },
};

// ============================================================
// HEIGHT REQUIREMENTS SUMMARY
// ============================================================
function getRidesForHeight(heightInches) {
    const results = { canRide: [], tooShort: [] };
    Object.values(ALL_RIDES).flat().forEach(r => {
        if (!r.height) {
            results.canRide.push(r);
        } else {
            const req = parseInt(r.height);
            if (heightInches >= req) results.canRide.push(r);
            else results.tooShort.push(r);
        }
    });
    return results;
}


// ============================================================
// PARK HOURS BY SEASON (Smart Defaults)
// These are typical hours — actual hours vary daily.
// Override with real data when Disney publishes (60 days out).
// ============================================================
const PARK_HOURS_BY_SEASON = {
    'Magic Kingdom': {
        adventure: { open: '9:00 AM', close: '10:00 PM', earlyEntry: '8:30 AM' },  // Sep
        dream: { open: '9:00 AM', close: '9:00 PM', earlyEntry: '8:30 AM' },       // Jan, early May
        fantasy: { open: '9:00 AM', close: '10:00 PM', earlyEntry: '8:30 AM' },    // late May, Dec
        explore: { open: '9:00 AM', close: '11:00 PM', earlyEntry: '8:30 AM' },    // Summer
        magic: { open: '9:00 AM', close: '10:00 PM', earlyEntry: '8:30 AM' },      // Oct-Nov
        wonder: { open: '9:00 AM', close: '10:00 PM', earlyEntry: '8:30 AM' },     // Feb-Apr
        premier: { open: '8:00 AM', close: '12:00 AM', earlyEntry: '7:30 AM' },    // Spring Break, Xmas
    },
    'EPCOT': {
        adventure: { open: '9:00 AM', close: '9:00 PM', earlyEntry: '8:30 AM' },
        dream: { open: '9:00 AM', close: '9:00 PM', earlyEntry: '8:30 AM' },
        fantasy: { open: '9:00 AM', close: '9:00 PM', earlyEntry: '8:30 AM' },
        explore: { open: '9:00 AM', close: '9:00 PM', earlyEntry: '8:30 AM' },
        magic: { open: '9:00 AM', close: '9:00 PM', earlyEntry: '8:30 AM' },
        wonder: { open: '9:00 AM', close: '9:00 PM', earlyEntry: '8:30 AM' },
        premier: { open: '9:00 AM', close: '10:00 PM', earlyEntry: '8:30 AM' },
    },
    'Hollywood Studios': {
        adventure: { open: '8:30 AM', close: '8:30 PM', earlyEntry: '8:00 AM' },
        dream: { open: '8:30 AM', close: '8:00 PM', earlyEntry: '8:00 AM' },
        fantasy: { open: '8:30 AM', close: '9:00 PM', earlyEntry: '8:00 AM' },
        explore: { open: '8:30 AM', close: '9:30 PM', earlyEntry: '8:00 AM' },
        magic: { open: '8:30 AM', close: '9:00 PM', earlyEntry: '8:00 AM' },
        wonder: { open: '8:30 AM', close: '9:00 PM', earlyEntry: '8:00 AM' },
        premier: { open: '8:00 AM', close: '10:00 PM', earlyEntry: '7:30 AM' },
    },
    'Animal Kingdom': {
        adventure: { open: '8:00 AM', close: '7:00 PM', earlyEntry: '7:30 AM' },
        dream: { open: '8:00 AM', close: '6:00 PM', earlyEntry: '7:30 AM' },
        fantasy: { open: '8:00 AM', close: '7:00 PM', earlyEntry: '7:30 AM' },
        explore: { open: '8:00 AM', close: '8:00 PM', earlyEntry: '7:30 AM' },
        magic: { open: '8:00 AM', close: '7:00 PM', earlyEntry: '7:30 AM' },
        wonder: { open: '8:00 AM', close: '7:00 PM', earlyEntry: '7:30 AM' },
        premier: { open: '8:00 AM', close: '8:00 PM', earlyEntry: '7:30 AM' },
    },
};

// ============================================================
// EXTENDED EVENING HOURS (Deluxe Resort / DVC perk)
// Typically one park per night, select nights per week
// ============================================================
const EXTENDED_EVENING = {
    'Monday': { park: 'Magic Kingdom', hours: '11:00 PM - 1:00 AM' },
    'Wednesday': { park: 'EPCOT', hours: '9:00 PM - 11:00 PM' },
    'Thursday': { park: 'Hollywood Studios', hours: '9:00 PM - 11:00 PM' },
    // Note: schedule rotates — these are typical 2026 patterns
};

// ============================================================
// SPECIAL EVENT NIGHTS (MK closes early for these)
// ============================================================
// L13: 2026 dates are as announced, source unverified. 2027 and 2028 stay null until Disney publishes them.
const EVENT_NIGHTS_2026 = {
    'MNSSHP': { // Mickey's Not-So-Scary Halloween Party
        park: 'Magic Kingdom',
        mkCloses: '6:00 PM', // MK closes early to day guests
        eventHours: '7:00 PM - 12:00 AM',
        ticketRequired: true,
        nights: ['Tue', 'Fri'], // Typical nights
        months: [8, 9, 10], // Aug - Oct
        dates: 'Select nights Aug 9 - Oct 31, 2026 (Tuesdays & Fridays typically)',
    },
    'MVMCP': { // Mickey's Very Merry Christmas Party
        park: 'Magic Kingdom',
        mkCloses: '6:00 PM',
        eventHours: '7:00 PM - 12:00 AM',
        ticketRequired: true,
        nights: ['Mon', 'Thu', 'Fri', 'Sun'], // Varies
        months: [11, 12],
        dates: 'Select nights Nov 7 - Dec 20, 2026',
    },
};

// 2027 and 2028 event nights are unavailable (dates not published); null means no event nights are shown.
const EVENT_NIGHTS_2027 = null;
const EVENT_NIGHTS_2028 = null;

// ============================================================
// PARADES & SHOWS SCHEDULE
// ============================================================
const PARADES_AND_SHOWS = {
    'Magic Kingdom': [
        { name: 'Festival of Fantasy Parade', time: '2:00 PM or 3:00 PM', frequency: 'Daily', notes: 'Daytime parade. Usually 3PM in busy season, 2PM in quiet.' },
        { name: 'Disney Starlight: Dream the Night Away', time: '7:45 PM & 10:00 PM', frequency: 'Twice nightly', notes: 'Nighttime electrical parade. Inspired by Main Street Electrical Parade. Two showings most nights.' },
        { name: 'Happily Ever After (Fireworks)', time: '9:00 PM or 10:00 PM', frequency: 'Nightly', notes: 'Castle projection + fireworks. Usually between the two Starlight showings.' },
        { name: 'Let the Magic Begin (Castle show)', time: '9:00 AM', frequency: 'Daily', notes: '5-min show at park opening on castle stage' },
        { name: 'Character Cavalcades', time: 'Throughout the day', frequency: 'Multiple daily', notes: 'Unannounced mini-parades on Main Street' },
    ],
    'EPCOT': [
        { name: 'Luminous (Fireworks)', time: '9:00 PM', frequency: 'Nightly', notes: 'World Showcase Lagoon' },
        { name: 'Character Meet & Greets', time: 'All day', frequency: 'Daily', notes: 'Each World Showcase pavilion' },
    ],
    'Hollywood Studios': [
        { name: 'Fantasmic!', time: '8:00 PM or 9:30 PM', frequency: 'Select nights', notes: 'Not nightly — typically 4-5 nights per week. Check schedule.' },
        { name: 'Disney Junior Play & Dance', time: 'Multiple daily', frequency: 'Daily', notes: 'Animation Courtyard' },
        { name: 'Indiana Jones Stunt Show', time: 'Multiple daily', frequency: 'Daily', notes: 'Check times board' },
    ],
    'Animal Kingdom': [
        { name: 'Festival of the Lion King', time: 'Multiple daily', frequency: 'Daily', notes: 'Shows every hour typically. Theater in Africa.' },
        { name: 'Finding Nemo: The Big Blue and Beyond!', time: 'Multiple daily', frequency: 'Daily', notes: 'Theater in DinoLand' },
        { name: 'Tree of Life Awakenings', time: 'After dark', frequency: 'Every 15 min', notes: 'Projections on Tree of Life — only when park is open after dark' },
        { name: 'Character Flotillas', time: 'Unscheduled', frequency: 'Occasional', notes: 'Characters on boats along Discovery River' },
    ],
};

// ============================================================
// BUILD DAILY SCHEDULE FOR A TRIP
// ============================================================
function getDailySchedule(checkIn, checkOut, resort) {
    const days = [];
    let current = parseLocalDate(checkIn);
    const end = parseLocalDate(checkOut);

    while (current < end) {
        const year = current.getFullYear();
        const month = current.getMonth() + 1;
        const dayOfWeek = current.toLocaleDateString('en-US', { weekday: 'long' });
        const shortDay = current.toLocaleDateString('en-US', { weekday: 'short' });
        const dateStr = toISODate(current);

        // Determine season for each park
        const seasonName = getSeasonNameForDate(current);

        // Get park hours for the day
        const parkHours = {};
        Object.keys(PARK_HOURS_BY_SEASON).forEach(park => {
            const seasonHours = PARK_HOURS_BY_SEASON[park][seasonName];
            if (seasonHours) {
                parkHours[park] = { ...seasonHours };
            }
        });

        // Check for Extended Evening Hours (DVC perk)
        const eeh = EXTENDED_EVENING[dayOfWeek];

        // Check for event nights (MNSSHP / MVMCP)
        let eventNight = null;
        const eventData = ({ 2026: EVENT_NIGHTS_2026, 2027: EVENT_NIGHTS_2027, 2028: EVENT_NIGHTS_2028 }[year]) || {};
        for (const [eventKey, event] of Object.entries(eventData)) {
            if (event.months.includes(month) && event.nights.includes(shortDay)) {
                eventNight = { key: eventKey, ...event };
                // MK closes early on event nights
                if (parkHours['Magic Kingdom']) {
                    parkHours['Magic Kingdom'].close = event.mkCloses + ' ⚠️';
                    parkHours['Magic Kingdom'].eventNote = `${eventKey}: ${event.eventHours} (separate ticket, as announced, source unverified)`;
                }
            }
        }

        // Suggest best park
        let suggestedPark = suggestParkForDay(dayOfWeek, eventNight, eeh);

        days.push({
            date: dateStr,
            dayOfWeek,
            shortDay,
            parkHours,
            extendedEvening: eeh,
            eventNight,
            suggestedPark,
            season: seasonName,
        });

        current = new Date(current);
        current.setDate(current.getDate() + 1);
    }
    return days;
}

function getSeasonNameForDate(date) {
    // Use the published point chart calendar (same for every resort) so 2027/2028 follow Easter/Thanksgiving shifts
    if (typeof getSeasonForDate === 'function') {
        const chartSeason = getSeasonForDate('Old Key West', date.getFullYear(), date);
        if (chartSeason) return chartSeason.name.toLowerCase();
    }
    const month = date.getMonth() + 1;
    const day = date.getDate();
    // Simplified season mapping based on DVC season dates
    if (month === 9) return 'adventure';
    if (month === 1 || (month === 5 && day <= 14)) return 'dream';
    if ((month === 5 && day >= 15) || (month === 6 && day <= 10) || (month === 12 && day <= 23)) return 'fantasy';
    if ((month === 2 && day <= 15) || (month >= 6 && month <= 8)) return 'explore';
    if ((month === 10) || (month === 11 && day <= 24) || (month === 11 && day >= 28)) return 'magic';
    if ((month === 2 && day >= 16) || (month === 3) || (month === 4) || (month === 11 && day >= 25 && day <= 27)) return 'wonder';
    if (month === 12 && day >= 24) return 'premier';
    return 'magic'; // fallback
}

function suggestParkForDay(dayOfWeek, eventNight, eeh) {
    // Avoid MK on event nights (closes early)
    if (eventNight && eventNight.park === 'Magic Kingdom') {
        // Suggest EPCOT or HS instead
        if (dayOfWeek === 'Friday') return 'EPCOT';
        return 'Hollywood Studios';
    }
    // If Extended Evening Hours at a park, suggest that park (stay late!)
    if (eeh) return eeh.park;
    // Default best-day logic
    if (dayOfWeek === 'Tuesday' || dayOfWeek === 'Wednesday') return 'Magic Kingdom';
    if (dayOfWeek === 'Thursday') return 'Hollywood Studios';
    if (dayOfWeek === 'Friday') return 'EPCOT';
    if (dayOfWeek === 'Monday') return 'Animal Kingdom';
    if (dayOfWeek === 'Saturday') return 'EPCOT';
    if (dayOfWeek === 'Sunday') return 'Hollywood Studios';
    return 'Magic Kingdom';
}
