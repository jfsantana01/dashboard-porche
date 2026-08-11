/* =========================================================
   PORSCHE SALES INTELLIGENCE — script.js
   Data source is base.csv, embedded below as raw text and
   parsed at load time. It can't be loaded via fetch('base.csv')
   because the dashboard is opened directly as a file:// page,
   which browsers block from making CORS requests to local files.
   To swap in a live API later, replace RAW_DATA with an async
   fetch() that resolves to the same record shape.
   ========================================================= */

const CSV_TEXT = `id;date;customer;model;year;price;mileage;payment;city;state;salesperson;status
6;INVALID;Michael Adams;718 Cayman;2022;79500.00;9800;Credit Card;Boston;MA;kevin;Delivered
7;2024-03-14;SOPHIA Miller;911 Turbo S;2024;235000.00;1200;Wire Transfer;Seattle;WA;AMANDA scott;Delivered
8;2024-04-18;Daniel-Jones;Cayenne Coupe;2023;112750.00;6400;Financing;Austin;TX;Brian Hall;In Transit
9;INVALID;Olivia Brown;Macan S;2021;68900.00;28;Cash;Denver;CO;jessica;Pending
10;2024-05-22;Ethan Wilson;Taycan 4S;2024;121000.00;0;Bank Transfer;Los Angeles;CA;Thomas King;Delivered
11;2024-08-06;Ava Martinez;Panamera 4;2023;104500.00;14500;Credit Card;Miami;FL;LISA ray;Cancelled
12;2024-07-11;Noah Davis;911 Carrera S;2020;96300.00;41000;Lease;New York;NY;Mark Evans;Delivered
13;INVALID;Isabella Garcia;Cayenne E-Hybrid;2022;89750.00;11744;Wire Transfer;San Diego;CA;nancy reed;Pending Approval
14;2024-08-19;Liam Rodriguez;718 Boxster;2021;73500.00;22300;Debit Card;Chicago;IL;George Bell;Shipped
15;2024-09-02;Mia Hernandez;Macan GTS;2024;95000.00;3500;Financing;Phoenix;AZ;Helen Brooks;In Transit
16;2024-09-17;James Lopez;Taycan Turbo;2023;153200.50;11;ACH Payment;Dallas;TX;samuel price;Delivered
17;INVALID;Charlotte Young;911 GT3;2024;241000.00;750;Wire Transfer;Las Vegas;NV;PETER Ford;Pending
18;2024-05-11;Benjamin Allen;Panamera Turbo S;2022;132000.00;19250;Cash;San Jose;CA;Angela Green;Delivered
19;2024-12-12;Amelia King;Cayenne Turbo GT;2024;188000.00;2100;Crypto Payment;Houston;TX;Victor Stone;Awaiting Delivery
20;2024-12-25;Lucas Wright;911 Carrera Cabriolet;2023;127800.00;12000;Credit Card;Atlanta;GA;rachel turner;Delivered
21;2025-01-06;Harper Scott;Macan;2021;58900.00;33700;Bank Transfer;Orlando;FL;Chris Moore;Pending
22;INVALID;Henry Torres;718 Spyder RS;2024;164000.00;900;Financing;Portland;OR;LAURA Hill;In Transit
23;2025-02-14;Evelyn Nguyen;Taycan Cross Turismo;2023;118500.00;7800;Wire Transfer;Charlotte;NC;Martin Young;Delivered
24;INVALID;Alexander Flores;Cayenne S;2022;91300.00;16000;Credit Card;Nashville;TN;Diana Cooper;Pending
25;2025-03-21;Abigail Carter;911 Targa 4S;2024;158750.00;2500;Lease;Minneapolis;MN;Steve Gray;Delivered
26;2025-03-28;Jack Mitchell;Panamera;2020;72000.00;49000;Bank Transfer;Philadelphia;PA;Olivia Ross;Cancelled
27;2025-04-09;Emily Perez;Macan Electric;2025;86500.00;0;Wire Transfer;San Antonio;TX;Patrick Wood;Delivered
28;INVALID;William Roberts;911 Dakar;2024;270000.00;1050;Cash;Salt Lake City;UT;Karen Diaz;Awaiting Pickup
29;2025-05-12;Sofia Turner;Taycan GTS;2023;139000.00;6250;Financing;Raleigh;NC;Justin Cox;In Transit
30;2025-06-18;Mason Phillips;Cayenne;2021;76800.00;38400;Credit Card;Detroit;MI;Betty Ward;Delivered
31;INVALID;Ella Campbell;718 Cayman GT4 RS;2024;173600.00;400;Wire Transfer;Columbus;OH;Gary Reed;Pending
32;2025-07-07;Logan Parker;911 Carrera GTS;2022;119900.00;13600;Cash;Indianapolis;IN;maria foster;Delivered
33;2025-07-22;Grace Evans;Panamera 4 E-Hybrid;2023;109250.00;8900;Lease;Fort Worth;TX;Harold Bennett;In Transit
34;2025-08-14;Jacob Edwards;Macan T;2022;82000.00;21750;Wire Transfer;Jacksonville;FL;Teresa Cook;Delivered
35;2025-09-01;Victoria Collins;Taycan Turbo S;2025;214000.00;0;Crypto Payment;San Diego;CA;Frank Morgan;Pending Review
36;INVALID;Andrew Simmons;911 Carrera;2024;124500.00;4800;Credit Card;Tampa;FL;natalie;Delivered
37;2025-09-18;Chloe Bennett;Cayenne S;2023;98200.00;12200;Bank Transfer;Sacramento;CA;ERIC woods;Pending
38;2025-10-04;Ryan-Cooper;Macan;2022;67500.00;24100;Financing;Cleveland;OH;Patricia Fox;Delivered
39;2025-10-12;Hannah Reed;Taycan;2025;116900.00;0;Wire Transfer;Milwaukee;WI;alan price;In Transit
40;2025-10-29;Dylan Parker;Panamera 4S;2024;112000.00;10;Cash;Kansas City;MO;Sandra Hill;Delivered
41;2025-02-11;Lily Coleman;718 Boxster;2021;74000.00;31000;Debit Card;Omaha;NE;Victor Lee;Cancelled
42;2025-11-16;Nathan Hughes;911 Turbo;2024;198300.00;2400;Wire Transfer;Albuquerque;NM;monica;Awaiting Delivery
43;INVALID;Zoe Foster;Cayenne Coupe;2023;103750.00;6773;Wire Transfer;Tucson;AZ;Gregory Adams;Pending Approval
44;INVALID;Caleb Ward;Macan GTS;2024;93600.00;5800;Financing;Fresno;CA;Laura West;Shipped
45;2025-12-07;Stella Brooks;Taycan 4S;2025;129000.00;0;ACH Payment;Virginia Beach;VA;Henry King;In Transit
46;2025-12-22;Owen Bryant;Panamera Turbo;2022;136000.00;18400;Credit Card;Colorado Springs;CO;amber clark;Delivered
47;INVALID;Nora Simmons;911 GT3 RS;2024;286500.00;700;Wire Transfer;Arlington;TX;PETER Lane;Pending
48;2026-01-08;Isaac Butler;Cayenne E-Hybrid;2023;92800.00;15000;Lease;Bakersfield;CA;Grace Morris;Delivered
49;2026-01-15;Leah Henderson;Macan T;2022;72400.00;19750;Cash;Mesa;AZ;Kyle Perry;Awaiting Pickup
50;2026-01-28;Christian Bailey;Taycan Turbo;2025;158500.00;3200;Crypto Payment;Atlanta;GA;megan reed;Delivered
51;2026-02-03;Audrey Russell;718 Cayman;2021;69900.00;27600;Bank Transfer;Long Beach;CA;Carl Simmons;Pending
52;INVALID;Hunter Griffin;911 Targa 4;2024;141250.00;2100;Financing;Oakland;CA;LINDA cole;In Transit
53;2026-02-19;Scarlett Diaz;Panamera;2020;71500.00;52000;Wire Transfer;Tulsa;OK;Martin Brooks;Delivered
54;2026-02-25;Eli Jenkins;Cayenne Turbo;2023;146800.00;11300;Credit Card;Wichita;KS;Diana Long;Pending
55;2026-03-01;Madison Powell;Macan Electric;2025;89700.00;0;Lease;New Orleans;LA;Steve Ross;Delivered
56;2026-03-14;Adrian Sanders;911 Carrera S;2022;104600.00;15900;Bank Transfer;Honolulu;HI;Olivia Cruz;Cancelled
57;INVALID;Penelope Barnes;Taycan GTS;2024;142000.00;6600;Wire Transfer;Anaheim;CA;Patrick Wood;Delivered
58;2026-04-08;Nolan Fisher;Cayenne;2021;78400.00;40250;Cash;Henderson;NV;Karen Stone;Awaiting Review
59;INVALID;Layla Marshall;718 Spyder RS;2025;169000.00;850;Financing;Lexington;KY;justin fox;In Transit
60;2026-04-21;Gabriel Owens;911 Dakar;2024;268900.00;1400;Credit Card;Riverside;CA;Betty James;Delivered
61;2026-04-29;Victoria Hart;Panamera 4;2023;101300.00;12700;Wire Transfer;Corpus Christi;TX;Gary Price;Pending
62;2026-05-05;Julian Stone;Macan S;2021;66750.00;29800;Cash;St. Louis;MO;maria green;Delivered
63;2026-05-14;Brooklyn Webb;Taycan Cross Turismo;2024;127900.00;7500;Lease;Pittsburgh;PA;Harold Young;In Transit
64;2026-05-23;Aaron Kim;Cayenne Turbo GT;2025;200000.00;1950;Wire Transfer;Cincinnati;OH;Teresa Ward;Delivered
65;2026-06-02;Claire Watson;911 Carrera Cabriolet;2023;132000.00;8800;Crypto Payment;Anchorage;AK;Frank Reed;Pending Review
66;2026-06-15;Sebastian Brooks;718 Cayman GT4 RS;2024;176400.00;600;Credit Card;Plano;TX;Angela Moore;Delivered
67;INVALID;Bella Ramirez;Panamera 4 E-Hybrid;2022;108500.00;16200;Bank Transfer;Newark;NJ;rachel west;Cancelled
68;2026-07-07;Miles Peterson;Macan;2021;59000.00;36000;Financing;Greensboro;NC;Thomas Fox;Awaiting Delivery
69;2026-07-20;Skylar Rogers;Taycan Turbo S;2025;218000.00;0;Wire Transfer;Lincoln;NE;LISA Dunn;Pending
70;INVALID;Dominic Kelly;Cayenne S;2024;99950.00;5300;Debit Card;Jersey City;NJ;Brian Allen;Delivered
71;2026-04-08;Lucy Howard;911 Carrera GTS;2024;121750.00;5872;Credit Card;Chandler;AZ;George Hall;Delivered
72;2026-08-18;Everett Cox;718 Boxster GTS;2023;91500.00;13300;Lease;Reno;NV;Helen King;Shipped
73;2026-08-31;Maya Rivera;Panamera Turbo S;2022;134000.00;20100;Wire Transfer;Buffalo;NY;samuel price;In Transit
74;2026-09-09;Connor Ward;Macan GTS;2024;96800.00;0;ACH Payment;Durham;NC;Peter Ford;Delivered
75;2026-09-17;Eliana Bell;Taycan 4S;2025;131600.00;2900;Wire Transfer;Laredo;TX;Angela Green;Pending Approval
76;2026-09-28;Cameron Murphy;Cayenne E-Hybrid;2023;94300.00;13100;Cash;Madison;WI;Victor Stone;Delivered
77;2026-10-06;Ariana Cook;911 Turbo S;2025;242000.00;1100;Crypto Payment;Lubbock;TX;Rachel Turner;Awaiting Pickup
78;2026-10-16;Wesley Morgan;718 Cayman S;2022;82750.00;22500;Credit Card;Toledo;OH;Chris Moore;Cancelled
79;2026-10-29;Naomi Peterson;Macan Electric;2026;91300.00;0;Wire Transfer;Irvine;CA;LAURA Hill;Delivered
80;2026-11-03;Jason Perry;Panamera;2021;79900.00;44800;Financing;Garland;TX;Martin Young;Pending
81;INVALID;Riley Flores;Cayenne Coupe;2024;111000.00;6700;Bank Transfer;Irving;TX;Diana Cooper;In Transit
82;2026-12-11;Hazel Long;911 Targa 4S;2023;156500.00;4200;Cash;Chesapeake;VA;Steve Gray;Delivered
83;2026-12-24;Easton Bailey;Taycan;2025;119900.00;1250;Lease;Scottsdale;AZ;Olivia Ross;Pending
84;INVALID;Aurora Cooper;Macan T;2022;73200.00;18600;Wire Transfer;Norfolk;VA;Patrick Wood;Delivered
85;2026-12-28;Colton Richardson;911 GT3;2024;224000.00;3000;Wire Transfer;Boise;ID;Karen Diaz;Awaiting Delivery
86;2027-01-15;Mason Stewart;911 Carrera;2024;126900.00;7200;Credit Card;Orlando;FL;kevin brown;Delivered
87;2027-01-29;Harper Reed;Cayenne;2023;84500.00;21400;Bank Transfer;San Jose;CA;AMANDA Lee;Pending
88;2027-02-11;Tyler-Morris;Macan S;2022;69800.00;26300;Financing;Tampa;FL;Brian Hall;Delivered
89;INVALID;Natalie Brooks;Taycan 4S;2025;132700.00;0;Wire Transfer;Denver;CO;jessica white;In Transit
90;2027-03-05;Brandon Parker;Panamera;2021;81000.00;42;Cash;Austin;TX;Thomas King;Delivered
91;2027-03-18;Lauren Foster;718 Cayman;2023;78900.00;17500;Debit Card;Seattle;WA;Victor Lee;Cancelled
92;2027-04-02;Adam Hughes;911 Turbo S;2026;249300.00;900;Wire Transfer;Boston;MA;monica green;Awaiting Delivery
93;INVALID;Julia Coleman;Cayenne Coupe;2024;108750.00;5530;Wire Transfer;Phoenix;AZ;Gregory Adams;Pending Approval
94;INVALID;Caleb Simmons;Macan Electric;2026;92600.00;0;Financing;Chicago;IL;Laura West;Shipped
95;2027-05-12;Ariana Price;Taycan Turbo;2025;164000.00;0;ACH Payment;Dallas;TX;Henry King;In Transit
96;2027-05-27;Owen Rivera;Panamera 4S;2024;119000.00;13400;Credit Card;San Francisco;CA;amber clark;Delivered
97;INVALID;Nora Bennett;911 GT3;2026;232500.00;1700;Wire Transfer;Las Vegas;NV;PETER Lane;Pending
98;2027-06-18;Isaac Turner;Cayenne E-Hybrid;2023;96800.00;14000;Lease;Charlotte;NC;Grace Morris;Delivered
99;2027-07-03;Leah Scott;Macan T;2022;74400.00;20750;Cash;Mesa;AZ;Kyle Perry;Awaiting Pickup
100;2027-07-22;Christian Bailey;Taycan GTS;2025;148500.00;5200;Crypto Payment;Atlanta;GA;megan reed;Delivered
101;2027-08-08;Audrey Russell;718 Boxster;2021;71900.00;29600;Bank Transfer;Long Beach;CA;Carl Simmons;Pending
102;INVALID;Hunter Griffin;911 Targa 4;2024;143250.00;3100;Financing;Oakland;CA;LINDA cole;In Transit
103;2027-09-19;Scarlett Diaz;Panamera Turbo;2020;137500.00;48000;Wire Transfer;Tulsa;OK;Martin Brooks;Delivered
104;2027-09-25;Eli Jenkins;Cayenne Turbo GT;2025;204800.00;3300;Credit Card;Wichita;KS;Diana Long;Pending
105;2027-10-01;Madison Powell;911 Dakar;2024;271700.00;1050;Lease;New Orleans;LA;Steve Ross;Delivered`;

