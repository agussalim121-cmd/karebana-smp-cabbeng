/* =================================================== */
/* CONFIGURATION & DATA INITIALIZATION DUMMY           */
/* =================================================== */
const CONFIG = {
    AUTH_CODE: "admin123", // Kode sandi default akses panel admin CMS
    CATEGORIES: [
        "Prestasi Siswa", "Prestasi Guru", "Akademik", 
        "Pramuka", "OSIS", "Ekstrakurikuler", 
        "Event Sekolah", "Literasi", "Teknologi", "Pengumuman"
    ]
};

// Seeding Data Dummy Awal ke LocalStorage jika data masih kosong
const dummyNews = [
    {
        id: "news_1",
        title: "Siswa SMPN 1 Lilirilau Sabet Medali Emas Olimpiade Sains Kabupaten Soppeng",
        category: "Prestasi Siswa",
        image: "https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?auto=format&fit=crop&w=800&q=80",
        content: "Prestasi membanggakan kembali diukir oleh perwakilan siswa kelas VIII SMP Negeri 1 Lilirilau dalam ajang Olimpiade Sains tingkat Kabupaten Soppeng tahun 2026. Dengan mengandalkan analisis matematis yang kuat, tim sekolah berhasil meraih juara pertama dan berhak mendapatkan medali emas serta melaju ke kompetisi tingkat Provinsi Sulawesi Selatan.",
        author: "Mulyadi, S.Pd",
        date: "2026-05-12",
        views: 342
    },
    {
        id: "news_2",
        title: "Gerakan Literasi Digital: Implementasi E-Learning Modern di Kelas",
        category: "Akademik",
        image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=800&q=80",
        content: "Dalam menyambut transformasi pendidikan abad 21, SMP Negeri 1 Lilirilau mengintegrasikan platform pembelajaran digital interaktif. Melalui pemanfaatan gawai secara edukatif, para siswa dapat langsung mengakses modul pembelajaran, kuis interaktif, dan materi pengayaan berbasis komputasi awan langsung dari meja kelas mereka.",
        author: "Admin Sekolah",
        date: "2026-05-25",
        views: 189
    },
    {
        id: "news_3",
        title: "Keseruan Kemah Bakti Pramuka Gugus Depan Pajalesang",
        category: "Pramuka",
        image: "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?auto=format&fit=crop&w=800&q=80",
        content: "Gugus Depan Gerakan Pramuka SMP Negeri 1 Lilirilau mengadakan kegiatan Kemah Bakti Sosial di lingkungan Pajalesang. Kegiatan ini bertujuan melatih kemandirian, ketangkasan, kepedulian lingkungan, serta mengaplikasikan dasadarma pramuka dalam kehidupan sosial bermasyarakat.",
        author: "Pembina Pramuka",
        date: "2026-05-20",
        views: 215
    }
];

const dummyAnnouncements = [
    { id: "ann_1", title: "Penerimaan Peserta Didik Baru (PPDB) Tahun Ajaran 2026/2027 Berbasis Online", content: "Pendaftaran PPDB SMP Negeri 1 Lilirilau resmi dibuka mulai Juni 2026. Persiapkan berkas kartu keluarga, ijazah SD/MI, serta sertifikat prestasi penunjang.", date: "2026-05-28", status: "Aktif" },
    { id: "ann_2", title: "Jadwal Pelaksanaan Penilaian Akhir Semester (PAS) Genap", content: "Diberitahukan kepada seluruh siswa kelas VII dan VIII bahwa ujian PAS Genap akan dilaksanakan secara digital mulai tanggal 2 Juni 2026.", date: "2026-05-24", status: "Aktif" }
];

const dummyAgenda = [
    { id: "age_1", title: "Rapat Pleno Komite Sekolah & Orang Tua Siswa", date: "2026-06-05" },
    { id: "age_2", title: "Pelepasan & Pengukuhan Kelulusan Siswa Kelas IX", date: "2026-06-12" }
];

