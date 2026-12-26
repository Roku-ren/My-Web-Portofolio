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
   primary: true  → card pertama (garis tepi & judul biru)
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
    demo: true,   // tampilkan demo yang bisa dicoba (lihat initDemo), bukan gambar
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

/* proyek yang memakai suatu keahlian, dicocokkan lewat tags */
const usedIn = (skill) => projects.map((p, i) => p.tags.some(t => skill.includes(t)) ? i : -1).filter(i => i >= 0);

function render() {
  $('#stats').innerHTML = [[experiences.length, 'Posisi'], [projects.length, 'Proyek'], [certificates.length, 'Sertifikat']]
    .map(([n, t]) => `<div><dt>${t}</dt><dd>${n}</dd></div>`).join('');

  const kind = { professional: 'Proyek profesional', personal: 'Proyek pribadi', learning: 'Belajar mandiri' };
  const [main, ...others] = projects;
  $('#feature').innerHTML = `
    <div class="feature-text">
      <h3>${main.title}</h3>
      <p>${main.desc}</p>
      <ul class="pills">${main.tags.map(t => `<li>${t}</li>`).join('')}</ul>
      ${main.link ? `<a class="btn" href="${main.link}" ${external}>Buka proyek</a>` : ''}
    </div>
    <span class="notch"><b>01</b></span>
    <div class="feature-art">${main.demo ? '<div class="phone" id="demo"></div>' : `<img src="${main.image}" alt="Ilustrasi tampilan ${main.title}" width="380" height="700">`}</div>`;
  $('#cards').innerHTML = others.map((p, i) => {
    const body = `<span class="shot"><img src="${p.image}" alt="" loading="lazy" width="640" height="480"><b>${String(i + 2).padStart(2, '0')}</b></span>
      <span class="card-text"><strong>${p.title}</strong><span>${kind[p.type]}</span><span class="about-card">${p.desc}</span></span>
      <span class="pills">${p.tags.map(t => `<span>${t}</span>`).join('')}</span>`;
    return `<li data-project="${i + 1}">${p.link ? `<a class="card" href="${p.link}" ${external}>${body}</a>` : `<div class="card">${body}</div>`}</li>`;
  }).join('');

  const jobType = { fulltime: 'Full-time', teaching: 'Block-Time', volunteer: 'Volunteer' };
  const row = (when, title, place, body) => `
    <li class="row">
      <p class="when">${when}</p>
      <div><h3><button type="button" class="toggle" aria-expanded="false">${title}</button></h3><p class="where">${place}</p><div class="more"><div>${body}</div></div></div>
    </li>`;
  $('#jobs').innerHTML = experiences.map(e => row(e.period, e.title, `${e.org}, ${jobType[e.type]}`, `<p>${e.desc}</p>`)).join('');
  $('#schools').innerHTML = educations.map(e => row(e.period, e.institution, e.location, `<p>${e.description}</p><p class="where">${e.highlights.join(', ')}</p>`)).join('');

  $('#skillList').innerHTML = [...skills, { title: 'Sedang Didalami', subtitle: 'Lewat TryHackMe', items: learning }].map(c => `
    <li><h3>${c.title}</h3><p class="where">${c.subtitle}</p><ul class="pills">${c.items.map(i => {
      const n = usedIn(i).length; // keahlian yang terbukti di proyek bisa disentuh
      return `<li>${n ? `<button type="button" data-skill="${i}">${i}<span>${n}</span></button>` : i}</li>`;
    }).join('')}</ul></li>`).join('');

  // cincin 3D butuh 8 sisi, jadi daftar diulang; ulangannya disembunyikan dari pembaca layar
  const sides = Math.max(8, certificates.length);
  $('#certs').innerHTML = Array.from({ length: sides }, (_, i) => {
    const c = certificates[i % certificates.length], copy = i >= certificates.length;
    return `<li${copy ? ' aria-hidden="true"' : ''}><a href="${c.pdf}"${copy ? ' tabindex="-1"' : ''} draggable="false"><img src="${c.image}" alt="${c.title}, ${c.issuer}" loading="lazy" draggable="false"></a></li>`;
  }).join('');
  $('#statement').innerHTML = $('#statement').textContent.split(' ').map(w => `<span>${w}</span>`).join(' ');
  $('#year').textContent = new Date().getFullYear();
}