function parseCSV(text){
  const lines = text.trim().split('\n');
  const headers = lines[0].split(';').map(h => h.trim());
  return lines.slice(1).map(line => {
    const cells = line.split(';').map(c => c.trim());
    const row = {};
    headers.forEach((h, i) => row[h] = cells[i]);
    row.id = Number(row.id);
    row.price = Number(row.price);
    row.mileage = Number(row.mileage);
    return row;
  });
}

const RAW_DATA = parseCSV(CSV_TEXT);

/* ---------- helpers ---------- */
const fmtUSD = n => '$' + n.toLocaleString('en-US', {minimumFractionDigits:0, maximumFractionDigits:0});
const fmtUSD2 = n => '$' + n.toLocaleString('en-US', {minimumFractionDigits:2, maximumFractionDigits:2});
const fmtInt = n => n.toLocaleString('en-US');
const fmtPct = n => (n>0?'+':'') + n.toFixed(1) + '%';
const fmtDateBR = iso => { const [y,m,d] = iso.split('-'); return `${d}/${m}/${y}`; };

function titleCaseName(str){
  return str.replace(/-/g,' ').split(' ').filter(Boolean).map(w => w.charAt(0).toUpperCase()+w.slice(1).toLowerCase()).join(' ');
}

const US_REGION = {
  CT:'Nordeste', ME:'Nordeste', MA:'Nordeste', NH:'Nordeste', RI:'Nordeste', VT:'Nordeste', NJ:'Nordeste', NY:'Nordeste', PA:'Nordeste',
  IL:'Meio-Oeste', IN:'Meio-Oeste', MI:'Meio-Oeste', OH:'Meio-Oeste', WI:'Meio-Oeste', IA:'Meio-Oeste', KS:'Meio-Oeste', MN:'Meio-Oeste', MO:'Meio-Oeste', NE:'Meio-Oeste', ND:'Meio-Oeste', SD:'Meio-Oeste',
  DE:'Sul', FL:'Sul', GA:'Sul', MD:'Sul', NC:'Sul', SC:'Sul', VA:'Sul', DC:'Sul', WV:'Sul', AL:'Sul', KY:'Sul', MS:'Sul', TN:'Sul', AR:'Sul', LA:'Sul', OK:'Sul', TX:'Sul',
  AZ:'Oeste', CO:'Oeste', ID:'Oeste', MT:'Oeste', NV:'Oeste', NM:'Oeste', UT:'Oeste', WY:'Oeste', AK:'Oeste', CA:'Oeste', HI:'Oeste', OR:'Oeste', WA:'Oeste'
};

