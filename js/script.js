const RECORDS = [
  // Lucknow
  {
    id: 1, name: "Ram Prasad Sharma", nameEn: "Ram Prasad Sharma", khasra: "112/4", khata: "K-2341", district: "lucknow", tehsil: "sadar", village: "sultanpur", type: "Agricultural", year: "2019", bigha: 3.5, lat: 26.8928, lng: 80.9534, color: "#FF6B2B",
    polygon: [[26.8935, 80.9528], [26.8935, 80.9545], [26.8920, 80.9545], [26.8920, 80.9528]]
  },
  {
    id: 2, name: "Sunita Devi", nameEn: "Sunita Devi", khasra: "87/2A", khata: "K-1192", district: "lucknow", tehsil: "sadar", village: "sultanpur", type: "Residential", year: "2021", bigha: 0.75, lat: 26.8915, lng: 80.9560, color: "#64b464",
    polygon: [[26.8920, 80.9555], [26.8920, 80.9568], [26.8910, 80.9568], [26.8910, 80.9555]]
  },
  {
    id: 3, name: "Mohan Lal Yadav", nameEn: "Mohan Lal Yadav", khasra: "203/1", khata: "K-4455", district: "lucknow", tehsil: "bakshi-ka-talab", village: "rampur", type: "Agricultural", year: "2018", bigha: 7.2, lat: 26.9230, lng: 80.9180, color: "#FF6B2B",
    polygon: [[26.9238, 80.9172], [26.9238, 80.9195], [26.9220, 80.9195], [26.9220, 80.9172]]
  },
  {
    id: 4, name: "Prem Shankar Singh", nameEn: "Prem Shankar Singh", khasra: "55/3B", khata: "K-0782", district: "lucknow", tehsil: "malihabad", village: "krishnapur", type: "Agricultural", year: "2020", bigha: 12.0, lat: 26.9500, lng: 80.7200, color: "#FF6B2B",
    polygon: [[26.9512, 80.7188], [26.9512, 80.7218], [26.9490, 80.7218], [26.9490, 80.7188]]
  },
  {
    id: 5, name: "Geeta Bai Pal", nameEn: "Geeta Bai Pal", khasra: "341/7", khata: "K-3390", district: "lucknow", tehsil: "mohanlalganj", village: "shivpur", type: "Residential", year: "2022", bigha: 0.5, lat: 26.7150, lng: 80.8950, color: "#64b464",
    polygon: [[26.7156, 80.8945], [26.7156, 80.8958], [26.7145, 80.8958], [26.7145, 80.8945]]
  },
  // Varanasi
  {
    id: 6, name: "Shiv Narayan Pandey", nameEn: "Shiv Narayan Pandey", khasra: "78/1", khata: "K-5512", district: "varanasi", tehsil: "sadar", village: "devpur", type: "Commercial", year: "2017", bigha: 1.8, lat: 25.3176, lng: 82.9739, color: "#5a8cdc",
    polygon: [[25.3183, 82.9730], [25.3183, 82.9750], [25.3168, 82.9750], [25.3168, 82.9730]]
  },
  {
    id: 7, name: "Rama Shankar Mishra", nameEn: "Rama Shankar Mishra", khasra: "29/5", khata: "K-6623", district: "varanasi", tehsil: "sadar", village: "sultanpur", type: "Agricultural", year: "2016", bigha: 5.5, lat: 25.3250, lng: 82.9900, color: "#FF6B2B",
    polygon: [[25.3258, 82.9888], [25.3258, 82.9915], [25.3240, 82.9915], [25.3240, 82.9888]]
  },
  // Agra
  {
    id: 8, name: "Lalit Kumar Gupta", nameEn: "Lalit Kumar Gupta", khasra: "190/2", khata: "K-7741", district: "agra", tehsil: "sadar", village: "rampur", type: "Government", year: "2015", bigha: 2.3, lat: 27.1767, lng: 78.0081, color: "#c8b43c",
    polygon: [[27.1775, 78.0072], [27.1775, 78.0092], [27.1758, 78.0092], [27.1758, 78.0072]]
  },
  {
    id: 9, name: "Kamala Prasad Rajput", nameEn: "Kamala Prasad Rajput", khasra: "44/6C", khata: "K-8802", district: "agra", tehsil: "sadar", village: "krishnapur", type: "Agricultural", year: "2023", bigha: 9.0, lat: 27.1900, lng: 78.0250, color: "#FF6B2B",
    polygon: [[27.1910, 78.0238], [27.1910, 78.0265], [27.1890, 78.0265], [27.1890, 78.0238]]
  },
  // Prayagraj
  {
    id: 10, name: "Suresh Chandra Tripathi", nameEn: "Suresh Chandra Tripathi", khasra: "66/8", khata: "K-9900", district: "prayagraj", tehsil: "sadar", village: "devpur", type: "Agricultural", year: "2020", bigha: 4.4, lat: 25.4358, lng: 81.8463, color: "#FF6B2B",
    polygon: [[25.4366, 81.8452], [25.4366, 81.8476], [25.4350, 81.8476], [25.4350, 81.8452]]
  },
  {
    id: 11, name: "Ram Prasad Sharma", nameEn: "Ram Prasad Sharma", khasra: "221/3", khata: "K-2342", district: "prayagraj", tehsil: "sadar", village: "shivpur", type: "Residential", year: "2021", bigha: 1.2, lat: 25.4420, lng: 81.8550, color: "#64b464",
    polygon: [[25.4428, 81.8540], [25.4428, 81.8562], [25.4412, 81.8562], [25.4412, 81.8540]]
  },
  {
    id: 12, name: "Neelam Singh", nameEn: "Neelam Singh", khasra: "305/1A", khata: "K-1105", district: "kanpur", tehsil: "sadar", village: "rampur", type: "Commercial", year: "2019", bigha: 2.1, lat: 26.4499, lng: 80.3319, color: "#5a8cdc",
    polygon: [[26.4508, 80.3308], [26.4508, 80.3332], [26.4490, 80.3332], [26.4490, 80.3308]]
  },
  // 5 NEW OWNERS ADDED
  {
    id: 13, name: "Abul Hasan Zaidi", nameEn: "Abul Hasan Zaidi", khasra: "156/9", khata: "K-5678", district: "lucknow", tehsil: "sadar", village: "sultanpur", type: "Agricultural", year: "2023", bigha: 15.5, lat: 26.8950, lng: 80.9510, color: "#FF6B2B",
    polygon: [[26.8955, 80.9505], [26.8955, 80.9520], [26.8940, 80.9520], [26.8940, 80.9505]]
  },
  {
    id: 14, name: "Rajesh Kumar Gupta", nameEn: "Rajesh Kumar Gupta", khasra: "98/4B", khata: "K-4321", district: "lucknow", tehsil: "bakshi-ka-talab", village: "rampur", type: "Residential", year: "2022", bigha: 1.2, lat: 26.9225, lng: 80.9190, color: "#64b464",
    polygon: [[26.9230, 80.9185], [26.9230, 80.9200], [26.9220, 80.9200], [26.9220, 80.9185]]
  },
  {
    id: 15, name: "Kavita Devi Shukla", nameEn: "Kavita Devi Shukla", khasra: "120/2", khata: "K-7890", district: "varanasi", tehsil: "sadar", village: "devpur", type: "Agricultural", year: "2024", bigha: 4.5, lat: 25.3180, lng: 82.9745, color: "#FF6B2B",
    polygon: [[25.3185, 82.9740], [25.3185, 82.9755], [25.3175, 82.9755], [25.3175, 82.9740]]
  },
  {
    id: 16, name: "Vijay Singh Rathore", nameEn: "Vijay Singh Rathore", khasra: "77/5A", khata: "K-3456", district: "agra", tehsil: "sadar", village: "rampur", type: "Agricultural", year: "2021", bigha: 8.3, lat: 27.1770, lng: 78.0085, color: "#FF6B2B",
    polygon: [[27.1775, 78.0080], [27.1775, 78.0095], [27.1765, 78.0095], [27.1765, 78.0080]]
  },
  {
    id: 17, name: "Pooja Rani Tiwari", nameEn: "Pooja Rani Tiwari", khasra: "188/3", khata: "K-9012", district: "prayagraj", tehsil: "sadar", village: "shivpur", type: "Residential", year: "2023", bigha: 0.9, lat: 25.4410, lng: 81.8555, color: "#64b464",
    polygon: [[25.4415, 81.8550], [25.4415, 81.8565], [25.4405, 81.8565], [25.4405, 81.8550]]
  }
];

