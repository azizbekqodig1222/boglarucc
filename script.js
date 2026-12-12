// ==========================================
// AGRO TECH — SMART AGRICULTURE PLATFORM
// ==========================================

const STORAGE_KEY = 'agrotech_uz_state_v1';

// 1. Static & Demo Datasets (Uzbek Language)
const SECTORS_DATA = {
  'sector-a': {
    region: 'Toshkent viloyati (Demo)',
    temp: '+24°C',
    condition: 'Ochiq va quyoshli',
    humidity: '48%',
    wind: '12 km/s',
    rain: '5%',
    yield: '6.8 t/ga',
    waterSaved: '32%'
  },
  'sector-b': {
    region: "Farg'ona vodiysi (Demo)",
    temp: '+26°C',
    condition: 'Yengil shabada',
    humidity: '54%',
    wind: '9 km/s',
    rain: '10%',
    yield: '18.4 t/ga',
    waterSaved: '41%'
  },
  'sector-c': {
    region: 'Samarqand viloyati (Demo)',
    temp: '+22°C',
    condition: 'Bulutli, quruq',
    humidity: '44%',
    wind: '15 km/s',
    rain: '8%',
    yield: '34.0 t/ga',
    waterSaved: '29%'
  }
};

const CROPS_DATA = [
  {
    id: 'crop-1',
    name: "Kuzgi Yumshoq Bug'doy (Grom)",
    category: 'Donli ekinlar',
    yieldRate: '6.5 - 7.5 t/ga',
    waterNeed: "O'rtacha (450 mm)",
    image: 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?auto=format&fit=crop&w=800&q=80',
    description: "Qurg'oqchilikka va zang kasalligiga chidamli yuqori hosildor kuzgi bug'doy navi.",
    details: "Ekish me'yori: 200-220 kg/ga. Optimal harorat: 18-24°C. Azotli o'g'itlar bilan 3 bosqichda oziqlantirish tavsiya etiladi."
  },
  {
    id: 'crop-2',
    name: 'Pushti Pomidor (Yusupov Navi)',
    category: 'Sabzavotlar',
    yieldRate: '45 - 60 t/ga',
    waterNeed: 'Yuqori (Tomchilatib)',
    image: 'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?auto=format&fit=crop&w=800&q=80',
    description: "Issiqxona va ochiq maydon uchun mos, yirik va shirin mevali mahalliy seleksiya navi.",
    details: "Tuproq pH darajasi 6.2 - 6.8 bo'lishi maqsadga muvofiq. Kaliy va kalsiy o'g'itlari meva sifatini oshiradi."
  },
  {
    id: 'crop-3',
    name: 'Intensiv Olma (Golden Delicious)',
    category: "Mevali bog'lar",
    yieldRate: '35 - 50 t/ga',
    waterNeed: "O'rtacha (Tomchilatib)",
    image: 'https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?auto=format&fit=crop&w=800&q=80',
    description: "Pakana payvandtagli intensiv bog'lar uchun tez hosilga kiruvchi eksportbop olma navi.",
    details: "Gektariga 2500-3000 tup ko'chat ekiladi. Dastlabki hosil 2-yildan boshlanadi."
  },
  {
    id: 'crop-4',
    name: "O'rta Tolali Paxta (Sulton)",
    category: 'Texnik ekinlar',
    yieldRate: '4.2 - 5.0 t/ga',
    waterNeed: "O'rtacha-Yuqori",
    image: 'https://images.unsplash.com/photo-1594751439417-df8aab2a0c11?auto=format&fit=crop&w=800&q=80',
    description: "Tola chiqimi 38-40% ni tashkil etuvchi, tezpishar va viltga chidamli g'o'za navi.",
    details: "Chigit unib chiqishi uchun tuproq harorati kamida +14°C bo'lishi shart."
  },
  {
    id: 'crop-5',
    name: 'Makkajo\'xori (Silos va Don)',
    category: 'Donli ekinlar',
    yieldRate: '11 - 14 t/ga',
    waterNeed: 'Yuqori',
    image: 'https://images.unsplash.com/photo-1551754655-cd27e38d2076?auto=format&fit=crop&w=800&q=80',
    description: "Chorvachilik ozuqa bazasi va don yetishtirish uchun yuqori energiyali duragay nav.",
    details: "Vegetatsiya davri 115-120 kun. Qator orasi 70 sm sxemada ekiladi."
  },
  {
    id: 'crop-6',
    name: 'Qizil Sabzi (Mirzoyi Qizil)',
    category: 'Sabzavotlar',
    yieldRate: '35 - 42 t/ga',
    waterNeed: "O'rtacha",
    image: 'https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?auto=format&fit=crop&w=800&q=80',
    description: "Uzoq muddat saqlashga chidamli, karotinga boy an'anaviy o'zbek sabzi navi.",
    details: "Yengil qumloq va unumdor bo'z tuproqlarda yuqori sifatli ildizmeva beradi."
  }
];

