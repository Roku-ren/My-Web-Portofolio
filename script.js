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
    title: "Cloud & IAM", subtitle: "Keahlian Utama", primary: true,
    items: [
      "IAM (Identity & Access Management)",
      "Linux CLI",
      "Networking Fundamentals",
      "Cloud Infrastructure",
      "VPC & Security Groups",
    ],
  },
  {
    title: "Cybersecurity", subtitle: "Keahlian Berkembang",
    items: [
      "Network Security",
      "Wireshark & Packet Analysis",
      "OSINT & Reconnaissance",
      "Social Engineering Awareness",
      "Vulnerability Research",
    ],
  },
  {
    title: "AI & Tools", subtitle: "Keahlian Pendukung",
    items: [
      "Prompt Engineering",
      "AI Workflow Automation",
      "n8n Integration",
      "LLM Applications",
      "Python Scripting",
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
    image: "Certificate Dunia Coding.png",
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
   PROYEK
   icon: nama icon lucide (https://lucide.dev/icons/)
   type: "learning" | "professional"
   tags: [] → teknologi yang dipakai
────────────────── */
const projects = [
  {
    title: "Network Packet Analysis Lab",
    icon: "network",
    type: "learning",
    desc: "Latihan analisis lalu lintas jaringan menggunakan Wireshark pada environment virtual. Mengidentifikasi pola anomali dan potensi ancaman dari packet capture.",
    tags: ["Wireshark", "Linux", "TryHackMe"],
  },
  {
    title: "IAM Policy Simulation",
    icon: "shield-check",
    type: "learning",
    desc: "Simulasi pembuatan dan evaluasi IAM policy di AWS. Menerapkan prinsip least privilege untuk mengamankan akses ke resource cloud.",
    tags: ["AWS IAM", "Cloud Security", "JSON Policy"],
  },
  {
    title: "OSINT Recon Toolkit",
    icon: "search",
    type: "learning",
    desc: "Eksplorasi teknik OSINT untuk pengumpulan informasi publik dalam konteks ethical hacking. Melatih kemampuan reconnaissance sebagai dasar penetration testing.",
    tags: ["OSINT", "Python", "Kali Linux"],
  },

  /* ── CONTOH TAMBAH PROYEK BARU:
  {
    title: "Nama Proyekmu",
    icon: "code-2",              // icon dari https://lucide.dev/icons/
    type: "learning",            // atau: "professional"
    desc: "Deskripsi 2-3 kalimat tentang proyeknya, apa yang dikerjakan, dan hasilnya.",
    tags: ["Tool 1", "Tool 2", "Tool 3"],
  },
  ── */
];

/* ====================== Render helpers ====================== */
const $ = (sel) => document.querySelector(sel);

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
              <h3 class="timeline-title">${e.title}</h3>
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

function particleMarkup() {
  let s = '<div class="card-particles">';
  for (let i = 0; i < 6; i++) {
    s += `<span style="left:${20+i*12}%;top:${30+(i%3)*20}%;animation-delay:${i*0.2}s"></span>`;
  }
  s += '</div>';
  s += `<span class="card-sparkle" style="top:1rem;right:1rem"></span>
        <span class="card-sparkle" style="top:2rem;right:2.5rem;animation-delay:.3s"></span>
        <span class="card-sparkle" style="bottom:1rem;left:1rem;animation-delay:.6s"></span>`;
  return s;
}

function renderEducation() {
  $("#eduGrid").innerHTML = educations.map(e => `
    <article class="card">
      ${particleMarkup()}
      <span class="card-icon"><i data-lucide="${e.icon}"></i></span>
      <h3 class="card-title">${e.institution}</h3>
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
      ${particleMarkup()}
      <div class="cert-img-wrap">
        <img src="${c.image}" alt="${c.title}" loading="lazy" />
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

function renderProjects() {
  $("#projectGrid").innerHTML = projects.map(p => `
    <article class="card">
      ${particleMarkup()}
      <span class="card-icon"><i data-lucide="${p.icon}"></i></span>
      <span class="project-type">${p.type === 'learning' ? 'Belajar Mandiri' : 'Profesional'}</span>
      <h3 class="card-title">${p.title}</h3>
      <p class="card-desc">${p.desc}</p>
      <div class="card-tags">${p.tags.map(t => `<span>${t}</span>`).join('')}</div>
    </article>`).join('');
}

/* ====================== Section backgrounds ====================== */
function buildSectionBackgrounds() {
  document.querySelectorAll('.section-bg').forEach(bg => {
    for (let i = 0; i < 2; i++) {
      const orb = document.createElement('div');
      orb.className = 'orb';
      orb.style.cssText = `width:${200+Math.random()*160}px;height:${200+Math.random()*160}px;left:${10+Math.random()*70}%;top:${10+Math.random()*60}%;animation-delay:${-Math.random()*15}s`;
      bg.appendChild(orb);
    }
    const count = ['mesh','lotus','dots','hexagon'].includes(bg.dataset.variant) ? 12 : 6;
    for (let i = 0; i < count; i++) {
      const p = document.createElement('div');
      p.className = 'particle';
      const size = 2 + Math.random() * 4;
      p.style.cssText = `width:${size}px;height:${size}px;left:${Math.random()*100}%;top:${Math.random()*100}%;opacity:${.15+Math.random()*.3};animation-duration:${10+Math.random()*15}s;animation-delay:${-Math.random()*10}s`;
      bg.appendChild(p);
    }
  });
}

/* ====================== Floating particles ====================== */
function buildFloatingParticles() {
  const c = $("#floatingParticles");
  const count = window.innerWidth < 768 ? 15 : 30;
  for (let i = 0; i < count; i++) {
    const el = document.createElement('div');
    const isRing = Math.random() > 0.6;
    el.className = 'fp' + (isRing ? ' fp-ring' : '');
    const size = 2 + Math.random() * 4;
    el.style.cssText = `width:${isRing?size*2:size}px;height:${isRing?size*2:size}px;left:${Math.random()*100}%;top:${Math.random()*100}%;opacity:${.08+Math.random()*.2};animation-duration:${10+Math.random()*20}s;animation-delay:${-Math.random()*20}s`;
    c.appendChild(el);
  }
}

/* ====================== Custom cursor ====================== */
function initCursor() {
  if (window.matchMedia('(pointer: coarse)').matches) return;
  const dot = $("#cursor-dot"), ring = $("#cursor-ring");
  let mx=0, my=0, rx=0, ry=0;
  document.addEventListener('mousemove', e => {
    mx = e.clientX; my = e.clientY;
    dot.style.left = mx+'px'; dot.style.top = my+'px';
    if (Math.random() > .6) {
      const t = document.createElement('div'); t.className = 'cursor-trail';
      t.style.left = mx+'px'; t.style.top = my+'px'; document.body.appendChild(t);
      let op = .5;
      const f = setInterval(() => { op -= .08; t.style.opacity = op; if(op<=0){clearInterval(f);t.remove();} }, 30);
    }
    document.body.classList.toggle('cursor-hover', !!e.target.closest('a,button'));
  });
  (function anim() { rx+=(mx-rx)*.18; ry+=(my-ry)*.18; ring.style.left=rx+'px'; ring.style.top=ry+'px'; requestAnimationFrame(anim); })();
}

/* ====================== Hero parallax ====================== */
function initHeroParallax() {
  const lotus = document.querySelector('.hero-lotus');
  if (!lotus) return;
  document.addEventListener('mousemove', e => {
    const x = (e.clientX/window.innerWidth-.5)*10;
    const y = (e.clientY/window.innerHeight-.5)*10;
    lotus.style.transform = `translate(${x}px,${y}px)`;
  });
}

/* ====================== Theme ====================== */
function initTheme() {
  const root = document.documentElement;
  const saved = localStorage.getItem('theme');
  if (saved==='dark' || (!saved && window.matchMedia('(prefers-color-scheme:dark)').matches)) root.classList.add('dark');
  $("#themeToggle").addEventListener('click', () => {
    // Tambah class switching supaya semua elemen transisi halus
    root.classList.add('switching');
    root.classList.toggle('dark');
    localStorage.setItem('theme', root.classList.contains('dark') ? 'dark' : 'light');
    updateThemeIcon();
    // Hapus class switching setelah animasi selesai
    setTimeout(() => root.classList.remove('switching'), 500);
  });
  updateThemeIcon();
}
function updateThemeIcon() {
  const btn = $("#themeToggle");
  const isDark = document.documentElement.classList.contains('dark');
  btn.innerHTML = `<i data-lucide="${isDark ? 'sun' : 'moon'}"></i>`;
  if (window.lucide) lucide.createIcons();
}

/* ====================== Nav ====================== */
function initNav() {
  const nav = $("#nav");
  window.addEventListener('scroll', () => nav.classList.toggle('scrolled', window.scrollY > 80));
  const btn = $("#menuToggle"), mobile = $("#navMobile");
  btn.addEventListener('click', () => mobile.classList.toggle('open'));
  mobile.querySelectorAll('a').forEach(a => a.addEventListener('click', () => mobile.classList.remove('open')));
}

/* ====================== Reveal ====================== */
function initReveal() {
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => { if(e.isIntersecting){ e.target.classList.add('visible'); io.unobserve(e.target); } });
  }, { threshold: 0.08 });
  document.querySelectorAll('.reveal').forEach(el => io.observe(el));
}

/* ====================== Init ====================== */
document.addEventListener('DOMContentLoaded', () => {
  $("#year").textContent = new Date().getFullYear();
  renderSkills(); renderTimeline(); renderEducation(); renderCertificates(); renderProjects();
  buildSectionBackgrounds(); buildFloatingParticles();
  initCursor(); initHeroParallax(); initTheme(); initNav(); initReveal();
  if (window.lucide) lucide.createIcons();
});