const STATUS_CLASS = {
  'Delivered':'ok', 'Shipped':'ok',
  'Pending':'warn', 'In Transit':'warn', 'Awaiting Delivery':'warn', 'Awaiting Pickup':'warn', 'Pending Approval':'warn', 'Pending Review':'warn', 'Awaiting Review':'warn',
  'Cancelled':'bad'
};

function priceBucket(p){
  if(p < 100000) return 'Até $100k';
  if(p < 150000) return '$100k–$150k';
  if(p < 200000) return '$150k–$200k';
  return 'Acima de $200k';
}

/* ---------- normalized dataset ---------- */
const DATA = RAW_DATA.map(r => ({
  ...r,
  customerDisplay: titleCaseName(r.customer),
  salespersonDisplay: titleCaseName(r.salesperson),
  region: US_REGION[r.state] || 'Outros',
  bucket: priceBucket(r.price),
  hasDate: r.date !== 'INVALID',
  month: r.date !== 'INVALID' ? r.date.slice(0,7) : null,
  yearFromDate: r.date !== 'INVALID' ? r.date.slice(0,4) : null,
}));

const TOTAL_RECORDS = DATA.length;

/* ---------- filter state ---------- */
const FILTER_DEFS = [
  { key:'yearFromDate', label:'Ano', field:'yearFromDate', fallbackLabel:'Sem data' },
  { key:'region', label:'Região', field:'region' },
  { key:'state', label:'Estado', field:'state' },
  { key:'model', label:'Modelo', field:'model' },
  { key:'salespersonDisplay', label:'Vendedor', field:'salespersonDisplay' },
  { key:'bucket', label:'Faixa de Preço', field:'bucket', noSort:true },
  { key:'status', label:'Status de Entrega', field:'status' },
  { key:'payment', label:'Pagamento', field:'payment' },
];

const activeFilters = {}; // key -> Set of selected values
FILTER_DEFS.forEach(f => activeFilters[f.key] = new Set());

let sortState = { column: 'date', dir: 'desc' };
let currentPage = 1;
const PAGE_SIZE = 10;
let searchTerm = '';

/* =========================================================
   FILTERING ENGINE
   ========================================================= */
function getFiltered(){
  return DATA.filter(row => {
    for(const f of FILTER_DEFS){
      const sel = activeFilters[f.key];
      if(sel.size === 0) continue;
      const val = row[f.field] === null ? f.fallbackLabel : row[f.field];
      if(!sel.has(val)) return false;
    }
    return true;
  });
}

function countActiveFilters(){
  return FILTER_DEFS.reduce((acc,f) => acc + activeFilters[f.key].size, 0);
}

/* =========================================================
   AGGREGATION HELPERS
   ========================================================= */
function sum(arr, fn){ return arr.reduce((a,r) => a + fn(r), 0); }

function groupBy(arr, fn){
  const map = new Map();
  for(const r of arr){
    const k = fn(r);
    if(!map.has(k)) map.set(k, []);
    map.get(k).push(r);
  }
  return map;
}

function computeStats(rows){
  const revenue = sum(rows, r => r.price);
  const units = rows.length;
  const ticket = units ? revenue/units : 0;
  return { revenue, units, ticket };
}

