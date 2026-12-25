/* ====================== Data ====================== */
/* ───────────────────────────────────────────────────
   PANDUAN EDIT:
   Setiap section punya array data sendiri.
   Tambah item = tambah objek {} ke dalam array.
   Hapus item  = hapus objek {} yang sesuai.
   Edit item   = ubah value string di dalam {}.
─────────────────────────────────────────────────── */

/* ──────────────────
   SKILLS
   primary: true  → card pertama (warna berbeda + badge "Primary")
   items: []      → daftar skill dalam card itu
────────────────── */
const skills = [
  {
    title: "Terbukti Lewat Proyek", subtitle: "Keahlian Utama", primary: true,
    items: [
      "Google Apps Script",
      "Google Sheets sebagai Database",
    ],
  },
  {
    title: "Hands-on Practice", subtitle: "Dari Cyber Defense Bootcamp",
    items: [
      "Linux CLI (dasar)",
      "Wireshark & Packet Analysis (dasar)",
    ],
  },
];

/* ──────────────────
   PENGALAMAN KERJA
   type: "fulltime" | "teaching" | "volunteer"
   Tambah pengalaman baru → tambah objek {} baru di sini
────────────────── */
const experiences = [
  {
    title: "Musyrif Asrama",
    org: "Pesantren – Sukabumi, Jawa Barat",
    period: "Juli 2024 – Sekarang",
    desc: "Membimbing dan mengawasi kehidupan harian santri di asrama, memastikan kedisiplinan dan pembentukan akhlak secara konsisten. Menangani kebutuhan santri secara langsung termasuk pembinaan personal bagi yang membutuhkan perhatian khusus.",
    type: "fulltime",
  },
  {
    title: "Pengampu Halaqah Matan",
    org: "Pesantren – Sukabumi, Jawa Barat",
    period: "Januari 2025 – Juni 2025",
    desc: "Mengelola dan memantau jalannya program Halaqah Matan (fiqih, aqidah, dan Siroh) secara terstruktur dan konsisten selama 6 bulan.",
    type: "fulltime",
  },
  {
    title: "Pengawas Halaqah Al-Qur'an",
    org: "Pesantren – Sukabumi, Jawa Barat",
    period: "Juli 2024 – Sekarang",
    desc: "Mengelola dan memantau program Halaqah Al-Qur'an, mencatat progres tilawah dan hafalan setiap peserta, serta memberikan koreksi tajwid dan bimbingan langsung kepada santri.",
    type: "teaching",
  },

  /* ── CONTOH TAMBAH PENGALAMAN BARU (hapus komentar ini jika mau dipakai):
  {
    title: "Nama Posisi Kamu",
    org: "Nama Perusahaan / Institusi",
    period: "Bulan Tahun – Bulan Tahun",
    desc: "Deskripsi singkat pekerjaan atau kontribusi kamu.",
    type: "fulltime",   // ganti: fulltime / teaching / volunteer
  },
  ── */
];

/* ──────────────────
   PENDIDIKAN
   icon: nama icon dari lucide (https://lucide.dev/icons/)
   highlights: [] → tag-tag kecil yang muncul di bawah deskripsi
────────────────── */
const educations = [
  {
    institution: "Markaz Mulazamah Yassalam",
    location: "Sukabumi, Indonesia",
    period: "Lulus 2024",
    description: "Program Mulazamah intensif dengan fokus pada pendalaman ilmu-ilmu keislaman secara komprehensif.",
    highlights: ["Ilmu Waris (Faraidh)", "Tajwid & Tahsin Al-Qur'an", "Aqidah", "Metode Pengajaran Mulazamah"],
    icon: "graduation-cap",
  },
  {
    institution: "Paket C – Program Kesetaraan Nasional",
    location: "Bekasi, Indonesia",
    period: "Lulus 2022",
    description: "Menyelesaikan pendidikan setara SMA melalui program kesetaraan nasional.",
    highlights: ["Setara SMA", "Program Nasional"],
    icon: "book-open",
  },

  /* ── CONTOH TAMBAH PENDIDIKAN BARU:
  {
    institution: "Nama Institusi",
    location: "Kota, Negara",
    period: "Tahun Masuk – Tahun Lulus",
    description: "Deskripsi singkat program atau hal yang dipelajari.",
    highlights: ["Tag 1", "Tag 2", "Tag 3"],
    icon: "school",   // cari nama icon di https://lucide.dev/icons/
  },
  ── */
];

