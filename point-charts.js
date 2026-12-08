// DVC Point Charts Data — 2026, 2027, 2028
// 2026, 2027 and 2028: official Disney Vacation Club point chart PDFs (see .agents/tasks/review.md, 'Data sources and gaps').
// tools/verify_charts.py checks every cell against those PDFs. Room keys are the same in every year of a resort, so stays that cross 31 Dec price.
// All WDW DVC Resorts
// Format: { resortName: { year: { seasons: [{ name, dates, roomTypes... }] } } }
// Room type values: { st: sunThu_points, fs: friSat_points }
// Each resort-year also has meta: { source, sourceUrl, retrieved, status } where status is 'confirmed', 'provisional', 'single-source' or 'unverified'.

const POINT_CHARTS = {

    // ============================================================
    // OLD KEY WEST
    // ============================================================
    'Old Key West': {
        2026: {
            meta: { source: 'Disney Vacation Club official PDF', sourceUrl: 'https://documents.disneyvacationclub.com/media/dvc/catalog/resorts/dvc-resorts/CLUB-OKW-2026.pdf', retrieved: '2026-12-07', status: 'confirmed' },
            seasons: [
                { name: 'Adventure', dates: ['Sep 1-Sep 30'], studio: {st:9,fs:13}, '1br': {st:20,fs:25}, '2br': {st:27,fs:35}, '3br': {st:46,fs:56} },
                { name: 'Dream', dates: ['Jan 1-Jan 31','May 1-May 14'], studio: {st:10,fs:14}, '1br': {st:23,fs:26}, '2br': {st:31,fs:35}, '3br': {st:50,fs:59} },
                { name: 'Fantasy', dates: ['May 15-Jun 10','Dec 1-Dec 23'], studio: {st:10,fs:15}, '1br': {st:25,fs:28}, '2br': {st:34,fs:38}, '3br': {st:53,fs:64} },
                { name: 'Explore', dates: ['Feb 1-Feb 15','Jun 11-Aug 31'], studio: {st:11,fs:16}, '1br': {st:26,fs:30}, '2br': {st:36,fs:41}, '3br': {st:56,fs:69} },
                { name: 'Magic', dates: ['Oct 1-Nov 24','Nov 28-Nov 30'], studio: {st:13,fs:17}, '1br': {st:28,fs:34}, '2br': {st:39,fs:44}, '3br': {st:59,fs:71} },
                { name: 'Wonder', dates: ['Feb 16-Mar 28','Apr 6-Apr 30','Nov 25-Nov 27'], studio: {st:15,fs:19}, '1br': {st:31,fs:36}, '2br': {st:42,fs:49}, '3br': {st:66,fs:79} },
                { name: 'Premier', dates: ['Mar 29-Apr 5','Dec 24-Dec 31'], studio: {st:22,fs:26}, '1br': {st:40,fs:50}, '2br': {st:57,fs:65}, '3br': {st:82,fs:106} },
            ]
        },
        2027: {
            meta: { source: 'Disney Vacation Club official PDF', sourceUrl: 'https://documents.disneyvacationclub.com/vision-dam/digital/parks-platform/parks-standard-assets/disney-vacation-club/points/2027_CLUB-OKW.pdf', retrieved: '2026-12-07', status: 'confirmed' },
            seasons: [
                { name: 'Adventure', dates: ['Sep 1-Sep 30'], studio: {st:9,fs:13}, '1br': {st:20,fs:25}, '2br': {st:27,fs:35}, '3br': {st:46,fs:56} },
                { name: 'Dream', dates: ['Jan 1-Jan 31','May 1-May 14'], studio: {st:10,fs:14}, '1br': {st:23,fs:26}, '2br': {st:31,fs:35}, '3br': {st:50,fs:59} },
                { name: 'Fantasy', dates: ['May 15-Jun 10','Dec 1-Dec 23'], studio: {st:10,fs:15}, '1br': {st:25,fs:28}, '2br': {st:34,fs:38}, '3br': {st:53,fs:64} },
                { name: 'Explore', dates: ['Feb 1-Feb 15','Jun 11-Aug 31'], studio: {st:11,fs:16}, '1br': {st:26,fs:30}, '2br': {st:36,fs:41}, '3br': {st:56,fs:69} },
                { name: 'Magic', dates: ['Oct 1-Nov 23','Nov 27-Nov 30'], studio: {st:13,fs:17}, '1br': {st:28,fs:34}, '2br': {st:39,fs:44}, '3br': {st:59,fs:71} },
                { name: 'Wonder', dates: ['Feb 16-Mar 20','Mar 29-Apr 30','Nov 24-Nov 26'], studio: {st:15,fs:19}, '1br': {st:31,fs:36}, '2br': {st:42,fs:49}, '3br': {st:66,fs:79} },
                { name: 'Premier', dates: ['Mar 21-Mar 28','Dec 24-Dec 31'], studio: {st:22,fs:26}, '1br': {st:40,fs:50}, '2br': {st:57,fs:65}, '3br': {st:82,fs:106} },
            ]
        },
        2028: {
            meta: { source: 'Disney Vacation Club official PDF', sourceUrl: 'https://documents.disneyvacationclub.com/vision-dam/digital/parks-platform/parks-global-assets/disney-vacation-club/guest-services/CLUB-OKW-2028.pdf', retrieved: '2026-12-07', status: 'confirmed' },
            seasons: [
                { name: 'Adventure', dates: ['Sep 1-Sep 30'], studio: {st:9,fs:13}, '1br': {st:20,fs:25}, '2br': {st:27,fs:35}, '3br': {st:46,fs:56} },
                { name: 'Dream', dates: ['Jan 1-Jan 31','May 1-May 14'], studio: {st:10,fs:14}, '1br': {st:23,fs:26}, '2br': {st:31,fs:35}, '3br': {st:50,fs:59} },
                { name: 'Fantasy', dates: ['May 15-Jun 10','Aug 9-Aug 31'], studio: {st:10,fs:15}, '1br': {st:25,fs:28}, '2br': {st:34,fs:38}, '3br': {st:53,fs:64} },
                { name: 'Explore', dates: ['Feb 1-Feb 15','Jun 11-Aug 8','Dec 1-Dec 23'], studio: {st:11,fs:16}, '1br': {st:26,fs:30}, '2br': {st:36,fs:41}, '3br': {st:56,fs:69} },
                { name: 'Magic', dates: ['Oct 1-Nov 21','Nov 25-Nov 30'], studio: {st:13,fs:17}, '1br': {st:28,fs:34}, '2br': {st:39,fs:44}, '3br': {st:59,fs:71} },
                { name: 'Wonder', dates: ['Feb 16-Apr 8','Apr 17-Apr 30','Nov 22-Nov 24'], studio: {st:15,fs:19}, '1br': {st:31,fs:36}, '2br': {st:42,fs:49}, '3br': {st:66,fs:79} },
                { name: 'Premier', dates: ['Apr 9-Apr 16','Dec 24-Dec 31'], studio: {st:22,fs:26}, '1br': {st:40,fs:50}, '2br': {st:57,fs:65}, '3br': {st:82,fs:106} },
            ]
        },
    },

    // ============================================================
    // BOARDWALK
    // ============================================================
    'Boardwalk': {
        2026: {
            meta: { source: 'Disney Vacation Club official PDF', sourceUrl: 'https://documents.disneyvacationclub.com/media/dvc/catalog/resorts/dvc-resorts/BWALK-2026.pdf', retrieved: '2026-12-07', status: 'confirmed' },
            seasons: [
                { name: 'Adventure', dates: ['Sep 1-Sep 30'], 'studio-s': {st:10,fs:13}, 'studio-p': {st:14,fs:16}, '1br-s': {st:19,fs:27}, '1br-p': {st:26,fs:29}, '2br-s': {st:29,fs:35}, '2br-p': {st:35,fs:40}, '3br': {st:76,fs:88} },
                { name: 'Dream', dates: ['Jan 1-Jan 31','May 1-May 14'], 'studio-s': {st:10,fs:14}, 'studio-p': {st:15,fs:16}, '1br-s': {st:23,fs:28}, '1br-p': {st:29,fs:34}, '2br-s': {st:32,fs:38}, '2br-p': {st:39,fs:45}, '3br': {st:81,fs:91} },
                { name: 'Fantasy', dates: ['May 15-Jun 10','Dec 1-Dec 23'], 'studio-s': {st:11,fs:15}, 'studio-p': {st:16,fs:17}, '1br-s': {st:24,fs:30}, '1br-p': {st:32,fs:37}, '2br-s': {st:31,fs:41}, '2br-p': {st:41,fs:47}, '3br': {st:88,fs:97} },
                { name: 'Explore', dates: ['Feb 1-Feb 15','Jun 11-Aug 31'], 'studio-s': {st:11,fs:16}, 'studio-p': {st:16,fs:18}, '1br-s': {st:25,fs:31}, '1br-p': {st:35,fs:39}, '2br-s': {st:33,fs:44}, '2br-p': {st:43,fs:47}, '3br': {st:91,fs:102} },
                { name: 'Magic', dates: ['Oct 1-Nov 24','Nov 28-Nov 30'], 'studio-s': {st:14,fs:16}, 'studio-p': {st:18,fs:20}, '1br-s': {st:28,fs:33}, '1br-p': {st:35,fs:41}, '2br-s': {st:39,fs:45}, '2br-p': {st:45,fs:51}, '3br': {st:101,fs:114} },
                { name: 'Wonder', dates: ['Feb 16-Mar 28','Apr 6-Apr 30','Nov 25-Nov 27'], 'studio-s': {st:15,fs:19}, 'studio-p': {st:19,fs:22}, '1br-s': {st:31,fs:36}, '1br-p': {st:39,fs:43}, '2br-s': {st:43,fs:49}, '2br-p': {st:51,fs:55}, '3br': {st:110,fs:124} },
                { name: 'Premier', dates: ['Mar 29-Apr 5','Dec 24-Dec 31'], 'studio-s': {st:22,fs:24}, 'studio-p': {st:28,fs:29}, '1br-s': {st:42,fs:48}, '1br-p': {st:50,fs:56}, '2br-s': {st:60,fs:67}, '2br-p': {st:68,fs:77}, '3br': {st:133,fs:145} },
            ]
        },
        2027: {
            meta: { source: 'Disney Vacation Club official PDF', sourceUrl: 'https://documents.disneyvacationclub.com/vision-dam/digital/parks-platform/parks-standard-assets/disney-vacation-club/points/2027_BWALK.pdf', retrieved: '2026-12-07', status: 'confirmed' },
            seasons: [
                { name: 'Adventure', dates: ['Sep 1-Sep 30'], 'studio-s': {st:10,fs:13}, 'studio-p': {st:14,fs:16}, '1br-s': {st:19,fs:27}, '1br-p': {st:26,fs:29}, '2br-s': {st:29,fs:35}, '2br-p': {st:35,fs:40}, '3br': {st:76,fs:88} },
                { name: 'Dream', dates: ['Jan 1-Jan 31','May 1-May 14'], 'studio-s': {st:10,fs:14}, 'studio-p': {st:15,fs:16}, '1br-s': {st:23,fs:28}, '1br-p': {st:29,fs:34}, '2br-s': {st:32,fs:38}, '2br-p': {st:39,fs:45}, '3br': {st:81,fs:91} },
                { name: 'Fantasy', dates: ['May 15-Jun 10','Dec 1-Dec 23'], 'studio-s': {st:11,fs:15}, 'studio-p': {st:16,fs:17}, '1br-s': {st:24,fs:30}, '1br-p': {st:32,fs:37}, '2br-s': {st:31,fs:41}, '2br-p': {st:41,fs:47}, '3br': {st:88,fs:97} },
                { name: 'Explore', dates: ['Feb 1-Feb 15','Jun 11-Aug 31'], 'studio-s': {st:11,fs:16}, 'studio-p': {st:16,fs:18}, '1br-s': {st:25,fs:31}, '1br-p': {st:35,fs:39}, '2br-s': {st:33,fs:44}, '2br-p': {st:43,fs:47}, '3br': {st:91,fs:102} },
                { name: 'Magic', dates: ['Oct 1-Nov 23','Nov 27-Nov 30'], 'studio-s': {st:14,fs:16}, 'studio-p': {st:18,fs:20}, '1br-s': {st:28,fs:33}, '1br-p': {st:35,fs:41}, '2br-s': {st:39,fs:45}, '2br-p': {st:45,fs:51}, '3br': {st:101,fs:114} },
                { name: 'Wonder', dates: ['Feb 16-Mar 20','Mar 29-Apr 30','Nov 24-Nov 26'], 'studio-s': {st:15,fs:19}, 'studio-p': {st:19,fs:22}, '1br-s': {st:31,fs:36}, '1br-p': {st:39,fs:43}, '2br-s': {st:43,fs:49}, '2br-p': {st:51,fs:55}, '3br': {st:110,fs:124} },
                { name: 'Premier', dates: ['Mar 21-Mar 28','Dec 24-Dec 31'], 'studio-s': {st:22,fs:24}, 'studio-p': {st:28,fs:29}, '1br-s': {st:42,fs:48}, '1br-p': {st:50,fs:56}, '2br-s': {st:60,fs:67}, '2br-p': {st:68,fs:77}, '3br': {st:133,fs:145} },
            ]
        },
        2028: {
            meta: { source: 'Disney Vacation Club official PDF', sourceUrl: 'https://documents.disneyvacationclub.com/vision-dam/digital/parks-platform/parks-global-assets/disney-vacation-club/guest-services/BWALK_2028.pdf', retrieved: '2026-12-07', status: 'confirmed' },
            seasons: [
                { name: 'Adventure', dates: ['Sep 1-Sep 30'], 'studio-s': {st:10,fs:13}, 'studio-p': {st:14,fs:16}, '1br-s': {st:19,fs:27}, '1br-p': {st:26,fs:29}, '2br-s': {st:29,fs:35}, '2br-p': {st:35,fs:40}, '3br': {st:76,fs:88} },
                { name: 'Dream', dates: ['Jan 1-Jan 31','May 1-May 14'], 'studio-s': {st:10,fs:14}, 'studio-p': {st:15,fs:16}, '1br-s': {st:23,fs:28}, '1br-p': {st:29,fs:34}, '2br-s': {st:32,fs:38}, '2br-p': {st:39,fs:45}, '3br': {st:81,fs:91} },
                { name: 'Fantasy', dates: ['May 15-Jun 10','Aug 9-Aug 31'], 'studio-s': {st:11,fs:15}, 'studio-p': {st:16,fs:17}, '1br-s': {st:24,fs:30}, '1br-p': {st:32,fs:37}, '2br-s': {st:32,fs:41}, '2br-p': {st:41,fs:47}, '3br': {st:88,fs:97} },
                { name: 'Explore', dates: ['Feb 1-Feb 15','Jun 11-Aug 8','Dec 1-Dec 23'], 'studio-s': {st:11,fs:16}, 'studio-p': {st:16,fs:18}, '1br-s': {st:25,fs:31}, '1br-p': {st:35,fs:39}, '2br-s': {st:33,fs:44}, '2br-p': {st:43,fs:47}, '3br': {st:89,fs:102} },
                { name: 'Magic', dates: ['Oct 1-Nov 21','Nov 25-Nov 30'], 'studio-s': {st:14,fs:16}, 'studio-p': {st:18,fs:20}, '1br-s': {st:28,fs:33}, '1br-p': {st:35,fs:41}, '2br-s': {st:39,fs:45}, '2br-p': {st:45,fs:51}, '3br': {st:101,fs:114} },
                { name: 'Wonder', dates: ['Feb 16-Apr 8','Apr 17-Apr 30','Nov 22-Nov 24'], 'studio-s': {st:15,fs:19}, 'studio-p': {st:19,fs:22}, '1br-s': {st:31,fs:36}, '1br-p': {st:39,fs:43}, '2br-s': {st:43,fs:49}, '2br-p': {st:51,fs:55}, '3br': {st:110,fs:124} },
                { name: 'Premier', dates: ['Apr 9-Apr 16','Dec 24-Dec 31'], 'studio-s': {st:22,fs:24}, 'studio-p': {st:28,fs:29}, '1br-s': {st:42,fs:48}, '1br-p': {st:50,fs:56}, '2br-s': {st:60,fs:67}, '2br-p': {st:68,fs:77}, '3br': {st:133,fs:145} },
            ]
        },
    },

    // ============================================================
    // SARATOGA SPRINGS
    // ============================================================
    'Saratoga Springs': {
        2026: {
            meta: { source: 'Disney Vacation Club official PDF', sourceUrl: 'https://documents.disneyvacationclub.com/media/dvc/catalog/resorts/dvc-resorts/SSR-2026.pdf', retrieved: '2026-12-07', status: 'confirmed' },
            seasons: [
                { name: 'Adventure', dates: ['Sep 1-Sep 30'], 'studio-s': {st:9,fs:14}, 'studio-p': {st:11,fs:16}, '1br-s': {st:21,fs:27}, '1br-p': {st:24,fs:30}, '2br-s': {st:27,fs:34}, '2br-p': {st:35,fs:39}, '3br-s': {st:63,fs:72}, '3br-p': {st:74,fs:84}, treehouse: {st:38,fs:43} },
                { name: 'Dream', dates: ['Jan 1-Jan 31','May 1-May 14'], 'studio-s': {st:12,fs:15}, 'studio-p': {st:13,fs:17}, '1br-s': {st:24,fs:29}, '1br-p': {st:28,fs:34}, '2br-s': {st:32,fs:36}, '2br-p': {st:38,fs:42}, '3br-s': {st:68,fs:78}, '3br-p': {st:76,fs:89}, treehouse: {st:41,fs:45} },
                { name: 'Fantasy', dates: ['May 15-Jun 10','Dec 1-Dec 23'], 'studio-s': {st:13,fs:15}, 'studio-p': {st:15,fs:18}, '1br-s': {st:26,fs:31}, '1br-p': {st:30,fs:35}, '2br-s': {st:35,fs:39}, '2br-p': {st:39,fs:45}, '3br-s': {st:74,fs:83}, '3br-p': {st:82,fs:94}, treehouse: {st:43,fs:48} },
                { name: 'Explore', dates: ['Feb 1-Feb 15','Jun 11-Aug 31'], 'studio-s': {st:14,fs:16}, 'studio-p': {st:15,fs:19}, '1br-s': {st:28,fs:33}, '1br-p': {st:32,fs:37}, '2br-s': {st:36,fs:39}, '2br-p': {st:41,fs:50}, '3br-s': {st:77,fs:86}, '3br-p': {st:87,fs:98}, treehouse: {st:44,fs:51} },
                { name: 'Magic', dates: ['Oct 1-Nov 24','Nov 28-Nov 30'], 'studio-s': {st:14,fs:17}, 'studio-p': {st:16,fs:19}, '1br-s': {st:30,fs:34}, '1br-p': {st:34,fs:39}, '2br-s': {st:37,fs:45}, '2br-p': {st:46,fs:54}, '3br-s': {st:86,fs:97}, '3br-p': {st:98,fs:112}, treehouse: {st:47,fs:52} },
                { name: 'Wonder', dates: ['Feb 16-Mar 28','Apr 6-Apr 30','Nov 25-Nov 27'], 'studio-s': {st:15,fs:18}, 'studio-p': {st:17,fs:21}, '1br-s': {st:32,fs:36}, '1br-p': {st:38,fs:42}, '2br-s': {st:41,fs:47}, '2br-p': {st:49,fs:59}, '3br-s': {st:93,fs:107}, '3br-p': {st:108,fs:125}, treehouse: {st:51,fs:58} },
                { name: 'Premier', dates: ['Mar 29-Apr 5','Dec 24-Dec 31'], 'studio-s': {st:21,fs:25}, 'studio-p': {st:23,fs:28}, '1br-s': {st:43,fs:47}, '1br-p': {st:49,fs:53}, '2br-s': {st:56,fs:63}, '2br-p': {st:67,fs:75}, '3br-s': {st:113,fs:127}, '3br-p': {st:131,fs:139}, treehouse: {st:66,fs:76} },
            ]
        },
        2027: {
            meta: { source: 'Disney Vacation Club official PDF', sourceUrl: 'https://documents.disneyvacationclub.com/vision-dam/digital/parks-platform/parks-standard-assets/disney-vacation-club/points/2027_SSR.pdf', retrieved: '2026-12-07', status: 'confirmed' },
            seasons: [
                { name: 'Adventure', dates: ['Sep 1-Sep 30'], 'studio-s': {st:9,fs:14}, 'studio-p': {st:11,fs:16}, '1br-s': {st:21,fs:27}, '1br-p': {st:24,fs:30}, '2br-s': {st:27,fs:34}, '2br-p': {st:35,fs:39}, '3br-s': {st:63,fs:72}, '3br-p': {st:74,fs:84}, treehouse: {st:38,fs:43} },
                { name: 'Dream', dates: ['Jan 1-Jan 31','May 1-May 14'], 'studio-s': {st:12,fs:15}, 'studio-p': {st:13,fs:17}, '1br-s': {st:24,fs:29}, '1br-p': {st:28,fs:34}, '2br-s': {st:32,fs:36}, '2br-p': {st:38,fs:42}, '3br-s': {st:68,fs:78}, '3br-p': {st:76,fs:89}, treehouse: {st:41,fs:45} },
                { name: 'Fantasy', dates: ['May 15-Jun 10','Dec 1-Dec 23'], 'studio-s': {st:13,fs:15}, 'studio-p': {st:15,fs:18}, '1br-s': {st:26,fs:31}, '1br-p': {st:30,fs:35}, '2br-s': {st:35,fs:39}, '2br-p': {st:39,fs:45}, '3br-s': {st:74,fs:83}, '3br-p': {st:82,fs:94}, treehouse: {st:43,fs:48} },
                { name: 'Explore', dates: ['Feb 1-Feb 15','Jun 11-Aug 31'], 'studio-s': {st:14,fs:16}, 'studio-p': {st:15,fs:19}, '1br-s': {st:28,fs:33}, '1br-p': {st:32,fs:37}, '2br-s': {st:36,fs:39}, '2br-p': {st:41,fs:50}, '3br-s': {st:77,fs:86}, '3br-p': {st:87,fs:98}, treehouse: {st:44,fs:51} },
                { name: 'Magic', dates: ['Oct 1-Nov 23','Nov 27-Nov 30'], 'studio-s': {st:14,fs:17}, 'studio-p': {st:16,fs:19}, '1br-s': {st:30,fs:34}, '1br-p': {st:34,fs:39}, '2br-s': {st:37,fs:45}, '2br-p': {st:46,fs:54}, '3br-s': {st:86,fs:97}, '3br-p': {st:98,fs:112}, treehouse: {st:47,fs:52} },
                { name: 'Wonder', dates: ['Feb 16-Mar 20','Mar 29-Apr 30','Nov 24-Nov 26'], 'studio-s': {st:15,fs:18}, 'studio-p': {st:17,fs:21}, '1br-s': {st:32,fs:36}, '1br-p': {st:38,fs:42}, '2br-s': {st:41,fs:47}, '2br-p': {st:49,fs:59}, '3br-s': {st:93,fs:107}, '3br-p': {st:108,fs:125}, treehouse: {st:51,fs:58} },
                { name: 'Premier', dates: ['Mar 21-Mar 28','Dec 24-Dec 31'], 'studio-s': {st:21,fs:25}, 'studio-p': {st:23,fs:28}, '1br-s': {st:43,fs:47}, '1br-p': {st:49,fs:53}, '2br-s': {st:56,fs:63}, '2br-p': {st:67,fs:75}, '3br-s': {st:113,fs:127}, '3br-p': {st:131,fs:139}, treehouse: {st:66,fs:76} },
            ]
        },
        2028: {
            meta: { source: 'Disney Vacation Club official PDF', sourceUrl: 'https://documents.disneyvacationclub.com/vision-dam/digital/parks-platform/parks-global-assets/disney-vacation-club/guest-services/SSR-2028.pdf', retrieved: '2026-12-07', status: 'confirmed' },
            seasons: [
                { name: 'Adventure', dates: ['Sep 1-Sep 30'], 'studio-s': {st:9,fs:14}, 'studio-p': {st:11,fs:16}, '1br-s': {st:21,fs:27}, '1br-p': {st:24,fs:30}, '2br-s': {st:27,fs:34}, '2br-p': {st:35,fs:39}, '3br-s': {st:63,fs:72}, '3br-p': {st:74,fs:84}, treehouse: {st:38,fs:43} },
                { name: 'Dream', dates: ['Jan 1-Jan 31','May 1-May 14'], 'studio-s': {st:12,fs:15}, 'studio-p': {st:13,fs:17}, '1br-s': {st:24,fs:29}, '1br-p': {st:28,fs:34}, '2br-s': {st:32,fs:36}, '2br-p': {st:38,fs:42}, '3br-s': {st:68,fs:78}, '3br-p': {st:76,fs:89}, treehouse: {st:41,fs:45} },
                { name: 'Fantasy', dates: ['May 15-Jun 10','Aug 9-Aug 31'], 'studio-s': {st:13,fs:15}, 'studio-p': {st:15,fs:18}, '1br-s': {st:26,fs:31}, '1br-p': {st:30,fs:35}, '2br-s': {st:35,fs:39}, '2br-p': {st:39,fs:45}, '3br-s': {st:74,fs:83}, '3br-p': {st:82,fs:94}, treehouse: {st:43,fs:48} },
                { name: 'Explore', dates: ['Feb 1-Feb 15','Jun 11-Aug 8','Dec 1-Dec 23'], 'studio-s': {st:14,fs:16}, 'studio-p': {st:15,fs:19}, '1br-s': {st:28,fs:33}, '1br-p': {st:32,fs:37}, '2br-s': {st:36,fs:39}, '2br-p': {st:41,fs:50}, '3br-s': {st:77,fs:86}, '3br-p': {st:87,fs:98}, treehouse: {st:44,fs:51} },
                { name: 'Magic', dates: ['Oct 1-Nov 21','Nov 25-Nov 30'], 'studio-s': {st:14,fs:17}, 'studio-p': {st:16,fs:19}, '1br-s': {st:30,fs:34}, '1br-p': {st:34,fs:39}, '2br-s': {st:37,fs:45}, '2br-p': {st:46,fs:54}, '3br-s': {st:86,fs:97}, '3br-p': {st:98,fs:112}, treehouse: {st:47,fs:52} },
                { name: 'Wonder', dates: ['Feb 16-Apr 8','Apr 17-Apr 30','Nov 22-Nov 24'], 'studio-s': {st:15,fs:18}, 'studio-p': {st:17,fs:21}, '1br-s': {st:32,fs:36}, '1br-p': {st:38,fs:42}, '2br-s': {st:41,fs:47}, '2br-p': {st:49,fs:59}, '3br-s': {st:93,fs:107}, '3br-p': {st:108,fs:125}, treehouse: {st:51,fs:58} },
                { name: 'Premier', dates: ['Apr 9-Apr 16','Dec 24-Dec 31'], 'studio-s': {st:21,fs:25}, 'studio-p': {st:23,fs:28}, '1br-s': {st:43,fs:47}, '1br-p': {st:49,fs:53}, '2br-s': {st:56,fs:63}, '2br-p': {st:67,fs:75}, '3br-s': {st:113,fs:127}, '3br-p': {st:131,fs:139}, treehouse: {st:66,fs:76} },
            ]
        },
    },

    // ============================================================
    // BEACH CLUB VILLAS
    // ============================================================
    'Beach Club Villas': {
        2026: {
            meta: { source: 'Disney Vacation Club official PDF', sourceUrl: 'https://documents.disneyvacationclub.com/media/dvc/catalog/resorts/dvc-resorts/BCV-2026.pdf', retrieved: '2026-12-07', status: 'confirmed' },
            seasons: [
                { name: 'Adventure', dates: ['Sep 1-Sep 30'], studio: {st:14,fs:15}, '1br': {st:26,fs:31}, '2br': {st:36,fs:43} },
                { name: 'Dream', dates: ['Jan 1-Jan 31','May 1-May 14'], studio: {st:15,fs:16}, '1br': {st:29,fs:33}, '2br': {st:38,fs:44} },
                { name: 'Fantasy', dates: ['May 15-Jun 10','Dec 1-Dec 23'], studio: {st:16,fs:17}, '1br': {st:31,fs:36}, '2br': {st:41,fs:46} },
                { name: 'Explore', dates: ['Feb 1-Feb 15','Jun 11-Aug 31'], studio: {st:16,fs:18}, '1br': {st:35,fs:38}, '2br': {st:44,fs:47} },
                { name: 'Magic', dates: ['Oct 1-Nov 24','Nov 28-Nov 30'], studio: {st:17,fs:21}, '1br': {st:36,fs:39}, '2br': {st:46,fs:52} },
                { name: 'Wonder', dates: ['Feb 16-Mar 28','Apr 6-Apr 30','Nov 25-Nov 27'], studio: {st:18,fs:22}, '1br': {st:37,fs:42}, '2br': {st:48,fs:55} },
                { name: 'Premier', dates: ['Mar 29-Apr 5','Dec 24-Dec 31'], studio: {st:27,fs:28}, '1br': {st:51,fs:56}, '2br': {st:68,fs:71} },
            ]
        },
        2027: {
            meta: { source: 'Disney Vacation Club official PDF', sourceUrl: 'https://documents.disneyvacationclub.com/vision-dam/digital/parks-platform/parks-standard-assets/disney-vacation-club/points/2027_BCV.pdf', retrieved: '2026-12-07', status: 'confirmed' },
            seasons: [
                { name: 'Adventure', dates: ['Sep 1-Sep 30'], studio: {st:14,fs:15}, '1br': {st:26,fs:31}, '2br': {st:36,fs:43} },
                { name: 'Dream', dates: ['Jan 1-Jan 31','May 1-May 14'], studio: {st:15,fs:16}, '1br': {st:29,fs:33}, '2br': {st:38,fs:44} },
                { name: 'Fantasy', dates: ['May 15-Jun 10','Dec 1-Dec 23'], studio: {st:16,fs:17}, '1br': {st:31,fs:36}, '2br': {st:41,fs:46} },
                { name: 'Explore', dates: ['Feb 1-Feb 15','Jun 11-Aug 31'], studio: {st:16,fs:18}, '1br': {st:35,fs:38}, '2br': {st:44,fs:47} },
                { name: 'Magic', dates: ['Oct 1-Nov 23','Nov 27-Nov 30'], studio: {st:17,fs:21}, '1br': {st:36,fs:39}, '2br': {st:46,fs:52} },
                { name: 'Wonder', dates: ['Feb 16-Mar 20','Mar 29-Apr 30','Nov 24-Nov 26'], studio: {st:18,fs:22}, '1br': {st:37,fs:42}, '2br': {st:48,fs:55} },
                { name: 'Premier', dates: ['Mar 21-Mar 28','Dec 24-Dec 31'], studio: {st:27,fs:28}, '1br': {st:51,fs:56}, '2br': {st:68,fs:71} },
            ]
        },
        2028: {
            meta: { source: 'Disney Vacation Club official PDF', sourceUrl: 'https://documents.disneyvacationclub.com/vision-dam/digital/parks-platform/parks-global-assets/disney-vacation-club/guest-services/2028-BCV.pdf', retrieved: '2026-12-07', status: 'confirmed' },
            seasons: [
                { name: 'Adventure', dates: ['Sep 1-Sep 30'], studio: {st:14,fs:15}, '1br': {st:26,fs:31}, '2br': {st:36,fs:43} },
                { name: 'Dream', dates: ['Jan 1-Jan 31','May 1-May 14'], studio: {st:15,fs:16}, '1br': {st:29,fs:33}, '2br': {st:38,fs:44} },
                { name: 'Fantasy', dates: ['May 15-Jun 10','Aug 9-Aug 31'], studio: {st:16,fs:17}, '1br': {st:29,fs:36}, '2br': {st:41,fs:46} },
                { name: 'Explore', dates: ['Feb 1-Feb 15','Jun 11-Aug 8','Dec 1-Dec 23'], studio: {st:17,fs:18}, '1br': {st:34,fs:38}, '2br': {st:44,fs:47} },
                { name: 'Magic', dates: ['Oct 1-Nov 21','Nov 25-Nov 30'], studio: {st:17,fs:21}, '1br': {st:36,fs:39}, '2br': {st:46,fs:52} },
                { name: 'Wonder', dates: ['Feb 16-Apr 8','Apr 17-Apr 30','Nov 22-Nov 24'], studio: {st:18,fs:22}, '1br': {st:37,fs:42}, '2br': {st:48,fs:55} },
                { name: 'Premier', dates: ['Apr 9-Apr 16','Dec 24-Dec 31'], studio: {st:27,fs:28}, '1br': {st:51,fs:56}, '2br': {st:68,fs:71} },
            ]
        },
    },

    // ============================================================
    // BOULDER RIDGE (WILDERNESS LODGE)
    // ============================================================
    'Boulder Ridge': {
        2026: {
            meta: { source: 'Disney Vacation Club official PDF', sourceUrl: 'https://documents.disneyvacationclub.com/media/dvc/catalog/resorts/dvc-resorts/VWL-BRV-2026.pdf', retrieved: '2026-12-07', status: 'confirmed' },
            seasons: [
                { name: 'Adventure', dates: ['Sep 1-Sep 30'], studio: {st:13,fs:16}, '1br': {st:27,fs:31}, '2br': {st:36,fs:41} },
                { name: 'Dream', dates: ['Jan 1-Jan 31','May 1-May 14'], studio: {st:15,fs:16}, '1br': {st:30,fs:34}, '2br': {st:38,fs:44} },
                { name: 'Fantasy', dates: ['May 15-Jun 10','Dec 1-Dec 23'], studio: {st:16,fs:17}, '1br': {st:32,fs:36}, '2br': {st:41,fs:47} },
                { name: 'Explore', dates: ['Feb 1-Feb 15','Jun 11-Aug 31'], studio: {st:16,fs:18}, '1br': {st:34,fs:39}, '2br': {st:44,fs:48} },
                { name: 'Magic', dates: ['Oct 1-Nov 24','Nov 28-Nov 30'], studio: {st:17,fs:20}, '1br': {st:35,fs:40}, '2br': {st:46,fs:51} },
                { name: 'Wonder', dates: ['Feb 16-Mar 28','Apr 6-Apr 30','Nov 25-Nov 27'], studio: {st:19,fs:21}, '1br': {st:37,fs:42}, '2br': {st:49,fs:54} },
                { name: 'Premier', dates: ['Mar 29-Apr 5','Dec 24-Dec 31'], studio: {st:26,fs:28}, '1br': {st:47,fs:55}, '2br': {st:64,fs:72} },
            ]
        },
        2027: {
            meta: { source: 'Disney Vacation Club official PDF, cross-checked with dvchelp.com', sourceUrl: 'https://documents.disneyvacationclub.com/vision-dam/digital/parks-platform/parks-standard-assets/disney-vacation-club/points/2027_VWL-BRV.pdf', retrieved: '2026-12-07', status: 'confirmed' },
            seasons: [
                { name: 'Adventure', dates: ['Sep 1-Sep 30'], studio: {st:13,fs:16}, '1br': {st:27,fs:31}, '2br': {st:36,fs:41} },
                { name: 'Dream', dates: ['Jan 1-Jan 31','May 1-May 14'], studio: {st:15,fs:16}, '1br': {st:30,fs:34}, '2br': {st:38,fs:44} },
                { name: 'Fantasy', dates: ['May 15-Jun 10','Dec 1-Dec 23'], studio: {st:16,fs:17}, '1br': {st:32,fs:36}, '2br': {st:41,fs:47} },
                { name: 'Explore', dates: ['Feb 1-Feb 15','Jun 11-Aug 31'], studio: {st:16,fs:18}, '1br': {st:34,fs:39}, '2br': {st:44,fs:48} },
                { name: 'Magic', dates: ['Oct 1-Nov 23','Nov 27-Nov 30'], studio: {st:17,fs:20}, '1br': {st:35,fs:40}, '2br': {st:46,fs:51} },
                { name: 'Wonder', dates: ['Feb 16-Mar 20','Mar 29-Apr 30','Nov 24-Nov 26'], studio: {st:19,fs:21}, '1br': {st:37,fs:42}, '2br': {st:49,fs:54} },
                { name: 'Premier', dates: ['Mar 21-Mar 28','Dec 24-Dec 31'], studio: {st:26,fs:28}, '1br': {st:47,fs:55}, '2br': {st:64,fs:72} },
            ]
        },
        2028: {
            meta: { source: 'Disney Vacation Club official PDF', sourceUrl: 'https://documents.disneyvacationclub.com/vision-dam/digital/parks-platform/parks-global-assets/disney-vacation-club/guest-services/BRV-2028.pdf', retrieved: '2026-12-07', status: 'confirmed' },
            seasons: [
                { name: 'Adventure', dates: ['Sep 1-Sep 30'], studio: {st:13,fs:16}, '1br': {st:27,fs:31}, '2br': {st:36,fs:41} },
                { name: 'Dream', dates: ['Jan 1-Jan 31','May 1-May 14'], studio: {st:15,fs:16}, '1br': {st:30,fs:34}, '2br': {st:38,fs:44} },
                { name: 'Fantasy', dates: ['May 15-Jun 10','Aug 9-Aug 31'], studio: {st:16,fs:17}, '1br': {st:31,fs:37}, '2br': {st:41,fs:47} },
                { name: 'Explore', dates: ['Feb 1-Feb 15','Jun 11-Aug 8','Dec 1-Dec 23'], studio: {st:16,fs:19}, '1br': {st:34,fs:39}, '2br': {st:44,fs:48} },
                { name: 'Magic', dates: ['Oct 1-Nov 21','Nov 25-Nov 30'], studio: {st:17,fs:20}, '1br': {st:35,fs:40}, '2br': {st:46,fs:51} },
                { name: 'Wonder', dates: ['Feb 16-Apr 8','Apr 17-Apr 30','Nov 22-Nov 24'], studio: {st:19,fs:21}, '1br': {st:37,fs:42}, '2br': {st:49,fs:54} },
                { name: 'Premier', dates: ['Apr 9-Apr 16','Dec 24-Dec 31'], studio: {st:26,fs:28}, '1br': {st:47,fs:55}, '2br': {st:64,fs:72} },
            ]
        },
    },

    // ============================================================
    // COPPER CREEK (WILDERNESS LODGE)
    // ============================================================
    'Copper Creek': {
        2026: {
            meta: { source: 'Disney Vacation Club official PDF', sourceUrl: 'https://documents.disneyvacationclub.com/media/dvc/catalog/resorts/dvc-resorts/WCC-CCVC-2026.pdf', retrieved: '2026-12-07', status: 'confirmed' },
            seasons: [
                { name: 'Adventure', dates: ['Sep 1-Sep 30'], studio: {st:13,fs:15}, '1br': {st:25,fs:30}, '2br': {st:35,fs:40}, '3br': {st:91,fs:107}, cabin: {st:84,fs:100} },
                { name: 'Dream', dates: ['Jan 1-Jan 31','May 1-May 14'], studio: {st:15,fs:16}, '1br': {st:30,fs:34}, '2br': {st:38,fs:44}, '3br': {st:101,fs:116}, cabin: {st:94,fs:109} },
                { name: 'Fantasy', dates: ['May 15-Jun 10','Dec 1-Dec 23'], studio: {st:16,fs:17}, '1br': {st:33,fs:36}, '2br': {st:41,fs:47}, '3br': {st:108,fs:124}, cabin: {st:101,fs:117} },
                { name: 'Explore', dates: ['Feb 1-Feb 15','Jun 11-Aug 31'], studio: {st:17,fs:18}, '1br': {st:34,fs:38}, '2br': {st:43,fs:49}, '3br': {st:113,fs:130}, cabin: {st:107,fs:121} },
                { name: 'Magic', dates: ['Oct 1-Nov 24','Nov 28-Nov 30'], studio: {st:17,fs:19}, '1br': {st:35,fs:42}, '2br': {st:45,fs:52}, '3br': {st:120,fs:137}, cabin: {st:113,fs:131} },
                { name: 'Wonder', dates: ['Feb 16-Mar 28','Apr 6-Apr 30','Nov 25-Nov 27'], studio: {st:18,fs:21}, '1br': {st:37,fs:43}, '2br': {st:50,fs:56}, '3br': {st:128,fs:147}, cabin: {st:124,fs:143} },
                { name: 'Premier', dates: ['Mar 29-Apr 5','Dec 24-Dec 31'], studio: {st:25,fs:28}, '1br': {st:48,fs:54}, '2br': {st:64,fs:72}, '3br': {st:176,fs:206}, cabin: {st:171,fs:196} },
            ]
        },
        2027: {
            meta: { source: 'Disney Vacation Club official PDF, cross-checked with dvchelp.com', sourceUrl: 'https://documents.disneyvacationclub.com/vision-dam/digital/parks-platform/parks-standard-assets/disney-vacation-club/points/2027_WCC-CCVC.pdf', retrieved: '2026-12-07', status: 'confirmed' },
            seasons: [
                { name: 'Adventure', dates: ['Sep 1-Sep 30'], studio: {st:13,fs:15}, '1br': {st:25,fs:30}, '2br': {st:35,fs:40}, '3br': {st:91,fs:107}, cabin: {st:84,fs:100} },
                { name: 'Dream', dates: ['Jan 1-Jan 31','May 1-May 14'], studio: {st:15,fs:16}, '1br': {st:30,fs:34}, '2br': {st:38,fs:44}, '3br': {st:101,fs:116}, cabin: {st:94,fs:109} },
                { name: 'Fantasy', dates: ['May 15-Jun 10','Dec 1-Dec 23'], studio: {st:16,fs:17}, '1br': {st:33,fs:36}, '2br': {st:41,fs:47}, '3br': {st:108,fs:124}, cabin: {st:101,fs:117} },
                { name: 'Explore', dates: ['Feb 1-Feb 15','Jun 11-Aug 31'], studio: {st:17,fs:18}, '1br': {st:34,fs:38}, '2br': {st:43,fs:49}, '3br': {st:113,fs:130}, cabin: {st:107,fs:121} },
                { name: 'Magic', dates: ['Oct 1-Nov 23','Nov 27-Nov 30'], studio: {st:17,fs:19}, '1br': {st:35,fs:42}, '2br': {st:45,fs:52}, '3br': {st:120,fs:137}, cabin: {st:113,fs:131} },
                { name: 'Wonder', dates: ['Feb 16-Mar 20','Mar 29-Apr 30','Nov 24-Nov 26'], studio: {st:18,fs:21}, '1br': {st:37,fs:43}, '2br': {st:50,fs:56}, '3br': {st:128,fs:147}, cabin: {st:124,fs:143} },
                { name: 'Premier', dates: ['Mar 21-Mar 28','Dec 24-Dec 31'], studio: {st:25,fs:28}, '1br': {st:48,fs:54}, '2br': {st:64,fs:72}, '3br': {st:176,fs:206}, cabin: {st:171,fs:196} },
            ]
        },
        2028: {
            meta: { source: 'Disney Vacation Club official PDF', sourceUrl: 'https://documents.disneyvacationclub.com/vision-dam/digital/parks-platform/parks-global-assets/disney-vacation-club/guest-services/WCC-2028.pdf', retrieved: '2026-12-07', status: 'confirmed' },
            seasons: [
                { name: 'Adventure', dates: ['Sep 1-Sep 30'], studio: {st:13,fs:15}, '1br': {st:25,fs:30}, '2br': {st:35,fs:40}, '3br': {st:91,fs:107}, cabin: {st:84,fs:100} },
                { name: 'Dream', dates: ['Jan 1-Jan 31','May 1-May 14'], studio: {st:15,fs:16}, '1br': {st:30,fs:34}, '2br': {st:38,fs:44}, '3br': {st:101,fs:116}, cabin: {st:94,fs:109} },
                { name: 'Fantasy', dates: ['May 15-Jun 10','Aug 9-Aug 31'], studio: {st:16,fs:17}, '1br': {st:33,fs:36}, '2br': {st:41,fs:47}, '3br': {st:108,fs:125}, cabin: {st:101,fs:117} },
                { name: 'Explore', dates: ['Feb 1-Feb 15','Jun 11-Aug 8','Dec 1-Dec 23'], studio: {st:17,fs:18}, '1br': {st:34,fs:38}, '2br': {st:43,fs:49}, '3br': {st:113,fs:130}, cabin: {st:107,fs:121} },
                { name: 'Magic', dates: ['Oct 1-Nov 21','Nov 25-Nov 30'], studio: {st:17,fs:19}, '1br': {st:35,fs:42}, '2br': {st:45,fs:52}, '3br': {st:120,fs:137}, cabin: {st:113,fs:131} },
                { name: 'Wonder', dates: ['Feb 16-Apr 8','Apr 17-Apr 30','Nov 22-Nov 24'], studio: {st:18,fs:21}, '1br': {st:37,fs:43}, '2br': {st:50,fs:56}, '3br': {st:128,fs:147}, cabin: {st:124,fs:143} },
                { name: 'Premier', dates: ['Apr 9-Apr 16','Dec 24-Dec 31'], studio: {st:25,fs:28}, '1br': {st:48,fs:54}, '2br': {st:64,fs:72}, '3br': {st:176,fs:206}, cabin: {st:171,fs:196} },
            ]
        },
    },

    // ============================================================
    // RIVIERA
    // ============================================================
    'Riviera': {
        2026: {
            meta: { source: 'Disney Vacation Club official PDF', sourceUrl: 'https://documents.disneyvacationclub.com/media/dvc/catalog/resorts/dvc-resorts/RIV-2026.pdf', retrieved: '2026-12-07', status: 'confirmed' },
            seasons: [
                { name: 'Adventure', dates: ['Sep 1-Sep 30'], 'tower-studio': {st:10,fs:13}, 'studio-s': {st:14,fs:17}, 'studio-p': {st:17,fs:22}, '1br-s': {st:29,fs:34}, '1br-p': {st:36,fs:46}, '2br-s': {st:38,fs:47}, '2br-p': {st:47,fs:58}, '3br': {st:103,fs:120} },
                { name: 'Dream', dates: ['Jan 1-Jan 31','May 1-May 14'], 'tower-studio': {st:12,fs:14}, 'studio-s': {st:16,fs:18}, 'studio-p': {st:19,fs:24}, '1br-s': {st:34,fs:39}, '1br-p': {st:41,fs:50}, '2br-s': {st:44,fs:49}, '2br-p': {st:52,fs:61}, '3br': {st:108,fs:127} },
                { name: 'Fantasy', dates: ['May 15-Jun 10','Dec 1-Dec 23'], 'tower-studio': {st:13,fs:15}, 'studio-s': {st:17,fs:19}, 'studio-p': {st:20,fs:26}, '1br-s': {st:35,fs:42}, '1br-p': {st:44,fs:54}, '2br-s': {st:47,fs:53}, '2br-p': {st:55,fs:67}, '3br': {st:116,fs:135} },
                { name: 'Explore', dates: ['Feb 1-Feb 15','Jun 11-Aug 31'], 'tower-studio': {st:14,fs:17}, 'studio-s': {st:17,fs:20}, 'studio-p': {st:21,fs:26}, '1br-s': {st:36,fs:48}, '1br-p': {st:48,fs:58}, '2br-s': {st:50,fs:59}, '2br-p': {st:59,fs:70}, '3br': {st:120,fs:141} },
                { name: 'Magic', dates: ['Oct 1-Nov 24','Nov 28-Nov 30'], 'tower-studio': {st:16,fs:18}, 'studio-s': {st:19,fs:22}, 'studio-p': {st:24,fs:28}, '1br-s': {st:39,fs:50}, '1br-p': {st:49,fs:59}, '2br-s': {st:52,fs:63}, '2br-p': {st:65,fs:74}, '3br': {st:129,fs:154} },
                { name: 'Wonder', dates: ['Feb 16-Mar 28','Apr 6-Apr 30','Nov 25-Nov 27'], 'tower-studio': {st:17,fs:20}, 'studio-s': {st:21,fs:25}, 'studio-p': {st:27,fs:30}, '1br-s': {st:43,fs:53}, '1br-p': {st:53,fs:63}, '2br-s': {st:56,fs:65}, '2br-p': {st:71,fs:79}, '3br': {st:140,fs:166} },
                { name: 'Premier', dates: ['Mar 29-Apr 5','Dec 24-Dec 31'], 'tower-studio': {st:24,fs:27}, 'studio-s': {st:29,fs:32}, 'studio-p': {st:35,fs:40}, '1br-s': {st:58,fs:68}, '1br-p': {st:68,fs:81}, '2br-s': {st:77,fs:90}, '2br-p': {st:88,fs:103}, '3br': {st:172,fs:204} },
            ]
        },
        2027: {
            meta: { source: 'Disney Vacation Club official PDF', sourceUrl: 'https://documents.disneyvacationclub.com/vision-dam/digital/parks-platform/parks-standard-assets/disney-vacation-club/points/2027_RVA.pdf', retrieved: '2026-12-07', status: 'confirmed' },
            seasons: [
                { name: 'Adventure', dates: ['Sep 1-Sep 30'], 'tower-studio': {st:10,fs:13}, 'studio-s': {st:14,fs:17}, 'studio-p': {st:17,fs:22}, '1br-s': {st:29,fs:34}, '1br-p': {st:36,fs:46}, '2br-s': {st:38,fs:47}, '2br-p': {st:47,fs:58}, '3br': {st:103,fs:120} },
                { name: 'Dream', dates: ['Jan 1-Jan 31','May 1-May 14'], 'tower-studio': {st:12,fs:14}, 'studio-s': {st:16,fs:18}, 'studio-p': {st:19,fs:24}, '1br-s': {st:34,fs:39}, '1br-p': {st:41,fs:50}, '2br-s': {st:44,fs:49}, '2br-p': {st:52,fs:61}, '3br': {st:108,fs:127} },
                { name: 'Fantasy', dates: ['May 15-Jun 10','Dec 1-Dec 23'], 'tower-studio': {st:13,fs:15}, 'studio-s': {st:17,fs:19}, 'studio-p': {st:20,fs:26}, '1br-s': {st:35,fs:42}, '1br-p': {st:44,fs:54}, '2br-s': {st:47,fs:53}, '2br-p': {st:55,fs:67}, '3br': {st:116,fs:135} },
                { name: 'Explore', dates: ['Feb 1-Feb 15','Jun 11-Aug 31'], 'tower-studio': {st:14,fs:17}, 'studio-s': {st:17,fs:20}, 'studio-p': {st:21,fs:26}, '1br-s': {st:36,fs:48}, '1br-p': {st:48,fs:58}, '2br-s': {st:50,fs:59}, '2br-p': {st:59,fs:70}, '3br': {st:120,fs:141} },
                { name: 'Magic', dates: ['Oct 1-Nov 23','Nov 27-Nov 30'], 'tower-studio': {st:16,fs:18}, 'studio-s': {st:19,fs:22}, 'studio-p': {st:24,fs:28}, '1br-s': {st:39,fs:50}, '1br-p': {st:49,fs:59}, '2br-s': {st:52,fs:63}, '2br-p': {st:65,fs:74}, '3br': {st:129,fs:154} },
                { name: 'Wonder', dates: ['Feb 16-Mar 20','Mar 29-Apr 30','Nov 24-Nov 26'], 'tower-studio': {st:17,fs:20}, 'studio-s': {st:21,fs:25}, 'studio-p': {st:27,fs:30}, '1br-s': {st:43,fs:53}, '1br-p': {st:53,fs:63}, '2br-s': {st:56,fs:65}, '2br-p': {st:71,fs:79}, '3br': {st:140,fs:166} },
                { name: 'Premier', dates: ['Mar 21-Mar 28','Dec 24-Dec 31'], 'tower-studio': {st:24,fs:27}, 'studio-s': {st:29,fs:32}, 'studio-p': {st:35,fs:40}, '1br-s': {st:58,fs:68}, '1br-p': {st:68,fs:81}, '2br-s': {st:77,fs:90}, '2br-p': {st:88,fs:103}, '3br': {st:172,fs:204} },
            ]
        },
        2028: {
            meta: { source: 'Disney Vacation Club official PDF', sourceUrl: 'https://documents.disneyvacationclub.com/vision-dam/digital/parks-platform/parks-global-assets/disney-vacation-club/guest-services/RVA-2028.pdf', retrieved: '2026-12-07', status: 'confirmed' },
            seasons: [
                { name: 'Adventure', dates: ['Sep 1-Sep 30'], 'tower-studio': {st:10,fs:13}, 'studio-s': {st:14,fs:17}, 'studio-p': {st:17,fs:22}, '1br-s': {st:29,fs:34}, '1br-p': {st:36,fs:46}, '2br-s': {st:38,fs:47}, '2br-p': {st:47,fs:58}, '3br': {st:103,fs:120} },
                { name: 'Dream', dates: ['Jan 1-Jan 31','May 1-May 14'], 'tower-studio': {st:12,fs:14}, 'studio-s': {st:16,fs:18}, 'studio-p': {st:19,fs:24}, '1br-s': {st:34,fs:39}, '1br-p': {st:41,fs:50}, '2br-s': {st:44,fs:49}, '2br-p': {st:52,fs:61}, '3br': {st:108,fs:127} },
                { name: 'Fantasy', dates: ['May 15-Jun 10','Aug 9-Aug 31'], 'tower-studio': {st:13,fs:15}, 'studio-s': {st:17,fs:19}, 'studio-p': {st:20,fs:26}, '1br-s': {st:35,fs:42}, '1br-p': {st:44,fs:54}, '2br-s': {st:47,fs:53}, '2br-p': {st:55,fs:67}, '3br': {st:116,fs:135} },
                { name: 'Explore', dates: ['Feb 1-Feb 15','Jun 11-Aug 8','Dec 1-Dec 23'], 'tower-studio': {st:14,fs:17}, 'studio-s': {st:17,fs:20}, 'studio-p': {st:21,fs:26}, '1br-s': {st:36,fs:48}, '1br-p': {st:48,fs:58}, '2br-s': {st:50,fs:59}, '2br-p': {st:59,fs:70}, '3br': {st:120,fs:141} },
                { name: 'Magic', dates: ['Oct 1-Nov 21','Nov 25-Nov 30'], 'tower-studio': {st:16,fs:18}, 'studio-s': {st:19,fs:22}, 'studio-p': {st:24,fs:28}, '1br-s': {st:39,fs:50}, '1br-p': {st:49,fs:59}, '2br-s': {st:52,fs:63}, '2br-p': {st:65,fs:74}, '3br': {st:129,fs:154} },
                { name: 'Wonder', dates: ['Feb 16-Apr 8','Apr 17-Apr 30','Nov 22-Nov 24'], 'tower-studio': {st:17,fs:20}, 'studio-s': {st:21,fs:25}, 'studio-p': {st:27,fs:30}, '1br-s': {st:43,fs:53}, '1br-p': {st:53,fs:63}, '2br-s': {st:56,fs:65}, '2br-p': {st:71,fs:79}, '3br': {st:140,fs:166} },
                { name: 'Premier', dates: ['Apr 9-Apr 16','Dec 24-Dec 31'], 'tower-studio': {st:24,fs:27}, 'studio-s': {st:29,fs:32}, 'studio-p': {st:35,fs:40}, '1br-s': {st:58,fs:68}, '1br-p': {st:68,fs:81}, '2br-s': {st:77,fs:90}, '2br-p': {st:88,fs:103}, '3br': {st:172,fs:204} },
            ]
        },
    },

    // ============================================================
    // BAY LAKE TOWER
    // ============================================================
    'Bay Lake Tower': {
        2026: {
            meta: { source: 'Disney Vacation Club official PDF', sourceUrl: 'https://documents.disneyvacationclub.com/media/dvc/catalog/resorts/dvc-resorts/2026-BLT.pdf', retrieved: '2026-12-07', status: 'confirmed' },
            seasons: [
                { name: 'Adventure', dates: ['Sep 1-Sep 30'], 'studio-s': {st:13,fs:16}, 'studio-l': {st:16,fs:19}, 'studio-mk': {st:18,fs:23}, '1br-s': {st:24,fs:32}, '1br-l': {st:29,fs:36}, '1br-mk': {st:35,fs:44}, '2br-s': {st:35,fs:42}, '2br-l': {st:38,fs:47}, '2br-mk': {st:48,fs:59}, '3br-l': {st:82,fs:98}, '3br-mk': {st:101,fs:120} },
                { name: 'Dream', dates: ['Jan 1-Jan 31','May 1-May 14'], 'studio-s': {st:15,fs:17}, 'studio-l': {st:18,fs:19}, 'studio-mk': {st:20,fs:23}, '1br-s': {st:28,fs:35}, '1br-l': {st:33,fs:38}, '1br-mk': {st:39,fs:46}, '2br-s': {st:40,fs:45}, '2br-l': {st:43,fs:50}, '2br-mk': {st:54,fs:61}, '3br-l': {st:88,fs:104}, '3br-mk': {st:106,fs:125} },
                { name: 'Fantasy', dates: ['May 15-Jun 10','Dec 1-Dec 23'], 'studio-s': {st:16,fs:18}, 'studio-l': {st:19,fs:20}, 'studio-mk': {st:21,fs:25}, '1br-s': {st:30,fs:38}, '1br-l': {st:35,fs:41}, '1br-mk': {st:41,fs:50}, '2br-s': {st:42,fs:48}, '2br-l': {st:46,fs:54}, '2br-mk': {st:57,fs:66}, '3br-l': {st:96,fs:112}, '3br-mk': {st:115,fs:135} },
                { name: 'Explore', dates: ['Feb 1-Feb 15','Jun 11-Aug 31'], 'studio-s': {st:17,fs:19}, 'studio-l': {st:19,fs:21}, 'studio-mk': {st:23,fs:26}, '1br-s': {st:31,fs:39}, '1br-l': {st:36,fs:44}, '1br-mk': {st:45,fs:53}, '2br-s': {st:43,fs:49}, '2br-l': {st:47,fs:58}, '2br-mk': {st:58,fs:67}, '3br-l': {st:100,fs:115}, '3br-mk': {st:120,fs:141} },
                { name: 'Magic', dates: ['Oct 1-Nov 24','Nov 28-Nov 30'], 'studio-s': {st:18,fs:21}, 'studio-l': {st:20,fs:23}, 'studio-mk': {st:24,fs:27}, '1br-s': {st:33,fs:41}, '1br-l': {st:38,fs:47}, '1br-mk': {st:47,fs:56}, '2br-s': {st:45,fs:53}, '2br-l': {st:50,fs:61}, '2br-mk': {st:60,fs:72}, '3br-l': {st:108,fs:126}, '3br-mk': {st:131,fs:153} },
                { name: 'Wonder', dates: ['Feb 16-Mar 28','Apr 6-Apr 30','Nov 25-Nov 27'], 'studio-s': {st:19,fs:22}, 'studio-l': {st:21,fs:24}, 'studio-mk': {st:26,fs:29}, '1br-s': {st:36,fs:44}, '1br-l': {st:42,fs:48}, '1br-mk': {st:49,fs:59}, '2br-s': {st:50,fs:57}, '2br-l': {st:54,fs:62}, '2br-mk': {st:65,fs:76}, '3br-l': {st:120,fs:140}, '3br-mk': {st:143,fs:168} },
                { name: 'Premier', dates: ['Mar 29-Apr 5','Dec 24-Dec 31'], 'studio-s': {st:26,fs:29}, 'studio-l': {st:28,fs:32}, 'studio-mk': {st:34,fs:38}, '1br-s': {st:48,fs:56}, '1br-l': {st:53,fs:62}, '1br-mk': {st:64,fs:75}, '2br-s': {st:66,fs:77}, '2br-l': {st:72,fs:84}, '2br-mk': {st:88,fs:98}, '3br-l': {st:146,fs:171}, '3br-mk': {st:176,fs:207} },
            ]
        },
        2027: {
            meta: { source: 'Disney Vacation Club official PDF', sourceUrl: 'https://documents.disneyvacationclub.com/vision-dam/digital/parks-platform/parks-standard-assets/disney-vacation-club/points/2027_BLT.pdf', retrieved: '2026-12-07', status: 'confirmed' },
            seasons: [
                { name: 'Adventure', dates: ['Sep 1-Sep 30'], 'studio-s': {st:13,fs:16}, 'studio-l': {st:16,fs:19}, 'studio-mk': {st:18,fs:23}, '1br-s': {st:24,fs:32}, '1br-l': {st:29,fs:36}, '1br-mk': {st:35,fs:44}, '2br-s': {st:35,fs:42}, '2br-l': {st:38,fs:47}, '2br-mk': {st:48,fs:59}, '3br-l': {st:82,fs:98}, '3br-mk': {st:101,fs:120} },
                { name: 'Dream', dates: ['Jan 1-Jan 31','May 1-May 14'], 'studio-s': {st:15,fs:17}, 'studio-l': {st:18,fs:19}, 'studio-mk': {st:20,fs:23}, '1br-s': {st:28,fs:35}, '1br-l': {st:33,fs:38}, '1br-mk': {st:39,fs:46}, '2br-s': {st:40,fs:45}, '2br-l': {st:43,fs:50}, '2br-mk': {st:54,fs:61}, '3br-l': {st:88,fs:104}, '3br-mk': {st:106,fs:125} },
                { name: 'Fantasy', dates: ['May 15-Jun 10','Dec 1-Dec 23'], 'studio-s': {st:16,fs:18}, 'studio-l': {st:19,fs:20}, 'studio-mk': {st:21,fs:25}, '1br-s': {st:30,fs:38}, '1br-l': {st:35,fs:41}, '1br-mk': {st:41,fs:50}, '2br-s': {st:42,fs:48}, '2br-l': {st:46,fs:54}, '2br-mk': {st:57,fs:66}, '3br-l': {st:96,fs:112}, '3br-mk': {st:115,fs:135} },
                { name: 'Explore', dates: ['Feb 1-Feb 15','Jun 11-Aug 31'], 'studio-s': {st:17,fs:19}, 'studio-l': {st:19,fs:21}, 'studio-mk': {st:23,fs:26}, '1br-s': {st:31,fs:39}, '1br-l': {st:36,fs:44}, '1br-mk': {st:45,fs:53}, '2br-s': {st:43,fs:49}, '2br-l': {st:47,fs:58}, '2br-mk': {st:58,fs:67}, '3br-l': {st:100,fs:115}, '3br-mk': {st:120,fs:141} },
                { name: 'Magic', dates: ['Oct 1-Nov 23','Nov 27-Nov 30'], 'studio-s': {st:18,fs:21}, 'studio-l': {st:20,fs:23}, 'studio-mk': {st:24,fs:27}, '1br-s': {st:33,fs:41}, '1br-l': {st:38,fs:47}, '1br-mk': {st:47,fs:56}, '2br-s': {st:45,fs:53}, '2br-l': {st:50,fs:61}, '2br-mk': {st:60,fs:72}, '3br-l': {st:108,fs:126}, '3br-mk': {st:131,fs:153} },
                { name: 'Wonder', dates: ['Feb 16-Mar 20','Mar 29-Apr 30','Nov 24-Nov 26'], 'studio-s': {st:19,fs:22}, 'studio-l': {st:21,fs:24}, 'studio-mk': {st:26,fs:29}, '1br-s': {st:36,fs:44}, '1br-l': {st:42,fs:48}, '1br-mk': {st:49,fs:59}, '2br-s': {st:50,fs:57}, '2br-l': {st:54,fs:62}, '2br-mk': {st:65,fs:76}, '3br-l': {st:120,fs:140}, '3br-mk': {st:143,fs:168} },
                { name: 'Premier', dates: ['Mar 21-Mar 28','Dec 24-Dec 31'], 'studio-s': {st:26,fs:29}, 'studio-l': {st:28,fs:32}, 'studio-mk': {st:34,fs:38}, '1br-s': {st:48,fs:56}, '1br-l': {st:53,fs:62}, '1br-mk': {st:64,fs:75}, '2br-s': {st:66,fs:77}, '2br-l': {st:72,fs:84}, '2br-mk': {st:88,fs:98}, '3br-l': {st:146,fs:171}, '3br-mk': {st:176,fs:207} },
            ]
        },
        2028: {
            meta: { source: 'Disney Vacation Club official PDF', sourceUrl: 'https://documents.disneyvacationclub.com/vision-dam/digital/parks-platform/parks-global-assets/disney-vacation-club/guest-services/2028-BLT.pdf', retrieved: '2026-12-07', status: 'confirmed' },
            seasons: [
                { name: 'Adventure', dates: ['Sep 1-Sep 30'], 'studio-s': {st:13,fs:16}, 'studio-l': {st:16,fs:19}, 'studio-mk': {st:18,fs:23}, '1br-s': {st:24,fs:32}, '1br-l': {st:29,fs:36}, '1br-mk': {st:35,fs:44}, '2br-s': {st:35,fs:42}, '2br-l': {st:38,fs:47}, '2br-mk': {st:48,fs:59}, '3br-l': {st:82,fs:98}, '3br-mk': {st:101,fs:120} },
                { name: 'Dream', dates: ['Jan 1-Jan 31','May 1-May 14'], 'studio-s': {st:15,fs:17}, 'studio-l': {st:18,fs:19}, 'studio-mk': {st:20,fs:23}, '1br-s': {st:28,fs:35}, '1br-l': {st:33,fs:38}, '1br-mk': {st:39,fs:46}, '2br-s': {st:40,fs:45}, '2br-l': {st:43,fs:50}, '2br-mk': {st:54,fs:61}, '3br-l': {st:88,fs:104}, '3br-mk': {st:106,fs:125} },
                { name: 'Fantasy', dates: ['May 15-Jun 10','Aug 9-Aug 31'], 'studio-s': {st:16,fs:18}, 'studio-l': {st:19,fs:20}, 'studio-mk': {st:21,fs:25}, '1br-s': {st:30,fs:38}, '1br-l': {st:35,fs:41}, '1br-mk': {st:41,fs:50}, '2br-s': {st:42,fs:48}, '2br-l': {st:46,fs:54}, '2br-mk': {st:57,fs:66}, '3br-l': {st:96,fs:112}, '3br-mk': {st:113,fs:135} },
                { name: 'Explore', dates: ['Feb 1-Feb 15','Jun 11-Aug 8','Dec 1-Dec 23'], 'studio-s': {st:17,fs:19}, 'studio-l': {st:19,fs:21}, 'studio-mk': {st:23,fs:26}, '1br-s': {st:31,fs:39}, '1br-l': {st:36,fs:44}, '1br-mk': {st:45,fs:53}, '2br-s': {st:43,fs:49}, '2br-l': {st:47,fs:58}, '2br-mk': {st:58,fs:67}, '3br-l': {st:100,fs:115}, '3br-mk': {st:119,fs:140} },
                { name: 'Magic', dates: ['Oct 1-Nov 21','Nov 25-Nov 30'], 'studio-s': {st:18,fs:21}, 'studio-l': {st:20,fs:23}, 'studio-mk': {st:24,fs:27}, '1br-s': {st:33,fs:41}, '1br-l': {st:38,fs:47}, '1br-mk': {st:47,fs:56}, '2br-s': {st:45,fs:53}, '2br-l': {st:50,fs:61}, '2br-mk': {st:60,fs:72}, '3br-l': {st:108,fs:126}, '3br-mk': {st:131,fs:153} },
                { name: 'Wonder', dates: ['Feb 16-Apr 8','Apr 17-Apr 30','Nov 22-Nov 24'], 'studio-s': {st:19,fs:22}, 'studio-l': {st:21,fs:24}, 'studio-mk': {st:26,fs:29}, '1br-s': {st:36,fs:44}, '1br-l': {st:42,fs:48}, '1br-mk': {st:49,fs:59}, '2br-s': {st:50,fs:57}, '2br-l': {st:54,fs:62}, '2br-mk': {st:65,fs:76}, '3br-l': {st:120,fs:140}, '3br-mk': {st:143,fs:168} },
                { name: 'Premier', dates: ['Apr 9-Apr 16','Dec 24-Dec 31'], 'studio-s': {st:26,fs:29}, 'studio-l': {st:28,fs:32}, 'studio-mk': {st:34,fs:38}, '1br-s': {st:48,fs:56}, '1br-l': {st:53,fs:62}, '1br-mk': {st:64,fs:75}, '2br-s': {st:66,fs:77}, '2br-l': {st:72,fs:84}, '2br-mk': {st:88,fs:98}, '3br-l': {st:146,fs:171}, '3br-mk': {st:176,fs:207} },
            ]
        },
    },

    // ============================================================
    // ANIMAL KINGDOM - JAMBO HOUSE
    // ============================================================
    'Animal Kingdom Jambo House': {
        2026: {
            meta: { source: 'Disney Vacation Club official PDF', sourceUrl: 'https://documents.disneyvacationclub.com/media/dvc/catalog/resorts/dvc-resorts/AKV-AKV2-2026.pdf', retrieved: '2026-12-07', status: 'confirmed' },
            seasons: [
                { name: 'Adventure', dates: ['Sep 1-Sep 30'], 'studio-v': {st:7,fs:10}, 'studio-s': {st:10,fs:13}, 'studio-sv': {st:13,fs:16}, 'studio-c': {st:18,fs:22}, '1br-v': {st:17,fs:20}, '1br-s': {st:20,fs:25}, '1br-sv': {st:27,fs:31}, '1br-c': {st:38,fs:43}, '2br-v': {st:22,fs:28}, '2br-s': {st:28,fs:34}, '2br-sv': {st:35,fs:43}, '2br-c': {st:51,fs:58}, '3br-s': {st:68,fs:78}, '3br-sv': {st:73,fs:85} },
                { name: 'Dream', dates: ['Jan 1-Jan 31','May 1-May 14'], 'studio-v': {st:8,fs:11}, 'studio-s': {st:12,fs:14}, 'studio-sv': {st:15,fs:17}, 'studio-c': {st:20,fs:23}, '1br-v': {st:19,fs:21}, '1br-s': {st:24,fs:28}, '1br-sv': {st:31,fs:34}, '1br-c': {st:41,fs:46}, '2br-v': {st:25,fs:31}, '2br-s': {st:31,fs:37}, '2br-sv': {st:39,fs:48}, '2br-c': {st:55,fs:63}, '3br-s': {st:73,fs:82}, '3br-sv': {st:79,fs:89} },
                { name: 'Fantasy', dates: ['May 15-Jun 10','Dec 1-Dec 23'], 'studio-v': {st:8,fs:12}, 'studio-s': {st:13,fs:15}, 'studio-sv': {st:16,fs:18}, 'studio-c': {st:21,fs:24}, '1br-v': {st:20,fs:22}, '1br-s': {st:26,fs:29}, '1br-sv': {st:33,fs:35}, '1br-c': {st:43,fs:49}, '2br-v': {st:27,fs:32}, '2br-s': {st:32,fs:39}, '2br-sv': {st:42,fs:50}, '2br-c': {st:58,fs:66}, '3br-s': {st:78,fs:88}, '3br-sv': {st:86,fs:96} },
                { name: 'Explore', dates: ['Feb 1-Feb 15','Jun 11-Aug 31'], 'studio-v': {st:9,fs:12}, 'studio-s': {st:14,fs:15}, 'studio-sv': {st:17,fs:20}, 'studio-c': {st:22,fs:24}, '1br-v': {st:21,fs:24}, '1br-s': {st:27,fs:30}, '1br-sv': {st:34,fs:36}, '1br-c': {st:44,fs:50}, '2br-v': {st:29,fs:34}, '2br-s': {st:35,fs:40}, '2br-sv': {st:43,fs:52}, '2br-c': {st:60,fs:66}, '3br-s': {st:81,fs:91}, '3br-sv': {st:89,fs:100} },
                { name: 'Magic', dates: ['Oct 1-Nov 24','Nov 28-Nov 30'], 'studio-v': {st:10,fs:13}, 'studio-s': {st:15,fs:16}, 'studio-sv': {st:19,fs:20}, 'studio-c': {st:23,fs:25}, '1br-v': {st:23,fs:26}, '1br-s': {st:29,fs:32}, '1br-sv': {st:35,fs:39}, '1br-c': {st:46,fs:53}, '2br-v': {st:30,fs:35}, '2br-s': {st:36,fs:44}, '2br-sv': {st:47,fs:57}, '2br-c': {st:61,fs:71}, '3br-s': {st:88,fs:100}, '3br-sv': {st:96,fs:110} },
                { name: 'Wonder', dates: ['Feb 16-Mar 28','Apr 6-Apr 30','Nov 25-Nov 27'], 'studio-v': {st:12,fs:14}, 'studio-s': {st:16,fs:18}, 'studio-sv': {st:19,fs:22}, 'studio-c': {st:23,fs:26}, '1br-v': {st:24,fs:27}, '1br-s': {st:32,fs:35}, '1br-sv': {st:38,fs:41}, '1br-c': {st:49,fs:56}, '2br-v': {st:31,fs:36}, '2br-s': {st:40,fs:48}, '2br-sv': {st:52,fs:61}, '2br-c': {st:66,fs:77}, '3br-s': {st:97,fs:111}, '3br-sv': {st:107,fs:121} },
                { name: 'Premier', dates: ['Mar 29-Apr 5','Dec 24-Dec 31'], 'studio-v': {st:16,fs:17}, 'studio-s': {st:21,fs:23}, 'studio-sv': {st:27,fs:29}, 'studio-c': {st:33,fs:36}, '1br-v': {st:31,fs:35}, '1br-s': {st:38,fs:45}, '1br-sv': {st:47,fs:52}, '1br-c': {st:65,fs:73}, '2br-v': {st:43,fs:48}, '2br-s': {st:55,fs:60}, '2br-sv': {st:70,fs:76}, '2br-c': {st:88,fs:98}, '3br-s': {st:117,fs:135}, '3br-sv': {st:127,fs:144} },
            ]
        },
        2027: {
            meta: { source: 'Disney Vacation Club official PDF', sourceUrl: 'https://documents.disneyvacationclub.com/vision-dam/digital/parks-platform/parks-standard-assets/disney-vacation-club/points/2027_AKV_AKV2.pdf', retrieved: '2026-12-07', status: 'confirmed' },
            seasons: [
                { name: 'Adventure', dates: ['Sep 1-Sep 30'], 'studio-v': {st:8,fs:11}, 'studio-s': {st:10,fs:13}, 'studio-sv': {st:12,fs:15}, 'studio-c': {st:20,fs:24}, '1br-v': {st:19,fs:23}, '1br-s': {st:20,fs:25}, '1br-sv': {st:26,fs:30}, '1br-c': {st:41,fs:46}, '2br-v': {st:25,fs:32}, '2br-s': {st:28,fs:34}, '2br-sv': {st:35,fs:43}, '2br-c': {st:55,fs:62}, '3br-s': {st:68,fs:78}, '3br-sv': {st:73,fs:85} },
                { name: 'Dream', dates: ['Jan 1-Jan 31','May 1-May 14'], 'studio-v': {st:9,fs:12}, 'studio-s': {st:12,fs:14}, 'studio-sv': {st:14,fs:16}, 'studio-c': {st:23,fs:26}, '1br-v': {st:21,fs:23}, '1br-s': {st:24,fs:28}, '1br-sv': {st:30,fs:33}, '1br-c': {st:43,fs:48}, '2br-v': {st:28,fs:34}, '2br-s': {st:31,fs:37}, '2br-sv': {st:39,fs:47}, '2br-c': {st:59,fs:68}, '3br-s': {st:73,fs:82}, '3br-sv': {st:79,fs:89} },
                { name: 'Fantasy', dates: ['May 15-Jun 10','Dec 1-Dec 23'], 'studio-v': {st:9,fs:13}, 'studio-s': {st:13,fs:15}, 'studio-sv': {st:15,fs:17}, 'studio-c': {st:23,fs:26}, '1br-v': {st:23,fs:24}, '1br-s': {st:26,fs:29}, '1br-sv': {st:32,fs:35}, '1br-c': {st:45,fs:51}, '2br-v': {st:31,fs:35}, '2br-s': {st:32,fs:39}, '2br-sv': {st:42,fs:50}, '2br-c': {st:63,fs:70}, '3br-s': {st:78,fs:88}, '3br-sv': {st:86,fs:96} },
                { name: 'Explore', dates: ['Feb 1-Feb 15','Jun 11-Aug 31'], 'studio-v': {st:10,fs:13}, 'studio-s': {st:14,fs:15}, 'studio-sv': {st:15,fs:18}, 'studio-c': {st:25,fs:27}, '1br-v': {st:23,fs:25}, '1br-s': {st:27,fs:30}, '1br-sv': {st:33,fs:35}, '1br-c': {st:47,fs:51}, '2br-v': {st:32,fs:36}, '2br-s': {st:35,fs:40}, '2br-sv': {st:43,fs:50}, '2br-c': {st:65,fs:72}, '3br-s': {st:81,fs:91}, '3br-sv': {st:89,fs:100} },
                { name: 'Magic', dates: ['Oct 1-Nov 23','Nov 27-Nov 30'], 'studio-v': {st:11,fs:14}, 'studio-s': {st:15,fs:16}, 'studio-sv': {st:17,fs:19}, 'studio-c': {st:26,fs:29}, '1br-v': {st:25,fs:27}, '1br-s': {st:29,fs:32}, '1br-sv': {st:34,fs:39}, '1br-c': {st:50,fs:57}, '2br-v': {st:35,fs:40}, '2br-s': {st:36,fs:44}, '2br-sv': {st:47,fs:57}, '2br-c': {st:68,fs:79}, '3br-s': {st:88,fs:100}, '3br-sv': {st:96,fs:110} },
                { name: 'Wonder', dates: ['Feb 16-Mar 20','Mar 29-Apr 30','Nov 24-Nov 26'], 'studio-v': {st:13,fs:16}, 'studio-s': {st:16,fs:18}, 'studio-sv': {st:17,fs:21}, 'studio-c': {st:27,fs:31}, '1br-v': {st:26,fs:29}, '1br-s': {st:32,fs:35}, '1br-sv': {st:37,fs:41}, '1br-c': {st:54,fs:61}, '2br-v': {st:37,fs:43}, '2br-s': {st:40,fs:48}, '2br-sv': {st:52,fs:61}, '2br-c': {st:74,fs:87}, '3br-s': {st:97,fs:111}, '3br-sv': {st:107,fs:121} },
                { name: 'Premier', dates: ['Mar 21-Mar 28','Dec 24-Dec 31'], 'studio-v': {st:17,fs:19}, 'studio-s': {st:21,fs:23}, 'studio-sv': {st:26,fs:29}, 'studio-c': {st:37,fs:40}, '1br-v': {st:34,fs:39}, '1br-s': {st:38,fs:45}, '1br-sv': {st:45,fs:51}, '1br-c': {st:67,fs:74}, '2br-v': {st:51,fs:56}, '2br-s': {st:55,fs:60}, '2br-sv': {st:70,fs:76}, '2br-c': {st:99,fs:109}, '3br-s': {st:117,fs:135}, '3br-sv': {st:127,fs:144} },
            ]
        },
        2028: {
            meta: { source: 'Disney Vacation Club official PDF (matches every cell; no independent second source, WDWNT only confirms the weekly minimum and maximum)', sourceUrl: 'https://documents.disneyvacationclub.com/vision-dam/digital/parks-platform/parks-global-assets/disney-vacation-club/guest-services/2028-AKV_AKV2.pdf', retrieved: '2026-12-07', status: 'single-source' },
            seasons: [
                { name: 'Adventure', dates: ['Sep 1-Sep 30'], 'studio-v': {st:8,fs:11}, 'studio-s': {st:10,fs:13}, 'studio-sv': {st:12,fs:15}, 'studio-c': {st:20,fs:24}, '1br-v': {st:19,fs:23}, '1br-s': {st:20,fs:25}, '1br-sv': {st:26,fs:30}, '1br-c': {st:41,fs:46}, '2br-v': {st:25,fs:32}, '2br-s': {st:28,fs:34}, '2br-sv': {st:35,fs:43}, '2br-c': {st:55,fs:62}, '3br-s': {st:68,fs:78}, '3br-sv': {st:73,fs:85} },
                { name: 'Dream', dates: ['Jan 1-Jan 31','May 1-May 14'], 'studio-v': {st:9,fs:12}, 'studio-s': {st:12,fs:14}, 'studio-sv': {st:14,fs:16}, 'studio-c': {st:23,fs:26}, '1br-v': {st:21,fs:23}, '1br-s': {st:24,fs:28}, '1br-sv': {st:30,fs:33}, '1br-c': {st:43,fs:48}, '2br-v': {st:28,fs:34}, '2br-s': {st:31,fs:37}, '2br-sv': {st:39,fs:47}, '2br-c': {st:59,fs:68}, '3br-s': {st:73,fs:82}, '3br-sv': {st:79,fs:89} },
                { name: 'Fantasy', dates: ['May 15-Jun 10','Aug 9-Aug 31'], 'studio-v': {st:9,fs:13}, 'studio-s': {st:13,fs:15}, 'studio-sv': {st:15,fs:17}, 'studio-c': {st:23,fs:26}, '1br-v': {st:23,fs:24}, '1br-s': {st:26,fs:29}, '1br-sv': {st:32,fs:35}, '1br-c': {st:45,fs:51}, '2br-v': {st:31,fs:35}, '2br-s': {st:32,fs:39}, '2br-sv': {st:42,fs:50}, '2br-c': {st:63,fs:70}, '3br-s': {st:78,fs:88}, '3br-sv': {st:86,fs:95} },
                { name: 'Explore', dates: ['Feb 1-Feb 15','Jun 11-Aug 8','Dec 1-Dec 23'], 'studio-v': {st:10,fs:13}, 'studio-s': {st:14,fs:15}, 'studio-sv': {st:15,fs:18}, 'studio-c': {st:25,fs:27}, '1br-v': {st:23,fs:25}, '1br-s': {st:27,fs:30}, '1br-sv': {st:33,fs:35}, '1br-c': {st:47,fs:51}, '2br-v': {st:32,fs:36}, '2br-s': {st:35,fs:40}, '2br-sv': {st:43,fs:50}, '2br-c': {st:65,fs:72}, '3br-s': {st:81,fs:92}, '3br-sv': {st:89,fs:100} },
                { name: 'Magic', dates: ['Oct 1-Nov 21','Nov 25-Nov 30'], 'studio-v': {st:11,fs:14}, 'studio-s': {st:15,fs:16}, 'studio-sv': {st:17,fs:19}, 'studio-c': {st:26,fs:29}, '1br-v': {st:25,fs:27}, '1br-s': {st:29,fs:32}, '1br-sv': {st:34,fs:39}, '1br-c': {st:50,fs:57}, '2br-v': {st:35,fs:40}, '2br-s': {st:36,fs:44}, '2br-sv': {st:47,fs:57}, '2br-c': {st:68,fs:79}, '3br-s': {st:88,fs:100}, '3br-sv': {st:96,fs:110} },
                { name: 'Wonder', dates: ['Feb 16-Apr 8','Apr 17-Apr 30','Nov 22-Nov 24'], 'studio-v': {st:13,fs:16}, 'studio-s': {st:16,fs:18}, 'studio-sv': {st:17,fs:21}, 'studio-c': {st:27,fs:31}, '1br-v': {st:26,fs:29}, '1br-s': {st:32,fs:35}, '1br-sv': {st:37,fs:41}, '1br-c': {st:54,fs:61}, '2br-v': {st:37,fs:43}, '2br-s': {st:40,fs:48}, '2br-sv': {st:52,fs:61}, '2br-c': {st:74,fs:87}, '3br-s': {st:97,fs:111}, '3br-sv': {st:107,fs:121} },
                { name: 'Premier', dates: ['Apr 9-Apr 16','Dec 24-Dec 31'], 'studio-v': {st:17,fs:19}, 'studio-s': {st:21,fs:23}, 'studio-sv': {st:26,fs:29}, 'studio-c': {st:37,fs:40}, '1br-v': {st:34,fs:39}, '1br-s': {st:38,fs:45}, '1br-sv': {st:45,fs:51}, '1br-c': {st:67,fs:74}, '2br-v': {st:51,fs:56}, '2br-s': {st:55,fs:60}, '2br-sv': {st:70,fs:76}, '2br-c': {st:99,fs:109}, '3br-s': {st:117,fs:135}, '3br-sv': {st:127,fs:144} },
            ]
        },
    },

    // ============================================================
    // POLYNESIAN
    // ============================================================
    'Polynesian': {
        2026: {
            meta: { source: 'Disney Vacation Club official PDF', sourceUrl: 'https://documents.disneyvacationclub.com/media/dvc/catalog/resorts/dvc-resorts/POLYV-2026.pdf', retrieved: '2026-12-07', status: 'confirmed' },
            seasons: [
                { name: 'Adventure', dates: ['Sep 1-Sep 30'], 'studio-s': {st:14,fs:17}, 'studio-p': {st:19,fs:24}, bungalow: {st:112,fs:132}, 'tower-duo-s': {st:12,fs:14}, 'tower-duo-p': {st:16,fs:19}, 'tower-duo-pm': {st:19,fs:23}, 'tower-studio-s': {st:14,fs:17}, 'tower-studio-p': {st:19,fs:24}, 'tower-studio-tp': {st:24,fs:29}, 'tower-1br-s': {st:28,fs:34}, 'tower-1br-p': {st:38,fs:46}, 'tower-1br-tp': {st:42,fs:51}, 'tower-2br-s': {st:44,fs:53}, 'tower-2br-p': {st:54,fs:65}, 'tower-2br-tp': {st:68,fs:79}, 'tower-penthouse-p': {st:86,fs:104}, 'tower-penthouse-tp': {st:108,fs:128} },
                { name: 'Dream', dates: ['Jan 1-Jan 31','May 1-May 14'], 'studio-s': {st:17,fs:20}, 'studio-p': {st:22,fs:24}, bungalow: {st:120,fs:138}, 'tower-duo-s': {st:14,fs:16}, 'tower-duo-p': {st:18,fs:20}, 'tower-duo-pm': {st:21,fs:24}, 'tower-studio-s': {st:17,fs:20}, 'tower-studio-p': {st:22,fs:24}, 'tower-studio-tp': {st:26,fs:30}, 'tower-1br-s': {st:34,fs:40}, 'tower-1br-p': {st:42,fs:48}, 'tower-1br-tp': {st:47,fs:54}, 'tower-2br-s': {st:48,fs:56}, 'tower-2br-p': {st:60,fs:68}, 'tower-2br-tp': {st:71,fs:84}, 'tower-penthouse-p': {st:95,fs:112}, 'tower-penthouse-tp': {st:117,fs:135} },
                { name: 'Fantasy', dates: ['May 15-Jun 10','Dec 1-Dec 23'], 'studio-s': {st:19,fs:22}, 'studio-p': {st:22,fs:26}, bungalow: {st:128,fs:147}, 'tower-duo-s': {st:16,fs:18}, 'tower-duo-p': {st:19,fs:21}, 'tower-duo-pm': {st:22,fs:26}, 'tower-studio-s': {st:19,fs:22}, 'tower-studio-p': {st:22,fs:26}, 'tower-studio-tp': {st:27,fs:32}, 'tower-1br-s': {st:38,fs:44}, 'tower-1br-p': {st:47,fs:52}, 'tower-1br-tp': {st:53,fs:61}, 'tower-2br-s': {st:54,fs:62}, 'tower-2br-p': {st:62,fs:73}, 'tower-2br-tp': {st:76,fs:90}, 'tower-penthouse-p': {st:102,fs:119}, 'tower-penthouse-tp': {st:122,fs:144} },
                { name: 'Explore', dates: ['Feb 1-Feb 15','Jun 11-Aug 31'], 'studio-s': {st:20,fs:23}, 'studio-p': {st:24,fs:27}, bungalow: {st:136,fs:157}, 'tower-duo-s': {st:17,fs:19}, 'tower-duo-p': {st:20,fs:22}, 'tower-duo-pm': {st:24,fs:27}, 'tower-studio-s': {st:20,fs:23}, 'tower-studio-p': {st:24,fs:27}, 'tower-studio-tp': {st:29,fs:33}, 'tower-1br-s': {st:40,fs:46}, 'tower-1br-p': {st:48,fs:54}, 'tower-1br-tp': {st:54,fs:63}, 'tower-2br-s': {st:56,fs:65}, 'tower-2br-p': {st:68,fs:79}, 'tower-2br-tp': {st:82,fs:96}, 'tower-penthouse-p': {st:108,fs:122}, 'tower-penthouse-tp': {st:128,fs:152} },
                { name: 'Magic', dates: ['Oct 1-Nov 24','Nov 28-Nov 30'], 'studio-s': {st:22,fs:25}, 'studio-p': {st:25,fs:30}, bungalow: {st:150,fs:172}, 'tower-duo-s': {st:18,fs:20}, 'tower-duo-p': {st:21,fs:24}, 'tower-duo-pm': {st:26,fs:29}, 'tower-studio-s': {st:22,fs:25}, 'tower-studio-p': {st:25,fs:30}, 'tower-studio-tp': {st:31,fs:36}, 'tower-1br-s': {st:44,fs:50}, 'tower-1br-p': {st:53,fs:60}, 'tower-1br-tp': {st:58,fs:67}, 'tower-2br-s': {st:62,fs:70}, 'tower-2br-p': {st:73,fs:84}, 'tower-2br-tp': {st:90,fs:101}, 'tower-penthouse-p': {st:115,fs:132}, 'tower-penthouse-tp': {st:140,fs:162} },
                { name: 'Wonder', dates: ['Feb 16-Mar 28','Apr 6-Apr 30','Nov 25-Nov 27'], 'studio-s': {st:25,fs:28}, 'studio-p': {st:28,fs:32}, bungalow: {st:162,fs:185}, 'tower-duo-s': {st:20,fs:23}, 'tower-duo-p': {st:23,fs:26}, 'tower-duo-pm': {st:28,fs:32}, 'tower-studio-s': {st:25,fs:28}, 'tower-studio-p': {st:28,fs:32}, 'tower-studio-tp': {st:34,fs:39}, 'tower-1br-s': {st:48,fs:56}, 'tower-1br-p': {st:54,fs:64}, 'tower-1br-tp': {st:65,fs:75}, 'tower-2br-s': {st:68,fs:79}, 'tower-2br-p': {st:79,fs:90}, 'tower-2br-tp': {st:96,fs:110}, 'tower-penthouse-p': {st:126,fs:144}, 'tower-penthouse-tp': {st:153,fs:179} },
                { name: 'Premier', dates: ['Mar 29-Apr 5','Dec 24-Dec 31'], 'studio-s': {st:34,fs:36}, 'studio-p': {st:41,fs:43}, bungalow: {st:199,fs:226}, 'tower-duo-s': {st:27,fs:30}, 'tower-duo-p': {st:32,fs:36}, 'tower-duo-pm': {st:39,fs:43}, 'tower-studio-s': {st:34,fs:36}, 'tower-studio-p': {st:41,fs:43}, 'tower-studio-tp': {st:48,fs:53}, 'tower-1br-s': {st:68,fs:78}, 'tower-1br-p': {st:78,fs:86}, 'tower-1br-tp': {st:89,fs:98}, 'tower-2br-s': {st:92,fs:105}, 'tower-2br-p': {st:109,fs:125}, 'tower-2br-tp': {st:128,fs:149}, 'tower-penthouse-p': {st:178,fs:198}, 'tower-penthouse-tp': {st:197,fs:226} },
            ]
        },
        2027: {
            meta: { source: 'Disney Vacation Club official PDF', sourceUrl: 'https://documents.disneyvacationclub.com/vision-dam/digital/parks-platform/parks-standard-assets/disney-vacation-club/points/2027_POLYV.pdf', retrieved: '2026-12-07', status: 'confirmed' },
            seasons: [
                { name: 'Adventure', dates: ['Sep 1-Sep 30'], 'studio-s': {st:15,fs:18}, 'studio-p': {st:20,fs:24}, bungalow: {st:114,fs:134}, 'tower-duo-s': {st:13,fs:15}, 'tower-duo-p': {st:17,fs:20}, 'tower-duo-pm': {st:20,fs:24}, 'tower-studio-s': {st:15,fs:18}, 'tower-studio-p': {st:20,fs:24}, 'tower-studio-tp': {st:25,fs:30}, 'tower-1br-s': {st:30,fs:36}, 'tower-1br-p': {st:39,fs:47}, 'tower-1br-tp': {st:44,fs:53}, 'tower-2br-s': {st:46,fs:55}, 'tower-2br-p': {st:56,fs:67}, 'tower-2br-tp': {st:70,fs:81}, 'tower-penthouse-p': {st:88,fs:105}, 'tower-penthouse-tp': {st:110,fs:129} },
                { name: 'Dream', dates: ['Jan 1-Jan 31','May 1-May 14'], 'studio-s': {st:17,fs:20}, 'studio-p': {st:22,fs:24}, bungalow: {st:122,fs:140}, 'tower-duo-s': {st:14,fs:16}, 'tower-duo-p': {st:18,fs:20}, 'tower-duo-pm': {st:21,fs:24}, 'tower-studio-s': {st:17,fs:20}, 'tower-studio-p': {st:22,fs:24}, 'tower-studio-tp': {st:26,fs:30}, 'tower-1br-s': {st:34,fs:40}, 'tower-1br-p': {st:42,fs:48}, 'tower-1br-tp': {st:47,fs:54}, 'tower-2br-s': {st:49,fs:57}, 'tower-2br-p': {st:61,fs:69}, 'tower-2br-tp': {st:72,fs:85}, 'tower-penthouse-p': {st:96,fs:113}, 'tower-penthouse-tp': {st:118,fs:136} },
                { name: 'Fantasy', dates: ['May 15-Jun 10','Dec 1-Dec 23'], 'studio-s': {st:19,fs:22}, 'studio-p': {st:22,fs:26}, bungalow: {st:128,fs:147}, 'tower-duo-s': {st:16,fs:18}, 'tower-duo-p': {st:19,fs:21}, 'tower-duo-pm': {st:22,fs:26}, 'tower-studio-s': {st:19,fs:22}, 'tower-studio-p': {st:22,fs:26}, 'tower-studio-tp': {st:27,fs:32}, 'tower-1br-s': {st:38,fs:44}, 'tower-1br-p': {st:47,fs:52}, 'tower-1br-tp': {st:53,fs:61}, 'tower-2br-s': {st:54,fs:62}, 'tower-2br-p': {st:62,fs:73}, 'tower-2br-tp': {st:76,fs:90}, 'tower-penthouse-p': {st:102,fs:119}, 'tower-penthouse-tp': {st:122,fs:144} },
                { name: 'Explore', dates: ['Feb 1-Feb 15','Jun 11-Aug 31'], 'studio-s': {st:20,fs:23}, 'studio-p': {st:24,fs:27}, bungalow: {st:136,fs:157}, 'tower-duo-s': {st:17,fs:19}, 'tower-duo-p': {st:20,fs:22}, 'tower-duo-pm': {st:24,fs:27}, 'tower-studio-s': {st:20,fs:23}, 'tower-studio-p': {st:24,fs:27}, 'tower-studio-tp': {st:29,fs:33}, 'tower-1br-s': {st:40,fs:46}, 'tower-1br-p': {st:48,fs:54}, 'tower-1br-tp': {st:54,fs:63}, 'tower-2br-s': {st:56,fs:65}, 'tower-2br-p': {st:68,fs:79}, 'tower-2br-tp': {st:82,fs:96}, 'tower-penthouse-p': {st:108,fs:122}, 'tower-penthouse-tp': {st:128,fs:152} },
                { name: 'Magic', dates: ['Oct 1-Nov 23','Nov 27-Nov 30'], 'studio-s': {st:22,fs:25}, 'studio-p': {st:25,fs:30}, bungalow: {st:150,fs:172}, 'tower-duo-s': {st:18,fs:20}, 'tower-duo-p': {st:21,fs:24}, 'tower-duo-pm': {st:26,fs:29}, 'tower-studio-s': {st:22,fs:25}, 'tower-studio-p': {st:25,fs:30}, 'tower-studio-tp': {st:31,fs:36}, 'tower-1br-s': {st:44,fs:50}, 'tower-1br-p': {st:53,fs:60}, 'tower-1br-tp': {st:58,fs:67}, 'tower-2br-s': {st:62,fs:70}, 'tower-2br-p': {st:73,fs:84}, 'tower-2br-tp': {st:90,fs:101}, 'tower-penthouse-p': {st:115,fs:132}, 'tower-penthouse-tp': {st:140,fs:162} },
                { name: 'Wonder', dates: ['Feb 16-Mar 20','Mar 29-Apr 30','Nov 24-Nov 26'], 'studio-s': {st:25,fs:28}, 'studio-p': {st:28,fs:32}, bungalow: {st:162,fs:185}, 'tower-duo-s': {st:20,fs:23}, 'tower-duo-p': {st:23,fs:26}, 'tower-duo-pm': {st:28,fs:32}, 'tower-studio-s': {st:25,fs:28}, 'tower-studio-p': {st:28,fs:32}, 'tower-studio-tp': {st:34,fs:39}, 'tower-1br-s': {st:48,fs:56}, 'tower-1br-p': {st:54,fs:64}, 'tower-1br-tp': {st:65,fs:75}, 'tower-2br-s': {st:68,fs:79}, 'tower-2br-p': {st:79,fs:90}, 'tower-2br-tp': {st:96,fs:110}, 'tower-penthouse-p': {st:126,fs:144}, 'tower-penthouse-tp': {st:153,fs:179} },
                { name: 'Premier', dates: ['Mar 21-Mar 28','Dec 24-Dec 31'], 'studio-s': {st:34,fs:36}, 'studio-p': {st:41,fs:43}, bungalow: {st:199,fs:226}, 'tower-duo-s': {st:27,fs:30}, 'tower-duo-p': {st:32,fs:36}, 'tower-duo-pm': {st:39,fs:43}, 'tower-studio-s': {st:34,fs:36}, 'tower-studio-p': {st:41,fs:43}, 'tower-studio-tp': {st:48,fs:53}, 'tower-1br-s': {st:68,fs:78}, 'tower-1br-p': {st:78,fs:86}, 'tower-1br-tp': {st:89,fs:98}, 'tower-2br-s': {st:92,fs:105}, 'tower-2br-p': {st:109,fs:125}, 'tower-2br-tp': {st:128,fs:149}, 'tower-penthouse-p': {st:178,fs:198}, 'tower-penthouse-tp': {st:197,fs:226} },
            ]
        },
        2028: {
            meta: { source: 'Disney Vacation Club official PDF', sourceUrl: 'https://documents.disneyvacationclub.com/vision-dam/digital/parks-platform/parks-global-assets/disney-vacation-club/guest-services/POLYV-2028.pdf', retrieved: '2026-12-07', status: 'confirmed' },
            seasons: [
                { name: 'Adventure', dates: ['Sep 1-Sep 30'], 'studio-s': {st:15,fs:18}, 'studio-p': {st:20,fs:24}, bungalow: {st:114,fs:134}, 'tower-duo-s': {st:13,fs:15}, 'tower-duo-p': {st:17,fs:20}, 'tower-duo-pm': {st:20,fs:24}, 'tower-studio-s': {st:15,fs:18}, 'tower-studio-p': {st:20,fs:24}, 'tower-studio-tp': {st:25,fs:30}, 'tower-1br-s': {st:30,fs:36}, 'tower-1br-p': {st:39,fs:47}, 'tower-1br-tp': {st:44,fs:53}, 'tower-2br-s': {st:46,fs:55}, 'tower-2br-p': {st:56,fs:67}, 'tower-2br-tp': {st:70,fs:81}, 'tower-penthouse-p': {st:88,fs:105}, 'tower-penthouse-tp': {st:110,fs:129} },
                { name: 'Dream', dates: ['Jan 1-Jan 31','May 1-May 14'], 'studio-s': {st:17,fs:20}, 'studio-p': {st:22,fs:24}, bungalow: {st:122,fs:140}, 'tower-duo-s': {st:14,fs:16}, 'tower-duo-p': {st:18,fs:20}, 'tower-duo-pm': {st:21,fs:24}, 'tower-studio-s': {st:17,fs:20}, 'tower-studio-p': {st:22,fs:24}, 'tower-studio-tp': {st:26,fs:30}, 'tower-1br-s': {st:34,fs:40}, 'tower-1br-p': {st:42,fs:48}, 'tower-1br-tp': {st:47,fs:54}, 'tower-2br-s': {st:49,fs:57}, 'tower-2br-p': {st:61,fs:69}, 'tower-2br-tp': {st:72,fs:85}, 'tower-penthouse-p': {st:96,fs:113}, 'tower-penthouse-tp': {st:118,fs:136} },
                { name: 'Fantasy', dates: ['May 15-Jun 10','Aug 9-Aug 31'], 'studio-s': {st:19,fs:22}, 'studio-p': {st:22,fs:26}, bungalow: {st:128,fs:147}, 'tower-duo-s': {st:16,fs:18}, 'tower-duo-p': {st:19,fs:21}, 'tower-duo-pm': {st:22,fs:26}, 'tower-studio-s': {st:19,fs:22}, 'tower-studio-p': {st:22,fs:26}, 'tower-studio-tp': {st:27,fs:32}, 'tower-1br-s': {st:38,fs:44}, 'tower-1br-p': {st:47,fs:52}, 'tower-1br-tp': {st:53,fs:61}, 'tower-2br-s': {st:54,fs:62}, 'tower-2br-p': {st:62,fs:73}, 'tower-2br-tp': {st:76,fs:90}, 'tower-penthouse-p': {st:102,fs:119}, 'tower-penthouse-tp': {st:122,fs:144} },
                { name: 'Explore', dates: ['Feb 1-Feb 15','Jun 11-Aug 8','Dec 1-Dec 23'], 'studio-s': {st:20,fs:23}, 'studio-p': {st:24,fs:27}, bungalow: {st:136,fs:157}, 'tower-duo-s': {st:17,fs:19}, 'tower-duo-p': {st:20,fs:22}, 'tower-duo-pm': {st:24,fs:27}, 'tower-studio-s': {st:20,fs:23}, 'tower-studio-p': {st:24,fs:27}, 'tower-studio-tp': {st:29,fs:33}, 'tower-1br-s': {st:40,fs:46}, 'tower-1br-p': {st:48,fs:54}, 'tower-1br-tp': {st:54,fs:63}, 'tower-2br-s': {st:56,fs:65}, 'tower-2br-p': {st:68,fs:79}, 'tower-2br-tp': {st:82,fs:96}, 'tower-penthouse-p': {st:108,fs:122}, 'tower-penthouse-tp': {st:128,fs:152} },
                { name: 'Magic', dates: ['Oct 1-Nov 21','Nov 25-Nov 30'], 'studio-s': {st:22,fs:25}, 'studio-p': {st:25,fs:30}, bungalow: {st:150,fs:172}, 'tower-duo-s': {st:18,fs:20}, 'tower-duo-p': {st:21,fs:24}, 'tower-duo-pm': {st:26,fs:29}, 'tower-studio-s': {st:22,fs:25}, 'tower-studio-p': {st:25,fs:30}, 'tower-studio-tp': {st:31,fs:36}, 'tower-1br-s': {st:44,fs:50}, 'tower-1br-p': {st:53,fs:60}, 'tower-1br-tp': {st:58,fs:67}, 'tower-2br-s': {st:62,fs:70}, 'tower-2br-p': {st:73,fs:84}, 'tower-2br-tp': {st:90,fs:101}, 'tower-penthouse-p': {st:115,fs:132}, 'tower-penthouse-tp': {st:140,fs:162} },
                { name: 'Wonder', dates: ['Feb 16-Apr 8','Apr 17-Apr 30','Nov 22-Nov 24'], 'studio-s': {st:25,fs:28}, 'studio-p': {st:28,fs:32}, bungalow: {st:162,fs:185}, 'tower-duo-s': {st:20,fs:23}, 'tower-duo-p': {st:23,fs:26}, 'tower-duo-pm': {st:28,fs:32}, 'tower-studio-s': {st:25,fs:28}, 'tower-studio-p': {st:28,fs:32}, 'tower-studio-tp': {st:34,fs:39}, 'tower-1br-s': {st:48,fs:56}, 'tower-1br-p': {st:54,fs:64}, 'tower-1br-tp': {st:65,fs:75}, 'tower-2br-s': {st:68,fs:79}, 'tower-2br-p': {st:79,fs:90}, 'tower-2br-tp': {st:96,fs:110}, 'tower-penthouse-p': {st:126,fs:144}, 'tower-penthouse-tp': {st:153,fs:179} },
                { name: 'Premier', dates: ['Apr 9-Apr 16','Dec 24-Dec 31'], 'studio-s': {st:34,fs:36}, 'studio-p': {st:41,fs:43}, bungalow: {st:199,fs:226}, 'tower-duo-s': {st:27,fs:30}, 'tower-duo-p': {st:32,fs:36}, 'tower-duo-pm': {st:39,fs:43}, 'tower-studio-s': {st:34,fs:36}, 'tower-studio-p': {st:41,fs:43}, 'tower-studio-tp': {st:48,fs:53}, 'tower-1br-s': {st:68,fs:78}, 'tower-1br-p': {st:78,fs:86}, 'tower-1br-tp': {st:89,fs:98}, 'tower-2br-s': {st:92,fs:105}, 'tower-2br-p': {st:109,fs:125}, 'tower-2br-tp': {st:128,fs:149}, 'tower-penthouse-p': {st:178,fs:198}, 'tower-penthouse-tp': {st:197,fs:226} },
            ]
        },
    },

}; // End POINT_CHARTS