/* halves comparison for "growth" deltas — splits rows that HAVE a valid
   date by chronological median, so any filtered subset gets a fair,
   data-grounded before/after comparison regardless of calendar gaps */
function computeGrowth(rows){
  const dated = rows.filter(r => r.hasDate).sort((a,b) => a.date.localeCompare(b.date));
  if(dated.length < 4) return null;
  const mid = Math.floor(dated.length/2);
  const before = dated.slice(0, mid);
  const after = dated.slice(mid);
  const b = computeStats(before);
  const a = computeStats(after);
  const pct = (curr, prev) => prev === 0 ? null : ((curr-prev)/prev)*100;
  return {
    revenuePct: pct(a.revenue, b.revenue),
    unitsPct: pct(a.units, b.units),
    ticketPct: pct(a.ticket, b.ticket),
    before: b, after: a
  };
}

/* =========================================================
   RENDER: FILTER BAR
   ========================================================= */
function buildFilterOptions(def, rows){
  const counts = new Map();
  for(const r of rows){
    const val = r[def.field] === null ? def.fallbackLabel : r[def.field];
    counts.set(val, (counts.get(val)||0) + 1);
  }
  let opts = [...counts.entries()];
  if(def.noSort){
    const order = ['Até $100k','$100k–$150k','$150k–$200k','Acima de $200k'];
    opts.sort((a,b) => order.indexOf(a[0]) - order.indexOf(b[0]));
  } else {
    opts.sort((a,b) => b[1]-a[1] || String(a[0]).localeCompare(String(b[0])));
  }
  return opts;
}