function initTheme() {
  const btn = $('#theme');
  const label = () => btn.setAttribute('aria-label', root.classList.contains('dark') ? 'Ganti ke tema terang' : 'Ganti ke tema gelap');
  const flip = () => {
    const dark = root.classList.toggle('dark');
    try { localStorage.setItem('theme', dark ? 'dark' : 'light'); } catch {}
    label();
  };
  btn.addEventListener('click', () => {
    if (reduced || !document.startViewTransition) return flip(); // browser lama: langsung berganti
    const q = btn.getBoundingClientRect(), x = q.left + q.width / 2, y = q.top + q.height / 2;
    const far = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    document.startViewTransition(flip).ready.then(() => root.animate(
      { clipPath: [`circle(0 at ${x}px ${y}px)`, `circle(${far}px at ${x}px ${y}px)`] },
      { duration: 750, easing: 'cubic-bezier(.65, 0, .35, 1)', pseudoElement: '::view-transition-new(root)' })).catch(() => {});
  });
  label();
}

/* menu: bagian yang sedang dibaca ditandai */
function initNav() {
  const scrolled = () => root.classList.toggle('scrolled', scrollY > innerHeight * .12);
  addEventListener('scroll', scrolled, { passive: true }); scrolled();
  const parent = { pendidikan: 'pengalaman', sertifikat: 'keahlian' };
  const links = [...document.querySelectorAll('#links a')];
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    const id = parent[e.target.id] || e.target.id;
    links.forEach(a => a.hash === '#' + id ? a.setAttribute('aria-current', 'location') : a.removeAttribute('aria-current'));
  }), { rootMargin: '-45% 0px -54% 0px' });
  document.querySelectorAll('section').forEach(s => io.observe(s));
}

/* demo Santri Tracker: dua syarat lulus = bonus telepon, lalu pesan disusun otomatis */
function initDemo() {
  const box = $('#demo'); if (!box) return;
  const santri = [['Santri A', [true, true]], ['Santri B', [true, false]], ['Santri C', [false, false]]];
  box.innerHTML = `
    <div class="view list">
      <p class="demo-title">Setoran hari ini</p><p class="demo-note">Sentuh syarat yang sudah lulus</p>
      ${santri.map(([n], i) => `<div class="kid" data-i="${i}"><strong>${n}</strong><em>Bonus</em>
        <button type="button" data-s="0">Syarat 1</button><button type="button" data-s="1">Syarat 2</button></div>`).join('')}
      <button type="button" class="send">Buat pesan WhatsApp</button>
    </div>
    <div class="view message" hidden>
      <p class="demo-title">Pesan siap kirim</p><div class="bubble" tabindex="-1"></div>
      <button type="button" class="send back">Ubah setoran</button>
    </div>`;
  const [list, message] = box.querySelectorAll('.view');
  const paint = () => box.querySelectorAll('.kid').forEach(k => {
    const s = santri[k.dataset.i][1];
    k.classList.toggle('bonus', s[0] && s[1]);
    k.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', s[b.dataset.s]));
  });
  box.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.s) { const s = santri[b.closest('.kid').dataset.i][1]; s[b.dataset.s] = !s[b.dataset.s]; return paint(); }
    const back = b.classList.contains('back');
    list.hidden = !back; message.hidden = back;
    if (back) return list.querySelector('.send').focus();
    const bubble = message.querySelector('.bubble');
    bubble.innerHTML = `<p>Setoran hari ini:</p>${santri.map(([n, s]) => `<p><strong>${n}</strong><br>${s[0] && s[1] ? 'Lulus semua, dapat bonus telepon' : `Lulus ${s[0] + s[1]} dari 2 syarat`}</p>`).join('')}`;
    bubble.focus({ preventScroll: true });
  });
  paint();
}