// ============================================================
// HELPER FUNCTIONS
// ============================================================

/**
 * Date helpers (M3). 'YYYY-MM-DD' strings are calendar dates, not instants: build them from local
 * parts so the day never shifts with the time zone (new Date('2026-09-01') is UTC midnight).
 */
function parseLocalDate(value) {
    if (value instanceof Date) return value;
    const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(value || ''));
    return m ? new Date(+m[1], +m[2] - 1, +m[3]) : new Date(value);
}
function toISODate(date) {
    const p = n => String(n).padStart(2, '0');
    return date.getFullYear() + '-' + p(date.getMonth() + 1) + '-' + p(date.getDate());
}
/**
 * Parse a date range string like "Sep 1-Sep 30" into {start, end} Date objects for a given year.
 */
function parseDateRange(rangeStr, year) {
    const months = { Jan:0, Feb:1, Mar:2, Apr:3, May:4, Jun:5, Jul:6, Aug:7, Sep:8, Oct:9, Nov:10, Dec:11 };
    const parts = rangeStr.split('-');
    // Handle "Mon D-Mon D" format
    const startParts = parts[0].trim().split(' ');
    const endParts = parts[1].trim().split(' ');
    const startMonth = months[startParts[0]];
    const startDay = parseInt(startParts[1]);
    const endMonth = months[endParts[0]];
    const endDay = parseInt(endParts[1]);
    return {
        start: new Date(year, startMonth, startDay),
        end: new Date(year, endMonth, endDay)
    };
}