function renderFilters(){
  const scroll = document.getElementById('filtersScroll');
  scroll.innerHTML = '';
  const rows = getFiltered();

  FILTER_DEFS.forEach(def => {
    const group = document.createElement('div');
    group.className = 'filter-group';

    const sel = activeFilters[def.key];
    const trigger = document.createElement('button');
    trigger.className = 'filter-trigger' + (sel.size ? ' has-value' : '');
    trigger.innerHTML = `
      <span>${def.label}</span>
      ${sel.size ? `<span class="count-badge">${sel.size}</span>` : `<svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M6 9l6 6 6-6"/></svg>`}
    `;

    const panel = document.createElement('div');
    panel.className = 'filter-panel';

    // options should reflect the full dataset counts (not self-filtered) so
    // users can broaden selections; but show live counts within current filtered set where possible
    const allOptsSource = DATA;
    const opts = buildFilterOptions(def, allOptsSource);

    let searchBox = '';
    if(opts.length > 7){
      searchBox = `<input type="text" placeholder="Buscar..." class="fp-search">`;
    }
    panel.innerHTML = searchBox;

    const optList = document.createElement('div');
    optList.className = 'fp-options';
    opts.forEach(([val, count]) => {
      const row = document.createElement('label');
      row.className = 'filter-option';
      row.dataset.label = String(val).toLowerCase();
      const checked = sel.has(val) ? 'checked' : '';
      row.innerHTML = `<input type="checkbox" ${checked} data-val="${encodeURIComponent(val)}"><span>${val}</span><span class="opt-count">${count}</span>`;
      optList.appendChild(row);
    });
    panel.appendChild(optList);

    trigger.addEventListener('click', (e) => {
      e.stopPropagation();
      document.querySelectorAll('.filter-panel.is-open').forEach(p => { if(p!==panel) p.classList.remove('is-open'); });
      panel.classList.toggle('is-open');
    });

    panel.addEventListener('click', e => e.stopPropagation());
    panel.querySelectorAll('input[type=checkbox]').forEach(cb => {
      cb.addEventListener('change', () => {
        const val = decodeURIComponent(cb.dataset.val);
        if(cb.checked) sel.add(val); else sel.delete(val);
        onFiltersChanged();
      });
    });
    const searchInput = panel.querySelector('.fp-search');
    if(searchInput){
      searchInput.addEventListener('input', () => {
        const q = searchInput.value.toLowerCase();
        optList.querySelectorAll('.filter-option').forEach(row => {
          row.style.display = row.dataset.label.includes(q) ? '' : 'none';
        });
      });
    }

    group.appendChild(trigger);
    group.appendChild(panel);
    scroll.appendChild(group);
  });
}

document.addEventListener('click', () => {
  document.querySelectorAll('.filter-panel.is-open').forEach(p => p.classList.remove('is-open'));
});

document.getElementById('clearFiltersBtn').addEventListener('click', () => {
  FILTER_DEFS.forEach(f => activeFilters[f.key].clear());
  onFiltersChanged();
});

/* =========================================================
   CHARTS (Chart.js instances, re-used across re-renders)
   ========================================================= */
let evolutionChart, regionChart;
let evolutionMetric = 'revenue';
let rankSort = 'revenue';

const CHART_FONT = { family: "'JetBrains Mono', monospace", size: 11 };

const CHART_AVAILABLE = typeof Chart !== 'undefined';

function chartDefaults(){
  if(!CHART_AVAILABLE) return;
  Chart.defaults.color = '#9d9da6';
  Chart.defaults.font.family = "'Space Grotesk', sans-serif";
  Chart.defaults.borderColor = 'rgba(255,255,255,0.06)';
}
chartDefaults();

function renderEvolutionChart(rows){
  if(!CHART_AVAILABLE){
    document.getElementById('evolutionChart').parentElement.innerHTML =
      emptyState('Biblioteca de gráficos (Chart.js) não carregou — verifique a conexão com cdnjs.cloudflare.com. Os demais indicadores do dashboard continuam funcionando normalmente.');
    return;
  }
  const dated = rows.filter(r => r.hasDate);
  const byMonth = groupBy(dated, r => r.month);
  const months = [...byMonth.keys()].sort();

  const labels = months.map(m => {
    const [y,mo] = m.split('-');
    const monthNames = ['Jan','Fev','Mar','Abr','Mai','Jun','Jul','Ago','Set','Out','Nov','Dez'];
    return monthNames[parseInt(mo,10)-1] + '/' + y.slice(2);
  });

  const values = months.map(m => {
    const g = byMonth.get(m);
    const s = computeStats(g);
    if(evolutionMetric === 'revenue') return s.revenue;
    if(evolutionMetric === 'units') return s.units;
    return s.ticket;
  });

  const ctx = document.getElementById('evolutionChart');
  const gradient = ctx.getContext('2d').createLinearGradient(0,0,0,230);
  gradient.addColorStop(0, 'rgba(227,6,19,0.35)');
  gradient.addColorStop(1, 'rgba(227,6,19,0.0)');

  const cfg = {
    type: 'line',
    data: {
      labels,
      datasets: [{
        data: values,
        borderColor: '#e30613',
        backgroundColor: gradient,
        fill: true,
        tension: 0.35,
        pointRadius: 3,
        pointBackgroundColor: '#0a0a0d',
        pointBorderColor: '#e30613',
        pointBorderWidth: 2,
        pointHoverRadius: 6,
        borderWidth: 2.5,
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display:false },
        tooltip: {
          backgroundColor: '#1a1a20',
          borderColor: '#2a2a32',
          borderWidth: 1,
          titleFont: CHART_FONT,
          bodyFont: CHART_FONT,
          padding: 10,
          displayColors: false,
          callbacks: {
            label: (ctx) => {
              if(evolutionMetric === 'revenue') return fmtUSD(ctx.parsed.y);
              if(evolutionMetric === 'units') return ctx.parsed.y + ' veículos';
              return fmtUSD(ctx.parsed.y) + ' ticket médio';
            }
          }
        }
      },
      scales: {
        x: { grid: { display:false }, ticks: { font: CHART_FONT } },
        y: {
          grid: { color: 'rgba(255,255,255,0.05)' },
          ticks: {
            font: CHART_FONT,
            callback: (v) => evolutionMetric === 'units' ? v : (v>=1000 ? (v/1000)+'k' : v)
          }
        }
      },
      interaction: { intersect:false, mode:'index' }
    }
  };

  if(evolutionChart){ evolutionChart.data = cfg.data; evolutionChart.options = cfg.options; evolutionChart.update(); }
  else { evolutionChart = new Chart(ctx, cfg); }

  // empty state
  if(months.length === 0){
    ctx.parentElement.dataset.empty = 'true';
  } else {
    delete ctx.parentElement.dataset.empty;
  }
}

document.getElementById('evolutionToggle').addEventListener('click', (e) => {
  const btn = e.target.closest('.segmented__btn');
  if(!btn) return;
  document.querySelectorAll('#evolutionToggle .segmented__btn').forEach(b => b.classList.remove('is-active'));
  btn.classList.add('is-active');
  evolutionMetric = btn.dataset.metric;
  renderEvolutionChart(getFiltered());
});

function renderRegionChart(rows){
  const byRegion = groupBy(rows, r => r.region);
  const regions = [...byRegion.entries()].map(([name, g]) => ({ name, ...computeStats(g) }))
    .sort((a,b) => b.revenue - a.revenue);

  if(!CHART_AVAILABLE){
    const canvas = document.getElementById('regionChart');
    if(canvas) canvas.outerHTML = emptyState('Biblioteca de gráficos (Chart.js) não carregou — verifique a conexão com cdnjs.cloudflare.com.');
  } else {
    const ctx = document.getElementById('regionChart');
    const cfg = {
      type: 'bar',
      data: {
        labels: regions.map(r => r.name),
        datasets: [{
          data: regions.map(r => r.revenue),
          backgroundColor: regions.map((r,i) => i===0 ? '#e30613' : 'rgba(144,153,163,0.55)'),
          borderRadius: 5,
          maxBarThickness: 30,
        }]
      },
      options: {
        indexAxis: 'y',
        responsive:true, maintainAspectRatio:false,
        plugins: {
          legend:{ display:false },
          tooltip: {
            backgroundColor: '#1a1a20', borderColor:'#2a2a32', borderWidth:1,
            titleFont: CHART_FONT, bodyFont: CHART_FONT, padding:10, displayColors:false,
            callbacks: { label: (ctx) => fmtUSD(ctx.parsed.x) + ' em faturamento' }
          }
        },
        scales: {
          x: { grid:{ color:'rgba(255,255,255,0.05)' }, ticks: { font: CHART_FONT, callback:(v)=> v>=1000?(v/1000)+'k':v } },
          y: { grid:{ display:false }, ticks: { font: CHART_FONT } }
        }
      }
    };
    if(regionChart){ regionChart.data = cfg.data; regionChart.options = cfg.options; regionChart.update(); }
    else regionChart = new Chart(ctx, cfg);
  }

  // rank list: top states
  const byState = groupBy(rows, r => r.state);
  const totalRevenue = sum(rows, r=>r.price) || 1;
  const stateRanks = [...byState.entries()].map(([state,g]) => ({ state, ...computeStats(g) }))
    .sort((a,b) => b.revenue - a.revenue).slice(0,8);

  const list = document.getElementById('regionRankList');
  list.innerHTML = stateRanks.map((s,i) => `
    <div class="rank-row">
      <div class="rank-row__pos">${String(i+1).padStart(2,'0')}</div>
      <div class="rank-row__main">
        <div class="rank-row__name">${s.state} <span style="color:var(--text-low); font-weight:400;">· ${US_REGION[s.state]||'—'}</span></div>
        <div class="rank-row__bar-track"><div class="rank-row__bar-fill" style="width:${Math.round(s.revenue/totalRevenue*100)}%"></div></div>
      </div>
      <div class="rank-row__stats"><b>${fmtUSD(s.revenue)}</b>${s.units} un · ${(s.revenue/totalRevenue*100).toFixed(1)}%</div>
    </div>
  `).join('') || emptyState('Nenhum registro para os filtros selecionados.');
}

function emptyState(msg){
  return `<div style="padding:24px 8px; color:var(--text-low); font-size:12.5px; text-align:center;">${msg}</div>`;
}

/* =========================================================
   RENDER: MODELS
   ========================================================= */
function renderModels(rows){
  const byModel = groupBy(rows, r => r.model);
  const models = [...byModel.entries()].map(([name,g]) => ({ name, ...computeStats(g) }))
    .sort((a,b) => b.revenue - a.revenue).slice(0,5);
  const maxRevenue = models[0]?.revenue || 1;

  const el = document.getElementById('modelBars');
  el.innerHTML = models.map((m,i) => `
    <div class="model-bar-row ${i===0?'is-top':''}">
      <div class="model-bar-row__name" title="${m.name}">${i===0?'🏆 ':''}${m.name}</div>
      <div class="model-bar-row__track">
        <div class="model-bar-row__fill" style="width:${Math.round(m.revenue/maxRevenue*100)}%"></div>
      </div>
      <div class="model-bar-row__stats"><b>${fmtUSD(m.revenue)}</b> · ${m.units} un</div>
    </div>
  `).join('') || emptyState('Nenhum modelo para os filtros selecionados.');
}

/* =========================================================
   RENDER: SALESPEOPLE PODIUM
   ========================================================= */
function renderPodium(rows){
  const byRep = groupBy(rows, r => r.salespersonDisplay);
  let reps = [...byRep.entries()].map(([name,g]) => ({ name, ...computeStats(g) }));
  reps.sort((a,b) => b[rankSort] - a[rankSort]);

  const list = document.getElementById('podiumList');
  const medals = ['🥇','🥈','🥉'];
  list.innerHTML = reps.map((r,i) => `
    <li class="podium-row ${i<3?'medal-'+(i+1):''}">
      <div class="podium-row__rank">${i<3 ? medals[i] : i+1}</div>
      <div>
        <div class="podium-row__name">${r.name}</div>
        <div class="podium-row__sub">${r.units} venda${r.units!==1?'s':''}</div>
      </div>
      <div class="podium-row__stats">
        <b>${fmtUSD(r.revenue)}</b>
        <span>ticket ${fmtUSD(r.ticket)}</span>
      </div>
    </li>
  `).join('') || emptyState('Nenhum vendedor para os filtros selecionados.');
}

document.getElementById('rankToggle').addEventListener('click', (e) => {
  const btn = e.target.closest('.segmented__btn');
  if(!btn) return;
  document.querySelectorAll('#rankToggle .segmented__btn').forEach(b => b.classList.remove('is-active'));
  btn.classList.add('is-active');
  rankSort = btn.dataset.sort;
  renderPodium(getFiltered());
});

/* =========================================================
   RENDER: KPI CARDS
   ========================================================= */
function makeGaugeSVG(pct){
  // pct expected roughly -60..60, mapped onto a left-to-right 180deg arc.
  // 0% growth points the needle straight up; positive leans right, negative leans left.
  const clamped = Math.max(-60, Math.min(60, pct));
  const angleDeg = (clamped / 60) * 90; // -90..90, 0 = straight up
  const rad = (angleDeg - 90) * Math.PI/180;
  const cx=48, cy=50, r=34;
  const needleX = cx + r*0.82*Math.cos(rad);
  const needleY = cy + r*0.82*Math.sin(rad);
  const color = pct > 0.5 ? '#34c77b' : (pct < -0.5 ? '#e2523f' : '#9099a3');
  // colored fill arc from the straight-up midpoint toward the needle's side
  const fillStart = angleDeg >= 0 ? 90 : 90 + angleDeg;
  const fillEnd = angleDeg >= 0 ? 90 + angleDeg : 90;
  const toRad = d => (d-180)*Math.PI/180;
  const p1x = cx + r*Math.cos(toRad(fillStart)), p1y = cy + r*Math.sin(toRad(fillStart));
  const p2x = cx + r*Math.cos(toRad(fillEnd)), p2y = cy + r*Math.sin(toRad(fillEnd));
  return `
    <svg viewBox="0 0 96 96">
      <path d="M 10 50 A 38 38 0 0 1 86 50" fill="none" stroke="#26262d" stroke-width="7" stroke-linecap="round"/>
      <path d="M ${p1x.toFixed(1)} ${p1y.toFixed(1)} A ${r} ${r} 0 0 1 ${p2x.toFixed(1)} ${p2y.toFixed(1)}" fill="none" stroke="${color}" stroke-width="7" stroke-linecap="round"/>
      <line x1="${cx}" y1="${cy}" x2="${needleX.toFixed(1)}" y2="${needleY.toFixed(1)}" stroke="#f3f2ee" stroke-width="2.5" stroke-linecap="round"/>
      <circle cx="${cx}" cy="${cy}" r="4" fill="#f3f2ee"/>
    </svg>
  `;
}

function sparklinePath(values, w, h){
  if(values.length < 2) return '';
  const max = Math.max(...values), min = Math.min(...values);
  const range = (max-min) || 1;
  const step = w/(values.length-1);
  return values.map((v,i) => {
    const x = i*step;
    const y = h - ((v-min)/range)*h;
    return (i===0?'M':'L') + x.toFixed(1) + ',' + y.toFixed(1);
  }).join(' ');
}

function renderKPIs(rows){
  const stats = computeStats(rows);
  const growth = computeGrowth(rows);
  const dated = rows.filter(r=>r.hasDate).sort((a,b)=>a.date.localeCompare(b.date));
  const byMonth = groupBy(dated, r=>r.month);
  const monthlyRevenue = [...byMonth.keys()].sort().map(m => sum(byMonth.get(m), r=>r.price));

  const byRegion = groupBy(rows, r=>r.region);
  const topRegion = [...byRegion.entries()].map(([name,g])=>({name,...computeStats(g)})).sort((a,b)=>b.revenue-a.revenue)[0];

  const byRep = groupBy(rows, r=>r.salespersonDisplay);
  const topRep = [...byRep.entries()].map(([name,g])=>({name,...computeStats(g)})).sort((a,b)=>b.revenue-a.revenue)[0];

  const deltaChip = (pct, invert=false) => {
    if(pct === null || pct === undefined || !isFinite(pct)) return `<span class="kpi-card__delta flat">— sem base comparável</span>`;
    const positive = invert ? pct < 0 : pct > 0;
    const cls = Math.abs(pct) < 0.5 ? 'flat' : (positive ? 'pos' : 'neg');
    const arrow = pct > 0 ? '▲' : (pct < 0 ? '▼' : '—');
    return `<span class="kpi-card__delta ${cls}">${arrow} ${fmtPct(pct)} vs. período anterior</span>`;
  };

  const grid = document.getElementById('kpiGrid');
  grid.innerHTML = `
    <div class="kpi-card kpi-card--hero">
      <div class="gauge-wrap">
        ${makeGaugeSVG(growth ? growth.revenuePct : 0)}
        <div class="gauge-center"><small>Growth</small></div>
      </div>
      <div>
        <div class="kpi-card__label">Faturamento Total</div>
        <div class="kpi-card__value">${fmtUSD(stats.revenue)}</div>
        ${growth ? deltaChip(growth.revenuePct) : `<span class="kpi-card__delta flat">Dados insuficientes p/ comparação</span>`}
      </div>
    </div>

    <div class="kpi-card">
      <div class="kpi-card__label">Veículos Vendidos</div>
      <div class="kpi-card__value">${fmtInt(stats.units)}</div>
      ${growth ? deltaChip(growth.unitsPct) : `<span class="kpi-card__delta flat">—</span>`}
      <svg class="kpi-card__trend" viewBox="0 0 100 30" preserveAspectRatio="none">
        <path d="${sparklinePath(monthlyRevenue.length?monthlyRevenue:[1,1], 100, 26)}" fill="none" stroke="var(--metal)" stroke-width="2"/>
      </svg>
    </div>

    <div class="kpi-card">
      <div class="kpi-card__label">Ticket Médio</div>
      <div class="kpi-card__value">${fmtUSD(stats.ticket)}</div>
      ${growth ? deltaChip(growth.ticketPct) : `<span class="kpi-card__delta flat">—</span>`}
    </div>

    <div class="kpi-card">
      <div class="kpi-card__label">Melhor Região</div>
      <div class="kpi-card__value" style="font-size:24px;">${topRegion ? topRegion.name : '—'}</div>
      <span class="kpi-card__sub">${topRegion ? fmtUSD(topRegion.revenue) + ' · ' + topRegion.units + ' un' : 'sem dados'}</span>
    </div>

    <div class="kpi-card">
      <div class="kpi-card__label">Melhor Vendedor</div>
      <div class="kpi-card__value" style="font-size:20px;">${topRep ? topRep.name : '—'}</div>
      <span class="kpi-card__sub">${topRep ? fmtUSD(topRep.revenue) + ' · ' + topRep.units + ' vendas' : 'sem dados'}</span>
    </div>
  `;
}

/* =========================================================
   RENDER: EXECUTIVE INSIGHTS
   ========================================================= */
const ICONS = {
  region: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 21s-7-6.5-7-11a7 7 0 0 1 14 0c0 4.5-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/></svg>',
  model: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 13l1.5-5A2 2 0 0 1 6.4 6.5h11.2A2 2 0 0 1 19.5 8L21 13"/><path d="M3 13h18v4a1 1 0 0 1-1 1h-1a2 2 0 1 1-4 0H8a2 2 0 1 1-4 0H3a1 1 0 0 1-1-1z"/></svg>',
  person: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/></svg>',
  trend: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 17l6-6 4 4 7-8"/></svg>',
  calendar: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/></svg>',
};

function renderInsights(rows){
  const grid = document.getElementById('insightsGrid');
  if(rows.length === 0){ grid.innerHTML = emptyState('Sem registros para gerar insights com os filtros atuais.'); return; }

  const stats = computeStats(rows);
  const cards = [];

  const byRegion = groupBy(rows, r=>r.region);
  const regions = [...byRegion.entries()].map(([n,g])=>({n,...computeStats(g)})).sort((a,b)=>b.revenue-a.revenue);
  if(regions.length){
    const top = regions[0];
    cards.push({icon:'region', html:`<b>${top.n}</b> concentra <b>${(top.units/stats.units*100).toFixed(1)}%</b> das vendas no período selecionado, somando ${fmtUSD(top.revenue)} em faturamento.`});
  }

  const byModel = groupBy(rows, r=>r.model);
  const models = [...byModel.entries()].map(([n,g])=>({n,...computeStats(g)})).sort((a,b)=>b.units-a.units);
  if(models.length){
    const top = models[0];
    cards.push({icon:'model', html:`<b>${top.n}</b> é o modelo mais vendido, representando <b>${(top.units/stats.units*100).toFixed(1)}%</b> dos veículos comercializados.`});
  }

  const byModelRev = [...byModel.entries()].map(([n,g])=>({n,...computeStats(g)})).sort((a,b)=>b.revenue-a.revenue);
  if(byModelRev.length && byModelRev[0].n !== models[0]?.n){
    cards.push({icon:'model', html:`Em faturamento, <b>${byModelRev[0].n}</b> lidera com ${fmtUSD(byModelRev[0].revenue)}, o maior entre todos os modelos.`});
  }

  const byRep = groupBy(rows, r=>r.salespersonDisplay);
  const reps = [...byRep.entries()].map(([n,g])=>({n,...computeStats(g)})).sort((a,b)=>b.revenue-a.revenue);
  if(reps.length){
    const top = reps[0];
    cards.push({icon:'person', html:`<b>${top.n}</b> lidera o ranking comercial com ${fmtUSD(top.revenue)} em vendas (${top.units} veículo${top.units!==1?'s':''}).`});
  }

  const byTicket = [...reps].sort((a,b)=>b.ticket-a.ticket);
  if(byTicket.length){
    cards.push({icon:'trend', html:`Maior ticket médio individual: <b>${byTicket[0].n}</b>, com média de ${fmtUSD(byTicket[0].ticket)} por venda.`});
  }

  const dated = rows.filter(r=>r.hasDate);
  if(dated.length){
    const byMonth = groupBy(dated, r=>r.month);
    const monthStats = [...byMonth.entries()].map(([m,g])=>({m,...computeStats(g)})).sort((a,b)=>b.revenue-a.revenue);
    if(monthStats.length){
      const best = monthStats[0];
      const [y,mo] = best.m.split('-');
      const monthNames = ['janeiro','fevereiro','março','abril','maio','junho','julho','agosto','setembro','outubro','novembro','dezembro'];
      cards.push({icon:'calendar', html:`O melhor mês em faturamento foi <b>${monthNames[parseInt(mo,10)-1]}/${y}</b>, com ${fmtUSD(best.revenue)} em vendas.`});
    }
  }

  const invalidDates = rows.filter(r=>!r.hasDate).length;
  if(invalidDates > 0){
    cards.push({icon:'calendar', html:`<b>${invalidDates}</b> de ${rows.length} registro${rows.length!==1?'s':''} filtrado${rows.length!==1?'s':''} não possuem data de venda válida e foram excluídos da série temporal (mas seguem no faturamento total).`});
  }

  grid.innerHTML = cards.map(c => `
    <div class="insight-card">
      <div class="insight-card__icon">${ICONS[c.icon]}</div>
      <div class="insight-card__text">${c.html}</div>
    </div>
  `).join('');
}

/* =========================================================
   RENDER: OPPORTUNITIES
   ========================================================= */
function renderOpportunities(rows){
  const list = document.getElementById('oppList');
  if(rows.length === 0){ list.innerHTML = emptyState('Sem registros para os filtros atuais.'); return; }

  const items = [];
  const stats = computeStats(rows);

  const byRegion = groupBy(rows, r=>r.region);
  const regions = [...byRegion.entries()].map(([n,g])=>({n,...computeStats(g)})).sort((a,b)=>a.revenue-b.revenue);
  if(regions.length > 1){
    const worst = regions[0];
    items.push({flag:'attn', tag:'Região', html:`<b>${worst.n}</b> é a região com menor faturamento no recorte atual (${fmtUSD(worst.revenue)}, ${worst.units} un.) — potencial ponto de reforço comercial.`});
  }

  const byModel = groupBy(rows, r=>r.model);
  const models = [...byModel.entries()].map(([n,g])=>({n,...computeStats(g)}));
  if(models.length > 1){
    const avgUnits = stats.units / models.length;
    const below = models.filter(m => m.units < avgUnits).sort((a,b)=>a.units-b.units);
    if(below.length){
      items.push({flag:'attn', tag:'Modelo', html:`<b>${below[0].n}</b> está abaixo da média de vendas por modelo (${below[0].units} un. vs. média de ${avgUnits.toFixed(1)}) — avaliar ações de giro de estoque.`});
    }
  }

  const byRep = groupBy(rows, r=>r.salespersonDisplay);
  const reps = [...byRep.entries()].map(([n,g])=>({n,...computeStats(g)}));
  if(reps.length > 1){
    const avgRevenue = stats.revenue / reps.length;
    const below = reps.filter(r => r.revenue < avgRevenue).length;
    items.push({flag:'attn', tag:'Vendedores', html:`<b>${below}</b> de ${reps.length} vendedores estão com faturamento abaixo da média da equipe (${fmtUSD(avgRevenue)}).`});
  }

  const dated = rows.filter(r=>r.hasDate);
  if(dated.length){
    const byMonth = groupBy(dated, r=>r.month);
    const monthStats = [...byMonth.entries()].map(([m,g])=>({m,...computeStats(g)})).sort((a,b)=>a.revenue-b.revenue);
    if(monthStats.length > 1){
      const worst = monthStats[0];
      const [y,mo] = worst.m.split('-');
      const monthNames = ['janeiro','fevereiro','março','abril','maio','junho','julho','agosto','setembro','outubro','novembro','dezembro'];
      items.push({flag:'risk', tag:'Período', html:`<b>${monthNames[parseInt(mo,10)-1]}/${y}</b> registrou o menor faturamento mensal do período (${fmtUSD(worst.revenue)}).`});
    }
  }

  const cancelled = rows.filter(r => r.status === 'Cancelled').length;
  if(cancelled > 0){
    items.push({flag:'risk', tag:'Entrega', html:`<b>${cancelled}</b> venda${cancelled!==1?'s foram canceladas':' foi cancelada'} no recorte atual (${(cancelled/rows.length*100).toFixed(1)}% do total) — investigar causas de cancelamento.`});
  }
  const pendingLike = rows.filter(r => STATUS_CLASS[r.status] === 'warn').length;
  if(pendingLike > 0){
    items.push({flag:'attn', tag:'Entrega', html:`<b>${pendingLike}</b> venda${pendingLike!==1?'s estão':' está'} pendente${pendingLike!==1?'s':''} de conclusão logística (aguardando entrega, retirada, aprovação ou trânsito).`});
  }

  const growth = computeGrowth(rows);
  if(growth && growth.revenuePct !== null && growth.revenuePct > 15){
    items.push({flag:'good', tag:'Crescimento', html:`Faturamento em trajetória positiva: <b>${fmtPct(growth.revenuePct)}</b> na comparação entre a primeira e a segunda metade do período com dados.`});
  }

  list.innerHTML = items.map(it => `
    <div class="opp-row">
      <span class="opp-flag ${it.flag}"></span>
      <span class="opp-text">${it.html}</span>
      <span class="opp-tag">${it.tag}</span>
    </div>
  `).join('') || emptyState('Nenhum ponto de atenção identificado para os filtros atuais.');
}

/* =========================================================
   RENDER: DETAIL TABLE
   ========================================================= */
const TABLE_COLUMNS = [
  { key:'date', label:'Data', fmt: r => r.hasDate ? r.date : 'INVALID' },
  { key:'customerDisplay', label:'Cliente', fmt: r => r.customerDisplay },
  { key:'model', label:'Modelo', fmt: r => r.model },
  { key:'year', label:'Ano', fmt: r => r.year },
  { key:'price', label:'Preço', fmt: r => fmtUSD2(r.price), num:true },
  { key:'mileage', label:'Milhas', fmt: r => fmtInt(r.mileage), num:true },
  { key:'payment', label:'Pagamento', fmt: r => r.payment },
  { key:'city', label:'Cidade', fmt: r => r.city },
  { key:'state', label:'Estado', fmt: r => r.state },
  { key:'salespersonDisplay', label:'Vendedor', fmt: r => r.salespersonDisplay },
  { key:'status', label:'Status', fmt: r => r.status, status:true },
];

function renderTableHead(){
  const headRow = document.getElementById('tableHeadRow');
  headRow.innerHTML = TABLE_COLUMNS.map(c => `<th data-key="${c.key}" tabindex="0">${c.label}</th>`).join('');
  headRow.querySelectorAll('th').forEach(th => {
    th.addEventListener('click', () => {
      const key = th.dataset.key;
      if(sortState.column === key) sortState.dir = sortState.dir === 'asc' ? 'desc' : 'asc';
      else { sortState.column = key; sortState.dir = 'asc'; }
      currentPage = 1;
      renderTable(getFiltered());
    });
  });
}

function renderTable(rows){
  let filteredRows = rows;
  if(searchTerm){
    const q = searchTerm.toLowerCase();
    filteredRows = rows.filter(r =>
      r.customerDisplay.toLowerCase().includes(q) ||
      r.model.toLowerCase().includes(q) ||
      r.city.toLowerCase().includes(q) ||
      r.state.toLowerCase().includes(q) ||
      r.salespersonDisplay.toLowerCase().includes(q) ||
      r.payment.toLowerCase().includes(q) ||
      r.status.toLowerCase().includes(q)
    );
  }

  const sorted = [...filteredRows].sort((a,b) => {
    let av = a[sortState.column], bv = b[sortState.column];
    if(sortState.column === 'date'){ av = a.hasDate ? a.date : '0000-00-00'; bv = b.hasDate ? b.date : '0000-00-00'; }
    if(typeof av === 'string') av = av.toLowerCase();
    if(typeof bv === 'string') bv = bv.toLowerCase();
    if(av < bv) return sortState.dir === 'asc' ? -1 : 1;
    if(av > bv) return sortState.dir === 'asc' ? 1 : -1;
    return 0;
  });

  document.querySelectorAll('#tableHeadRow th').forEach(th => {
    th.classList.toggle('sorted', th.dataset.key === sortState.column);
    th.classList.toggle('asc', th.dataset.key === sortState.column && sortState.dir === 'asc');
  });

  const totalPages = Math.max(1, Math.ceil(sorted.length / PAGE_SIZE));
  currentPage = Math.min(currentPage, totalPages);
  const startIdx = (currentPage-1) * PAGE_SIZE;
  const pageRows = sorted.slice(startIdx, startIdx + PAGE_SIZE);

  const body = document.getElementById('tableBody');
  body.innerHTML = pageRows.map(r => `
    <tr>
      ${TABLE_COLUMNS.map(c => {
        const val = c.fmt(r);
        if(c.status){
          const cls = STATUS_CLASS[r.status] || 'neutral';
          return `<td><span class="status-pill ${cls}">${val}</span></td>`;
        }
        return `<td class="${c.num?'num':(c.key==='date'?'mono':'')}">${val}</td>`;
      }).join('')}
    </tr>
  `).join('') || `<tr><td colspan="${TABLE_COLUMNS.length}">${emptyState('Nenhum registro encontrado.')}</td></tr>`;

  document.getElementById('tablePageInfo').textContent =
    sorted.length ? `Mostrando ${startIdx+1}–${Math.min(startIdx+PAGE_SIZE, sorted.length)} de ${sorted.length} registros` : 'Nenhum registro';
  document.getElementById('prevPage').disabled = currentPage <= 1;
  document.getElementById('nextPage').disabled = currentPage >= totalPages;
}

document.getElementById('tableSearch').addEventListener('input', (e) => {
  searchTerm = e.target.value;
  currentPage = 1;
  renderTable(getFiltered());
});
document.getElementById('prevPage').addEventListener('click', () => { currentPage--; renderTable(getFiltered()); });
document.getElementById('nextPage').addEventListener('click', () => { currentPage++; renderTable(getFiltered()); });

/* =========================================================
   MASTER RENDER / INIT
   ========================================================= */
function onFiltersChanged(){
  currentPage = 1;
  const rows = getFiltered();
  renderFilters();
  renderAll(rows);
}

function updatePeriodChip(rows){
  const dated = rows.filter(r=>r.hasDate).map(r=>r.date).sort();
  const el = document.getElementById('periodValue');
  if(dated.length === 0){ el.textContent = 'Sem datas válidas no recorte'; return; }
  const first = fmtDateBR(dated[0]), last = fmtDateBR(dated[dated.length-1]);
  el.textContent = countActiveFilters() === 0 ? `${first} — ${last} (completo)` : `${first} — ${last} (filtrado)`;
}

function renderAll(rows){
  renderKPIs(rows);
  renderEvolutionChart(rows);
  renderRegionChart(rows);
  renderModels(rows);
  renderPodium(rows);
  renderInsights(rows);
  renderOpportunities(rows);
  renderTable(rows);
  document.getElementById('activeFilterCount').textContent = `${countActiveFilters()} filtro${countActiveFilters()!==1?'s':''} ativo${countActiveFilters()!==1?'s':''}`;
  document.getElementById('visibleRecordsCount').textContent = `${rows.length} de ${TOTAL_RECORDS} registros`;
  updatePeriodChip(rows);
}

function showFatalError(err){
  const banner = document.createElement('div');
  banner.style.cssText = 'position:fixed;top:0;left:0;right:0;z-index:9999;background:#5c1015;color:#fff;padding:14px 20px;font-family:monospace;font-size:13px;';
  banner.textContent = 'Erro ao carregar o dashboard: ' + (err && err.message ? err.message : err) + ' — abra o Console do navegador (F12) para detalhes.';
  document.body.prepend(banner);
  console.error('Porsche Sales Intelligence — fatal init error:', err);
}

function init(){
  try{
    document.getElementById('updatedValue').textContent = new Date().toLocaleDateString('pt-BR', { day:'2-digit', month:'short', year:'numeric' });
    renderTableHead();
    renderFilters();
    renderAll(DATA);
    if(!CHART_AVAILABLE){
      console.warn('Chart.js não foi carregado (CDN indisponível). KPIs, filtros, rankings, insights e tabela seguem funcionando normalmente; apenas os gráficos ficam com um aviso no lugar.');
    }
  } catch(err){
    showFatalError(err);
  }
}

init();