/* di HP: pengalaman & pendidikan dibuka dengan sentuhan. Di layar lebar selalu terbuka. */
function initRows() {
  const small = matchMedia('(max-width: 800px)');
  document.querySelectorAll('.rows').forEach(rows => {
    const items = [...rows.children];
    const set = (li, open) => { li.classList.toggle('open', open); li.querySelector('.toggle').setAttribute('aria-expanded', open); li.querySelector('.more').inert = !open; };
    const sync = () => items.forEach((li, i) => { li.querySelector('.toggle').disabled = !small.matches; set(li, !small.matches || i === 0); });
    rows.addEventListener('click', e => { const t = e.target.closest('.toggle'); if (t) { const li = t.closest('.row'); set(li, !li.classList.contains('open')); } });
    small.addEventListener('change', sync); sync();
  });
}

/* di HP: kartu digeser ke samping, selalu berhenti di tengah layar */
function initSwipe() {
  document.querySelectorAll('.swipe').forEach(box => {
    const items = [...box.children], dots = document.createElement('div');
    dots.className = 'dots';
    dots.innerHTML = items.map((_, i) => `<button type="button" aria-label="Kartu ${i + 1} dari ${items.length}"></button>`).join('');
    box.after(dots);
    dots.addEventListener('click', e => { const i = [...dots.children].indexOf(e.target.closest('button')); if (i >= 0) center(items[i]); });
    const io = new IntersectionObserver(es => es.forEach(e => {
      const i = items.indexOf(e.target); items[i].classList.toggle('now', e.isIntersecting);
      if (e.isIntersecting) [...dots.children].forEach((d, k) => d.setAttribute('aria-current', k === i));
    }), { root: box, rootMargin: '0px -49% 0px -49%' });
    items.forEach(el => io.observe(el));
  });
}
const center = (el) => el.parentElement.scrollTo({ left: el.offsetLeft - (el.parentElement.clientWidth - el.offsetWidth) / 2, behavior: reduced ? 'auto' : 'smooth' });

/* sentuh keahlian → lompat ke proyek yang memakainya */
function initSkills() {
  $('#skillList').addEventListener('click', e => {
    const b = e.target.closest('[data-skill]'); if (!b) return;
    const els = usedIn(b.dataset.skill).map(i => i ? $(`[data-project="${i}"]`) : $('#feature'));
    const first = els[0], y = first.getBoundingClientRect().top + scrollY - 100;
    if (lenis) lenis.scrollTo(y); else scrollTo({ top: y, behavior: reduced ? 'auto' : 'smooth' });
    const card = els.find(el => el.dataset.project); if (card) center(card);
    els.forEach(el => { el.classList.remove('hit'); void el.offsetWidth; el.classList.add('hit'); setTimeout(() => el.classList.remove('hit'), 3200); });
  });
}

/* sertifikat dibuka di tempat: tombol, panah keyboard, atau geser */
function initViewer() {
  const box = $('#viewer'), img = box.querySelector('img'); let at = 0, x0 = 0;
  const show = (i) => {
    at = (i + certificates.length) % certificates.length; const c = certificates[at];
    img.src = c.image; img.alt = `Sertifikat ${c.title}`; box.querySelector('h3').textContent = c.title;
    box.querySelector('.where').textContent = `${c.issuer}, ${c.date}`; box.querySelector('a').href = c.pdf;
  };
  const open = (i) => { show(i); box.showModal(); lenis?.stop(); };
  box.addEventListener('click', e => {
    const go = e.target.closest('[data-go]')?.dataset.go;
    if (e.target === box || go === 'close') box.close(); else if (go) show(at + +go);
  });
  box.addEventListener('close', () => lenis?.start());
  box.addEventListener('keydown', e => { const d = { ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (d) show(at + d); });
  box.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; }, { passive: true });
  box.addEventListener('touchend', e => { const dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 50) show(at + (dx < 0 ? 1 : -1)); }, { passive: true });
  return open;
}