/**
 * Check if a date falls within a date range string for a given year.
 */
function dateInRange(date, rangeStr, year) {
    const { start, end } = parseDateRange(rangeStr, year);
    return date >= start && date <= end;
}


/**
 * Get the season name for a given date at a specific resort and year.
 * @param {string} resort - Resort name (key in POINT_CHARTS)
 * @param {number} year - Year (2026, 2027 or 2028)
 * @param {Date|string} date - Date object or string like "2026-03-15"
 * @returns {object|null} Season object or null if not found
 */
function getSeasonForDate(resort, year, date) {
    if (typeof date === 'string') date = new Date(date + 'T00:00:00');
    const resortData = POINT_CHARTS[resort];
    if (!resortData || !resortData[year]) return null;

    const seasons = resortData[year].seasons;
    for (const season of seasons) {
        for (const rangeStr of season.dates) {
            if (dateInRange(date, rangeStr, year)) {
                return season;
            }
        }
    }
    return null;
}

/**
 * Determine if a date is a weekend (Friday or Saturday) for pricing purposes.
 * DVC charges Fri-Sat rates for check-in on Fri/Sat.
 */
function isFriSat(date) {
    const day = date.getDay();
    return day === 5 || day === 6; // 5 = Friday, 6 = Saturday
}


/**
 * Calculate total points for a date range at a specific resort and room type.
 * @param {string} resort - Resort name
 * @param {number} year - Year
 * @param {string} roomType - Room type key (e.g., 'studio', 'studio-s', '1br-p')
 * @param {Date|string} checkIn - Check-in date
 * @param {Date|string} checkOut - Check-out date
 * @returns {number|null} Total points needed, or null if data not found
 */