// Sinkronisasi Database Lokal ke LocalStorage
function seedDatabase() {
    if (!localStorage.getItem("db_news")) localStorage.setItem("db_news", JSON.stringify(dummyNews));
    if (!localStorage.getItem("db_announcements")) localStorage.setItem("db_announcements", JSON.stringify(dummyAnnouncements));
    if (!localStorage.getItem("db_agenda")) localStorage.setItem("db_agenda", JSON.stringify(dummyAgenda));
}
seedDatabase();

// Parsing Global State Variables
let currentView = "public"; 
let currentCategoryFilter = "all";
let currentAdminRole = "";

/* =================================================== */
/* COMPONENT STORAGE GETTERS & SETTERS                 */
/* =================================================== */
function getNews() { return JSON.parse(localStorage.getItem("db_news")) || []; }
function setNews(data) { localStorage.setItem("db_news", JSON.stringify(data)); renderAllPublicFeeds(); }
function getAnn() { return JSON.parse(localStorage.getItem("db_announcements")) || []; }
function setAnn(data) { localStorage.setItem("db_announcements", JSON.stringify(data)); renderAllPublicFeeds(); }
function getAge() { return JSON.parse(localStorage.getItem("db_agenda")) || []; }
function setAge(data) { localStorage.setItem("db_agenda", JSON.stringify(data)); renderAllPublicFeeds(); }