function acreFn(b) { return (b * 0.6198).toFixed(2); }
function hectFn(b) { return (b * 0.2508).toFixed(3); }

// ── MAP ──
let map, satLayer, streetLayer, polygons = [], activeRecord = null;

function initMap() {
  map = L.map('map', { center: [26.85, 80.95], zoom: 11 });
  satLayer = L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', { maxZoom: 19, attribution: 'Esri World Imagery' }).addTo(map);
  streetLayer = L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', { subdomains: 'abcd', maxZoom: 19, attribution: '© CARTO' });
}

function clearPolygons() { polygons.forEach(p => map.removeLayer(p)); polygons = []; }

function drawPolygon(r, flash = false) {
  const poly = L.polygon(r.polygon, {
    color: r.color, weight: 2.5, opacity: 0.95,
    fillColor: r.color, fillOpacity: flash ? 0.45 : 0.25
  }).addTo(map);
  poly.on('click', () => selectRecord(r));
  polygons.push(poly);
  return poly;
}

function selectRecord(r) {
  activeRecord = r;
  clearPolygons();
  // draw all visible polygons dim, selected bright
  currentResults.forEach(rec => {
    const p = drawPolygon(rec, rec.id === r.id);
  });
  map.flyTo([r.lat, r.lng], 15, { duration: 1.4 });

  // populate card
  document.getElementById('micName').textContent = r.nameEn;
  document.getElementById('micLocText').textContent = `${r.village.charAt(0).toUpperCase() + r.village.slice(1)}, ${r.tehsil.charAt(0).toUpperCase() + r.tehsil.slice(1)}, ${r.district.charAt(0).toUpperCase() + r.district.slice(1)}`;
  document.getElementById('micKhasra').textContent = r.khasra;
  document.getElementById('micKhata').textContent = r.khata;
  document.getElementById('micType').textContent = r.type;
  document.getElementById('micYear').textContent = r.year;
  document.getElementById('micBigha').textContent = r.bigha;
  document.getElementById('micAcre').textContent = acreFn(r.bigha);
  document.getElementById('micHect').textContent = hectFn(r.bigha);
  document.getElementById('mapInfoCard').classList.add('open');

  // highlight sidebar card
  document.querySelectorAll('.record-card').forEach(c => c.classList.remove('active'));
  const card = document.getElementById(`card-${r.id}`);
  if (card) { card.classList.add('active'); card.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); }
}