function calculatePoints(resort, year, roomType, checkIn, checkOut) {
    if (typeof checkIn === 'string') checkIn = new Date(checkIn + 'T00:00:00');
    if (typeof checkOut === 'string') checkOut = new Date(checkOut + 'T00:00:00');

    let totalPoints = 0;
    let currentDate = new Date(checkIn);

    while (currentDate < checkOut) {
        const currentYear = currentDate.getFullYear();
        const season = getSeasonForDate(resort, currentYear, currentDate);
        if (!season) return null;

        const roomData = season[roomType];
        if (!roomData) return null;

        const points = isFriSat(currentDate) ? roomData.fs : roomData.st;
        totalPoints += points;

        // Move to next day
        currentDate = new Date(currentDate);
        currentDate.setDate(currentDate.getDate() + 1);
    }

    return totalPoints;
}


/**
 * Like calculatePoints, but says why a price is unavailable and returns each night.
 * @returns {{points: (number|null), nights: Array<{date: string, season: string, points: number}>, reason: (string|null)}}
 *   reason is null on success, otherwise a sentence for the user.
 */
function calculatePointsDetailed(resort, year, roomType, checkIn, checkOut) {
    const ci = parseLocalDate(checkIn), co = parseLocalDate(checkOut);
    const fail = (reason, nights) => ({ points: null, nights: nights || [], reason });
    if (isNaN(ci) || isNaN(co)) return fail('Enter valid check-in and check-out dates.');
    if (co <= ci) return fail('Check-out must be after check-in.');
    if (!POINT_CHARTS[resort]) return fail('No point chart for ' + resort + '.');
    const nights = [];
    let total = 0;
    for (let d = new Date(ci); d < co; d = new Date(d.getFullYear(), d.getMonth(), d.getDate() + 1)) {
        const y = d.getFullYear();
        if (!POINT_CHARTS[resort][y]) return fail('No verified ' + y + ' point chart for ' + resort + '.', nights);
        const season = getSeasonForDate(resort, y, d);
        if (!season) return fail('No season is defined for ' + toISODate(d) + ' at ' + resort + '.', nights);
        const roomData = season[roomType];
        if (!roomData) return fail('Room type "' + roomType + '" is not in the ' + y + ' ' + resort + ' chart.', nights);
        const pts = isFriSat(d) ? roomData.fs : roomData.st;
        total += pts;
        nights.push({ date: toISODate(d), season: season.name, points: pts });
    }
    return { points: total, nights, reason: null };
}
/**
 * Room size of a chart key: 'studio', '1br', '2br', '3br' (3 bedroom / Grand Villa) or 'other' (cabin, bungalow, treehouse).
 */