const LIBRARY_DATA = [
  {
    name: "G'o'za (Gossypium hirsutum)",
    latin: 'Malvaceae oilasi',
    image: 'https://images.unsplash.com/photo-1615485290382-441e4d049cb5?auto=format&fit=crop&w=400&q=80',
    summary: "Issiqsevar va yorug'sevar o'simlik. Gullash va ko'sak tugish davrida namlikka talabi keskin ortadi.",
    tags: ['pH: 6.5–7.5', 'Harorat: 25–32°C', 'NPK: 200-140-100']
  },
  {
    name: "Yumshoq Bug'doy (Triticum aestivum)",
    latin: 'Poaceae oilasi',
    image: 'https://images.unsplash.com/photo-1464226184884-fa280b87c399?auto=format&fit=crop&w=400&q=80',
    summary: "Tuplash va boshoqlash fazalarida azot va fosfor elementlariga sezgir. Sovuqqa chidamli.",
    tags: ['pH: 6.0–7.2', 'Harorat: 15–22°C', 'NPK: 180-90-60']
  },
  {
    name: 'Bodring (Cucumis sativus)',
    latin: 'Cucurbitaceae oilasi',
    image: 'https://images.unsplash.com/photo-1449300079323-02e209d9d3a6?auto=format&fit=crop&w=400&q=80',
    summary: "Ildiz tizimi yuza joylashgani sababli tez-tez va iliq suv bilan sug'orishni talab qiladi.",
    tags: ['pH: 6.0–6.8', 'Harorat: 22–28°C', 'Namlik: 75%']
  },
  {
    name: 'Tok / Uzum (Vitis vinifera)',
    latin: 'Vitaceae oilasi',
    image: 'https://images.unsplash.com/photo-1537640538966-79f369143f8f?auto=format&fit=crop&w=400&q=80',
    summary: "Chuqur ildiz otuvchi ko'p yillik o'simlik. Oidium va mildyu kasalliklariga qarshi profilaktika muhim.",
    tags: ['pH: 6.5–8.0', 'Quyosh: Yuqori', 'Kaliy talabchan']
  }
];

const CALENDAR_DATA = [
  { crop: "Kuzgi bug'doy", plant: '1 – 20 Oktabr', duration: '240–260 kun', irrigation: 'Har 18–22 kunda', harvest: 'Iyun oyi', season: 'Kuz', status: 'Rejada' },
  { crop: 'Ertagi kartoshka', plant: '15 Fevral – 10 Mart', duration: '85–95 kun', irrigation: 'Har 7–10 kunda', harvest: 'May oxiri', season: 'Bahor', status: 'Faol' },
  { crop: 'Paxta (Chigit)', plant: '1 – 25 Aprel', duration: '125–135 kun', irrigation: 'Har 12–15 kunda', harvest: 'Sentabr – Oktabr', season: 'Bahor', status: 'Faol' },
  { crop: 'Takroriy mosh', plant: '20 Iyun – 10 Iyul', duration: '65–75 kun', irrigation: 'Har 10–12 kunda', harvest: 'Sentabr boshi', season: 'Yoz', status: 'Tayyorgarlik' },
  { crop: 'Pomidor (Ochiq dala)', plant: '10 – 30 Aprel', duration: '105–115 kun', irrigation: 'Tomchilatib (2 kun)', harvest: 'Iyul – Avgust', season: 'Bahor', status: 'Faol' }
];