/* =================================================== */
/* VIEW MANAGER SWITCHER & NAVIGATION                  */
/* =================================================== */
function switchView(target) {
    document.getElementById("public-view").classList.add("hidden");
    document.getElementById("admin-login-view").classList.add("hidden");
    document.getElementById("admin-dashboard-view").classList.add("hidden");

    if (target === "public") {
        document.getElementById("public-view").classList.remove("hidden");
        renderAllPublicFeeds();
    } else if (target === "admin-login") {
        document.getElementById("admin-login-view").classList.remove("hidden");
    } else if (target === "admin-dashboard") {
        document.getElementById("admin-dashboard-view").classList.remove("hidden");
        initDashboardWorkspace();
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Navigasi Responsif Mobile Toggle
document.getElementById("menu-toggle").addEventListener("click", () => {
    document.getElementById("nav-links").classList.toggle("active");
});

function showSection(id) {
    document.getElementById("homepage-core-view").classList.remove("hidden");
    document.getElementById("article-detail-view").classList.add("hidden");
    const element = document.getElementById(id);
    if(element) element.scrollIntoView({ behavior: "smooth" });
    document.getElementById("nav-links").classList.remove("active");
}

/* =================================================== */
/* PUBLIC INTERFACE RENDER ENGINE                      */
/* =================================================== */
document.addEventListener("DOMContentLoaded", () => {
    renderAllPublicFeeds();
    initHeroSliderLoop();
});

function renderAllPublicFeeds() {
    const newsData = getNews();
    const annData = getAnn();
    const ageData = getAge();

    // 1. Render Kategori Pills
    const pillsContainer = document.getElementById("category-pills-container");
    if(pillsContainer) {
        let pillsHtml = `<span class="pill ${currentCategoryFilter === 'all' ? 'active' : ''}" onclick="filterCategory('all')">Semua Berita</span>`;
        CONFIG.CATEGORIES.slice(0, 5).forEach(cat => {
            pillsHtml += `<span class="pill ${currentCategoryFilter === cat ? 'active' : ''}" onclick="filterCategory('${cat}')">${cat}</span>`;
        });
        pillsContainer.innerHTML = pillsHtml;
    }

    // 2. Render Cards Berita Utama/Terkini
    const cardsContainer = document.getElementById("news-cards-container");
    if(cardsContainer) {
        let filtered = newsData;
        if(currentCategoryFilter !== "all") {
            filtered = newsData.filter(n => n.category === currentCategoryFilter);
        }

        if(filtered.length === 0) {
            cardsContainer.innerHTML = `<p style="grid-column: 1/-1; text-align:center; color:var(--text-muted); padding:40px 0;">Belum ada berita dalam kategori ini.</p>`;
        } else {
            cardsContainer.innerHTML = filtered.map(item => `
                <div class="news-card">
                    <div class="nc-image-wrap">
                        <img src="${item.image}" alt="${item.title}">
                        <span class="nc-badge">${item.category}</span>
                    </div>
                    <div class="nc-body">
                        <div>
                            <div class="nc-meta">
                                <span><i class="fas fa-calendar-alt"></i> ${formatDate(item.date)}</span>
                                <span><i class="fas fa-eye"></i> ${item.views}</span>
                            </div>
                            <h3 onclick="openArticleDetail('${item.id}')">${item.title}</h3>
                            <p class="nc-excerpt">${item.content}</p>
                        </div>
                        <span class="btn-read-more" onclick="openArticleDetail('${item.id}')">Baca Selengkapnya <i class="fas fa-arrow-right"></i></span>
                    </div>
                </div>
            `).join('');
        }
    }

    // 3. Render Sidebar Pengumuman Singkat
    const sideAnn = document.getElementById("sidebar-pengumuman");
    if(sideAnn) {
        const activeAnn = annData.filter(a => a.status === "Aktif").slice(0, 3);
        sideAnn.innerHTML = activeAnn.map(a => `
            <div class="quick-ann-card">
                <h4>${a.title}</h4>
                <p>${formatDate(a.date)}</p>
            </div>
        `).join('') || '<p>Tidak ada pengumuman.</p>';
    }

    // 4. Render Sidebar Agenda Sekolah
    const sideAge = document.getElementById("sidebar-agenda");
    if(sideAge) {
        sideAge.innerHTML = ageData.slice(0, 3).map(a => {
            const d = new Date(a.date);
            const dateNum = d.getDate() || "01";
            const monthStr = d.toLocaleString('id', { month: 'short' }) || "Jan";
            return `
                <div class="agenda-item">
                    <div class="agenda-date-box"><span>${dateNum}</span>${monthStr}</div>
                    <div class="agenda-info">
                        <h4>${a.title}</h4>
                    </div>
                </div>
            `;
        }).join('') || '<p>Agenda kosong.</p>';
    }

    // 5. Render Berita Populer Sidebar
    const sidePop = document.getElementById("sidebar-populer");
    if(sidePop) {
        const sortedPop = [...newsData].sort((a,b) => b.views - a.views).slice(0,3);
        sidePop.innerHTML = sortedPop.map(p => `
            <div class="pop-item" onclick="openArticleDetail('${p.id}')">
                <img src="${p.image}" alt="Popular">
                <div>
                    <h4>${p.title}</h4>
                    <small style="font-size:11px; color:var(--text-muted);"><i class="fas fa-eye"></i> ${p.views} klik</small>
                </div>
            </div>
        `).join('') || '<p>Belum tersedia.</p>';
    }

    // 6. Render Full Data di Section Bawah
    const fullAnnContainer = document.getElementById("full-announcement-container");
    if(fullAnnContainer) {
        fullAnnContainer.innerHTML = annData.map(a => `
            <div class="board-card">
                <span class="badge ${a.status === 'Aktif' ? 'red' : 'hidden'}" style="margin-bottom: 10px;">${a.status}</span>
                <h3>${a.title}</h3>
                <p style="margin-bottom:10px; font-size:11px; color:var(--text-muted);"><i class="fas fa-clock"></i> Dipublikasikan: ${formatDate(a.date)}</p>
                <p>${a.content}</p>
            </div>
        `).join('');
    }

    const galContainer = document.getElementById("gallery-container");
    if(galContainer) {
        galContainer.innerHTML = newsData.slice(0,6).map(item => `
            <div class="gallery-item" onclick="openLightbox('${item.image}')">
                <img src="${item.image}" alt="Gallery Images">
                <div class="gallery-overlay"><i class="fas fa-search-plus"></i></div>
            </div>
        `).join('');
    }
}

function filterCategory(cat) { currentCategoryFilter = cat; renderAllPublicFeeds(); }
function filterByMenu(cat) { 
    showSection('news-cards-container');
    filterCategory(cat); 
}

/* =================================================== */
/* LIVE REALTIME SEARCH CONTROLLER                     */
/* =================================================== */
function handleLiveSearch() {
    const query = document.getElementById("global-search").value.toLowerCase();
    const newsData = getNews();
    const cardsContainer = document.getElementById("news-cards-container");

    if(!query) {
        renderAllPublicFeeds();
        return;
    }

    const filtered = newsData.filter(n => n.title.toLowerCase().includes(query) || n.content.toLowerCase().includes(query));
    if(filtered.length === 0) {
        cardsContainer.innerHTML = `<p style="grid-column:1/-1; text-align:center; padding:40px 0; color:var(--text-muted);">Hasil pencarian tidak ditemukan.</p>`;
    } else {
        cardsContainer.innerHTML = filtered.map(item => `
            <div class="news-card">
                <div class="nc-image-wrap"><img src="${item.image}"></div>
                <div class="nc-body">
                    <h3 onclick="openArticleDetail('${item.id}')">${item.title}</h3>
                    <p class="nc-excerpt">${item.content}</p>
                </div>
            </div>
        `).join('');
    }
}

/* =================================================== */
/* DETAIL HALAMAN BERITA (ARTICLE READING MODE)        */
/* =================================================== */
function openArticleDetail(id) {
    const newsData = getNews();
    const article = newsData.find(n => n.id === id);
    if(!article) return;

    // Increment Views Counter Local
    article.views += 1;
    const updateIndex = newsData.findIndex(n => n.id === id);
    newsData[updateIndex] = article;
    localStorage.setItem("db_news", JSON.stringify(newsData));

    // Inject View Content
    document.getElementById("homepage-core-view").classList.add("hidden");
    document.getElementById("article-detail-view").classList.remove("hidden");

    document.getElementById("detail-breadcrumb-cat").innerText = article.category;
    document.getElementById("detail-breadcrumb-title").innerText = article.title.substring(0, 30) + "...";
    document.getElementById("detail-category").innerText = article.category;
    document.getElementById("detail-title").innerText = article.title;
    document.getElementById("detail-author").innerText = article.author;
    document.getElementById("detail-date").innerText = formatDate(article.date);
    document.getElementById("detail-views").innerText = article.views;
    document.getElementById("detail-image").src = article.image;
    document.getElementById("detail-content").innerHTML = article.content.split('\n').map(p => `<p style="margin-bottom: 20px;">${p}</p>`).join('');

    // Render Related News
    const related = newsData.filter(n => n.category === article.category && n.id !== article.id).slice(0, 4);
    const relContainer = document.getElementById("related-news-container");
    if(related.length === 0) {
        relContainer.innerHTML = `<p style="color:var(--text-muted); font-size:13px;">Tidak ada berita terkait dalam kategori yang sama.</p>`;
    } else {
        relContainer.innerHTML = related.map(r => `
            <div style="cursor:pointer;" onclick="openArticleDetail('${r.id}')">
                <img src="${r.image}" style="height:120px; object-fit:cover; border-radius:var(--radius-sm); margin-bottom:10px; width:100%;">
                <h4 style="font-size:13px; font-family:'Merriweather'; line-height:1.4;">${r.title}</h4>
            </div>
        `).join('');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function closeArticleDetail() {
    document.getElementById("homepage-core-view").classList.remove("hidden");
    document.getElementById("article-detail-view").classList.add("hidden");
    renderAllPublicFeeds();
}

/* =================================================== */
/* SISTEM AUTHENTIKASI CORE MANAGER                    */
/* =================================================== */
function handleLogin(e) {
    e.preventDefault();
    const role = document.getElementById("login-role").value;
    const pass = document.getElementById("login-password").value;

    if (pass === CONFIG.AUTH_CODE) {
        currentAdminRole = role;
        document.getElementById("login-form").reset();
        switchView("admin-dashboard");
    } else {
        alert("Kode akses sandi otoritas salah! Silakan coba lagi.");
    }
}

function handleLogout() {
    currentAdminRole = "";
    switchView("public");
}

/* =================================================== */
/* ADMIN WORKSPACE (CMS CENTRAL CONTROL)               */
/* =================================================== */
let currentAdminTab = "dashboard";
let analyticsChartInstance = null;

function initDashboardWorkspace() {
    document.getElementById("user-display-name").innerText = currentAdminRole;
    switchTab(currentAdminTab);
    renderDashboardStats();
}

function switchTab(tabId) {
    currentAdminTab = tabId;
    document.querySelectorAll(".sidebar-menu li").forEach(li => li.classList.remove("active"));
    document.querySelectorAll(".tab-content").forEach(content => content.classList.add("hidden"));

    // Set Active State Sidebar Menu
    const menuIndex = {"dashboard":0, "manage-news":1, "manage-announcements":2, "manage-agenda":3}[tabId];
    document.querySelectorAll(".sidebar-menu li")[menuIndex].classList.add("active");
    document.getElementById(`tab-${tabId}`).classList.remove("hidden");

    // Dynamic Title Workspace
    const titles = { "dashboard": "Ringkasan Eksekutif Portal", "manage-news": "Manajemen Data Berita", "manage-announcements": "Manajemen Pengumuman Sekolah", "manage-agenda": "Manajemen Penjadwalan Agenda" };
    document.getElementById("workspace-title").innerText = titles[tabId];

    if(tabId === "dashboard") renderCharts();
    if(tabId === "manage-news") renderNewsTable();
    if(tabId === "manage-announcements") renderAnnTable();
    if(tabId === "manage-agenda") renderAgendaTable();
}

function renderDashboardStats() {
    document.getElementById("dash-stat-news").innerText = getNews().length;
    document.getElementById("dash-stat-ann").innerText = getAnn().filter(a => a.status === "Aktif").length;
    document.getElementById("dash-stat-age").innerText = getAge().length;
}

// Chart.js Data Visualization
function renderCharts() {
    const ctx = document.getElementById('analyticsChart');
    if(!ctx) return;
    
    if(analyticsChartInstance) analyticsChartInstance.destroy();

    // Map counts by unique categories
    const categoriesMap = {};
    CONFIG.CATEGORIES.forEach(c => categoriesMap[c] = 0);
    getNews().forEach(n => { if(categoriesMap[n.category] !== undefined) categoriesMap[n.category]++; });

    analyticsChartInstance = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: Object.keys(categoriesMap),
            datasets: [{
                label: 'Jumlah Konten per Kategori',
                data: Object.values(categoriesMap),
                backgroundColor: '#D4AF37',
                borderColor: '#0A192F',
                borderWidth: 1
            }]
        },
        options: {
            responsive: true,
            scales: { y: { beginAtZero: true, ticks: { stepSize: 1 } } }
        }
    });
}

/* =================================================== */
/* CRUD SUBSYSTEM: DATA BERITA MANAGER                 */
/* =================================================== */
function renderNewsTable() {
    const rowsContainer = document.getElementById("table-news-body");
    rowsContainer.innerHTML = getNews().map(n => `
        <tr>
            <td><img src="${n.image}" class="t-img"></td>
            <td style="font-weight:600; font-size:13px;">${n.title}</td>
            <td><span class="badge red">${n.category}</span></td>
            <td>${n.author}</td>
            <td>${n.date}</td>
            <td>
                <button class="btn-table-action edit" onclick="openNewsModal('edit', '${n.id}')"><i class="fas fa-edit"></i></button>
                <button class="btn-table-action delete" onclick="deleteNews('${n.id}')"><i class="fas fa-trash-alt"></i></button>
            </td>
        </tr>
    `).join('');
}

function openNewsModal(mode, id = null) {
    const select = document.getElementById("news-cat-field");
    select.innerHTML = CONFIG.CATEGORIES.map(c => `<option value="${c}">${c}</option>`).join('');
    
    document.getElementById("news-form").reset();
    document.getElementById("news-id-field").value = "";

    if(mode === 'edit' && id) {
        const item = getNews().find(n => n.id === id);
        if(item) {
            document.getElementById("news-id-field").value = item.id;
            document.getElementById("news-title-field").value = item.title;
            document.getElementById("news-cat-field").value = item.category;
            document.getElementById("news-img-field").value = item.image;
            document.getElementById("news-content-field").value = item.content;
        }
    }
    openModal('news-modal');
}

function saveNewsData(e) {
    e.preventDefault();
    const id = document.getElementById("news-id-field").value;
    const title = document.getElementById("news-title-field").value;
    const category = document.getElementById("news-cat-field").value;
    const image = document.getElementById("news-img-field").value;
    const content = document.getElementById("news-content-field").value;
    
    let newsList = getNews();

    if(id) { // Mode Edit Update
        const idx = newsList.findIndex(n => n.id === id);
        newsList[idx] = { ...newsList[idx], title, category, image, content };
    } else { // Mode Input Entry Baru
        if(currentAdminRole === "Editor" && newsList.length >= 10) {
            alert("Batas kuota penulisan data editor tercapai.");
            return;
        }
        const newArticle = {
            id: "news_" + Date.now(),
            title, category, image, content,
            author: currentAdminRole,
            date: new Date().toISOString().split('T')[0],
            views: 0
        };
        newsList.unshift(newArticle);
    }
    setNews(newsList);
    closeModal('news-modal');
    renderNewsTable();
    renderDashboardStats();
}

function deleteNews(id) {
    if(confirm("Apakah Anda yakin ingin menghapus arsip berita ini secara permanen?")) {
        const remaining = getNews().filter(n => n.id !== id);
        setNews(remaining);
        renderNewsTable();
        renderDashboardStats();
    }
}

/* =================================================== */
/* CRUD SUBSYSTEM: PENGUMUMAN & AGENDA                 */
/* =================================================== */
function renderAnnTable() {
    document.getElementById("table-ann-body").innerHTML = getAnn().map(a => `
        <tr>
            <td style="font-weight:600;">${a.title}</td>
            <td>${a.date}</td>
            <td><span class="status-badge ${a.status === 'Aktif' ? 'active-bg' : 'disabled-bg'}">${a.status}</span></td>
            <td>
                <button class="btn-table-action edit" onclick="openAnnModal('${a.id}')"><i class="fas fa-edit"></i></button>
                <button class="btn-table-action delete" onclick="deleteAnn('${a.id}')"><i class="fas fa-trash-alt"></i></button>
            </td>
        </tr>
    `).join('');
}

function openAnnModal(id = null) {
    document.getElementById("ann-form").reset();
    document.getElementById("ann-id-field").value = "";
    if(id) {
        const a = getAnn().find(item => item.id === id);
        if(a) {
            document.getElementById("ann-id-field").value = a.id;
            document.getElementById("ann-title-field").value = a.title;
            document.getElementById("ann-status-field").value = a.status;
            document.getElementById("ann-content-field").value = a.content;
        }
    }
    openModal('ann-modal');
}

function saveAnnData(e) {
    e.preventDefault();
    const id = document.getElementById("ann-id-field").value;
    const title = document.getElementById("ann-title-field").value;
    const status = document.getElementById("ann-status-field").value;
    const content = document.getElementById("ann-content-field").value;
    let list = getAnn();

    if(id) {
        const idx = list.findIndex(item => item.id === id);
        list[idx] = { ...list[idx], title, status, content };
    } else {
        list.unshift({ id: "ann_" + Date.now(), title, status, content, date: new Date().toISOString().split('T')[0] });
    }
    setAnn(list); closeModal('ann-modal'); renderAnnTable(); renderDashboardStats();
}

function deleteAnn(id) {
    if(confirm("Hapus pengumuman?")) { setAnn(getAnn().filter(item => item.id !== id)); renderAnnTable(); renderDashboardStats(); }
}

function renderAgendaTable() {
    document.getElementById("table-agenda-body").innerHTML = getAge().map(a => `
        <tr>
            <td style="font-weight:600;">${a.title}</td>
            <td>${formatDate(a.date)}</td>
            <td>
                <button class="btn-table-action edit" onclick="openAgendaModal('${a.id}')"><i class="fas fa-edit"></i></button>
                <button class="btn-table-action delete" onclick="deleteAgenda('${a.id}')"><i class="fas fa-trash-alt"></i></button>
            </td>
        </tr>
    `).join('');
}

function openAgendaModal(id = null) {
    document.getElementById("agenda-form").reset();
    document.getElementById("agenda-id-field").value = "";
    if(id) {
        const a = getAge().find(item => item.id === id);
        if(a) { document.getElementById("agenda-id-field").value = a.id; document.getElementById("agenda-title-field").value = a.title; document.getElementById("agenda-date-field").value = a.date; }
    }
    openModal('agenda-modal');
}

function saveAgendaData(e) {
    e.preventDefault();
    const id = document.getElementById("agenda-id-field").value;
    const title = document.getElementById("agenda-title-field").value;
    const date = document.getElementById("agenda-date-field").value;
    let list = getAge();

    if(id) {
        const idx = list.findIndex(i => i.id === id); list[idx] = { id, title, date };
    } else {
        list.push({ id: "age_" + Date.now(), title, date });
    }
    setAge(list); closeModal('agenda-modal'); renderAgendaTable(); renderDashboardStats();
}

function deleteAgenda(id) {
    if(confirm("Hapus agenda?")) { setAge(getAge().filter(i => i.id !== id)); renderAgendaTable(); renderDashboardStats(); }
}

/* =================================================== */
/* GLOBAL UTILITIES: SYSTEM UI ANIMATIONS & LIGHTBOX  */
/* =================================================== */
function openModal(id) { document.getElementById(id).classList.add("active"); }
function closeModal(id) { document.getElementById(id).classList.remove("active"); }

function openLightbox(src) {
    const lb = document.getElementById("lightbox");
    document.getElementById("lightbox-img").src = src;
    lb.classList.add("active");
}
function closeLightbox() { document.getElementById("lightbox").classList.remove("active"); }

function toggleDarkMode() {
    document.body.classList.toggle("dark-theme");
    const isDark = document.body.classList.contains("dark-theme");
    document.getElementById("dark-mode-toggle").innerHTML = isDark ? `<i class="fas fa-sun"></i> Mode Terang` : `<i class="fas fa-moon"></i> Mode Gelap`;
}

function formatDate(dateStr) {
    if(!dateStr) return "-";
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateStr).toLocaleDateString('id-ID', options);
}

// Hero Automatic Slider Looping System
function initHeroSliderLoop() {
    let currentSlide = 0;
    const slider = document.getElementById("hero-slider");
    if(!slider) return;

    setInterval(() => {
        const newsData = getNews();
        if(newsData.length === 0) return;
        
        // Batasi slide maksimal mengambil 3 data terpopuler/terbaru
        const sliderItems = newsData.slice(0, 3);
        
        currentSlide = (currentSlide + 1) % sliderItems.length;
        const item = sliderItems[currentSlide];

        slider.innerHTML = `
            <div class="slide active">
                <img src="${item.image}" alt="Slider ${currentSlide}">
                <div class="slide-caption">
                    <span class="badge red">${item.category.toUpperCase()}</span>
                    <h2>${item.title}</h2>
                </div>
            </div>
        `;
    }, 6000); // Berganti slide otomatis secara dinamis setiap 6 detik
}