function getRoomSize(roomType) {
    if (/studio|duo/.test(roomType)) return 'studio';
    if (/(^|-)1br/.test(roomType)) return '1br';
    if (/(^|-)2br|penthouse/.test(roomType)) return '2br';
    if (/(^|-)3br/.test(roomType)) return '3br';
    return 'other';
}
/**
 * View/category of a chart key from its suffix: standard, preferred, lake, mk, value, savanna, concierge, theme-park or premium.
 * Keys without a suffix (for example 'studio' or 'cabin') are 'standard'.
 */
function getRoomView(roomType) {
    const suffix = { s: 'standard', p: 'preferred', l: 'lake', mk: 'mk', v: 'value', sv: 'savanna', c: 'concierge', tp: 'theme-park', pm: 'premium' };
    const last = roomType.split('-').pop();
    return suffix[last] || 'standard';
}
/**
 * Find the best (cheapest) resort/room options for given dates within a point budget.
 * @param {Date|string} checkIn - Check-in date
 * @param {Date|string} checkOut - Check-out date
 * @param {number} maxPoints - Maximum points budget
 * @param {string[]} [preferredRoomTypes] - Optional array of room type keys to filter
 * @param {{size?: string, view?: string, partySize?: number}} [options] - Optional filters (may also be passed as the fourth argument).
 *   size: 'studio'|'1br'|'2br'|'3br'|'gv'|'other'; view: see getRoomView; partySize adds perPerson.
 * @returns {Array} Sorted array of { resort, roomType, points, perNight[, perPerson] } objects within budget
 */
