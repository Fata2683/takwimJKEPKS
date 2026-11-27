// dashboard.js — Logik Dashboard Takwim Aktiviti Jabatan

let chartStatus = null;
let chartBulanan = null;
let chartSasaran = null;
let chartKategori = null;
let allData = [];

const bulanList = ['Januari','Februari','Mac','April','Mei','Jun',
                   'Julai','Ogos','September','Oktober','November','Disember'];

const statusConfig = {
    'Selesai':          { color: '#2E7D32', bg: '#E8F5E9', badge: 'badge-selesai' },
    'Dalam Proses':     { color: '#F9A825', bg: '#FFFDE7', badge: 'badge-proses' },
    'Belum Dilaksana':  { color: '#1565C0', bg: '#E3F2FD', badge: 'badge-belum' },
    'Tertangguh':       { color: '#E65100', bg: '#FFF3E0', badge: 'badge-tangguh' },
    'Dibatalkan':       { color: '#C62828', bg: '#FFEBEE', badge: 'badge-batal' }
};

const sasaranConfig = {
    'Pelajar':    '#3b82f6',
    'Staf':       '#8b5cf6',
    'Komuniti':   '#10b981',
    'Pihak Luar': '#f59e0b'
};

document.addEventListener('DOMContentLoaded', function () {
    initData();
    allData = getAktiviti();
    renderDashboard(allData);
    setupFilters();
});

function renderDashboard(data) {
    updateKPICards(data);
    renderChartStatus(data);
    renderChartBulanan(data);
    renderChartSasaran(data);
    renderChartKategori(data);
    renderJadual(data);
    renderAktivitivAkanDatang(data);
}

// ─── KPI CARDS ─────────────────────────────────────────────────────────────
function updateKPICards(data) {
    const total = data.length;
    const selesai = data.filter(a => a.status === 'Selesai').length;
    const tertangguh = data.filter(a => a.status === 'Tertangguh').length;
    const dalamProses = data.filter(a => a.status === 'Dalam Proses').length;
    const jumlahPeserta = data.reduce((sum, a) => sum + (a.pesertaSebenar || 0), 0);
    const pct = total > 0 ? Math.round((selesai / total) * 100) : 0;

    setEl('kpiTotal', total);
    setEl('kpiSelesai', selesai);
    setEl('kpiTertangguh', tertangguh);
    setEl('kpiPeserta', jumlahPeserta.toLocaleString());
    setEl('kpiDalamProses', dalamProses);
    setEl('kpiPct', pct + '%');

    const bar = document.getElementById('progressBar');
    if (bar) {
        bar.style.width = pct + '%';
        bar.setAttribute('aria-valuenow', pct);
        bar.textContent = pct + '%';
        bar.className = 'progress-bar ' + (pct >= 75 ? 'bg-success' : pct >= 40 ? 'bg-warning' : 'bg-danger');
    }
}

// ─── CHART: STATUS DONUT ───────────────────────────────────────────────────
function renderChartStatus(data) {
    const ctx = document.getElementById('chartStatus');
    if (!ctx) return;

    const counts = {};
    Object.keys(statusConfig).forEach(s => counts[s] = 0);
    data.forEach(a => { if (counts[a.status] !== undefined) counts[a.status]++; });

    const labels = Object.keys(counts).filter(k => counts[k] > 0);
    const values = labels.map(l => counts[l]);
    const colors = labels.map(l => statusConfig[l].color);

    if (chartStatus) chartStatus.destroy();
    chartStatus = new Chart(ctx, {
        type: 'doughnut',
        data: { labels, datasets: [{ data: values, backgroundColor: colors, borderWidth: 2 }] },
        options: {
            responsive: true, maintainAspectRatio: false,
            plugins: {
                legend: { position: 'bottom', labels: { font: { size: 11 }, padding: 10 } },
                tooltip: { callbacks: { label: ctx => ` ${ctx.label}: ${ctx.raw} aktiviti` } }
            },
            cutout: '65%'
        }
    });
}

