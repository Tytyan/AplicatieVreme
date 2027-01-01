"use strict";

// ---------- Elemente din pagină ----------
const els = {
  locationName: document.getElementById('locationName'),
  searchForm: document.getElementById('searchForm'),
  cityInput: document.getElementById('cityInput'),
  gpsBtn: document.getElementById('gpsBtn'),
  status: document.getElementById('status'),
  screenToday: document.getElementById('screenToday'),
  screenForecast: document.getElementById('screenForecast'),
  todayIcon: document.getElementById('todayIcon'),
  todayTemp: document.getElementById('todayTemp'),
  todayDesc: document.getElementById('todayDesc'),
  todayDetails: document.getElementById('todayDetails'),
  showForecastBtn: document.getElementById('showForecastBtn'),
  backBtn: document.getElementById('backBtn'),
  dayList: document.getElementById('dayList'),
  themeMeta: document.querySelector('meta[name="theme-color"]'),
};

// Locația implicită, folosită doar dacă GPS-ul nu e disponibil
const DEFAULT_LOCATION = { name: 'București', latitude: 44.4268, longitude: 26.1025 };

// Numele zilelor și lunilor în română, pentru afișarea datelor
const DAY_NAMES_RO = ['Duminică', 'Luni', 'Marți', 'Miercuri', 'Joi', 'Vineri', 'Sâmbătă'];
const MONTHS_RO = ['ianuarie', 'februarie', 'martie', 'aprilie', 'mai', 'iunie',
  'iulie', 'august', 'septembrie', 'octombrie', 'noiembrie', 'decembrie'];

// Transformă „2027-01-13” în „Luni, 13 ianuarie”
function formatDayLabel(dateStr) {
  const [y, m, day] = dateStr.split('-').map(Number);
  const d = new Date(y, m - 1, day, 12);
  return `${DAY_NAMES_RO[d.getDay()]}, ${day} ${MONTHS_RO[m - 1]}`;
}

// ---------- Iconițe SVG (fără animații) ----------
const ICONS = {
  sun: `
    <svg viewBox="0 0 120 120" aria-hidden="true">
      <circle cx="60" cy="60" r="26" fill="#ffd34d"/>
      <g stroke="#ffd34d" stroke-width="6" stroke-linecap="round">
        <line x1="60" y1="10" x2="60" y2="22"/>
        <line x1="60" y1="98" x2="60" y2="110"/>
        <line x1="10" y1="60" x2="22" y2="60"/>
        <line x1="98" y1="60" x2="110" y2="60"/>
        <line x1="25" y1="25" x2="33" y2="33"/>
        <line x1="87" y1="87" x2="95" y2="95"/>
        <line x1="95" y1="25" x2="87" y2="33"/>
        <line x1="33" y1="87" x2="25" y2="95"/>
      </g>
    </svg>`,
  sunCloud: `
    <svg viewBox="0 0 120 120" aria-hidden="true">
      <circle cx="44" cy="44" r="20" fill="#ffd34d"/>
      <g stroke="#ffd34d" stroke-width="5" stroke-linecap="round">
        <line x1="44" y1="12" x2="44" y2="20"/>
        <line x1="12" y1="44" x2="20" y2="44"/>
        <line x1="23" y1="23" x2="29" y2="29"/>
        <line x1="65" y1="23" x2="59" y2="29"/>
      </g>
      <path d="M40 98 h50 a16 16 0 0 0 0 -32 a22 22 0 0 0 -42 -4 a16 16 0 0 0 -8 36 z" fill="#ffffff" opacity="0.95"/>
    </svg>`,
  cloud: `
    <svg viewBox="0 0 120 120" aria-hidden="true">
      <path d="M30 90 h62 a20 20 0 0 0 0 -40 a28 28 0 0 0 -54 -6 a20 20 0 0 0 -8 46 z" fill="#ffffff" opacity="0.95"/>
    </svg>`,
  cloudRain: `
    <svg viewBox="0 0 120 120" aria-hidden="true">
      <path d="M30 70 h62 a20 20 0 0 0 0 -40 a28 28 0 0 0 -54 -6 a20 20 0 0 0 -8 46 z" fill="#d7dee8"/>
      <g stroke="#bfe3ff" stroke-width="5" stroke-linecap="round">
        <line x1="40" y1="84" x2="36" y2="102"/>
        <line x1="60" y1="84" x2="56" y2="102"/>
        <line x1="80" y1="84" x2="76" y2="102"/>
      </g>
    </svg>`,
  rain: `
    <svg viewBox="0 0 120 120" aria-hidden="true">
      <path d="M30 66 h62 a20 20 0 0 0 0 -40 a28 28 0 0 0 -54 -6 a20 20 0 0 0 -8 46 z" fill="#9aa8b8"/>
      <g stroke="#7fc8ff" stroke-width="6" stroke-linecap="round">
        <line x1="38" y1="80" x2="32" y2="104"/>
        <line x1="56" y1="80" x2="50" y2="104"/>
        <line x1="74" y1="80" x2="68" y2="104"/>
        <line x1="92" y1="80" x2="86" y2="104"/>
      </g>
    </svg>`,
  storm: `
    <svg viewBox="0 0 120 120" aria-hidden="true">
      <path d="M30 66 h62 a20 20 0 0 0 0 -40 a28 28 0 0 0 -54 -6 a20 20 0 0 0 -8 46 z" fill="#5d6675"/>
      <polygon points="66,70 50,94 62,94 54,116 78,86 64,86 72,70" fill="#ffd34d"/>
    </svg>`,
  snow: `
    <svg viewBox="0 0 120 120" aria-hidden="true">
      <path d="M30 66 h62 a20 20 0 0 0 0 -40 a28 28 0 0 0 -54 -6 a20 20 0 0 0 -8 46 z" fill="#e6edf5"/>
      <g fill="#ffffff">
        <circle cx="40" cy="92" r="5"/>
        <circle cx="60" cy="104" r="5"/>
        <circle cx="80" cy="92" r="5"/>
      </g>
    </svg>`,
  fog: `
    <svg viewBox="0 0 120 120" aria-hidden="true">
      <g stroke="#e6edf5" stroke-width="7" stroke-linecap="round">
        <line x1="20" y1="44" x2="100" y2="44"/>
        <line x1="26" y1="62" x2="94" y2="62"/>
        <line x1="20" y1="80" x2="100" y2="80"/>
        <line x1="30" y1="98" x2="90" y2="98"/>
      </g>
    </svg>`,
};