function findBestOptions(checkIn, checkOut, maxPoints, preferredRoomTypes, options) {
    // F8: the fourth argument may also be the options object; the old (checkIn, checkOut, maxPoints, roomTypes) call is unchanged.
    if (preferredRoomTypes && !Array.isArray(preferredRoomTypes) && typeof preferredRoomTypes === 'object') {
        options = preferredRoomTypes;
        preferredRoomTypes = null;
    }
    options = options || {};
    const wantSize = options.size === 'gv' ? '3br' : options.size;
    const partySize = Number(options.partySize) > 0 ? Number(options.partySize) : 0;
    const nightCount = Math.round((parseLocalDate(checkOut) - parseLocalDate(checkIn)) / 86400000);
    const results = [];

    for (const resort of Object.keys(POINT_CHARTS)) {
        const checkInDate = typeof checkIn === 'string' ? new Date(checkIn + 'T00:00:00') : checkIn;
        const year = checkInDate.getFullYear();
        const resortData = POINT_CHARTS[resort];
        if (!resortData || !resortData[year]) continue;

        // Get all room types from the first season entry
        const seasons = resortData[year].seasons;
        if (!seasons || seasons.length === 0) continue;

        const sampleSeason = seasons[0];
        const roomTypes = Object.keys(sampleSeason).filter(k => k !== 'name' && k !== 'dates');

        for (const roomType of roomTypes) {
            // Filter by preferred room types if specified
            if (preferredRoomTypes && preferredRoomTypes.length > 0) {
                if (!preferredRoomTypes.some(pref => roomType.includes(pref))) continue;
            }

            if (wantSize && getRoomSize(roomType) !== wantSize) continue;
            if (options.view && getRoomView(roomType) !== options.view) continue;
            const points = calculatePoints(resort, year, roomType, checkIn, checkOut);
            if (points !== null && points <= maxPoints) {
                const result = { resort, roomType, points };
                if (nightCount > 0) result.perNight = points / nightCount;
                if (partySize) result.perPerson = points / partySize;
                results.push(result);
            }
        }
    }

    // Sort by points ascending (cheapest first)
    results.sort((a, b) => a.points - b.points);
    return results;
}