/* galeri sertifikat melingkar: geser untuk memutar, sentuh yang di depan untuk membuka */
function initRing(open) {
  const box = $('#ring'), ul = $('#certs'), items = [...ul.children], n = items.length, step = 360 / n;
  let angle = 0, goal = null, speed = 0, drag = null, auto = !reduced, radius = 0, last = 0, shown = -1, visible = false, raf = 0;
  const size = () => { const w = items[0].offsetWidth; radius = w / 2 / Math.tan(Math.PI / n) * 1.07; items.forEach((el, i) => { el.style.transform = `rotateY(${i * step}deg) translateZ(${radius}px)`; }); };
  const front = () => ((Math.round(-angle / step) % n) + n) % n;
  const paint = () => {
    ul.style.transform = `translateZ(${-radius}px) rotateY(${angle}deg)`;
    items.forEach((el, i) => { const c = Math.cos((angle + i * step) * Math.PI / 180); el.style.opacity = c > 0 ? .35 + .65 * c : .16; el.style.pointerEvents = c > .3 ? '' : 'none'; });
    const f = front(); if (f === shown) return; shown = f;
    const c = certificates[f % certificates.length];
    $('#ringText').innerHTML = `<strong>${c.title}</strong>${c.issuer}, ${c.date}`;
  };
  const frame = (now) => {
    const dt = Math.min(Math.max(now - last, 0) / 1000, .05); last = now;
    if (!drag) {
      if (goal !== null) { angle += (goal - angle) * (1 - Math.exp(-dt * 7)); if (Math.abs(goal - angle) < .05) { angle = goal; goal = null; } }
      else if (Math.abs(speed) > 4) { angle += speed * dt; speed *= Math.exp(-dt * 2.6); if (Math.abs(speed) <= 4) goal = Math.round(angle / step) * step; }
      else if (auto) angle -= 7 * dt;
    }
    paint(); if (visible) raf = requestAnimationFrame(frame);
  };
  const turn = (to) => { auto = false; speed = 0; goal = to; if (reduced) { angle = to; goal = null; paint(); } };
  const face = (i) => { const now = -angle / step; turn(-(i + Math.round((now - i) / n) * n) * step); };
  const ease = () => (goal ?? Math.round(angle / step) * step);
  document.querySelectorAll('[data-turn]').forEach(b => b.addEventListener('click', () => turn(ease() - b.dataset.turn * step)));
  box.addEventListener('pointerdown', e => { if (e.button) return; drag = { x: e.clientX, from: angle, t: e.timeStamp, moved: 0 }; auto = false; goal = null; speed = 0; });
  addEventListener('pointermove', e => {
    if (!drag) return;
    const dx = e.clientX - drag.x, before = angle; drag.moved = Math.max(drag.moved, Math.abs(dx));
    angle = drag.from + dx / radius * 48; const dt = (e.timeStamp - drag.t) / 1000; if (dt > 0) speed = speed * .6 + (angle - before) / dt * .4; drag.t = e.timeStamp;
    if (reduced) paint();
  }, { passive: true });
  const end = () => { if (!drag) return; const m = drag.moved; drag = null; if (Math.abs(speed) <= 4 || m < 6 || reduced) { speed = 0; goal = Math.round(angle / step) * step; if (reduced) { angle = goal; goal = null; paint(); } } setTimeout(() => { moved = 0; }); moved = m; };
  let moved = 0;
  addEventListener('pointerup', end); addEventListener('pointercancel', end);
  ul.addEventListener('click', e => {
    const li = e.target.closest('li'); if (!li) return;
    if (e.ctrlKey || e.metaKey || e.shiftKey) return;
    e.preventDefault(); if (moved > 6) return;
    const i = items.indexOf(li); i === front() ? open(i % certificates.length) : face(i);
  });
  ul.addEventListener('focusin', e => { if (e.target.matches(':focus-visible')) face(items.indexOf(e.target.closest('li'))); });
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; cancelAnimationFrame(raf); if (visible && !reduced) { last = performance.now(); raf = requestAnimationFrame(frame); } }).observe(box);
  addEventListener('resize', () => { size(); paint(); }); size(); paint();
}