const EQUIPMENT_DATA = [
  {
    id: 'eq-1',
    name: 'AGRO-X 240 Autonomous Tractor',
    type: 'Traktorlar',
    power: '240 ot kuchi',
    feature: 'RTK-GPS Avtopilot',
    image: 'https://images.unsplash.com/photo-1592982537447-7440770cbfc9?auto=format&fit=crop&w=800&q=80',
    description: "2 sm aniqlikdagi GPS navigatsiya va yoqilg'ini 18% tejovchi aqlli transmissiya tizimiga ega."
  },
  {
    id: 'eq-2',
    name: 'SkySpray T40 Agro Dron',
    type: 'Dronlar',
    power: '40 L bak hajmi',
    feature: 'Multispektral kamera',
    image: 'https://images.unsplash.com/photo-1508614589041-895b88991e3e?auto=format&fit=crop&w=800&q=80',
    description: "Soatiga 16 gektar maydonni o'g'itlash va NDVI indeksi orqali ekin kasalliklarini erta aniqlash imkoniyati."
  },
  {
    id: 'eq-3',
    name: 'HarvestPro 780 G\'alla Kombayni',
    type: 'Kombaynlar',
    power: '380 ot kuchi',
    feature: 'Don yo\'qotish < 0.8%',
    image: 'https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&w=800&q=80',
    description: "Avtomatik namlik datchigi va hosildorlik xaritasini tuzuvchi bort kompyuteri bilan jihozlangan."
  },
  {
    id: 'eq-4',
    name: 'HydroPulse Smart Drip Hub',
    type: "Sug'orish",
    power: 'Quyosh paneli + 220V',
    feature: 'Avto-klapan nazorati',
    image: 'https://images.unsplash.com/photo-1563514227147-6d2ff665a6a0?auto=format&fit=crop&w=800&q=80',
    description: "Tuproq namligi sensorlari signaliga asoslanib tomchilatib sug'orishni avtomatik yoqib-o'chiradi."
  }
];

const NEWS_DATA = [
  {
    title: "Suv tejovchi texnologiyalarni joriy etgan fermerlarga subsidiyalar kengaytirildi",
    date: '10 Dekabr, 2026',
    image: 'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?auto=format&fit=crop&w=800&q=80',
    summary: "Tomchilatib va yomg'irlatib sug'orish tizimlarini o'rnatgan xo'jaliklar uchun xarajatlarning bir qismi davlat tomonidan qoplanadi.",
    fullText: "Yangi agro-dastur doirasida suv resurslaridan oqilona foydalanish va raqamli namlik datchiklarini o'rnatish ustuvor yo'nalish etib belgilandi. Bu hosildorlikni o'rtacha 25-30% ga oshirish imkonini beradi."
  },
  {
    title: "Sun'iy intellekt va sun'iy yo'ldosh tasvirlari asosida hosil prognozi",
    date: '04 Dekabr, 2026',
    image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=800&q=80',
    summary: "NDVI spektral tahlillari yordamida dalalardagi ozuqa yetishmovchiligini 2 hafta oldin aniqlash mumkin.",
    fullText: "Zamonaviy fermer xo'jaliklari sun'iy yo'ldosh monitoringi orqali faqat muammoli hududlarga o'g'it solib, kimyoviy vositalar sarfini 20% gacha qisqartirmoqda."
  },
  {
    title: "Organik dehqonchilik va eksport standartlari bo'yicha qo'llanma",
    date: '28 Noyabr, 2026',
    image: 'https://images.unsplash.com/photo-1464226184884-fa280b87c399?auto=format&fit=crop&w=800&q=80',
    summary: "GlobalG.A.P. sertifikatini olish uchun tuproq va suv tahlillarini muntazam yuritish talab etiladi.",
    fullText: "Yevropa va Osiyo bozorlariga meva-sabzavot eksport qilishda agrotexnik tadbirlarni raqamli jurnalda qayd etib borish asosiy talablardan biridir."
  }
];