// Iconițele sunt constante definite de noi, deci pot fi inserate ca HTML
function setIcon(container, key) {
  container.innerHTML = ICONS[key] || ICONS.cloud;
}

// ---------- Coduri meteo (WMO) -> descriere, iconiță, fundal ----------
function describeWeather(code) {
  if (code === 0) return { text: 'Cer senin', icon: 'sun', theme: 'sunny' };
  if (code === 1) return { text: 'Predominant senin', icon: 'sunCloud', theme: 'sunny' };
  if (code === 2) return { text: 'Parțial noros', icon: 'sunCloud', theme: 'cloudy' };
  if (code === 3) return { text: 'Noros', icon: 'cloud', theme: 'cloudy' };
  if (code === 45 || code === 48) return { text: 'Ceață', icon: 'fog', theme: 'fog' };
  if (code >= 51 && code <= 57) return { text: 'Burniță', icon: 'rain', theme: 'rain' };
  if (code >= 61 && code <= 65) return { text: 'Ploaie', icon: 'rain', theme: 'rain' };
  if (code === 66 || code === 67) return { text: 'Ploaie înghețată', icon: 'rain', theme: 'rain' };
  if (code >= 71 && code <= 77) return { text: 'Ninsoare', icon: 'snow', theme: 'snow' };
  if (code >= 80 && code <= 82) return { text: 'Averse', icon: 'cloudRain', theme: 'rain' };
  if (code === 85 || code === 86) return { text: 'Lapoviță', icon: 'snow', theme: 'snow' };
  if (code >= 95 && code <= 99) return { text: 'Furtună', icon: 'storm', theme: 'storm' };
  return { text: 'Vreme variabilă', icon: 'cloud', theme: 'cloudy' };
}

// ---------- Fundaluri în funcție de vreme ----------
const THEMES = {
  sunny:  ['#4fa3e0', '#f2b65a'],
  cloudy: ['#7d93ab', '#4d6178'],
  rain:   ['#4a5d73', '#243447'],
  storm:  ['#3b3553', '#1b1a2b'],
  snow:   ['#9cc3df', '#5d7f9c'],
  fog:    ['#9aa5b1', '#6b7580'],
};

function applyTheme(theme) {
  const [top, bottom] = THEMES[theme] || THEMES.cloudy;
  document.documentElement.style.setProperty('--bg-top', top);
  document.documentElement.style.setProperty('--bg-bottom', bottom);
  if (els.themeMeta) els.themeMeta.setAttribute('content', top);
}