/* pernyataan di Tentang: kata menyala satu per satu mengikuti scroll */
function initStatement() {
  const box = $('#statement'), words = [...box.children]; if (reduced) return;
  const paint = () => {
    const r = box.getBoundingClientRect(), p = (innerHeight * .92 - r.top) / (innerHeight * .42 + r.height * .5) * words.length;
    words.forEach((w, i) => { w.style.opacity = Math.max(.18, Math.min(1, p - i)); });
  };
  addEventListener('scroll', paint, { passive: true }); addEventListener('resize', paint); paint();
}

function initReveal() {
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -15% 0px' });
  document.querySelectorAll('.block, .feature').forEach(el => io.observe(el));
  // isi tiap bagian naik satu per satu
  document.querySelectorAll('.pair > p, .card, .row, .skills > li, .ring, .ring-info, .panel, .feature-text > *').forEach(el => {
    const group = el.matches('.card') ? el.closest('ul') : el.parentElement;
    const i = [...group.children].indexOf(el.matches('.card') ? el.parentElement : el);
    el.classList.add('up'); el.style.setProperty('--d', `${Math.min(i, 5) * .09}s`); io.observe(el);
  });
}

/* judul dipecah per huruf supaya bisa naik bergantian */
function initLetters() {
  document.querySelectorAll('h2, .call').forEach(el => {
    const text = el.textContent.trim(); let n = 0;
    el.setAttribute('aria-label', text); if (el.matches('.call')) el.setAttribute('role', 'img');
    el.innerHTML = `<span class="letters" aria-hidden="true">${text.split(' ').map(w => `<span>${[...w].map(c => `<i style="--i:${n++}">${c}</i>`).join('')}</span>`).join(' ')}</span>`;
  });
}

/* cahaya di foto: mengikuti kursor atau jari, dan bagian yang kena jadi jelas.
   Laptop: redup saat kursor pergi. Layar sentuh: cahaya diam di wajah.
   Klik atau ketuk foto untuk membuat semuanya jelas, sekali lagi untuk kembali. */
function initLight() {
  const stage = $('.stage'), box = $('.person'), clear = $('.person .clear');
  if (reduced) return;
  const hover = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const face = { x: .5, y: .19 }, at = { x: .12, y: .62, r: 0 };
  let goal = { x: .12, y: .62, r: 0 }, full = false, raf = 0, last = 0, down = null, touched = false;
  const small = hover ? .4 : .5; // jari-jari cahaya, dibanding lebar foto
  const rest = () => { goal = { ...face, r: hover ? 0 : small }; };
  const paint = () => {
    const w = box.offsetWidth, h = box.offsetHeight;
    clear.style.setProperty('--x', (at.x * w).toFixed(1) + 'px'); clear.style.setProperty('--y', (at.y * h).toFixed(1) + 'px'); clear.style.setProperty('--r', (at.r * w).toFixed(1) + 'px');
    clear.style.opacity = Math.min(1, at.r / (small * .7)).toFixed(3); // memudar sambil mengecil, tidak menyisakan titik
  };
  const frame = (now) => {
    const dt = Math.min(Math.max(now - last, 0) / 1000, .05); last = now;
    const r = full ? 3 : goal.r, k = 1 - Math.exp(-dt * 7), kr = 1 - Math.exp(-dt * (full ? 2.6 : 4.5));
    at.x += (goal.x - at.x) * k; at.y += (goal.y - at.y) * k; at.r += (r - at.r) * kr;
    const moving = Math.abs(goal.x - at.x) + Math.abs(goal.y - at.y) + Math.abs(r - at.r) > .004;
    if (!moving) at.r = r;
    paint(); raf = moving ? requestAnimationFrame(frame) : 0;
  };
  const wake = () => { if (!raf) { last = performance.now(); raf = requestAnimationFrame(frame); } };
  const follow = (e) => {
    const q = box.getBoundingClientRect(), x = (e.clientX - q.left) / q.width, y = (e.clientY - q.top) / q.height;
    touched = true;
    if (x > -.05 && x < 1.05 && y > -.05) goal = { x, y, r: small }; else if (hover) goal.r = 0;
    wake();
  };
  box.classList.add('lit'); paint();
  // pembuka: cahaya menyapu dari bahu ke wajah satu kali
  setTimeout(() => { if (!touched) { goal = { ...face, r: small }; wake(); } }, 900);
  if (hover) setTimeout(() => { if (!touched) { rest(); wake(); } }, 3400);
  stage.addEventListener('pointermove', follow, { passive: true });
  stage.addEventListener('pointerdown', e => { down = { x: e.clientX, y: e.clientY }; }, { passive: true });
  stage.addEventListener('click', e => {
    if (e.target.closest('a, button') || !down || Math.hypot(e.clientX - down.x, e.clientY - down.y) > 10) return;
    const q = box.getBoundingClientRect(); if (e.clientX < q.left || e.clientX > q.right || e.clientY < q.top) return;
    full = !full; if (!full && !hover) rest(); wake();
  });
  for (const type of ['pointerleave', 'pointercancel']) stage.addEventListener(type, () => { rest(); wake(); });
  addEventListener('resize', paint);
}