// 2. Default Persistent State
const DEFAULT_STATE = {
  sector: 'sector-a',
  savedCrops: ['crop-1', 'crop-2'],
  showOnlySaved: false,
  tasks: [
    { id: 1, text: "Sektor A tuproq namligi sensorlarini tekshirish (Simulyatsiya)", done: true },
    { id: 2, text: "Kuzgi bug'doy maydoniga fosforli o'g'it rejasini tasdiqlash", done: false },
    { id: 3, text: "Tomchilatib sug'orish filtrlarini tozalash", done: false }
  ],
  zones: [
    { id: 'z1', name: '1-Zona: G\'alla maydoni (45 ga)', moisture: 62, target: 65, active: false, flow: '0 L/daq' },
    { id: 'z2', name: '2-Zona: Intensiv olma bog\'i (20 ga)', moisture: 54, target: 70, active: true, flow: '140 L/daq' },
    { id: 'z3', name: '3-Zona: Sabzavot issiqxonasi (5 ga)', moisture: 71, target: 72, active: false, flow: '0 L/daq' }
  ],
  soil: {
    ph: 6.7,
    moisture: 64,
    temp: 19.5,
    ec: 1.4,
    nitrogen: 78,
    phosphorus: 64,
    potassium: 82
  }
};

// Load or Initialize State from LocalStorage
function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return structuredClone(DEFAULT_STATE);
    return { ...structuredClone(DEFAULT_STATE), ...JSON.parse(raw) };
  } catch {
    return structuredClone(DEFAULT_STATE);
  }
}

let appState = loadState();

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(appState));
}

// 3. Charts Instances
let productivityChart = null;
let soilChart = null;