let currentResults = [];

function showResults(records) {
  currentResults = records;
  clearPolygons();
  const sec = document.getElementById('resultsSection');
  if (records.length === 0) {
    sec.innerHTML = `<div class="empty-state"><div class="e-icon">🔍</div><p>No records found for<br>the given search criteria.</p></div>`;
    return;
  }
  records.forEach(r => drawPolygon(r, false));

  // fit bounds
  const allPts = records.flatMap(r => r.polygon);
  if (allPts.length) map.fitBounds(L.latLngBounds(allPts), { padding: [40, 40] });

  sec.innerHTML = `
    <div class="results-header">
      <span>Search Results</span>
      <span class="results-count">${records.length} Records</span>
    </div>
    ${records.map(r => `
    <div class="record-card" id="card-${r.id}" data-id="${r.id}">
      <div class="rc-top">
        <div class="rc-name">${r.nameEn}</div>
        <div class="rc-khasra">${r.khasra}</div>
      </div>
      <div class="rc-grid">
        <div class="rc-field"><div class="rc-field-lbl">District</div><div class="rc-field-val">${r.district.charAt(0).toUpperCase() + r.district.slice(1)}</div></div>
        <div class="rc-field"><div class="rc-field-lbl">Village</div><div class="rc-field-val">${r.village.charAt(0).toUpperCase() + r.village.slice(1)}</div></div>
        <div class="rc-field"><div class="rc-field-lbl">Type</div><div class="rc-field-val">${r.type}</div></div>
        <div class="rc-area-big">
          <div class="rc-area-lbl">Area</div>
          <div class="rc-area-vals">
            <div class="rc-area-unit"><div class="v">${r.bigha}</div><div class="u">Bigha</div></div>
            <div class="rc-area-unit"><div class="v">${acreFn(r.bigha)}</div><div class="u">Acre</div></div>
            <div class="rc-area-unit"><div class="v">${hectFn(r.bigha)}</div><div class="u">Hectare</div></div>
          </div>
        </div>
      </div>
    </div>`).join('')}`;

  // card click events
  document.querySelectorAll('.record-card').forEach(card => {
    card.addEventListener('click', () => {
      const r = records.find(x => x.id === parseInt(card.dataset.id));
      if (r) selectRecord(r);
    });
  });
}