// ---------- Helperi de afișare (text simplu, fără innerHTML pentru date externe) ----------
function setStatus(msg) {
  els.status.textContent = msg || '';
}

function showScreen(name) {
  const screens = {
    today: els.screenToday,
    forecast: els.screenForecast,
    detail: document.getElementById('screenDetail'),
  };
  Object.entries(screens).forEach(([key, el]) => {
    const on = key === name;
    el.classList.toggle('active', on);
    el.hidden = !on;
  });
}

function safeNumber(value) {
  const n = Number(value);
  return Number.isFinite(n) ? Math.round(n) : '--';
}

let lastData = null;

function renderWeather(data, locationName) {
  lastData = data;
  const cur = data.current;
  const info = describeWeather(Number(cur.weather_code));

  els.locationName.textContent = locationName;
  setIcon(els.todayIcon, info.icon);
  els.todayTemp.textContent = safeNumber(cur.temperature_2m) + '°';
  els.todayDesc.textContent = info.text;
  els.todayDetails.textContent =
    'Se simte ca ' + safeNumber(cur.apparent_temperature) + '° · Vânt ' +
    safeNumber(cur.wind_speed_10m) + ' km/h';
  applyTheme(info.theme);

  // Prognoza pentru mâine, poimâine și răspoimâine (zilele 1, 2 și 3)
  const d = data.daily;
  els.dayList.textContent = '';
  for (let i = 1; i <= 3; i++) {
    const dayInfo = describeWeather(Number(d.weather_code[i]));

    const card = document.createElement('div');
    card.className = 'day-card';

    const icon = document.createElement('div');
    icon.className = 'day-icon';
    setIcon(icon, dayInfo.icon);

    const info2 = document.createElement('div');
    info2.className = 'day-info';
    const name = document.createElement('div');
    name.className = 'day-name';
    name.textContent = formatDayLabel(d.time[i]);
    const desc = document.createElement('div');
    desc.className = 'day-desc';
    desc.textContent = dayInfo.text;
    info2.append(name, desc);

    const temps = document.createElement('div');
    temps.className = 'day-temps';
    temps.append(
      safeNumber(d.temperature_2m_max[i]) + '°',
      Object.assign(document.createElement('span'), {
        className: 'min',
        textContent: ' / ' + safeNumber(d.temperature_2m_min[i]) + '°',
      })
    );

    card.tabIndex = 0;
    card.setAttribute('role', 'button');
    card.addEventListener('click', () => openDay(i));
    card.addEventListener('keydown', (e) => { if (e.key === 'Enter') openDay(i); });

    card.append(icon, info2, temps);
    els.dayList.appendChild(card);
  }
}

// ---------- Ecranul cu dimineața, prânzul și noaptea ----------
const SLOTS = [
  { label: 'Dimineața', hour: '08' },
  { label: 'La prânz', hour: '14' },
  { label: 'Noaptea', hour: '22' },
];

function openDay(i) {
  if (!lastData || !lastData.hourly) return;
  const date = lastData.daily.time[i];
  const h = lastData.hourly;

  document.getElementById('detailTitle').textContent = formatDayLabel(date);
  const list = document.getElementById('slotList');
  list.textContent = '';

  SLOTS.forEach((slot) => {
    const idx = h.time.indexOf(`${date}T${slot.hour}:00`);
    const ok = idx >= 0;
    const info = describeWeather(ok ? Number(h.weather_code[idx]) : 3);

    const card = document.createElement('div');
    card.className = 'day-card';

    const icon = document.createElement('div');
    icon.className = 'day-icon';
    setIcon(icon, info.icon);

    const text = document.createElement('div');
    text.className = 'day-info';
    const name = document.createElement('div');
    name.className = 'day-name';
    name.textContent = slot.label + ', ' + slot.hour + ':00';
    const desc = document.createElement('div');
    desc.className = 'day-desc';
    desc.textContent = ok
      ? info.text + ' · Vânt ' + safeNumber(h.wind_speed_10m[idx]) + ' km/h'
      : 'Date indisponibile';
    text.append(name, desc);

    const temps = document.createElement('div');
    temps.className = 'day-temps';
    temps.append(
      ok ? safeNumber(h.temperature_2m[idx]) + '°' : '--',
      Object.assign(document.createElement('span'), {
        className: 'min',
        textContent: ok ? ' se simte ' + safeNumber(h.apparent_temperature[idx]) + '°' : '',
      })
    );

    card.append(icon, text, temps);
    list.appendChild(card);
  });

  showScreen('detail');
}