/* ──────────────────
   SERTIFIKAT
   image: path ke file gambar sertifikat (relatif dari folder website)
   pdf:   path ke file PDF sertifikat
   Tambah sertifikat baru → tambah objek {} baru di sini
────────────────── */
const certificates = [
  {
    title: "Webinar Series #114 - Cyber Security",
    issuer: "Dunia Coding",
    date: "08 Januari 2026",
    credentialId: "E-WS114-0013",
    speaker: "Edwin Kusumo",
    duration: "2 Jam Pembelajaran",
    image: "certificate-dunia-coding.jpg",
    pdf: "Certificate Dunia Coding.pdf",
  },

  /* ── CONTOH TAMBAH SERTIFIKAT BARU:
  {
    title: "Nama Sertifikat",
    issuer: "Nama Penyelenggara",
    date: "DD Bulan YYYY",
    credentialId: "KODE-ID-SERTIFIKAT",
    speaker: "Nama Pemateri",
    duration: "X Jam Pembelajaran",
    image: "assets/certificates/nama-file-gambar.jpg",   // upload dulu gambarnya
    pdf: "assets/certificates/nama-file.pdf",             // upload dulu PDF-nya
  },
  ── */
];

/* ──────────────────
   SEDANG DIDALAMI (chip di lantai "Struktur")
────────────────── */
const learning = ["IAM", "Linux CLI", "Networking"];

/* ──────────────────
   PROYEK
   icon: nama icon lucide (https://lucide.dev/icons/)
   type: "learning" | "professional"
   tags: [] → teknologi yang dipakai
────────────────── */
const projects = [
 {
    title: "Santri Progress & Bonus Tracker",
    icon: "book-check",
    type: "professional",
    desc: "Aplikasi web (HTML/CSS/JS + Google Apps Script + Google Sheets), deploy di Vercel. Menggantikan pencatatan manual berbasis buku untuk ~10 santri — otomatis menghitung bonus waktu telepon dari dua kondisi kelulusan setoran, dan menghasilkan pesan broadcast WhatsApp siap kirim.",
    tags: ["Google Apps Script", "Google Sheets", "Vercel"],
    // link: "https://...",     // opsional: URL demo / repo, muncul sebagai tombol
  },

  /* ── CONTOH TAMBAH PROYEK BARU:
  {
    title: "Nama Proyekmu",
    icon: "code-2",              // icon dari https://lucide.dev/icons/
    type: "learning",            // atau: "professional"
    desc: "Deskripsi 2-3 kalimat tentang proyeknya, apa yang dikerjakan, dan hasilnya.",
    tags: ["Tool 1", "Tool 2", "Tool 3"],
    link: "https://github.com/...",  // opsional
  },
  ── */
];

/* ====================== Render helpers ====================== */
const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => [...document.querySelectorAll(sel)];
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function renderSkills() {
  $("#skillsGrid").innerHTML = skills.map((c, i) => `
    <div class="skill-card ${c.primary ? 'primary' : ''}">
      ${c.primary ? '<span class="skill-badge">Primary</span>' : ''}
      <span class="skill-num">0${i+1}</span>
      <div class="skill-sub">${c.subtitle}</div>
      <h3 class="skill-title">${c.title}</h3>
      <ul class="skill-list">
        ${c.items.map(s => `<li>${s}</li>`).join('')}
      </ul>
    </div>`).join('');
}

function renderTimeline() {
  const labels = { fulltime: 'Full-time', teaching: 'Block-Time', volunteer: 'Volunteer' };
  $("#timeline").innerHTML = experiences.map(e => `
    <div class="timeline-item">
      <div class="timeline-card">
        <div class="timeline-head">
          <div class="timeline-head-left">
            <span class="timeline-icon"><i data-lucide="briefcase"></i></span>
            <div>
              <h4 class="timeline-title">${e.title}</h4>
              <p class="timeline-org">${e.org}</p>
            </div>
          </div>
          <span class="badge ${e.type}">${labels[e.type]}</span>
        </div>
        <div class="timeline-meta"><i data-lucide="calendar"></i> ${e.period}</div>
        <p class="timeline-desc">${e.desc}</p>
      </div>
    </div>`).join('');
}