// ─── CHART: BULANAN BAR ────────────────────────────────────────────────────
function renderChartBulanan(data) {
    const ctx = document.getElementById('chartBulanan');
    if (!ctx) return;

    const dirancang = bulanList.map(b => data.filter(a => a.bulan === b).length);
    const selesai   = bulanList.map(b => data.filter(a => a.bulan === b && a.status === 'Selesai').length);
    const shortBulan = ['Jan','Feb','Mac','Apr','Mei','Jun','Jul','Ogs','Sep','Okt','Nov','Dis'];

    if (chartBulanan) chartBulanan.destroy();
    chartBulanan = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: shortBulan,
            datasets: [
                { label: 'Dirancang', data: dirancang, backgroundColor: '#93c5fd', borderRadius: 4 },
                { label: 'Selesai',   data: selesai,   backgroundColor: '#2E7D32', borderRadius: 4 }
            ]
        },
        options: {
            responsive: true, maintainAspectRatio: false,
            scales: { y: { beginAtZero: true, ticks: { stepSize: 1 } } },
            plugins: { legend: { position: 'top' } }
        }
    });
}

// ─── CHART: SASARAN PIE ────────────────────────────────────────────────────
function renderChartSasaran(data) {
    const ctx = document.getElementById('chartSasaran');
    if (!ctx) return;

    const counts = { 'Pelajar': 0, 'Staf': 0, 'Komuniti': 0, 'Pihak Luar': 0 };
    data.forEach(a => { if (counts[a.sasaran] !== undefined) counts[a.sasaran]++; });

    const labels = Object.keys(counts).filter(k => counts[k] > 0);
    const values = labels.map(l => counts[l]);
    const colors = labels.map(l => sasaranConfig[l] || '#999');

    if (chartSasaran) chartSasaran.destroy();
    chartSasaran = new Chart(ctx, {
        type: 'pie',
        data: { labels, datasets: [{ data: values, backgroundColor: colors, borderWidth: 2 }] },
        options: {
            responsive: true, maintainAspectRatio: false,
            plugins: {
                legend: { position: 'bottom', labels: { font: { size: 11 }, padding: 10 } },
                tooltip: { callbacks: { label: ctx => ` ${ctx.label}: ${ctx.raw} aktiviti` } }
            }
        }
    });
}

// ─── CHART: KATEGORI ──────────────────────────────────────────────────────
function renderChartKategori(data) {
    const ctx = document.getElementById('chartKategori');
    if (!ctx) return;

    const counts = {};
    data.forEach(a => { counts[a.kategori] = (counts[a.kategori] || 0) + 1; });
    const sorted = Object.entries(counts).sort((a, b) => b[1] - a[1]);
    const labels = sorted.map(e => e[0]);
    const values = sorted.map(e => e[1]);

    const palette = ['#3b82f6','#8b5cf6','#10b981','#f59e0b','#ef4444','#06b6d4','#84cc16','#f43f5e'];

    if (chartKategori) chartKategori.destroy();
    chartKategori = new Chart(ctx, {
        type: 'bar',
        data: {
            labels,
            datasets: [{
                label: 'Bilangan Aktiviti',
                data: values,
                backgroundColor: palette.slice(0, labels.length),
                borderRadius: 4
            }]
        },
        options: {
            indexAxis: 'y',
            responsive: true, maintainAspectRatio: false,
            scales: { x: { beginAtZero: true, ticks: { stepSize: 1 } } },
            plugins: { legend: { display: false } }
        }
    });
}

// ─── JADUAL AKTIVITI ───────────────────────────────────────────────────────
function renderJadual(data) {
    const tbody = document.getElementById('tbodyAktiviti');
    if (!tbody) return;

    if (data.length === 0) {
        tbody.innerHTML = '<tr><td colspan="8" class="text-center text-muted py-4">Tiada aktiviti ditemui</td></tr>';
        return;
    }

    tbody.innerHTML = data.map((a, i) => {
        const cfg = statusConfig[a.status] || { color: '#999', badge: '' };
        const peserta = a.pesertaSebenar > 0
            ? `<span class="text-success fw-bold">${a.pesertaSebenar}</span> / ${a.anggaranPeserta}`
            : `<span class="text-muted">- / ${a.anggaranPeserta}</span>`;
        const tarikhLabel = a.tarikhSebenar
            ? formatTarikh(a.tarikhSebenar)
            : `<span class="text-muted fst-italic">${formatTarikh(a.tarikhDirancang)}</span>`;
        const sasaranBadge = `<span class="sasaran-badge" style="background:${sasaranConfig[a.sasaran] || '#888'}20;color:${sasaranConfig[a.sasaran] || '#888'};border:1px solid ${sasaranConfig[a.sasaran] || '#888'}40">${a.sasaran}</span>`;
        return `
        <tr>
            <td class="text-muted small">${a.id}</td>
            <td><strong>${a.nama}</strong><br><span class="text-muted small">${a.kategori}</span></td>
            <td>${sasaranBadge}</td>
            <td class="small">${formatTarikh(a.tarikhDirancang)}</td>
            <td class="small">${tarikhLabel}</td>
            <td class="small">${a.pic}</td>
            <td class="text-center small">${peserta}</td>
            <td><span class="status-badge ${cfg.badge}">${a.status}</span></td>
        </tr>`;
    }).join('');

    setEl('jadualCount', data.length);
}