function initCharts() {
  const prodCtx = document.getElementById('productivityChart');
  if (prodCtx) {
    productivityChart = new Chart(prodCtx, {
      type: 'line',
      data: {
        labels: ['Yan', 'Fev', 'Mar', 'Apr', 'May', 'Iyun', 'Iyul', 'Avg', 'Sen', 'Okt', 'Noy', 'Dek'],
        datasets: [
          {
            label: 'Hosildorlik indeksi (t/ga - Simulyatsiya)',
            data: [3.2, 3.5, 4.1, 4.8, 5.4, 6.2, 6.8, 7.1, 6.9, 6.5, 6.1, 6.8],
            borderColor: '#15803d',
            backgroundColor: 'rgba(21, 128, 61, 0.12)',
            borderWidth: 3,
            fill: true,
            tension: 0.4
          },
          {
            label: 'Suv samaradorligi (%)',
            data: [55, 58, 62, 68, 74, 79, 82, 85, 84, 80, 78, 83],
            borderColor: '#0d9488',
            borderWidth: 2.5,
            borderDash: [5, 5],
            fill: false,
            tension: 0.4
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { position: 'top' }
        },
        scales: {
          y: { beginAtZero: false, grid: { color: '#f1f5f9' } },
          x: { grid: { display: false } }
        }
      }
    });
  }

  const soilCtx = document.getElementById('soilChart');
  if (soilCtx) {
    soilChart = new Chart(soilCtx, {
      type: 'bar',
      data: {
        labels: ['Azot (N)', 'Fosfor (P)', 'Kaliy (K)', 'Namlik (%)'],
        datasets: [
          {
            label: 'Joriy Simulyatsiya Ko\'rsatkichi',
            data: [appState.soil.nitrogen, appState.soil.phosphorus, appState.soil.potassium, appState.soil.moisture],
            backgroundColor: ['#15803d', '#0d9488', '#22c55e', '#84cc16'],
            borderRadius: 8
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { display: false } },
        scales: {
          y: { max: 100, beginAtZero: true }
        }
      }
    });
  }
}

// 4. Render Functions
function renderSectorAndKPIs() {
  const sector = SECTORS_DATA[appState.sector] || SECTORS_DATA['sector-a'];
  document.getElementById('sectorSelect').value = appState.sector;
  document.getElementById('weatherTemp').textContent = sector.temp;
  document.getElementById('weatherCondition').textContent = sector.condition;
  document.getElementById('weatherRegion').textContent = sector.region;
  document.getElementById('weatherHumidity').textContent = sector.humidity;
  document.getElementById('weatherWind').textContent = sector.wind;
  document.getElementById('weatherRain').textContent = sector.rain;

  document.getElementById('kpiMoisture').textContent = `${appState.soil.moisture}%`;
  document.getElementById('kpiSoilTemp').textContent = `${appState.soil.temp}°C`;
  document.getElementById('kpiYield').textContent = sector.yield;
  document.getElementById('kpiWaterSaved').textContent = sector.waterSaved;
}

function renderTasks() {
  const list = document.getElementById('taskList');
  list.innerHTML = appState.tasks.map(task => `
    <li class="task-item ${task.done ? 'done' : ''}">
      <label class="task-left">
        <input type="checkbox" ${task.done ? 'checked' : ''} onchange="toggleTask(${task.id})" />
        <span>${task.text}</span>
      </label>
      <button class="task-del" onclick="deleteTask(${task.id})" title="O'chirish">
        <i class="fa-solid fa-trash"></i>
      </button>
    </li>
  `).join('');
}

function renderCrops(searchQuery = '') {
  const category = document.getElementById('cropCategoryFilter').value;
  const grid = document.getElementById('cropsGrid');
  document.getElementById('savedCropsCount').textContent = appState.savedCrops.length;

  const filtered = CROPS_DATA.filter(crop => {
    const matchCat = category === 'all' || crop.category === category;
    const matchSaved = !appState.showOnlySaved || appState.savedCrops.includes(crop.id);
    const matchSearch = crop.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                        crop.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchCat && matchSaved && matchSearch;
  });

  if (filtered.length === 0) {
    grid.innerHTML = `<div class="card"><p>Mos keluvchi ekinlar topilmadi.</p></div>`;
    return;
  }

  grid.innerHTML = filtered.map(crop => {
    const isSaved = appState.savedCrops.includes(crop.id);
    return `
      <article class="agro-card">
        <img src="${crop.image}" alt="${crop.name}" class="agro-card-img" loading="lazy" />
        <div class="agro-card-body">
          <span class="card-badge">${crop.category}</span>
          <h3>${crop.name}</h3>
          <p>${crop.description}</p>
          <div class="meta-row">
            <span><i class="fa-solid fa-seedling"></i> ${crop.yieldRate}</span>
            <span><i class="fa-solid fa-droplet"></i> ${crop.waterNeed}</span>
          </div>
          <div class="card-actions">
            <button class="btn btn-sm btn-outline" onclick="openCropModal('${crop.id}')">Batafsil</button>
            <button class="btn btn-sm ${isSaved ? 'btn-primary' : 'btn-outline'}" onclick="toggleSaveCrop('${crop.id}')">
              <i class="fa-solid fa-bookmark"></i> ${isSaved ? 'Saqlangan' : 'Saqlash'}
            </button>
          </div>
        </div>
      </article>
    `;
  }).join('');
}

function renderLibrary(query = '') {
  const grid = document.getElementById('libraryGrid');
  const filtered = LIBRARY_DATA.filter(item =>
    item.name.toLowerCase().includes(query.toLowerCase()) ||
    item.summary.toLowerCase().includes(query.toLowerCase())
  );

  grid.innerHTML = filtered.map(item => `
    <div class="library-card">
      <img src="${item.image}" alt="${item.name}" class="library-thumb" loading="lazy" />
      <div class="library-info">
        <h3>${item.name}</h3>
        <span class="latin-name">${item.latin}</span>
        <p>${item.summary}</p>
        <div class="tag-list">
          ${item.tags.map(t => `<span>${t}</span>`).join('')}
        </div>
      </div>
    </div>
  `).join('');
}

function renderIrrigationAndSoil() {
  const zonesEl = document.getElementById('irrigationZones');
  zonesEl.innerHTML = appState.zones.map(z => `
    <div class="zone-item">
      <div class="zone-top">
        <div>
          <h4>${z.name}</h4>
          <small style="color: var(--primary); font-weight:600;">
            ${z.active ? '● Nasos ishlamoqda (' + z.flow + ')' : '○ Kutish rejimida'}
          </small>
        </div>
        <label class="switch" title="Sug'orishni yoqish/o'chirish (Simulyatsiya)">
          <input type="checkbox" ${z.active ? 'checked' : ''} onchange="toggleIrrigationZone('${z.id}')" />
          <span class="slider"></span>
        </label>
      </div>
      <div class="progress-bar">
        <div class="progress-fill" style="width: ${z.moisture}%"></div>
      </div>
      <div class="zone-meta">
        <span>Joriy namlik (Simulyatsiya): <strong>${z.moisture}%</strong></span>
        <span>Maqsadli: <strong>${z.target}%</strong></span>
      </div>
    </div>
  `).join('');

  const soilEl = document.getElementById('soilMetricsContainer');
  const s = appState.soil;
  soilEl.innerHTML = `
    <div class="soil-box">
      <span>Tuproq kislotaligi (pH - Simulyatsiya)</span>
      <strong>${s.ph} pH</strong>
    </div>
    <div class="soil-box">
      <span>O'rtacha namlik (Simulyatsiya)</span>
      <strong>${s.moisture}%</strong>
    </div>
    <div class="soil-box">
      <span>Tuproq harorati (Simulyatsiya)</span>
      <strong>${s.temp}°C</strong>
    </div>
    <div class="soil-box">
      <span>Sho'rlanish darajasi (EC - Simulyatsiya)</span>
      <strong>${s.ec} dS/m</strong>
    </div>
  `;

  if (soilChart) {
    soilChart.data.datasets[0].data = [s.nitrogen, s.phosphorus, s.potassium, s.moisture];
    soilChart.update();
  }
}

function renderCalendar() {
  const season = document.getElementById('calendarSeasonFilter').value;
  const tbody = document.getElementById('calendarTableBody');
  const filtered = CALENDAR_DATA.filter(row => season === 'all' || row.season === season);

  tbody.innerHTML = filtered.map(row => `
    <tr>
      <td><strong>${row.crop}</strong></td>
      <td>${row.plant}</td>
      <td>${row.duration}</td>
      <td>${row.irrigation}</td>
      <td>${row.harvest}</td>
      <td><span class="status-pill">${row.status}</span></td>
    </tr>
  `).join('');
}

function renderEquipment(searchQuery = '') {
  const type = document.getElementById('equipmentTypeFilter').value;
  const grid = document.getElementById('equipmentGrid');
  const filtered = EQUIPMENT_DATA.filter(eq => {
    const matchType = type === 'all' || eq.type === type;
    const matchSearch = eq.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                        eq.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchType && matchSearch;
  });

  grid.innerHTML = filtered.map(eq => `
    <article class="agro-card">
      <img src="${eq.image}" alt="${eq.name}" class="agro-card-img" loading="lazy" />
      <div class="agro-card-body">
        <span class="card-badge">${eq.type}</span>
        <h3>${eq.name}</h3>
        <p>${eq.description}</p>
        <div class="meta-row">
          <span><i class="fa-solid fa-gauge-high"></i> ${eq.power}</span>
          <span><i class="fa-solid fa-microchip"></i> ${eq.feature}</span>
        </div>
        <div class="card-actions">
          <button class="btn btn-sm btn-primary" onclick="openEquipmentModal('${eq.id}')">Texnik xususiyatlar</button>
        </div>
      </div>
    </article>
  `).join('');
}

function renderNews(searchQuery = '') {
  const grid = document.getElementById('newsGrid');
  const filtered = NEWS_DATA.filter(n =>
    n.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    n.summary.toLowerCase().includes(searchQuery.toLowerCase())
  );

  grid.innerHTML = filtered.map((n, idx) => `
    <article class="news-card">
      <img src="${n.image}" alt="${n.title}" loading="lazy" />
      <div class="news-body">
        <span class="news-date"><i class="fa-regular fa-calendar"></i> ${n.date}</span>
        <h3>${n.title}</h3>
        <p>${n.summary}</p>
        <button class="btn btn-sm btn-outline" onclick="openNewsModal(${idx})">To'liq o'qish</button>
      </div>
    </article>
  `).join('');
}

// 5. Interactive Actions & Simulation Engine
window.toggleTask = function(id) {
  appState.tasks = appState.tasks.map(t => t.id === id ? { ...t, done: !t.done } : t);
  saveState();
  renderTasks();
};

window.deleteTask = function(id) {
  appState.tasks = appState.tasks.filter(t => t.id !== id);
  saveState();
  renderTasks();
};

window.toggleSaveCrop = function(id) {
  if (appState.savedCrops.includes(id)) {
    appState.savedCrops = appState.savedCrops.filter(item => item !== id);
  } else {
    appState.savedCrops.push(id);
  }
  saveState();
  renderCrops(document.getElementById('globalSearch').value);
};

window.toggleIrrigationZone = function(zoneId) {
  appState.zones = appState.zones.map(z => {
    if (z.id === zoneId) {
      const nextActive = !z.active;
      return {
        ...z,
        active: nextActive,
        flow: nextActive ? '125 L/daq' : '0 L/daq'
      };
    }
    return z;
  });
  saveState();
  renderIrrigationAndSoil();
};

// Periodic Simulation Step (Updates active irrigation moisture smoothly)
setInterval(() => {
  let changed = false;
  appState.zones = appState.zones.map(z => {
    if (z.active && z.moisture < 92) {
      changed = true;
      return { ...z, moisture: Math.min(92, z.moisture + 1) };
    }
    return z;
  });

  if (changed) {
    const avgMoisture = Math.round(
      appState.zones.reduce((acc, z) => acc + z.moisture, 0) / appState.zones.length
    );
    appState.soil.moisture = avgMoisture;
    saveState();
    renderIrrigationAndSoil();
    renderSectorAndKPIs();
  }
}, 3000);

// Modals
function showModal(html) {
  document.getElementById('modalContent').innerHTML = html;
  document.getElementById('detailModal').classList.add('open');
}

window.openCropModal = function(id) {
  const crop = CROPS_DATA.find(c => c.id === id);
  if (!crop) return;
  showModal(`
    <img src="${crop.image}" alt="${crop.name}" class="modal-img" />
    <span class="card-badge">${crop.category}</span>
    <h2 style="margin: 8px 0;">${crop.name}</h2>
    <p style="color: var(--text-muted); margin-bottom: 14px;">${crop.description}</p>
    <div class="soil-box" style="margin-bottom: 12px;">
      <span>Agrotexnik tavsiya:</span>
      <p style="margin-top:6px; font-size:0.9rem;">${crop.details}</p>
    </div>
    <p style="font-size:0.88rem;"><strong>Kutilayotgan hosil:</strong> ${crop.yieldRate} | <strong>Suv talabi:</strong> ${crop.waterNeed}</p>
  `);
};

window.openEquipmentModal = function(id) {
  const eq = EQUIPMENT_DATA.find(e => e.id === id);
  if (!eq) return;
  showModal(`
    <img src="${eq.image}" alt="${eq.name}" class="modal-img" />
    <span class="card-badge">${eq.type}</span>
    <h2 style="margin: 8px 0;">${eq.name}</h2>
    <p style="color: var(--text-muted); margin-bottom: 14px;">${eq.description}</p>
    <div class="soil-metrics">
      <div class="soil-box"><span>Quvvat / Hajm</span><strong>${eq.power}</strong></div>
      <div class="soil-box"><span>Asosiy texnologiya</span><strong>${eq.feature}</strong></div>
    </div>
  `);
};

window.openNewsModal = function(index) {
  const item = NEWS_DATA[index];
  if (!item) return;
  showModal(`
    <img src="${item.image}" alt="${item.title}" class="modal-img" />
    <span class="news-date">${item.date}</span>
    <h2 style="margin: 8px 0 12px;">${item.title}</h2>
    <p style="line-height: 1.65; color: var(--text-dark);">${item.fullText}</p>
  `);
};

// 6. Navigation & Event Listeners
function switchTab(tabName) {
  document.querySelectorAll('.nav-item').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.tab === tabName);
  });
  document.querySelectorAll('.tab-section').forEach(sec => {
    sec.classList.toggle('active', sec.id === `tab-${tabName}`);
  });
  document.getElementById('sidebar').classList.remove('open');
}