function renderEducation() {
  $("#eduGrid").innerHTML = educations.map(e => `
    <article class="card edu-card">
      <span class="card-icon"><i data-lucide="${e.icon}"></i></span>
      <h4 class="card-title">${e.institution}</h4>
      <div class="card-meta">
        <span><i data-lucide="calendar"></i> ${e.period}</span>
        <span><i data-lucide="map-pin"></i> ${e.location}</span>
      </div>
      <p class="card-desc">${e.description}</p>
      <div class="card-tags">${e.highlights.map(h => `<span>${h}</span>`).join('')}</div>
    </article>`).join('');
}

function renderCertificates() {
  $("#certGrid").innerHTML = certificates.map(c => `
    <article class="card cert-card">
      <div class="cert-img-wrap">
        <img src="${c.image}" alt="Sertifikat ${c.title}" loading="lazy" />
      </div>
      <div class="cert-body">
        <span class="card-icon"><i data-lucide="award"></i></span>
        <h4 class="card-title">${c.title}</h4>
        <p>Diselenggarakan oleh <strong>${c.issuer}</strong></p>
        <p>Pemateri: <strong>${c.speaker}</strong></p>
        <div class="card-meta">
          <span><i data-lucide="calendar"></i> ${c.date}</span>
          <span>• ${c.duration}</span>
        </div>
        <p class="cert-cred">Credential ID: ${c.credentialId}</p>
        <a class="cert-link" href="${c.pdf}" target="_blank" rel="noopener">
          <i data-lucide="external-link"></i> Lihat Sertifikat
        </a>
      </div>
    </article>`).join('');
}

function renderLearning() {
  $("#learningChips").innerHTML = learning.map(t => `<li>${t}</li>`).join('');
}

function renderProjects() {
  $("#projectGrid").innerHTML = projects.map(p => `
    <article class="card project-card">
      <span class="card-icon"><i data-lucide="${p.icon}"></i></span>
      <span class="project-type">${p.type === 'learning' ? 'Belajar Mandiri' : 'Profesional'}</span>
      <h4 class="card-title">${p.title}</h4>
      <p class="card-desc">${p.desc}</p>
      <div class="card-tags">${p.tags.map(t => `<span>${t}</span>`).join('')}</div>
      ${p.link ? `<a class="cert-link" href="${p.link}" target="_blank" rel="noopener"><i data-lucide="external-link"></i> Lihat Proyek</a>` : ''}
    </article>`).join('');
}

function renderStats() {
  $("#statExp").textContent = experiences.length;
  $("#statCert").textContent = certificates.length;
  $("#statProj").textContent = projects.length;
}

/* ====================== Theme ====================== */
function initTheme() {
  const root = document.documentElement;
  const saved = localStorage.getItem('theme');
  if (saved==='dark' || (!saved && window.matchMedia('(prefers-color-scheme:dark)').matches)) root.classList.add('dark');
  $("#themeToggle").addEventListener('click', () => {
    root.classList.add('switching');
    root.classList.toggle('dark');
    localStorage.setItem('theme', root.classList.contains('dark') ? 'dark' : 'light');
    updateThemeIcon();
    setTimeout(() => root.classList.remove('switching'), 500);
  });
  updateThemeIcon();
}
function updateThemeIcon() {
  const btn = $("#themeToggle");
  const isDark = document.documentElement.classList.contains('dark');
  btn.innerHTML = `<i data-lucide="${isDark ? 'sun' : 'moon'}"></i>`;
  btn.setAttribute('aria-label', isDark ? 'Ganti ke tema terang' : 'Ganti ke tema gelap');
  if (window.lucide) lucide.createIcons();
}

/* ====================== Nav ====================== */
function initNav() {
  const nav = $("#nav");
  const onScroll = () => nav.classList.toggle('scrolled', window.scrollY > 80);
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();
  const btn = $("#menuToggle"), mobile = $("#navMobile");
  const setOpen = (open) => { mobile.classList.toggle('open', open); btn.setAttribute('aria-expanded', open); };
  btn.addEventListener('click', () => setOpen(!mobile.classList.contains('open')));
  mobile.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setOpen(false)));
}