function doSearch() {
  const name = document.getElementById('searchInput').value.trim().toLowerCase();
  const district = document.getElementById('selDistrict').value;
  const tehsil = document.getElementById('selTehsil').value;
  const village = document.getElementById('selVillage').value;

  if (!name && !district && !tehsil && !village) {
    showToast('Please enter search criteria');
    return;
  }

  // show loading
  document.getElementById('resultsSection').innerHTML = `<div class="loading-state"><div class="spinner"></div><p>Searching records…</p></div>`;
  document.getElementById('mapInfoCard').classList.remove('open');

  setTimeout(() => {
    let results = RECORDS.filter(r => {
      const nameMatch = !name || r.nameEn.toLowerCase().includes(name);
      const distMatch = !district || r.district === district;
      const tehMatch = !tehsil || r.tehsil === tehsil;
      const vilMatch = !village || r.village === village;
      return nameMatch && distMatch && tehMatch && vilMatch;
    });
    showResults(results);
    if (results.length === 1) selectRecord(results[0]);
    if (results.length > 0) showToast(`✓ ${results.length} records found`);
    else showToast('⚠ No records found');
  }, 800);
}

function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg; t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 3000);
}

// layer toggle
let satActive = true;
document.getElementById('btnSat').addEventListener('click', () => {
  if (satActive) return;
  satActive = true;
  map.removeLayer(streetLayer); map.addLayer(satLayer);
  document.getElementById('btnSat').classList.add('active');
  document.getElementById('btnStreet').classList.remove('active');
});
document.getElementById('btnStreet').addEventListener('click', () => {
  if (!satActive) return;
  satActive = false;
  map.removeLayer(satLayer); map.addLayer(streetLayer);
  document.getElementById('btnStreet').classList.add('active');
  document.getElementById('btnSat').classList.remove('active');
});

document.getElementById('btnSearch').addEventListener('click', doSearch);
document.getElementById('searchInput').addEventListener('keydown', e => { if (e.key === 'Enter') doSearch(); });
document.getElementById('btnCloseMic').addEventListener('click', () => {
  document.getElementById('mapInfoCard').classList.remove('open');
  document.querySelectorAll('.record-card').forEach(c => c.classList.remove('active'));
});

// boot
initMap();
// show all records by default on load after short delay
setTimeout(() => {
  currentResults = RECORDS;
  RECORDS.forEach(r => drawPolygon(r, false));
  map.fitBounds(L.latLngBounds(RECORDS.flatMap(r => r.polygon)), { padding: [40, 40] });
}, 300);