/* gerak yang mengikuti scroll: garis kemajuan, nama yang tertinggal pelan, dan 蓮 di panel kontak */
function initScroll() {
  const bar = $('#progress'), stage = $('.stage'), name = $('.word > span'), panel = $('.panel'), mark = $('.panel .mark');
  let wait = 0;
  const draw = () => {
    wait = 0;
    bar.style.transform = `scaleX(${Math.min(1, scrollY / Math.max(1, root.scrollHeight - innerHeight)).toFixed(4)})`;
    if (reduced) return;
    const h = stage.offsetHeight, p = Math.max(0, Math.min(1, scrollY / h));
    name.style.transform = p ? `translateY(${(p * h * .22 / (name.getBoundingClientRect().height / name.offsetHeight || 1)).toFixed(1)}px)` : '';
    name.style.opacity = p ? (1 - p * .85).toFixed(3) : '';
    const q = panel.getBoundingClientRect();
    if (q.top < innerHeight && q.bottom > 0) mark.style.transform = `translateY(${(q.top / innerHeight * 7).toFixed(2)}rem)`;
  };
  const ask = () => { wait ||= requestAnimationFrame(draw); };
  addEventListener('scroll', ask, { passive: true }); addEventListener('resize', ask); draw();
}

/* pita berjalan: melaju lebih cepat saat halaman di-scroll */
function initTape() {
  const tape = $('#tape'), words = [...new Set([...skills.flatMap(s => s.items), ...learning].map(t => t.replace(/ \(dasar\)/, '')))];
  const row = words.map(w => `<span>${w}</span><svg class="star" viewBox="0 0 100 100"><use href="#star"/></svg>`).join('');
  tape.innerHTML = `<div>${row}</div><div>${row}</div>`;
  if (reduced) return;
  const run = tape.animate([{ transform: 'translateX(0)' }, { transform: 'translateX(-50%)' }], { duration: 36000, iterations: Infinity });
  let prev = scrollY, rest = 0;
  addEventListener('scroll', () => {
    run.updatePlaybackRate(1 + Math.min(5, Math.abs(scrollY - prev) / 14)); prev = scrollY;
    clearTimeout(rest); rest = setTimeout(() => run.updatePlaybackRate(1), 160);
  }, { passive: true });
  // satu tombol untuk menjeda pita dan titik cahaya di latar
  const button = $('#motion'), paused = () => root.classList.contains('paused');
  button.hidden = false;
  button.addEventListener('click', () => {
    root.classList.toggle('paused'); paused() ? run.pause() : run.play();
    button.setAttribute('aria-label', paused() ? 'Jalankan animasi' : 'Jeda animasi'); dispatchEvent(new Event('motion'));
  });
  tape.addEventListener('pointerenter', () => run.pause()); tape.addEventListener('pointerleave', () => { if (!paused()) run.play(); });
}