/* ====================== Rail: lantai aktif ====================== */
/* Tidak bergantung pada GSAP: cukup IntersectionObserver. */
function initRail() {
  const links = $$('#rail a[data-target]');
  const floors = links.map(a => document.getElementById(a.dataset.target));
  const paint = (idx) => links.forEach((a, i) => {
    a.classList.toggle('active', i === idx);
    a.classList.toggle('done', i < idx);
    if (i === idx) a.setAttribute('aria-current', 'location'); else a.removeAttribute('aria-current');
  });
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) paint(floors.indexOf(e.target)); });
  }, { rootMargin: '-45% 0px -50% 0px' });
  floors.forEach(f => f && io.observe(f));
  // di atas lantai pertama (hero): semua kosong
  new IntersectionObserver(([e]) => { if (e.isIntersecting) paint(-1); }, { rootMargin: '-45% 0px -50% 0px' })
    .observe($('#hero'));
}

/* ====================== Scrollytelling ====================== */
/* Pecah teks jadi kata-kata (menjaga tag <em> di dalamnya) untuk animasi judul. */
function splitWords(el) {
  if (el.dataset.split) return;
  el.dataset.split = '1';
  const walk = (node) => [...node.childNodes].forEach(n => {
    if (n.nodeType === 3) {
      const frag = document.createDocumentFragment();
      n.textContent.split(/(\s+)/).forEach(part => {
        if (!part) return;
        if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(part)); return; }
        const w = document.createElement('span'); w.className = 'w';
        const i = document.createElement('span'); i.className = 'wi'; i.textContent = part;
        w.appendChild(i); frag.appendChild(w);
      });
      n.replaceWith(frag);
    } else if (n.nodeType === 1) walk(n);
  });
  walk(el);
}

