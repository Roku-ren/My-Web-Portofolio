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
   primary: true  → card pertama (garis tepi & judul hijau)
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
    // story: cerita saat di-scroll. shape: "book" | "app" | "chat" | "cloud" | "kanji"
    story: [
      { shape: "book", title: "Dulu dicatat di buku", text: "Setoran sekitar 10 santri dicatat manual, satu per satu." },
      { shape: "app",  title: "Sekarang lewat aplikasi", text: "Aplikasi web dengan Google Apps Script dan Google Sheets, berjalan di Vercel. Bonus waktu telepon dihitung otomatis dari dua kondisi kelulusan setoran." },
      { shape: "chat", title: "Kabarnya tinggal dikirim", text: "Aplikasi menyusun pesan broadcast WhatsApp yang siap kirim." },
    ],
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

/* ====================== Halaman ====================== */
const $ = (sel) => document.querySelector(sel);
const root = document.documentElement;
const external = 'target="_blank" rel="noopener"';

function render() {
  const jobType = { fulltime: 'Full-time', teaching: 'Block-Time', volunteer: 'Volunteer' };
  $('#jobs').innerHTML = experiences.map(e => `
    <li class="row">
      <p class="when">${e.period}</p>
      <div><h3>${e.title}</h3><p class="where">${e.org}, ${jobType[e.type]}</p><p>${e.desc}</p></div>
    </li>`).join('');

  $('#schools').innerHTML = educations.map(e => `
    <li class="row">
      <p class="when">${e.period}</p>
      <div><h3>${e.institution}</h3><p class="where">${e.location}</p><p>${e.description}</p><p class="where">${e.highlights.join(', ')}</p></div>
    </li>`).join('');

  $('#skillList').innerHTML = skills.map(c => `
    <div><h3>${c.title}</h3><ul>${c.items.map(i => `<li>${i}</li>`).join('')}</ul></div>`).join('');
  $('#learning').textContent = learning.join(', ').replace(/, ([^,]*)$/, ', dan $1');

  $('#certs').innerHTML = certificates.map(c => `
    <a class="cert" href="${c.pdf}" ${external}>
      <img src="${c.image}" alt="Sertifikat ${c.title}" loading="lazy" width="1200" height="848">
      <span><strong>${c.title}</strong>${c.issuer}, ${c.date}. Pemateri ${c.speaker}, ${c.duration.toLowerCase()}. ID ${c.credentialId}</span>
    </a>`).join('');

  const link = (p) => p.link ? `<a class="btn" href="${p.link}" ${external}>Buka proyek</a>` : '';
  $('#work').innerHTML = projects.map(p => p.story ? `
    <article class="story">
      ${p.story.map((s, i) => `
      <div class="step" data-shape="${s.shape}"><div class="step-text">
        ${i === 0 ? `<h3>${p.title}</h3>` : ''}
        <p class="big">${s.title}</p><p>${s.text}</p>
        ${i === p.story.length - 1 ? `<p class="where">Dibuat dengan ${p.tags.join(', ')}</p>${link(p)}` : ''}
      </div></div>`).join('')}
    </article>` : `
    <article class="plain" data-shape="field">
      <h3>${p.title}</h3><p>${p.desc}</p><p class="where">Dibuat dengan ${p.tags.join(', ')}</p>${link(p)}
    </article>`).join('');
  $('#year').textContent = new Date().getFullYear();
}

function initTheme() {
  const btn = $('#theme');
  const label = () => btn.setAttribute('aria-label', root.classList.contains('dark') ? 'Ganti ke tema terang' : 'Ganti ke tema gelap');
  btn.addEventListener('click', () => {
    const dark = root.classList.toggle('dark');
    try { localStorage.setItem('theme', dark ? 'dark' : 'light'); } catch {}
    label();
  });
  label();
}

function initMenu() {
  const btn = $('#menu'), nav = $('#links');
  const set = (open) => { root.classList.toggle('menu-open', open); btn.setAttribute('aria-expanded', open); btn.textContent = open ? 'Tutup' : 'Menu'; };
  btn.addEventListener('click', () => set(!root.classList.contains('menu-open')));
  nav.addEventListener('click', e => { if (e.target.closest('a')) set(false); });
  addEventListener('keydown', e => { if (e.key === 'Escape' && root.classList.contains('menu-open')) { set(false); btn.focus(); } });
}

/* teks besar terbuka saat masuk layar */
function initReveal() {
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -18% 0px' });
  document.querySelectorAll('section, .step').forEach(el => io.observe(el));
}

render(); initTheme(); initMenu(); initReveal();
Particles.start($('#particles')).catch(() => root.classList.add('no-gl'));
if (window.Lenis && !matchMedia('(prefers-reduced-motion: reduce)').matches && matchMedia('(pointer: fine)').matches)
  new Lenis({ autoRaf: true, lerp: .11, anchors: true });