/**
 * Get list of all resort names available in the data.
 */
function getResortNames() {
    return Object.keys(POINT_CHARTS);
}

/**
 * Get all room types available for a resort/year.
 */
function getRoomTypes(resort, year) {
    const resortData = POINT_CHARTS[resort];
    if (!resortData || !resortData[year]) return [];
    const season = resortData[year].seasons[0];
    return Object.keys(season).filter(k => k !== 'name' && k !== 'dates');
}

/**
 * Get all season names and date ranges for a resort/year.
 */
function getSeasons(resort, year) {
    const resortData = POINT_CHARTS[resort];
    if (!resortData || !resortData[year]) return [];
    return resortData[year].seasons.map(s => ({ name: s.name, dates: s.dates }));
}


// ============================================================
// GRAND FLORIDIAN (added)
// ============================================================
POINT_CHARTS['Grand Floridian'] = {
    2026: {
        meta: { source: 'Disney Vacation Club official PDF', sourceUrl: 'https://documents.disneyvacationclub.com/media/dvc/catalog/resorts/dvc-resorts/VGF-2026.pdf', retrieved: '2026-12-07', status: 'confirmed' },
        seasons: [
            { name: 'Adventure', dates: ['Sep 1-Sep 30'], 'resort-studio': {st:16,fs:20}, 'resort-studio-p': {st:19,fs:24}, 'resort-studio-tp': {st:24,fs:27}, 'studio-s': {st:16,fs:20}, 'studio-p': {st:19,fs:24}, '1br-s': {st:31,fs:41}, '1br-p': {st:39,fs:48}, '2br-s': {st:44,fs:55}, '2br-p': {st:54,fs:65}, '3br': {st:111,fs:131} },
            { name: 'Dream', dates: ['Jan 1-Jan 31','May 1-May 14'], 'resort-studio': {st:17,fs:20}, 'resort-studio-p': {st:21,fs:24}, 'resort-studio-tp': {st:25,fs:29}, 'studio-s': {st:17,fs:20}, 'studio-p': {st:21,fs:24}, '1br-s': {st:36,fs:44}, '1br-p': {st:43,fs:51}, '2br-s': {st:49,fs:58}, '2br-p': {st:59,fs:68}, '3br': {st:118,fs:138} },
            { name: 'Fantasy', dates: ['May 15-Jun 10','Dec 1-Dec 23'], 'resort-studio': {st:18,fs:21}, 'resort-studio-p': {st:21,fs:26}, 'resort-studio-tp': {st:26,fs:31}, 'studio-s': {st:18,fs:21}, 'studio-p': {st:21,fs:26}, '1br-s': {st:38,fs:46}, '1br-p': {st:46,fs:55}, '2br-s': {st:53,fs:61}, '2br-p': {st:62,fs:74}, '3br': {st:126,fs:148} },
            { name: 'Explore', dates: ['Feb 1-Feb 15','Jun 11-Aug 31'], 'resort-studio': {st:18,fs:21}, 'resort-studio-p': {st:22,fs:27}, 'resort-studio-tp': {st:28,fs:32}, 'studio-s': {st:18,fs:21}, 'studio-p': {st:22,fs:27}, '1br-s': {st:41,fs:48}, '1br-p': {st:49,fs:57}, '2br-s': {st:56,fs:65}, '2br-p': {st:66,fs:78}, '3br': {st:131,fs:155} },
            { name: 'Magic', dates: ['Oct 1-Nov 24','Nov 28-Nov 30'], 'resort-studio': {st:22,fs:24}, 'resort-studio-p': {st:26,fs:29}, 'resort-studio-tp': {st:32,fs:36}, 'studio-s': {st:22,fs:24}, 'studio-p': {st:26,fs:29}, '1br-s': {st:43,fs:51}, '1br-p': {st:53,fs:61}, '2br-s': {st:61,fs:69}, '2br-p': {st:73,fs:82}, '3br': {st:143,fs:169} },
            { name: 'Wonder', dates: ['Feb 16-Mar 28','Apr 6-Apr 30','Nov 25-Nov 27'], 'resort-studio': {st:24,fs:26}, 'resort-studio-p': {st:27,fs:32}, 'resort-studio-tp': {st:34,fs:41}, 'studio-s': {st:24,fs:26}, 'studio-p': {st:27,fs:32}, '1br-s': {st:46,fs:55}, '1br-p': {st:55,fs:66}, '2br-s': {st:65,fs:75}, '2br-p': {st:75,fs:88}, '3br': {st:161,fs:187} },
            { name: 'Premier', dates: ['Mar 29-Apr 5','Dec 24-Dec 31'], 'resort-studio': {st:32,fs:37}, 'resort-studio-p': {st:38,fs:44}, 'resort-studio-tp': {st:47,fs:54}, 'studio-s': {st:32,fs:37}, 'studio-p': {st:38,fs:44}, '1br-s': {st:64,fs:75}, '1br-p': {st:76,fs:89}, '2br-s': {st:87,fs:103}, '2br-p': {st:103,fs:122}, '3br': {st:197,fs:227} },
        ]
    },
    2027: {
        meta: { source: 'Disney Vacation Club official PDF', sourceUrl: 'https://documents.disneyvacationclub.com/vision-dam/digital/parks-platform/parks-standard-assets/disney-vacation-club/points/2027_VGF.pdf', retrieved: '2026-12-07', status: 'confirmed' },
        seasons: [
            { name: 'Adventure', dates: ['Sep 1-Sep 30'], 'resort-studio': {st:16,fs:20}, 'resort-studio-p': {st:19,fs:24}, 'resort-studio-tp': {st:24,fs:27}, 'studio-s': {st:16,fs:20}, 'studio-p': {st:19,fs:24}, '1br-s': {st:31,fs:41}, '1br-p': {st:39,fs:48}, '2br-s': {st:44,fs:55}, '2br-p': {st:54,fs:65}, '3br': {st:111,fs:131} },
            { name: 'Dream', dates: ['Jan 1-Jan 31','May 1-May 14'], 'resort-studio': {st:17,fs:20}, 'resort-studio-p': {st:21,fs:24}, 'resort-studio-tp': {st:25,fs:29}, 'studio-s': {st:17,fs:20}, 'studio-p': {st:21,fs:24}, '1br-s': {st:36,fs:44}, '1br-p': {st:43,fs:51}, '2br-s': {st:49,fs:58}, '2br-p': {st:59,fs:68}, '3br': {st:118,fs:138} },
            { name: 'Fantasy', dates: ['May 15-Jun 10','Dec 1-Dec 23'], 'resort-studio': {st:18,fs:21}, 'resort-studio-p': {st:21,fs:26}, 'resort-studio-tp': {st:26,fs:31}, 'studio-s': {st:18,fs:21}, 'studio-p': {st:21,fs:26}, '1br-s': {st:38,fs:46}, '1br-p': {st:46,fs:55}, '2br-s': {st:53,fs:61}, '2br-p': {st:62,fs:74}, '3br': {st:126,fs:148} },
            { name: 'Explore', dates: ['Feb 1-Feb 15','Jun 11-Aug 31'], 'resort-studio': {st:18,fs:21}, 'resort-studio-p': {st:22,fs:27}, 'resort-studio-tp': {st:28,fs:32}, 'studio-s': {st:18,fs:21}, 'studio-p': {st:22,fs:27}, '1br-s': {st:41,fs:48}, '1br-p': {st:49,fs:57}, '2br-s': {st:56,fs:65}, '2br-p': {st:66,fs:78}, '3br': {st:131,fs:155} },
            { name: 'Magic', dates: ['Oct 1-Nov 23','Nov 27-Nov 30'], 'resort-studio': {st:22,fs:24}, 'resort-studio-p': {st:26,fs:29}, 'resort-studio-tp': {st:32,fs:36}, 'studio-s': {st:22,fs:24}, 'studio-p': {st:26,fs:29}, '1br-s': {st:43,fs:51}, '1br-p': {st:53,fs:61}, '2br-s': {st:61,fs:69}, '2br-p': {st:73,fs:82}, '3br': {st:143,fs:169} },
            { name: 'Wonder', dates: ['Feb 16-Mar 20','Mar 29-Apr 30','Nov 24-Nov 26'], 'resort-studio': {st:24,fs:26}, 'resort-studio-p': {st:27,fs:32}, 'resort-studio-tp': {st:34,fs:41}, 'studio-s': {st:24,fs:26}, 'studio-p': {st:27,fs:32}, '1br-s': {st:46,fs:55}, '1br-p': {st:55,fs:66}, '2br-s': {st:65,fs:75}, '2br-p': {st:75,fs:88}, '3br': {st:161,fs:187} },
            { name: 'Premier', dates: ['Mar 21-Mar 28','Dec 24-Dec 31'], 'resort-studio': {st:32,fs:37}, 'resort-studio-p': {st:38,fs:44}, 'resort-studio-tp': {st:47,fs:54}, 'studio-s': {st:32,fs:37}, 'studio-p': {st:38,fs:44}, '1br-s': {st:64,fs:75}, '1br-p': {st:76,fs:89}, '2br-s': {st:87,fs:103}, '2br-p': {st:103,fs:122}, '3br': {st:197,fs:227} },
        ]
    },
    2028: {
        meta: { source: 'Disney Vacation Club official PDF', sourceUrl: 'https://documents.disneyvacationclub.com/vision-dam/digital/parks-platform/parks-global-assets/disney-vacation-club/guest-services/VGF-2028.pdf', retrieved: '2026-12-07', status: 'confirmed' },
        seasons: [
            { name: 'Adventure', dates: ['Sep 1-Sep 30'], 'resort-studio': {st:16,fs:20}, 'resort-studio-p': {st:19,fs:24}, 'resort-studio-tp': {st:24,fs:27}, 'studio-s': {st:16,fs:20}, 'studio-p': {st:19,fs:24}, '1br-s': {st:31,fs:41}, '1br-p': {st:39,fs:48}, '2br-s': {st:44,fs:55}, '2br-p': {st:54,fs:65}, '3br': {st:111,fs:131} },
            { name: 'Dream', dates: ['Jan 1-Jan 31','May 1-May 14'], 'resort-studio': {st:17,fs:20}, 'resort-studio-p': {st:21,fs:24}, 'resort-studio-tp': {st:25,fs:29}, 'studio-s': {st:17,fs:20}, 'studio-p': {st:21,fs:24}, '1br-s': {st:36,fs:44}, '1br-p': {st:43,fs:51}, '2br-s': {st:49,fs:58}, '2br-p': {st:59,fs:68}, '3br': {st:118,fs:138} },
            { name: 'Fantasy', dates: ['May 15-Jun 10','Aug 9-Aug 31'], 'resort-studio': {st:18,fs:21}, 'resort-studio-p': {st:21,fs:26}, 'resort-studio-tp': {st:26,fs:31}, 'studio-s': {st:18,fs:21}, 'studio-p': {st:21,fs:26}, '1br-s': {st:38,fs:46}, '1br-p': {st:46,fs:55}, '2br-s': {st:53,fs:61}, '2br-p': {st:62,fs:74}, '3br': {st:126,fs:148} },
            { name: 'Explore', dates: ['Feb 1-Feb 15','Jun 11-Aug 8','Dec 1-Dec 23'], 'resort-studio': {st:18,fs:21}, 'resort-studio-p': {st:22,fs:27}, 'resort-studio-tp': {st:28,fs:32}, 'studio-s': {st:18,fs:21}, 'studio-p': {st:22,fs:27}, '1br-s': {st:41,fs:48}, '1br-p': {st:49,fs:57}, '2br-s': {st:56,fs:65}, '2br-p': {st:66,fs:78}, '3br': {st:131,fs:155} },
            { name: 'Magic', dates: ['Oct 1-Nov 21','Nov 25-Nov 30'], 'resort-studio': {st:22,fs:24}, 'resort-studio-p': {st:26,fs:29}, 'resort-studio-tp': {st:32,fs:36}, 'studio-s': {st:22,fs:24}, 'studio-p': {st:26,fs:29}, '1br-s': {st:43,fs:51}, '1br-p': {st:53,fs:61}, '2br-s': {st:61,fs:69}, '2br-p': {st:73,fs:82}, '3br': {st:143,fs:169} },
            { name: 'Wonder', dates: ['Feb 16-Apr 8','Apr 17-Apr 30','Nov 22-Nov 24'], 'resort-studio': {st:24,fs:26}, 'resort-studio-p': {st:27,fs:32}, 'resort-studio-tp': {st:34,fs:41}, 'studio-s': {st:24,fs:26}, 'studio-p': {st:27,fs:32}, '1br-s': {st:46,fs:55}, '1br-p': {st:55,fs:66}, '2br-s': {st:65,fs:75}, '2br-p': {st:75,fs:88}, '3br': {st:161,fs:187} },
            { name: 'Premier', dates: ['Apr 9-Apr 16','Dec 24-Dec 31'], 'resort-studio': {st:32,fs:37}, 'resort-studio-p': {st:38,fs:44}, 'resort-studio-tp': {st:47,fs:54}, 'studio-s': {st:32,fs:37}, 'studio-p': {st:38,fs:44}, '1br-s': {st:64,fs:75}, '1br-p': {st:76,fs:89}, '2br-s': {st:87,fs:103}, '2br-p': {st:103,fs:122}, '3br': {st:197,fs:227} },
        ]
    },
};

