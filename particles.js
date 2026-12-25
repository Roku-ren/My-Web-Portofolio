/* ====================== Partikel ======================
   Satu kumpulan partikel WebGL yang berubah bentuk mengikuti cerita.
   Setiap elemen dengan atribut data-shape="..." di halaman menentukan bentuknya.
   Tanpa WebGL, foto biasa yang tampil (lihat .portrait di style.css). */
const Particles = (() => {
  const FACE = 'data:image/jpeg;base64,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';
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* posisi tiap bentuk: [x (0 = tengah, 1 = tepi kanan), y (-1 bawah … 1 atas), skala, terang] */
  const WIDE = { face: [.46, -.13, 1, 1], kanji: [.5, -.02, .76, .9], field: [0, 0, 1, .5], cloud: [.5, -.02, .78, .9], book: [.45, 0, .85, 1], app: [.5, -.05, .8, 1], chat: [.46, 0, .78, 1], hello: [.5, -.13, 1, .95] };
  const TALL = { face: [0, .3, .62, 1], kanji: [0, .36, .42, 1], field: [0, 0, 1, .4], cloud: [0, .36, .42, 1], book: [0, .38, .42, 1], app: [0, .37, .42, 1], chat: [0, .4, .4, 1], hello: [0, .36, .47, 1] };

  const VS = `
    attribute vec4 a, b, r;
    uniform float t, time, asp, size;
    uniform vec4 oa, ob; uniform vec2 tilt, mouse; uniform float force; uniform vec3 burst;
    varying float va, vh, vk;
    void main() {
      float k = clamp(t * 1.6 - r.x * .6, 0., 1.); k = k * k * (3. - 2. * k);
      vec3 p = mix(a.xyz * oa.z + vec3(oa.xy, 0.), b.xyz * ob.z + vec3(ob.xy, 0.), k);
      float fly = sin(k * 3.1416);
      p += fly * (.12 + r.x * .34) * vec3(sin(r.y * 6.28 + time * .7), cos(r.z * 6.28 + time * .6), r.w - .5);
      p.xy += .0045 * vec2(sin(time * 1.1 + r.y * 40.), cos(time * .9 + r.z * 40.));
      p.xy += tilt * p.z;
      vec2 d = p.xy - mouse; float l = length(d) + .0001;
      p.xy += d / l * exp(-l * l * 55.) * force * .1 * (.5 + r.w);
      vec2 q = p.xy - burst.xy; float m = length(q) + .0001, w = (m - burst.z * 1.5) * 6.;
      p.xy += q / m * exp(-w * w - burst.z * 2.2) * .3 * (.4 + r.x);
      gl_Position = vec4(p.x / asp, p.y, 0., 1.);
      gl_PointSize = size * (.65 + r.z * .85) * (1. + p.z);
      va = mix(a.w * oa.w, b.w * ob.w, k); vh = clamp(p.y * .5 + .5, 0., 1.); vk = step(r.w, .07);
    }`;
  const FS = `
    precision mediump float;
    uniform vec3 c1, c2, ac; varying float va, vh, vk;
    void main() {
      float d = length(gl_PointCoord - .5);
      gl_FragColor = vec4(mix(mix(c2, c1, vh), ac, vk), va * smoothstep(.5, .28, d));
    }`;

  const rnd = (a, b) => a + Math.random() * (b - a);

  /* gambar → titik: makin terang suatu piksel, makin banyak titik di situ */
  function sample(cv, n, depth, pow = 1) {
    const { width: w, height: h } = cv, px = cv.getContext('2d').getImageData(0, 0, w, h).data;
    const sum = new Float32Array(w * h); let total = 0;
    for (let i = 0; i < w * h; i++) {
      const v = px[i * 4] / 255 * px[i * 4 + 3] / 255;
      total += v < .06 ? 0 : Math.pow(v, pow); sum[i] = total;
    }
    const out = new Float32Array(n * 4);
    for (let i = 0; i < n; i++) {
      const goal = Math.random() * total; let lo = 0, hi = sum.length - 1;
      while (lo < hi) { const mid = lo + hi >> 1; sum[mid] < goal ? lo = mid + 1 : hi = mid; }
      const v = px[lo * 4] / 255;
      out[i * 4]     = ((lo % w + Math.random()) - w / 2) / (h / 2);
      out[i * 4 + 1] = -((Math.floor(lo / w) + Math.random()) - h / 2) / (h / 2);
      out[i * 4 + 2] = depth * (v - .5) + rnd(-.05, .05);
      out[i * 4 + 3] = .3 + .7 * v;
    }
    return out;
  }
  const canvas = (w, h, paint) => {
    const cv = document.createElement('canvas'); cv.width = w; cv.height = h;
    const g = cv.getContext('2d', { willReadFrequently: true });
    g.fillStyle = g.strokeStyle = '#fff'; g.lineCap = g.lineJoin = 'round'; paint(g); return cv;
  };
  const soft = (g, a, f) => { g.save(); g.globalAlpha = a; f(); g.restore(); };

  const DRAW = {
    kanji: g => { g.font = '290px "Zen Antique", serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('蓮', 160, 165); },
    cloud: g => {
      const blob = (grow) => { g.beginPath(); [[82, 198, 46], [138, 142, 68], [208, 158, 54], [250, 204, 40]].forEach(([x, y, r]) => { g.moveTo(x + r + grow, y); g.arc(x, y, r + grow, 0, 7); }); g.rect(82, 180, 168, 64 + grow); g.fill(); };
      blob(3); g.globalCompositeOperation = 'destination-out'; blob(-3); g.globalCompositeOperation = 'source-over'; soft(g, .3, () => blob(-3));
    },
    book: g => {
      [1, -1].forEach(s => {
        const X = v => 160 + s * v;
        g.beginPath(); g.moveTo(160, 92); g.quadraticCurveTo(X(55), 62, X(132), 78); g.lineTo(X(132), 236); g.quadraticCurveTo(X(55), 220, 160, 250); g.closePath();
        soft(g, .16, () => g.fill()); g.lineWidth = 5; g.stroke();
        g.lineWidth = 3;
        for (let i = 0; i < 6; i++) { // baris tulisan tangan
          const y = 104 + i * 20, end = i % 3 === 2 ? 78 : 112; g.beginPath();
          for (let v = 20; v <= end; v += 3) { const yy = y - 6 * Math.sin(v / 132 * 3) + 2.4 * Math.sin(v * .8 + i); v === 20 ? g.moveTo(X(v), yy) : g.lineTo(X(v), yy); }
          soft(g, .8, () => g.stroke());
        }
      });
    },
    app: g => {
      g.lineWidth = 5; g.beginPath(); g.roundRect(84, 12, 152, 296, 26); soft(g, .13, () => g.fill()); g.stroke();
      g.beginPath(); g.roundRect(104, 40, 66, 12, 6); g.fill();
      [.9, .55, .75, .35, 1].forEach((v, i) => { // daftar santri + bilah progres
        const y = 82 + i * 38; g.beginPath(); g.arc(116, y, 11, 0, 7); g.fill();
        soft(g, .3, () => { g.beginPath(); g.roundRect(138, y - 6, 78, 12, 6); g.fill(); });
        g.beginPath(); g.roundRect(138, y - 6, 78 * v, 12, 6); g.fill();
      });
      g.beginPath(); g.roundRect(104, 268, 112, 20, 10); g.fill();
    },
    chat: g => {
      g.beginPath(); g.roundRect(24, 66, 272, 168, 30); g.moveTo(70, 232); g.lineTo(58, 280); g.lineTo(118, 234);
      soft(g, .16, () => g.fill()); g.lineWidth = 5; g.stroke();
      [190, 150, 200].forEach((w, i) => { g.beginPath(); g.roundRect(56, 100 + i * 28, w, 11, 5); g.fill(); });
      g.lineWidth = 5; [0, 15].forEach(o => { g.beginPath(); g.moveTo(222 + o, 203); g.lineTo(231 + o, 212); g.lineTo(249 + o, 191); g.stroke(); });
    },
  };

  const compile = (gl, type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); return s; };

  async function start(cv) {
    const gl = cv.getContext('webgl', { alpha: false, antialias: false });
    if (!gl) throw new Error('WebGL tidak tersedia');
    const prog = gl.createProgram();
    gl.attachShader(prog, compile(gl, gl.VERTEX_SHADER, VS)); gl.attachShader(prog, compile(gl, gl.FRAGMENT_SHADER, FS));
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(prog));
    gl.useProgram(prog); gl.enable(gl.BLEND);
    const U = {}; ['t', 'time', 'asp', 'size', 'oa', 'ob', 'tilt', 'mouse', 'force', 'burst', 'c1', 'c2', 'ac'].forEach(n => U[n] = gl.getUniformLocation(prog, n));

    const img = new Image(); img.src = FACE;
    await Promise.all([img.decode(), document.fonts.load('290px "Zen Antique"', '蓮').catch(() => {})]);

    const N = innerWidth < 800 ? 13000 : 32000;
    const shapes = { face: sample(canvas(260, 324, g => g.drawImage(img, 0, 0)), N, .35, .85) };
    shapes.hello = shapes.face;
    for (const k in DRAW) shapes[k] = sample(canvas(320, 320, DRAW[k]), N, .15);
    const makeField = (asp) => { const f = new Float32Array(N * 4); for (let i = 0; i < N; i++) f.set([rnd(-asp, asp) * 1.15, rnd(-1.15, 1.15), rnd(-.4, .5), Math.random() < .09 ? rnd(.3, .9) : 0], i * 4); return f; };

    const attr = (name, data, usage) => {
      const buf = gl.createBuffer(), loc = gl.getAttribLocation(prog, name);
      gl.bindBuffer(gl.ARRAY_BUFFER, buf); gl.bufferData(gl.ARRAY_BUFFER, data, usage);
      gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 4, gl.FLOAT, false, 0, 0); return buf;
    };
    const bufA = attr('a', shapes.face, gl.DYNAMIC_DRAW), bufB = attr('b', shapes.face, gl.DYNAMIC_DRAW);
    attr('r', Float32Array.from({ length: N * 4 }, Math.random), gl.STATIC_DRAW);
    const load = (buf, key) => { gl.bindBuffer(gl.ARRAY_BUFFER, buf); gl.bufferSubData(gl.ARRAY_BUFFER, 0, shapes[key]); };

    let asp = 1, dpr = 1, stops = [], state = 0, seg = -1, time = 0, last = 0, raf = 0;
    let pal = null, goal = null;
    const mouse = { x: 9, y: 9, tx: 9, ty: 9, f: 0, tf: 0 }, tilt = [0, 0], burst = [0, 0, 9];

    const measure = () => { stops = [...document.querySelectorAll('[data-shape]')].map(el => { const r = el.getBoundingClientRect(); return { key: el.dataset.shape, top: r.top + scrollY, end: r.bottom + scrollY }; }); };
    const resize = () => {
      dpr = Math.min(devicePixelRatio || 1, 1.75);
      const w = document.documentElement.clientWidth, h = cv.clientHeight; // clientHeight: stabil saat bilah alamat HP bergerak
      cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr); gl.viewport(0, 0, cv.width, cv.height);
      const next = w / h; if (Math.abs(next - asp) > .02 || !shapes.field) { asp = next; shapes.field = makeField(asp); seg = -1; }
      measure();
    };
    const theme = () => {
      const cs = getComputedStyle(document.documentElement), v = n => cs.getPropertyValue(n).trim().split(/\s+/).map(x => x / 255);
      goal = [...v('--bg'), ...v('--p1'), ...v('--p2'), ...v('--accent')]; if (!pal || reduced) pal = goal.slice();
    };

    /* 0 = bentuk pertama, 1 = bentuk kedua, 1.5 = di tengah peralihan ke bentuk ketiga */
    const target = () => {
      const H = innerHeight, mid = scrollY + H / 2; let i = 0;
      for (; i < stops.length - 1; i++) { const p = (mid - (stops[i].end - H * .42)) / (H * .72); if (p < 1) return i + Math.max(0, p); }
      return i;
    };
    const place = (key) => { const o = (asp > 1 ? WIDE : TALL)[key]; return [o[0] * asp, o[1], o[2] * (asp > 1 ? Math.min(1, asp / 1.6) : Math.min(1, asp / .46)) , o[3]]; };

    /* layar tegak: teks bergulir di atas bentuk, jadi bentuknya diredupkan saat teks lewat */
    const dim = (s) => asp > 1 || !['kanji', 'cloud', 'hello'].includes(s.key) ? 1 : 1 - .88 * Math.max(0, Math.min(1, ((scrollY - s.top) / innerHeight - .04) / .3));

    function draw() {
      const i = Math.min(Math.floor(state), stops.length - 1), A = stops[i].key, B = stops[Math.min(i + 1, stops.length - 1)].key;
      if (i !== seg) { load(bufA, A); load(bufB, B); seg = i; }
      const dark = document.documentElement.classList.contains('dark');
      gl.blendFunc(gl.SRC_ALPHA, dark ? gl.ONE : gl.ONE_MINUS_SRC_ALPHA);
      gl.clearColor(pal[0], pal[1], pal[2], 1); gl.clear(gl.COLOR_BUFFER_BIT);
      const oa = place(A), ob = place(B); if (A === 'field') oa[2] = 1; if (B === 'field') ob[2] = 1;
      oa[3] *= dim(stops[i]); ob[3] *= dim(stops[Math.min(i + 1, stops.length - 1)]);
      gl.uniform1f(U.t, state - i); gl.uniform1f(U.time, time); gl.uniform1f(U.asp, asp);
      gl.uniform1f(U.size, cv.height / 900 * (asp > 1 ? 2.5 : 2) + .6);
      gl.uniform4fv(U.oa, oa); gl.uniform4fv(U.ob, ob); gl.uniform2fv(U.tilt, tilt);
      gl.uniform2f(U.mouse, mouse.x, mouse.y); gl.uniform1f(U.force, mouse.f); gl.uniform3fv(U.burst, burst);
      gl.uniform3fv(U.c1, pal.slice(3, 6)); gl.uniform3fv(U.c2, pal.slice(6, 9)); gl.uniform3fv(U.ac, pal.slice(9, 12));
      gl.drawArrays(gl.POINTS, 0, N);
    }
    const frame = (now) => {
      const dt = Math.min(Math.max(now - last, 0) / 1000, .05); last = now; time += dt;
      const ease = (r) => 1 - Math.exp(-dt * r);
      state += (target() - state) * ease(6);
      mouse.x += (mouse.tx - mouse.x) * ease(10); mouse.y += (mouse.ty - mouse.y) * ease(10); mouse.f += (mouse.tf - mouse.f) * ease(5);
      const gx = mouse.tf ? mouse.tx / asp : Math.sin(time * .3) * .4, gy = mouse.tf ? mouse.ty : Math.cos(time * .25) * .3;
      tilt[0] += (gx * .22 - tilt[0]) * ease(3); tilt[1] += (gy * .14 - tilt[1]) * ease(3);
      burst[2] += dt; pal = pal.map((v, i) => v + (goal[i] - v) * ease(7));
      draw(); raf = requestAnimationFrame(frame);
    };
    const run = () => { cancelAnimationFrame(raf); last = performance.now(); raf = requestAnimationFrame(frame); };
    const still = () => { state = Math.round(target()); draw(); };

    theme(); resize(); state = target();
    new MutationObserver(() => { theme(); if (reduced) still(); }).observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    addEventListener('resize', () => { resize(); if (reduced) still(); });
    new ResizeObserver(() => { measure(); if (reduced) still(); }).observe(document.body);
    if (reduced) { addEventListener('scroll', still, { passive: true }); still(); return; } // kurangi gerak: berganti tanpa animasi

    const at = (e) => [(e.clientX / innerWidth * 2 - 1) * asp, 1 - e.clientY / innerHeight * 2];
    addEventListener('pointermove', e => { const p = at(e); if (!mouse.tf) [mouse.x, mouse.y] = p; [mouse.tx, mouse.ty] = p; mouse.tf = 1; }, { passive: true });
    addEventListener('pointerdown', e => { burst.splice(0, 3, ...at(e), 0); }, { passive: true });
    const leave = () => { mouse.tf = 0; };
    document.documentElement.addEventListener('pointerleave', leave);
    ['pointerup', 'pointercancel'].forEach(n => addEventListener(n, e => { if (e.pointerType !== 'mouse') leave(); }, { passive: true }));
    document.addEventListener('visibilitychange', () => document.hidden ? cancelAnimationFrame(raf) : run());
    cv.addEventListener('webglcontextlost', () => { cancelAnimationFrame(raf); document.documentElement.classList.add('no-gl'); });
    run();
  }
  return { start };
})();
