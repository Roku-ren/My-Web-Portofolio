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
────────────────── */
const projects = [
  {
    title: "Santri Progress & Bonus Tracker",
    type: "professional",
    desc: "Menggantikan pencatatan setoran di buku untuk sekitar 10 santri. Bonus waktu telepon dihitung otomatis dari dua kondisi kelulusan, lalu pesan broadcast WhatsApp siap dikirim.",
    tags: ["Google Apps Script", "Google Sheets", "Vercel"],
    image: "projects/santri-tracker.svg",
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
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const external = 'target="_blank" rel="noopener"';

function render() {
  $('#stats').innerHTML = [[experiences.length, 'Posisi'], [projects.length, 'Proyek'], [certificates.length, 'Sertifikat']]
    .map(([n, t]) => `<div><dt>${t}</dt><dd>${n}</dd></div>`).join('');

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
    <div class="feature-art"><img src="${main.image}" alt="Ilustrasi tampilan ${main.title}" width="380" height="700"></div>`;
  $('#cards').innerHTML = others.map((p, i) => {
    const body = `<span class="shot"><img src="${p.image}" alt="" loading="lazy" width="640" height="480"></span>
      <span class="no">${String(i + 2).padStart(2, '0')}</span>
      <span class="card-text"><strong>${p.title}</strong><span>${kind[p.type]}</span><span class="about-card">${p.desc}</span><span>${p.tags.join(', ')}</span></span>`;
    return `<li>${p.link ? `<a class="card" href="${p.link}" ${external}>${body}</a>` : `<div class="card">${body}</div>`}</li>`;
  }).join('');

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

  $('#skillList').innerHTML = [...skills, { title: 'Sedang Didalami', subtitle: 'Lewat TryHackMe', items: learning }].map(c => `
    <li><h3>${c.title}</h3><p class="where">${c.subtitle}</p><ul>${c.items.map(i => `<li>${i}</li>`).join('')}</ul></li>`).join('');

  $('#certs').innerHTML = certificates.map(c => `
    <li><a class="cert" href="${c.pdf}" ${external}>
      <img src="${c.image}" alt="" loading="lazy" width="400" height="300">
      <strong>${c.title}</strong><span>${c.issuer}</span><span>${c.date}</span>
    </a></li>`).join('');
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
  const scrolled = () => root.classList.toggle('scrolled', scrollY > innerHeight * .12);
  addEventListener('scroll', scrolled, { passive: true }); scrolled();
}

function initReveal() {
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -15% 0px' });
  document.querySelectorAll('.block, .feature').forEach(el => io.observe(el));
}

/* ====================== Latar hidup: percikan bara ======================
   Bara naik dari bawah layar dan menyingkir dari kursor. Loop yang sama
   menggeser huruf raksasa dan foto berlawanan arah supaya terasa berlapis. */
function initEmbers() {
  const cv = $('#embers'), g = cv.getContext('2d'), hero = $('.hero');
  if (!g || reduced) return;
  const rnd = (a, b) => a + Math.random() * (b - a);
  const mouse = { x: -999, y: -999, nx: 0 };
  let W = 0, H = 0, list = [], last = 0, raf = 0, time = 0, mx = 0;
  const spawn = (e = {}, y = H + 20) => Object.assign(e, { x: rnd(0, W), y, vy: rnd(22, 80), vx: 0, r: rnd(.7, 2.3), ph: rnd(0, 6.3), life: rnd(.45, 1), hue: rnd(-4, 16) });
  const resize = () => {
    const d = Math.min(devicePixelRatio || 1, 1.5);
    W = root.clientWidth; H = cv.clientHeight; cv.width = W * d; cv.height = H * d; g.setTransform(d, 0, 0, d, 0, 0);
    list = Array.from({ length: Math.round(Math.min(90, W / 15)) }, () => spawn({}, rnd(0, H)));
  };
  const frame = (now) => {
    const dt = Math.min(Math.max(now - last, 0) / 1000, .05); last = now; time += dt;
    const dark = root.classList.contains('dark');
    g.clearRect(0, 0, W, H); g.lineCap = 'round';
    for (const e of list) {
      const dx = e.x - mouse.x, dy = e.y - mouse.y, d2 = dx * dx + dy * dy;
      if (d2 < 22000) e.vx += Math.sign(dx || 1) * (1 - d2 / 22000) * 520 * dt;
      e.vx *= 1 - 2.2 * dt;
      const sx = e.vx + Math.sin(time * 1.3 + e.ph) * 16;
      e.x += sx * dt; e.y -= e.vy * dt;
      const up = e.y / H, a = Math.max(0, up - (1 - e.life)) / e.life * (.65 + .35 * Math.sin(time * 7 + e.ph));
      if (e.y < -10 || up < 1 - e.life) { spawn(e); continue; }
      g.strokeStyle = `hsl(${e.hue} ${dark ? '92% 58%' : '80% 44%'} / ${a * (dark ? .95 : .55)})`; g.lineWidth = e.r;
      g.beginPath(); g.moveTo(e.x, e.y); g.lineTo(e.x - sx * .05, e.y + e.vy * .09); g.stroke();
    }
    if (scrollY < H) {
      mx += (mouse.nx - mx) * (1 - Math.exp(-dt * 4));
      hero.style.setProperty('--mx', mx.toFixed(3)); hero.style.setProperty('--sy', (scrollY / H).toFixed(3));
    }
    raf = requestAnimationFrame(frame);
  };
  const run = () => { cancelAnimationFrame(raf); last = performance.now(); raf = requestAnimationFrame(frame); };
  resize(); addEventListener('resize', resize);
  if (matchMedia('(pointer: fine)').matches) addEventListener('pointermove', e => { mouse.x = e.clientX; mouse.y = e.clientY; mouse.nx = e.clientX / W * 2 - 1; }, { passive: true });
  document.addEventListener('visibilitychange', () => document.hidden ? cancelAnimationFrame(raf) : run());
  run();
}

render(); initTheme(); initMenu(); initReveal(); initEmbers();
if (window.Lenis && !reduced && matchMedia('(pointer: fine)').matches) new Lenis({ autoRaf: true, lerp: .11, anchors: true });