/* mouse: kartu miring mengikuti kursor, tombol sedikit tertarik ke kursor */
function initTouch3D() {
  if (reduced || !matchMedia('(pointer: fine)').matches) return;
  const follow = (sel, fn, reset) => document.querySelectorAll(sel).forEach(el => {
    el.addEventListener('pointermove', e => { const q = el.getBoundingClientRect(); fn(el, (e.clientX - q.left) / q.width - .5, (e.clientY - q.top) / q.height - .5); });
    el.addEventListener('pointerleave', () => reset(el));
  });
  follow('.cards > li, .skills > li, .phone', (el, x, y) => { el.style.transform = `perspective(900px) rotateX(${(-y * 9).toFixed(2)}deg) rotateY(${(x * 11).toFixed(2)}deg)`; }, el => { el.style.transform = ''; });
  follow('.btn:not(.stage .btn), .round, #theme, .panel li a', (el, x, y) => { el.style.translate = `${(x * 14).toFixed(1)}px ${(y * 10).toFixed(1)}px`; }, el => { el.style.translate = ''; });
}

/* ====================== Latar hidup: kunang-kunang ======================
   Titik biru naik dari bawah layar dan menyingkir dari kursor. Loop yang sama
   memutar asterisk. */
function initEmbers() {
  const cv = $('#embers'), g = cv.getContext('2d');
  if (!g || reduced) return;
  const rnd = (a, b) => a + Math.random() * (b - a);
  const mouse = { x: -999, y: -999 };
  let W = 0, H = 0, list = [], last = 0, raf = 0, time = 0, sparks = [];
  const spawn = (e = {}, y = H + 20) => Object.assign(e, { x: rnd(0, W), y, vy: rnd(12, 46), vx: 0, r: rnd(1.6, 4), ph: rnd(0, 6.3), life: rnd(.45, 1), hue: rnd(214, 230) });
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
      const up = e.y / H, a = Math.max(0, up - (1 - e.life)) / e.life * (.65 + .35 * Math.sin(time * 2.4 + e.ph));
      if (e.y < -10 || up < 1 - e.life) { spawn(e); continue; }
      g.strokeStyle = `hsl(${e.hue} ${dark ? '60% 76%' : '40% 40%'} / ${a * (dark ? .85 : .5)})`; g.lineWidth = e.r;
      g.beginPath(); g.moveTo(e.x, e.y); g.lineTo(e.x, e.y + .01); g.stroke();
    }
    for (const s of sparks) { // percikan dari sentuhan
      s.t += dt; s.vy += 260 * dt; s.x += s.vx * dt; s.y += s.vy * dt;
      g.strokeStyle = `hsl(${s.hue} ${dark ? '70% 78%' : '45% 38%'} / ${Math.max(0, 1 - s.t / s.life)})`; g.lineWidth = s.r;
      g.beginPath(); g.moveTo(s.x, s.y); g.lineTo(s.x, s.y + .01); g.stroke();
    }
    sparks = sparks.filter(s => s.t < s.life);
    root.style.setProperty('--spin', (scrollY * .12 + time * 6).toFixed(1) + 'deg');
    raf = requestAnimationFrame(frame);
  };
  const run = () => { cancelAnimationFrame(raf); if (root.classList.contains('paused')) return; last = performance.now(); raf = requestAnimationFrame(frame); };
  resize(); addEventListener('resize', resize);
  if (matchMedia('(pointer: fine)').matches) addEventListener('pointermove', e => { mouse.x = e.clientX; mouse.y = e.clientY; }, { passive: true });
  addEventListener('motion', run);
  addEventListener('pointerdown', e => {
    if (root.classList.contains('paused')) return;
    for (let i = 0; i < 16; i++) { const a = rnd(0, 6.3), v = rnd(60, 260); sparks.push({ x: e.clientX, y: e.clientY, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 80, r: rnd(2, 5), t: 0, life: rnd(.4, .9), hue: rnd(214, 230) }); }
  }, { passive: true });
  document.addEventListener('visibilitychange', () => document.hidden ? cancelAnimationFrame(raf) : run());
  run();
}

const lenis = window.Lenis && !reduced && matchMedia('(pointer: fine)').matches ? new Lenis({ autoRaf: true, lerp: .11, anchors: true }) : null;
render(); initLetters(); initTheme(); initNav(); initDemo(); initRows(); initSwipe(); initSkills(); initRing(initViewer()); initStatement(); initReveal(); initEmbers(); initLight(); initScroll(); initTape(); initTouch3D();