// ---------- Date de la serviciile meteo (fără cheie API) ----------
async function fetchJSON(url) {
  const res = await fetch(url, { credentials: 'omit', referrerPolicy: 'strict-origin-when-cross-origin' });
  if (!res.ok) throw new Error('Serviciul nu răspunde (' + res.status + ').');
  return res.json();
}

function fetchWeather(lat, lon) {
  const url = 'https://api.open-meteo.com/v1/forecast' +
    `?latitude=${encodeURIComponent(lat)}&longitude=${encodeURIComponent(lon)}` +
    '&current=temperature_2m,apparent_temperature,weather_code,wind_speed_10m' +
    '&daily=weather_code,temperature_2m_max,temperature_2m_min' +
    '&hourly=weather_code,temperature_2m,apparent_temperature,wind_speed_10m' +
    '&timezone=auto&forecast_days=4';
  return fetchJSON(url);
}

// Numele real al locației din coordonate (GPS), cu mai multe variante de rezervă
async function reverseName(lat, lon) {
  try {
    const j = await fetchJSON(
      'https://api.bigdatacloud.net/data/reverse-geocode-client' +
      `?latitude=${encodeURIComponent(lat)}&longitude=${encodeURIComponent(lon)}&localityLanguage=ro`
    );
    const adminNames = (j.localityInfo && j.localityInfo.administrative) || [];
    // Ordinea: localitate, apoi numele unității administrative mai mici, apoi județ
    const candidates = [
      j.city,
      j.locality,
      ...adminNames.slice().reverse().map((a) => a.name),
      j.principalSubdivision,
      j.countryName,
    ];
    const found = candidates.find((c) => typeof c === 'string' && c.trim() !== '');
    if (found) return found.trim();
  } catch {
    // Dacă serviciul eșuează, folosim coordonatele mai jos
  }
  return `${lat.toFixed(2)}, ${lon.toFixed(2)}`;
}

// Căutare oraș după nume
async function searchCity(name) {
  const j = await fetchJSON(
    'https://geocoding-api.open-meteo.com/v1/search' +
    `?name=${encodeURIComponent(name)}&count=1&language=ro&format=json`
  );
  if (!j.results || !j.results.length) return null;
  const r = j.results[0];
  return { name: String(r.name), latitude: Number(r.latitude), longitude: Number(r.longitude) };
}

// ---------- Acțiuni ----------
async function loadLocation(loc, label) {
  setStatus('Se încarcă vremea...');
  try {
    const data = await fetchWeather(loc.latitude, loc.longitude);
    renderWeather(data, label || loc.name);
    setStatus('');
  } catch (err) {
    setStatus(err.message || 'Nu s-a putut încărca vremea.');
  }
}

async function useGPS() {
  if (!navigator.geolocation) {
    setStatus('GPS-ul nu este disponibil. Folosesc orașul implicit.');
    return loadLocation(DEFAULT_LOCATION);
  }
  setStatus('Se caută locația ta...');
  navigator.geolocation.getCurrentPosition(
    async (pos) => {
      const { latitude, longitude } = pos.coords;
      setStatus('Se determină numele locației...');
      const name = await reverseName(latitude, longitude);
      loadLocation({ latitude, longitude, name }, name);
    },
    () => {
      setStatus('Nu am acces la locație. Folosesc orașul implicit.');
      loadLocation(DEFAULT_LOCATION);
    },
    { enableHighAccuracy: false, timeout: 10000, maximumAge: 600000 }
  );
}

els.searchForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  const query = els.cityInput.value.trim().slice(0, 80);
  if (!query) return;
  setStatus('Se caută orașul...');
  try {
    const loc = await searchCity(query);
    if (!loc) {
      setStatus('Nu am găsit orașul „' + query + '”.');
      return;
    }
    els.cityInput.value = '';
    loadLocation(loc);
  } catch {
    setStatus('Căutarea nu a reușit. Verifică conexiunea.');
  }
});

document.getElementById('detailBackBtn').addEventListener('click', () => showScreen('forecast'));
els.gpsBtn.addEventListener('click', useGPS);
els.showForecastBtn.addEventListener('click', () => showScreen('forecast'));
els.backBtn.addEventListener('click', () => showScreen('today'));

// La pornire: ecranul de azi și locația GPS
showScreen('today');
useGPS();
