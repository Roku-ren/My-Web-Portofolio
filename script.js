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
    title: "Learning Path IT Support",
    issuer: "LINUXENIC Corp.",
    date: "18 November 2026",
    credentialId: "LNX/ITSUPP/2026/0043",
    image: "certificates/linuxenic-it-support-2026.jpg",
    pdf: "certificates/linuxenic-it-support-2026.png",
  },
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
  {
    title: "Introduction to Figma",
    issuer: "MySkill",
    date: "16 Januari 2025",
    credentialId: "MS-16/1/2025-FARr2NGHfO8fr7QKNte9",
    duration: "1 Jam",
    image: "certificates/myskill-figma-2025.jpg",
    pdf: "certificates/myskill-figma-2025.pdf",
  },
  {
    title: "Spesialisasi Artificial Intelligence",
    issuer: "MySkill",
    date: "7 Oktober 2024",
    credentialId: "MS-7/10/2024-XJAypKrEL3VoqVYBnX0i",
    duration: "7 Kursus, 7 Jam",
    image: "certificates/myskill-ai-2024.jpg",
    pdf: "certificates/myskill-ai-2024.pdf",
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
   Proyek pertama tampil besar, sisanya jadi kartu (paling rapi: 3 kartu).
   type:  "professional" | "personal" | "learning"
   image: gambar di folder projects/. Ganti dengan screenshot asli kapan saja.
   link:  opsional, URL demo / repo
   story: opsional, cerita partikel saat di-scroll. shape: "book" | "app" | "chat" | "cloud" | "kanji"
────────────────── */
const projects = [
  {
    title: "Santri Progress & Bonus Tracker",
    type: "professional",
    desc: "Menggantikan pencatatan setoran di buku untuk sekitar 10 santri. Bonus waktu telepon dihitung otomatis dari dua kondisi kelulusan, lalu pesan broadcast WhatsApp siap dikirim.",
    tags: ["Google Apps Script", "Google Sheets", "Vercel"],
    image: "projects/santri-tracker.svg",
    story: [
      { shape: "book", title: "Dulu dicatat di buku", text: "Setoran sekitar 10 santri dicatat manual, satu per satu." },
      { shape: "app",  title: "Sekarang lewat aplikasi", text: "Bonus waktu telepon dihitung otomatis dari dua kondisi kelulusan setoran." },
      { shape: "chat", title: "Kabarnya tinggal dikirim", text: "Aplikasi menyusun pesan broadcast WhatsApp yang siap kirim." },
    ],
  },
  {
    title: "Catatan TryHackMe",
    type: "learning",
    desc: "Catatan belajar Linux, jaringan, dan blue team. Sedang disusun.",
    tags: ["Linux", "Networking"],
    image: "projects/tryhackme.svg",
  },
  {
    title: "Macroeconomics Desk",
    type: "personal",
    desc: "Dasbor data makroekonomi untuk emas. Hanya analisis, tanpa transaksi.",
    tags: ["Next.js", "FastAPI", "PostgreSQL"],
    image: "projects/macroeconomics-desk.svg",
  },
  {
    title: "Clio",
    type: "personal",
    desc: "Jurnal trading pribadi yang bisa dipasang di HP seperti aplikasi.",
    tags: ["Google Apps Script", "Vercel"],
    image: "projects/clio.svg",
  },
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

  const item = (left, note, right) => `<li class="row"><p class="when">${left}${note ? `<br>${note}` : ''}</p><ul class="names">${right.map(i => `<li>${i}</li>`).join('')}</ul></li>`;
  $('#skillList').innerHTML = skills.map(c => item(c.title, c.subtitle, c.items)).join('') + item('Sedang didalami', 'Lewat TryHackMe', learning);

  $('#certs').innerHTML = certificates.map(c => `
    <li><a class="cert" href="${c.pdf}" ${external}>
      <img src="${c.image}" alt="" loading="lazy">
      <strong>${c.title}</strong>
      <span>${c.issuer}</span><span>${c.date}</span>
    </a></li>`).join('');

  const kind = { professional: 'Proyek profesional', personal: 'Proyek pribadi', learning: 'Belajar mandiri' };
  const [main, ...others] = projects;
  $('#feature').innerHTML = `
    <div class="feature-text">
      <span class="no">01</span>
      <h3>${main.title}</h3>
      <p>${main.desc}</p>
      <p class="meta">${main.tags.join(', ')}</p>
      ${main.link ? `<a class="btn" href="${main.link}" ${external}>Buka proyek</a>` : ''}
    </div>
    <div class="feature-art"><img src="${main.image}" alt="Ilustrasi tampilan ${main.title}"></div>`;
  $('#cards').innerHTML = others.map((p, i) => {
    const body = `<span class="shot"><img src="${p.image}" alt="" loading="lazy" width="640" height="480"></span>
      <span class="no">${String(i + 2).padStart(2, '0')}</span>
      <span class="card-text"><strong>${p.title}</strong><span>${kind[p.type]}</span><span class="about-card">${p.desc}</span><span>${p.tags.join(', ')}</span></span>`;
    return `<li>${p.link ? `<a class="card" href="${p.link}" ${external}>${body}</a>` : `<div class="card">${body}</div>`}</li>`;
  }).join('');
  // panggung cerita: teks diam di tengah bawah dan berganti, partikel berubah di atasnya
  $('#stories').innerHTML = projects.filter(p => p.story).map(p => `
    <div class="story">
      <div class="stage">${p.story.map(s => `<div class="scene"><p class="big">${s.title}</p><p>${s.text}</p></div>`).join('')}</div>
      ${p.story.map(s => `<div class="step" data-shape="${s.shape}"></div>`).join('')}
    </div>`).join('');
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

/* judul terbuka saat masuk layar; adegan cerita berganti saat penandanya melewati tengah layar */
function initReveal() {
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -12% 0px' });
  document.querySelectorAll('.block').forEach(el => io.observe(el));
  document.querySelectorAll('.story').forEach(story => {
    const scenes = story.querySelectorAll('.scene'), steps = [...story.querySelectorAll('.step')];
    const mid = new IntersectionObserver(es => es.forEach(e => scenes[steps.indexOf(e.target)].classList.toggle('on', e.isIntersecting)), { rootMargin: '-50% 0px -50% 0px' });
    steps.forEach(el => mid.observe(el));
  });
}

render(); initTheme(); initMenu(); initReveal();
Particles.start($('#particles')).catch(() => root.classList.add('no-gl'));
if (window.Lenis && !matchMedia('(prefers-reduced-motion: reduce)').matches && matchMedia('(pointer: fine)').matches)
  new Lenis({ autoRaf: true, lerp: .11, anchors: true });