// ============================================================
// ANIMAL KINGDOM - KIDANI VILLAGE (added, 2027-2028 only; official chart columns R and SV of the combined AKV chart)
// ============================================================
POINT_CHARTS['Animal Kingdom Kidani Village'] = {
    2026: {
        meta: { source: 'Disney Vacation Club official PDF', sourceUrl: 'https://documents.disneyvacationclub.com/media/dvc/catalog/resorts/dvc-resorts/AKV-AKV2-2026.pdf', retrieved: '2026-12-07', status: 'confirmed' },
        seasons: [
            { name: 'Adventure', dates: ['Sep 1-Sep 30'], 'studio-s': {st:10,fs:13}, 'studio-sv': {st:13,fs:16}, '1br-s': {st:20,fs:25}, '1br-sv': {st:27,fs:31}, '2br-s': {st:28,fs:34}, '2br-sv': {st:35,fs:43}, '3br-s': {st:68,fs:78}, '3br-sv': {st:73,fs:85} },
            { name: 'Dream', dates: ['Jan 1-Jan 31','May 1-May 14'], 'studio-s': {st:12,fs:14}, 'studio-sv': {st:15,fs:17}, '1br-s': {st:24,fs:28}, '1br-sv': {st:31,fs:34}, '2br-s': {st:31,fs:37}, '2br-sv': {st:39,fs:48}, '3br-s': {st:73,fs:82}, '3br-sv': {st:79,fs:89} },
            { name: 'Fantasy', dates: ['May 15-Jun 10','Dec 1-Dec 23'], 'studio-s': {st:13,fs:15}, 'studio-sv': {st:16,fs:18}, '1br-s': {st:26,fs:29}, '1br-sv': {st:33,fs:35}, '2br-s': {st:32,fs:39}, '2br-sv': {st:42,fs:50}, '3br-s': {st:78,fs:88}, '3br-sv': {st:86,fs:96} },
            { name: 'Explore', dates: ['Feb 1-Feb 15','Jun 11-Aug 31'], 'studio-s': {st:14,fs:15}, 'studio-sv': {st:17,fs:20}, '1br-s': {st:27,fs:30}, '1br-sv': {st:34,fs:36}, '2br-s': {st:35,fs:40}, '2br-sv': {st:43,fs:52}, '3br-s': {st:81,fs:91}, '3br-sv': {st:89,fs:100} },
            { name: 'Magic', dates: ['Oct 1-Nov 24','Nov 28-Nov 30'], 'studio-s': {st:15,fs:16}, 'studio-sv': {st:19,fs:20}, '1br-s': {st:29,fs:32}, '1br-sv': {st:35,fs:39}, '2br-s': {st:36,fs:44}, '2br-sv': {st:47,fs:57}, '3br-s': {st:88,fs:100}, '3br-sv': {st:96,fs:110} },
            { name: 'Wonder', dates: ['Feb 16-Mar 28','Apr 6-Apr 30','Nov 25-Nov 27'], 'studio-s': {st:16,fs:18}, 'studio-sv': {st:19,fs:22}, '1br-s': {st:32,fs:35}, '1br-sv': {st:38,fs:41}, '2br-s': {st:40,fs:48}, '2br-sv': {st:52,fs:61}, '3br-s': {st:97,fs:111}, '3br-sv': {st:107,fs:121} },
            { name: 'Premier', dates: ['Mar 29-Apr 5','Dec 24-Dec 31'], 'studio-s': {st:21,fs:23}, 'studio-sv': {st:27,fs:29}, '1br-s': {st:38,fs:45}, '1br-sv': {st:47,fs:52}, '2br-s': {st:55,fs:60}, '2br-sv': {st:70,fs:76}, '3br-s': {st:117,fs:135}, '3br-sv': {st:127,fs:144} },
        ]
    },
    2027: {
        meta: { source: 'Disney Vacation Club official PDF', sourceUrl: 'https://documents.disneyvacationclub.com/vision-dam/digital/parks-platform/parks-standard-assets/disney-vacation-club/points/2027_AKV_AKV2.pdf', retrieved: '2026-12-07', status: 'confirmed' },
        seasons: [
            { name: 'Adventure', dates: ['Sep 1-Sep 30'], 'studio-s': {st:10,fs:13}, 'studio-sv': {st:12,fs:15}, '1br-s': {st:20,fs:25}, '1br-sv': {st:26,fs:30}, '2br-s': {st:28,fs:34}, '2br-sv': {st:35,fs:43}, '3br-s': {st:68,fs:78}, '3br-sv': {st:73,fs:85} },
            { name: 'Dream', dates: ['Jan 1-Jan 31','May 1-May 14'], 'studio-s': {st:12,fs:14}, 'studio-sv': {st:14,fs:16}, '1br-s': {st:24,fs:28}, '1br-sv': {st:30,fs:33}, '2br-s': {st:31,fs:37}, '2br-sv': {st:39,fs:47}, '3br-s': {st:73,fs:82}, '3br-sv': {st:79,fs:89} },
            { name: 'Fantasy', dates: ['May 15-Jun 10','Dec 1-Dec 23'], 'studio-s': {st:13,fs:15}, 'studio-sv': {st:15,fs:17}, '1br-s': {st:26,fs:29}, '1br-sv': {st:32,fs:35}, '2br-s': {st:32,fs:39}, '2br-sv': {st:42,fs:50}, '3br-s': {st:78,fs:88}, '3br-sv': {st:86,fs:96} },
            { name: 'Explore', dates: ['Feb 1-Feb 15','Jun 11-Aug 31'], 'studio-s': {st:14,fs:15}, 'studio-sv': {st:15,fs:18}, '1br-s': {st:27,fs:30}, '1br-sv': {st:33,fs:35}, '2br-s': {st:35,fs:40}, '2br-sv': {st:43,fs:50}, '3br-s': {st:81,fs:91}, '3br-sv': {st:89,fs:100} },
            { name: 'Magic', dates: ['Oct 1-Nov 23','Nov 27-Nov 30'], 'studio-s': {st:15,fs:16}, 'studio-sv': {st:17,fs:19}, '1br-s': {st:29,fs:32}, '1br-sv': {st:34,fs:39}, '2br-s': {st:36,fs:44}, '2br-sv': {st:47,fs:57}, '3br-s': {st:88,fs:100}, '3br-sv': {st:96,fs:110} },
            { name: 'Wonder', dates: ['Feb 16-Mar 20','Mar 29-Apr 30','Nov 24-Nov 26'], 'studio-s': {st:16,fs:18}, 'studio-sv': {st:17,fs:21}, '1br-s': {st:32,fs:35}, '1br-sv': {st:37,fs:41}, '2br-s': {st:40,fs:48}, '2br-sv': {st:52,fs:61}, '3br-s': {st:97,fs:111}, '3br-sv': {st:107,fs:121} },
            { name: 'Premier', dates: ['Mar 21-Mar 28','Dec 24-Dec 31'], 'studio-s': {st:21,fs:23}, 'studio-sv': {st:26,fs:29}, '1br-s': {st:38,fs:45}, '1br-sv': {st:45,fs:51}, '2br-s': {st:55,fs:60}, '2br-sv': {st:70,fs:76}, '3br-s': {st:117,fs:135}, '3br-sv': {st:127,fs:144} },
        ]
    },
    2028: {
        meta: { source: 'Disney Vacation Club official PDF (matches every cell; no independent second source, WDWNT only confirms the weekly minimum and maximum)', sourceUrl: 'https://documents.disneyvacationclub.com/vision-dam/digital/parks-platform/parks-global-assets/disney-vacation-club/guest-services/2028-AKV_AKV2.pdf', retrieved: '2026-12-07', status: 'single-source' },
        seasons: [
            { name: 'Adventure', dates: ['Sep 1-Sep 30'], 'studio-s': {st:10,fs:13}, 'studio-sv': {st:12,fs:15}, '1br-s': {st:20,fs:25}, '1br-sv': {st:26,fs:30}, '2br-s': {st:28,fs:34}, '2br-sv': {st:35,fs:43}, '3br-s': {st:68,fs:78}, '3br-sv': {st:73,fs:85} },
            { name: 'Dream', dates: ['Jan 1-Jan 31','May 1-May 14'], 'studio-s': {st:12,fs:14}, 'studio-sv': {st:14,fs:16}, '1br-s': {st:24,fs:28}, '1br-sv': {st:30,fs:33}, '2br-s': {st:31,fs:37}, '2br-sv': {st:39,fs:47}, '3br-s': {st:73,fs:82}, '3br-sv': {st:79,fs:89} },
            { name: 'Fantasy', dates: ['May 15-Jun 10','Aug 9-Aug 31'], 'studio-s': {st:13,fs:15}, 'studio-sv': {st:15,fs:17}, '1br-s': {st:26,fs:29}, '1br-sv': {st:32,fs:35}, '2br-s': {st:32,fs:39}, '2br-sv': {st:42,fs:50}, '3br-s': {st:78,fs:88}, '3br-sv': {st:86,fs:95} },
            { name: 'Explore', dates: ['Feb 1-Feb 15','Jun 11-Aug 8','Dec 1-Dec 23'], 'studio-s': {st:14,fs:15}, 'studio-sv': {st:15,fs:18}, '1br-s': {st:27,fs:30}, '1br-sv': {st:33,fs:35}, '2br-s': {st:35,fs:40}, '2br-sv': {st:43,fs:50}, '3br-s': {st:81,fs:92}, '3br-sv': {st:89,fs:100} },
            { name: 'Magic', dates: ['Oct 1-Nov 21','Nov 25-Nov 30'], 'studio-s': {st:15,fs:16}, 'studio-sv': {st:17,fs:19}, '1br-s': {st:29,fs:32}, '1br-sv': {st:34,fs:39}, '2br-s': {st:36,fs:44}, '2br-sv': {st:47,fs:57}, '3br-s': {st:88,fs:100}, '3br-sv': {st:96,fs:110} },
            { name: 'Wonder', dates: ['Feb 16-Apr 8','Apr 17-Apr 30','Nov 22-Nov 24'], 'studio-s': {st:16,fs:18}, 'studio-sv': {st:17,fs:21}, '1br-s': {st:32,fs:35}, '1br-sv': {st:37,fs:41}, '2br-s': {st:40,fs:48}, '2br-sv': {st:52,fs:61}, '3br-s': {st:97,fs:111}, '3br-sv': {st:107,fs:121} },
            { name: 'Premier', dates: ['Apr 9-Apr 16','Dec 24-Dec 31'], 'studio-s': {st:21,fs:23}, 'studio-sv': {st:26,fs:29}, '1br-s': {st:38,fs:45}, '1br-sv': {st:45,fs:51}, '2br-s': {st:55,fs:60}, '2br-sv': {st:70,fs:76}, '3br-s': {st:117,fs:135}, '3br-sv': {st:127,fs:144} },
        ]
    },
};

// ============================================================
// CABINS AT FORT WILDERNESS (added, 2027-2028 only)
// ============================================================
POINT_CHARTS['Fort Wilderness Cabins'] = {
    2026: {
        meta: { source: 'Disney Vacation Club official PDF', sourceUrl: 'https://documents.disneyvacationclub.com/media/dvc/catalog/resorts/dvc-resorts/CFW-2026.pdf', retrieved: '2026-12-07', status: 'confirmed' },
        seasons: [
            { name: 'Adventure', dates: ['Sep 1-Sep 30'], cabin: {st:15,fs:18} },
            { name: 'Dream', dates: ['Jan 1-Jan 31','May 1-May 14'], cabin: {st:16,fs:19} },
            { name: 'Fantasy', dates: ['May 15-Jun 10','Dec 1-Dec 23'], cabin: {st:18,fs:21} },
            { name: 'Explore', dates: ['Feb 1-Feb 15','Jun 11-Aug 31'], cabin: {st:20,fs:24} },
            { name: 'Magic', dates: ['Oct 1-Nov 24','Nov 28-Nov 30'], cabin: {st:22,fs:25} },
            { name: 'Wonder', dates: ['Feb 16-Mar 28','Apr 6-Apr 30','Nov 25-Nov 27'], cabin: {st:24,fs:28} },
            { name: 'Premier', dates: ['Mar 29-Apr 5','Dec 24-Dec 31'], cabin: {st:32,fs:36} },
        ]
    },
    2027: {
        meta: { source: 'Disney Vacation Club official PDF', sourceUrl: 'https://documents.disneyvacationclub.com/vision-dam/digital/parks-platform/parks-standard-assets/disney-vacation-club/points/2027_CFW.pdf', retrieved: '2026-12-07', status: 'confirmed' },
        seasons: [
            { name: 'Adventure', dates: ['Sep 1-Sep 30'], cabin: {st:15,fs:18} },
            { name: 'Dream', dates: ['Jan 1-Jan 31','May 1-May 14'], cabin: {st:16,fs:19} },
            { name: 'Fantasy', dates: ['May 15-Jun 10','Dec 1-Dec 23'], cabin: {st:18,fs:21} },
            { name: 'Explore', dates: ['Feb 1-Feb 15','Jun 11-Aug 31'], cabin: {st:20,fs:24} },
            { name: 'Magic', dates: ['Oct 1-Nov 23','Nov 27-Nov 30'], cabin: {st:22,fs:25} },
            { name: 'Wonder', dates: ['Feb 16-Mar 20','Mar 29-Apr 30','Nov 24-Nov 26'], cabin: {st:24,fs:28} },
            { name: 'Premier', dates: ['Mar 21-Mar 28','Dec 24-Dec 31'], cabin: {st:32,fs:36} },
        ]
    },
    2028: {
        meta: { source: 'Disney Vacation Club official PDF', sourceUrl: 'https://documents.disneyvacationclub.com/vision-dam/digital/parks-platform/parks-global-assets/disney-vacation-club/guest-services/CFW-2028.pdf', retrieved: '2026-12-07', status: 'confirmed' },
        seasons: [
            { name: 'Adventure', dates: ['Sep 1-Sep 30'], cabin: {st:15,fs:18} },
            { name: 'Dream', dates: ['Jan 1-Jan 31','May 1-May 14'], cabin: {st:16,fs:19} },
            { name: 'Fantasy', dates: ['May 15-Jun 10','Aug 9-Aug 31'], cabin: {st:18,fs:21} },
            { name: 'Explore', dates: ['Feb 1-Feb 15','Jun 11-Aug 8','Dec 1-Dec 23'], cabin: {st:20,fs:24} },
            { name: 'Magic', dates: ['Oct 1-Nov 21','Nov 25-Nov 30'], cabin: {st:22,fs:25} },
            { name: 'Wonder', dates: ['Feb 16-Apr 8','Apr 17-Apr 30','Nov 22-Nov 24'], cabin: {st:24,fs:28} },
            { name: 'Premier', dates: ['Apr 9-Apr 16','Dec 24-Dec 31'], cabin: {st:32,fs:36} },
        ]
    },
};

/**
 * Get source metadata for a resort/year chart.
 * @returns {{source: string, sourceUrl: string, retrieved: string, status: string}|null}
 */
function getChartMeta(resort, year) {
    const resortData = POINT_CHARTS[resort];
    if (!resortData || !resortData[year]) return null;
    return resortData[year].meta || null;
}