// ─── AKTIVITI AKAN DATANG ─────────────────────────────────────────────────
function renderAktivitivAkanDatang(data) {
    const container = document.getElementById('akanDatang');
    if (!container) return;

    const today = new Date();
    today.setHours(0,0,0,0);

    const upcoming = data
        .filter(a => a.tarikhDirancang && new Date(a.tarikhDirancang) >= today
                     && (a.status === 'Belum Dilaksana' || a.status === 'Dalam Proses'))
        .sort((a, b) => new Date(a.tarikhDirancang) - new Date(b.tarikhDirancang))
        .slice(0, 6);

    if (upcoming.length === 0) {
        container.innerHTML = '<p class="text-muted text-center py-3">Tiada aktiviti akan datang</p>';
        return;
    }

    container.innerHTML = upcoming.map(a => {
        const cfg = statusConfig[a.status] || {};
        const tgl = new Date(a.tarikhDirancang);
        const diff = Math.ceil((tgl - today) / (1000*60*60*24));
        const diffLabel = diff === 0 ? '<span class="text-danger fw-bold">Hari ini!</span>'
                        : diff === 1 ? '<span class="text-warning fw-bold">Esok</span>'
                        : `<span class="text-muted">${diff} hari lagi</span>`;
        return `
        <div class="upcoming-item d-flex align-items-start gap-3 py-2 border-bottom">
            <div class="upcoming-date text-center rounded p-2" style="background:${cfg.color || '#1565C0'}15;min-width:52px">
                <div class="fw-bold" style="color:${cfg.color || '#1565C0'};font-size:1.2rem">${tgl.getDate()}</div>
                <div class="text-muted" style="font-size:0.7rem">${bulanList[tgl.getMonth()].substring(0,3).toUpperCase()}</div>
            </div>
            <div class="flex-grow-1">
                <div class="fw-semibold small">${a.nama}</div>
                <div class="text-muted" style="font-size:0.75rem">${a.tempat} &bull; ${a.pic}</div>
                <div class="mt-1">${diffLabel}</div>
            </div>
            <span class="sasaran-badge" style="background:${sasaranConfig[a.sasaran] || '#888'}20;color:${sasaranConfig[a.sasaran] || '#888'};border:1px solid ${sasaranConfig[a.sasaran] || '#888'}40;white-space:nowrap">${a.sasaran}</span>
        </div>`;
    }).join('');
}

// ─── FILTERS ──────────────────────────────────────────────────────────────
function setupFilters() {
    ['filterBulan','filterStatus','filterSasaran','filterKategori','searchInput'].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.addEventListener('change', applyFilters);
        if (el && id === 'searchInput') el.addEventListener('input', applyFilters);
    });
    const btn = document.getElementById('btnResetFilter');
    if (btn) btn.addEventListener('click', resetFilters);
}

function applyFilters() {
    const bulan    = getVal('filterBulan');
    const status   = getVal('filterStatus');
    const sasaran  = getVal('filterSasaran');
    const kategori = getVal('filterKategori');
    const search   = (document.getElementById('searchInput')?.value || '').toLowerCase();

    const filtered = allData.filter(a => {
        return (!bulan    || a.bulan    === bulan)
            && (!status   || a.status   === status)
            && (!sasaran  || a.sasaran  === sasaran)
            && (!kategori || a.kategori === kategori)
            && (!search   || a.nama.toLowerCase().includes(search) || a.pic.toLowerCase().includes(search));
    });

    renderDashboard(filtered);
}

function resetFilters() {
    ['filterBulan','filterStatus','filterSasaran','filterKategori'].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.value = '';
    });
    const s = document.getElementById('searchInput');
    if (s) s.value = '';
    renderDashboard(allData);
}

// ─── HELPERS ──────────────────────────────────────────────────────────────
function setEl(id, val) {
    const el = document.getElementById(id);
    if (el) el.textContent = val;
}

function getVal(id) {
    return document.getElementById(id)?.value || '';
}

function formatTarikh(str) {
    if (!str) return '-';
    const d = new Date(str);
    if (isNaN(d)) return str;
    return d.toLocaleDateString('ms-MY', { day: '2-digit', month: 'short', year: 'numeric' });
}
