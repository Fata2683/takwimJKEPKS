// data.js — Data Aktiviti Jabatan
// Kemaskini data di sini atau gunakan borang input.html

const dataAktiviti = [
    {
        id: "AKT-2026-001",
        nama: "Minggu Orientasi Pelajar Baharu",
        kategori: "Akademik",
        sasaran: "Pelajar",
        bulan: "Januari",
        tarikhDirancang: "2026-01-12",
        tarikhSebenar: "2026-01-12",
        masa: "08:00 - 17:00",
        tempat: "Dewan Utama",
        pic: "En. Ahmad Fauzi",
        anggaranPeserta: 350,
        pesertaSebenar: 340,
        status: "Selesai",
        catatan: "Berjalan lancar"
    },
    {
        id: "AKT-2026-002",
        nama: "Kursus Microsoft Office untuk Staf",
        kategori: "Latihan & Pembangunan",
        sasaran: "Staf",
        bulan: "Januari",
        tarikhDirancang: "2026-01-22",
        tarikhSebenar: "2026-02-05",
        masa: "09:00 - 17:00",
        tempat: "Makmal Komputer B",
        pic: "Pn. Siti Rahimah",
        anggaranPeserta: 30,
        pesertaSebenar: 28,
        status: "Selesai",
        catatan: "Ditangguh seminggu - fasilitator sakit"
    },
    {
        id: "AKT-2026-003",
        nama: "Program Gotong-Royong Komuniti",
        kategori: "Khidmat Masyarakat",
        sasaran: "Komuniti",
        bulan: "Februari",
        tarikhDirancang: "2026-02-14",
        tarikhSebenar: "2026-02-14",
        masa: "08:00 - 12:00",
        tempat: "Kawasan Perumahan Sri Damai",
        pic: "Dr. Mohd Hafiz",
        anggaranPeserta: 100,
        pesertaSebenar: 115,
        status: "Selesai",
        catatan: "Penyertaan melebihi sasaran"
    },
    {
        id: "AKT-2026-004",
        nama: "Seminar Kolaborasi Industri",
        kategori: "Kolaborasi Luar",
        sasaran: "Pihak Luar",
        bulan: "Februari",
        tarikhDirancang: "2026-02-20",
        tarikhSebenar: "2026-02-21",
        masa: "09:00 - 16:00",
        tempat: "Bilik Seminar A",
        pic: "Prof. Madya Zarina",
        anggaranPeserta: 80,
        pesertaSebenar: 72,
        status: "Selesai",
        catatan: ""
    },
    {
        id: "AKT-2026-005",
        nama: "Karnival Sukan Tahunan Pelajar",
        kategori: "Sukan & Rekreasi",
        sasaran: "Pelajar",
        bulan: "Mac",
        tarikhDirancang: "2026-03-07",
        tarikhSebenar: "2026-03-07",
        masa: "07:30 - 18:00",
        tempat: "Padang Sukan Utama",
        pic: "En. Razif Hamdan",
        anggaranPeserta: 500,
        pesertaSebenar: 480,
        status: "Selesai",
        catatan: ""
    },
    {
        id: "AKT-2026-006",
        nama: "Majlis Apresiasi Staf",
        kategori: "Pentadbiran",
        sasaran: "Staf",
        bulan: "Mac",
        tarikhDirancang: "2026-03-25",
        tarikhSebenar: "2026-03-25",
        masa: "19:00 - 22:00",
        tempat: "Dewan Makan Utama",
        pic: "Pn. Norliza Ahmad",
        anggaranPeserta: 150,
        pesertaSebenar: 148,
        status: "Selesai",
        catatan: ""
    },
    {
        id: "AKT-2026-007",
        nama: "Program Literasi Kewangan Komuniti",
        kategori: "Khidmat Masyarakat",
        sasaran: "Komuniti",
        bulan: "April",
        tarikhDirancang: "2026-04-10",
        tarikhSebenar: "2026-04-10",
        masa: "10:00 - 13:00",
        tempat: "Dewan Orang Ramai Taman Maju",
        pic: "Dr. Faridah Ismail",
        anggaranPeserta: 60,
        pesertaSebenar: 55,
        status: "Selesai",
        catatan: ""
    },
    {
        id: "AKT-2026-008",
        nama: "Lawatan Industri ke Kuala Lumpur",
        kategori: "Akademik",
        sasaran: "Pelajar",
        bulan: "April",
        tarikhDirancang: "2026-04-22",
        tarikhSebenar: "",
        masa: "07:00 - 20:00",
        tempat: "Kuala Lumpur",
        pic: "En. Shahril Nizam",
        anggaranPeserta: 45,
        pesertaSebenar: 0,
        status: "Tertangguh",
        catatan: "Ditangguh - menunggu kelulusan peruntukan"
    },
    {
        id: "AKT-2026-009",
        nama: "Bengkel Pengurusan Stres untuk Staf",
        kategori: "Latihan & Pembangunan",
        sasaran: "Staf",
        bulan: "Mei",
        tarikhDirancang: "2026-05-15",
        tarikhSebenar: "2026-05-15",
        masa: "09:00 - 17:00",
        tempat: "Bilik Latihan 2",
        pic: "Pn. Siti Rahimah",
        anggaranPeserta: 40,
        pesertaSebenar: 38,
        status: "Selesai",
        catatan: ""
    },
    {
        id: "AKT-2026-010",
        nama: "Pameran Kerjaya & Pendidikan",
        kategori: "Kolaborasi Luar",
        sasaran: "Pihak Luar",
        bulan: "Mei",
        tarikhDirancang: "2026-05-28",
        tarikhSebenar: "2026-05-28",
        masa: "09:00 - 17:00",
        tempat: "Foyer Utama",
        pic: "Prof. Madya Zarina",
        anggaranPeserta: 300,
        pesertaSebenar: 280,
        status: "Selesai",
        catatan: ""
    },
    {
        id: "AKT-2026-011",
        nama: "Program Motivasi SPM Pelajar",
        kategori: "Akademik",
        sasaran: "Pelajar",
        bulan: "Jun",
        tarikhDirancang: "2026-06-05",
        tarikhSebenar: "2026-06-05",
        masa: "08:00 - 17:00",
        tempat: "Dewan Kuliah Besar",
        pic: "Dr. Mohd Hafiz",
        anggaranPeserta: 200,
        pesertaSebenar: 195,
        status: "Selesai",
        catatan: ""
    },
    {
        id: "AKT-2026-012",
        nama: "Kerja Amal & Derma Darah",
        kategori: "Khidmat Masyarakat",
        sasaran: "Komuniti",
        bulan: "Jun",
        tarikhDirancang: "2026-06-20",
        tarikhSebenar: "",
        masa: "09:00 - 15:00",
        tempat: "Dewan Utama",
        pic: "En. Ahmad Fauzi",
        anggaranPeserta: 200,
        pesertaSebenar: 0,
        status: "Belum Dilaksana",
        catatan: ""
    },
    {
        id: "AKT-2026-013",
        nama: "Seminar Antarabangsa Pendidikan",
        kategori: "Kolaborasi Luar",
        sasaran: "Pihak Luar",
        bulan: "Julai",
        tarikhDirancang: "2026-07-10",
        tarikhSebenar: "",
        masa: "08:00 - 17:00",
        tempat: "Dewan Besar",
        pic: "Prof. Madya Zarina",
        anggaranPeserta: 250,
        pesertaSebenar: 0,
        status: "Dalam Proses",
        catatan: "Sedang proses pendaftaran peserta"
    },
    {
        id: "AKT-2026-014",
        nama: "Team Building Staf Jabatan",
        kategori: "Latihan & Pembangunan",
        sasaran: "Staf",
        bulan: "Ogos",
        tarikhDirancang: "2026-08-08",
        tarikhSebenar: "",
        masa: "08:00 - 18:00",
        tempat: "Kem Bestari, Hutan Lipur",
        pic: "En. Razif Hamdan",
        anggaranPeserta: 60,
        pesertaSebenar: 0,
        status: "Belum Dilaksana",
        catatan: ""
    },
    {
        id: "AKT-2026-015",
        nama: "Program Kesedaran Alam Sekitar",
        kategori: "Khidmat Masyarakat",
        sasaran: "Komuniti",
        bulan: "September",
        tarikhDirancang: "2026-09-15",
        tarikhSebenar: "",
        masa: "08:00 - 13:00",
        tempat: "Taman Botani Bandar",
        pic: "Dr. Faridah Ismail",
        anggaranPeserta: 80,
        pesertaSebenar: 0,
        status: "Belum Dilaksana",
        catatan: ""
    },
    {
        id: "AKT-2026-016",
        nama: "Majlis Konvokesyen",
        kategori: "Akademik",
        sasaran: "Pelajar",
        bulan: "Oktober",
        tarikhDirancang: "2026-10-10",
        tarikhSebenar: "",
        masa: "08:00 - 17:00",
        tempat: "Dewan Utama",
        pic: "Pn. Norliza Ahmad",
        anggaranPeserta: 1000,
        pesertaSebenar: 0,
        status: "Belum Dilaksana",
        catatan: ""
    },
    {
        id: "AKT-2026-017",
        nama: "Kursus Kepimpinan Pelajar",
        kategori: "Akademik",
        sasaran: "Pelajar",
        bulan: "November",
        tarikhDirancang: "2026-11-05",
        tarikhSebenar: "",
        masa: "09:00 - 17:00",
        tempat: "Bilik Seminar B",
        pic: "En. Shahril Nizam",
        anggaranPeserta: 50,
        pesertaSebenar: 0,
        status: "Belum Dilaksana",
        catatan: ""
    },
    {
        id: "AKT-2026-018",
        nama: "Majlis Anugerah Kecemerlangan Tahunan",
        kategori: "Pentadbiran",
        sasaran: "Pelajar",
        bulan: "Disember",
        tarikhDirancang: "2026-12-05",
        tarikhSebenar: "",
        masa: "19:00 - 22:00",
        tempat: "Dewan Utama",
        pic: "Prof. Madya Zarina",
        anggaranPeserta: 400,
        pesertaSebenar: 0,
        status: "Belum Dilaksana",
        catatan: ""
    }
];

// Simpan ke localStorage jika tiada data sedia ada
function initData() {
    const saved = localStorage.getItem('aktivitiJabatan');
    if (!saved) {
        localStorage.setItem('aktivitiJabatan', JSON.stringify(dataAktiviti));
    }
}

function getAktiviti() {
    const saved = localStorage.getItem('aktivitiJabatan');
    return saved ? JSON.parse(saved) : dataAktiviti;
}

function saveAktiviti(data) {
    localStorage.setItem('aktivitiJabatan', JSON.stringify(data));
}

function resetData() {
    localStorage.setItem('aktivitiJabatan', JSON.stringify(dataAktiviti));
}