document.addEventListener('DOMContentLoaded', () => {
  // Navigation clicks
  document.querySelectorAll('.nav-item').forEach(btn => {
    btn.addEventListener('click', () => switchTab(btn.dataset.tab));
  });

  document.querySelectorAll('[data-jump]').forEach(btn => {
    btn.addEventListener('click', () => switchTab(btn.dataset.jump));
  });

  // Mobile sidebar
  document.getElementById('menuToggle').addEventListener('click', () => {
    document.getElementById('sidebar').classList.add('open');
  });
  document.getElementById('closeSidebar').addEventListener('click', () => {
    document.getElementById('sidebar').classList.remove('open');
  });

  // Sector selection
  document.getElementById('sectorSelect').addEventListener('change', (e) => {
    appState.sector = e.target.value;
    saveState();
    renderSectorAndKPIs();
  });

  // Task form
  document.getElementById('taskForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const input = document.getElementById('taskInput');
    const text = input.value.trim();
    if (!text) return;
    appState.tasks.unshift({ id: Date.now(), text, done: false });
    input.value = '';
    saveState();
    renderTasks();
  });

  // Global search
  document.getElementById('globalSearch').addEventListener('input', (e) => {
    const q = e.target.value;
    renderCrops(q);
    renderLibrary(q);
    renderEquipment(q);
    renderNews(q);
  });

  // Filters
  document.getElementById('cropCategoryFilter').addEventListener('change', () => {
    renderCrops(document.getElementById('globalSearch').value);
  });

  document.getElementById('showSavedCropsBtn').addEventListener('click', (e) => {
    appState.showOnlySaved = !appState.showOnlySaved;
    e.currentTarget.classList.toggle('btn-primary', appState.showOnlySaved);
    renderCrops(document.getElementById('globalSearch').value);
  });

  document.getElementById('librarySearch').addEventListener('input', (e) => {
    renderLibrary(e.target.value);
  });

  document.getElementById('calendarSeasonFilter').addEventListener('change', renderCalendar);

  document.getElementById('equipmentTypeFilter').addEventListener('change', () => {
    renderEquipment(document.getElementById('globalSearch').value);
  });

  // Chart season filter
  document.getElementById('chartYearFilter').addEventListener('change', (e) => {
    if (!productivityChart) return;
    const is2026 = e.target.value === '2026';
    productivityChart.data.datasets[0].data = is2026
      ? [3.2, 3.5, 4.1, 4.8, 5.4, 6.2, 6.8, 7.1, 6.9, 6.5, 6.1, 6.8]
      : [2.8, 3.0, 3.6, 4.1, 4.7, 5.3, 5.9, 6.1, 5.8, 5.5, 5.2, 5.6];
    productivityChart.update();
  });

  // Simulate new soil sample button
  document.getElementById('simulateSoilSampleBtn').addEventListener('click', () => {
    appState.soil = {
      ph: +(6.1 + Math.random() * 1.2).toFixed(1),
      moisture: Math.floor(52 + Math.random() * 24),
      temp: +(17.5 + Math.random() * 5.5).toFixed(1),
      ec: +(1.1 + Math.random() * 0.7).toFixed(1),
      nitrogen: Math.floor(60 + Math.random() * 30),
      phosphorus: Math.floor(50 + Math.random() * 35),
      potassium: Math.floor(65 + Math.random() * 28)
    };
    saveState();
    renderIrrigationAndSoil();
    renderSectorAndKPIs();
  });

  // Modal close
  document.getElementById('closeModal').addEventListener('click', () => {
    document.getElementById('detailModal').classList.remove('open');
  });
  document.getElementById('detailModal').addEventListener('click', (e) => {
    if (e.target.id === 'detailModal') {
      document.getElementById('detailModal').classList.remove('open');
    }
  });

  // Reset LocalStorage
  document.getElementById('resetStorageBtn').addEventListener('click', () => {
    localStorage.removeItem(STORAGE_KEY);
    appState = structuredClone(DEFAULT_STATE);
    saveState();
    renderAll();
  });

  // Initial Render
  initCharts();
  renderAll();
});

function renderAll() {
  renderSectorAndKPIs();
  renderTasks();
  renderCrops();
  renderLibrary();
  renderIrrigationAndSoil();
  renderCalendar();
  renderEquipment();
  renderNews();
}