function initScrollStory() {
  // Tanpa GSAP / dengan "kurangi gerak": konten statis, sudah terbaca penuh.
  if (!window.gsap || !window.ScrollTrigger || reducedMotion) return;
  gsap.registerPlugin(ScrollTrigger);

  const mm = gsap.matchMedia();
  mm.add({ full: '(min-width: 900px)', lite: '(max-width: 899px)' }, (ctx) => {
    const { full } = ctx.conditions;
    const once = (trigger, start = 'top 88%') => ({ trigger, start, once: true });

    /* — TANAH: intro hero — */
    $$('.hero-desc').forEach(splitWords);
    const intro = gsap.timeline({ defaults: { ease: 'power3.out' } });
    intro
      .from('.hero-status',   { y: 16, opacity: 0, duration: .6 })
      .from('.hero-greeting', { y: 16, opacity: 0, duration: .5 }, '-=.35')
      .from('.hero-name',     { y: 40, opacity: 0, duration: .8 }, '-=.35')
      .from('.hero-role',     { y: 16, opacity: 0, duration: .5 }, '-=.45')
      .from('.hero-desc .wi', { yPercent: 110, duration: .6, stagger: .025 }, '-=.3')
      .from('.hero-actions > *, .ledger li', { y: 16, opacity: 0, duration: .5, stagger: .07 }, '-=.3')
      .from('.hero-photo-wrap', { scale: .92, opacity: 0, duration: .9 }, .2)
      .from('.scroll-cue', { opacity: 0, duration: .6 }, '-=.3');

    /* — garis tanah + tiang pancang digambar saat hero ditinggalkan — */
    const ground = gsap.timeline({
      defaults: { ease: 'none' },
      scrollTrigger: full
        ? { trigger: '.hero', start: 'top top', end: 'bottom 60%', scrub: .6 }
        : { trigger: '.ground', start: 'top 100%', once: true }
    });
    ground
      .from('.ground-line', { scaleX: 0, duration: 1 })
      .from('.piles i', { scaleY: 0, stagger: .06, duration: .6 }, .25);
    // hero: foto bergeser pelan ke atas saat di-scroll (layar penuh saja)
    if (full) gsap.to('.hero-photo-wrap', {
      yPercent: -10, ease: 'none',
      scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true }
    });

    /* — tiap lantai: balok melebar + judul muncul per kata — */
    $$('.floor').forEach(floor => {
      const beam = floor.querySelector('.beam');
      gsap.from(beam, {
        scaleX: 0, ease: 'none',
        scrollTrigger: full
          ? { trigger: floor, start: 'top 92%', end: 'top 55%', scrub: true }
          : once(floor, 'top 92%')
      });
      const title = floor.querySelector('.sec-title, .contact-title');
      if (title) {
        splitWords(title);
        gsap.from(title.querySelectorAll('.wi'), {
          yPercent: 110, duration: .7, ease: 'power3.out', stagger: .05,
          scrollTrigger: once(title, 'top 85%')
        });
      }
      const label = floor.querySelector('.sec-label');
      if (label) gsap.from(label, { y: 12, opacity: 0, duration: .5, scrollTrigger: once(label, 'top 90%') });
      const no = floor.querySelector('.floor-no');
      if (no && full) gsap.from(no, { y: 60, opacity: 0, ease: 'none',
        scrollTrigger: { trigger: floor, start: 'top 80%', end: 'top 30%', scrub: true } });
    });

    /* — Pondasi: garis timeline memanjang mengikuti scroll — */
    gsap.from('.timeline-line', {
      scaleY: 0, ease: 'none',
      scrollTrigger: full
        ? { trigger: '.timeline-wrap', start: 'top 75%', end: 'bottom 70%', scrub: true }
        : once('.timeline-wrap', 'top 80%')
    });

    /* — elemen biasa: naik perlahan saat masuk layar — */
    const rise = (sel, perRow = 1) => $$(sel).forEach((el, i) =>
      gsap.from(el, { y: full ? 36 : 20, opacity: 0, duration: .8, ease: 'power3.out',
        delay: (i % perRow) * .1, scrollTrigger: once(el) }));
    rise('.prose > *');
    rise('.timeline-item');
    rise('.edu-card', 2);
    rise('.struktur-text > *');
    rise('.cert-card');
    rise('.sec-desc');
    rise('.contact-lead');
    gsap.from('.contact-buttons > *', {
      y: 20, opacity: 0, duration: .6, stagger: .08, ease: 'power3.out',
      scrollTrigger: once('.contact-buttons', 'top 92%')
    });

    /* — Keahlian: kartu "dipasang" satu per satu — */
    gsap.from('.skill-card', {
      y: full ? 70 : 24, opacity: 0, stagger: .18, ease: full ? 'none' : 'power3.out', duration: full ? 1 : .7,
      scrollTrigger: full
        ? { trigger: '.skills-grid', start: 'top 90%', end: 'top 50%', scrub: .6 }
        : once('.skills-grid', 'top 88%')
    });

    /* — Proyek: panel dipaku sebentar, kartu & tag muncul berurutan (layar penuh) — */
    // dipaku hanya bila ada >1 proyek; satu proyek cukup muncul biasa (tanpa jeda scroll yang sia-sia)
    const cards = $$('.project-card');
    if (full && cards.length > 1) {
      const tl = gsap.timeline({
        defaults: { ease: 'power2.out' },
        scrollTrigger: { trigger: '.pin', start: 'top 14%', end: '+=70%', pin: true, scrub: .6, anticipatePin: 1 }
      });
      tl.from(cards.slice(1), { y: 80, opacity: 0, stagger: .5, duration: 1 })
        .from('.project-card .card-tags span', { y: 10, opacity: 0, stagger: .15, duration: .5 }, '>-.4')
        .to({}, { duration: .4 }); // jeda singkat sebelum lanjut scroll
    } else {
      rise('.project-card', 3);
    }

    /* — Atap: lambang 蓮 membesar perlahan — */
    gsap.from('.roof-mark', {
      scale: .7, opacity: 0, ease: 'none',
      scrollTrigger: { trigger: '.contact-floor', start: 'top 80%', end: 'center center', scrub: true }
    });
  });

  // posisi pin/trigger bergantung pada tinggi gambar & font
  window.addEventListener('load', () => ScrollTrigger.refresh());
}

/* ====================== Init ====================== */
document.addEventListener('DOMContentLoaded', () => {
  $("#year").textContent = new Date().getFullYear();
  renderSkills(); renderTimeline(); renderEducation(); renderCertificates();
  renderLearning(); renderProjects(); renderStats();
  initTheme(); initNav(); initRail();
  if (window.lucide) lucide.createIcons();
  initScrollStory();
});
