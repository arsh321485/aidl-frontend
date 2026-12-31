// AI Driving License for hospitals. Data and behaviour of the page ("AIDL website redesign", Dec 2026); the markup is
// src/views/HospitalsView.vue and the translations are in tr/ (the English text is the key).
import { DCLogic } from '../page'

export default class Component extends DCLogic {
  componentDidMount() {
    this.mq = window.matchMedia ? matchMedia('(prefers-reduced-motion: reduce)') : null;
    this.onMq = () => { this.stopLoop(); this.startLoop(); };
    if (this.mq && this.mq.addEventListener) this.mq.addEventListener('change', this.onMq);
    this.clock = setInterval(() => this.setState({ tick: Date.now() }), 60000);
    this.speed = 0;
    if (this.mq && this.mq.matches) this.setState({ phase: 'drive' });

    this.build();
    this.startLoop();
  }
  componentWillUnmount() {
    this.stopLoop();
    clearInterval(this.clock); clearTimeout(this.autoStart); clearTimeout(this.goTimer);
    if (this.mq && this.mq.removeEventListener) this.mq.removeEventListener('change', this.onMq);
  }
  startEngine() {
    const st = this.state || {};
    if (st.phase === 'start' || st.phase === 'drive') return;
    clearTimeout(this.autoStart);
    this.playEngine();
    this.setState({ phase: 'start' });
    this.goTimer = setTimeout(() => this.setState({ phase: 'drive' }), 1400);
  }
  playEngine() {
    try {
      const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
      const ac = this.ac || (this.ac = new AC()); if (ac.state === 'suspended') ac.resume();
      const t0 = ac.currentTime + 0.02;
      const sr = ac.sampleRate, dur = 3.4, n = Math.floor(sr * dur), buf = ac.createBuffer(1, n, sr), d = buf.getChannelData(0);
      let cph = 0, wph = 0, ph = 0, pt = 1;
      for (let i = 0; i < n; i++) {
        const t = i / sr; let v = 0;
        if (t < 1.0) { cph += 4.6 / sr; const c = 0.5 + 0.5 * Math.sin(2 * Math.PI * cph); wph += (150 + 40 * c) / sr; const wh = Math.sin(2 * Math.PI * wph) + 0.4 * Math.sin(4 * Math.PI * wph); const env = Math.min(1, t / 0.05) * (t > 0.92 ? (1 - t) / 0.08 : 1); v += (wh * 0.25 + (Math.random() * 2 - 1) * 0.35) * (0.25 + 0.75 * c * c) * env * 0.6; }
        if (t > 0.85) { const u = t - 0.85; const f = u < 0.35 ? 10 + u / 0.35 * 55 : u < 1.1 ? 65 - (u - 0.35) / 0.75 * 40 : 25 + 1.5 * Math.sin(u * 7); ph += f / sr; if (ph >= 1) { ph -= 1; pt = 0; } pt += 1 / sr; const th = Math.exp(-pt / 0.012) * (Math.sin(2 * Math.PI * 70 * pt) * 0.7 + (Math.random() * 2 - 1) * 0.5); let ee = Math.min(1, u / 0.03); if (t > dur - 0.6) ee *= (dur - t) / 0.6; const loud = u < 0.35 ? 1 : u < 1.1 ? 1 - (u - 0.35) / 0.75 * 0.45 : 0.55; v += th * ee * loud * 0.9; }
        d[i] = v;
      }
      const src = ac.createBufferSource(); src.buffer = buf;
      const lpf = ac.createBiquadFilter(); lpf.type = 'lowpass'; lpf.frequency.value = 1400;
      const g = ac.createGain(); g.gain.value = 0.55;
      src.connect(lpf); lpf.connect(g); g.connect(ac.destination); src.start(t0);
    } catch (e) {}
  }
  stopEngine() {
    clearTimeout(this.goTimer);
    this.setState({ phase: 'off' });
  }
  envFor() {
    const p = Object.assign({}, this.props || {}, (this.state && this.state.tod) ? { timeOfDay: this.state.tod } : {});
    let tz = 'UTC';
    try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC'; } catch (e) {}
    const now = new Date();
    const h = now.getHours() + now.getMinutes() / 60;
    const auto = h >= 5 && h < 10 ? 'morning' : h >= 10 && h < 17 ? 'day' : h >= 17 && h < 19.5 ? 'evening' : 'night';
    const period = p.timeOfDay && p.timeOfDay !== 'auto' ? p.timeOfDay : auto;
    const indiaTz = /^Asia\/(Kolkata|Calcutta)$/.test(tz);
    const region = p.region && p.region !== 'auto' ? p.region : (indiaTz ? 'india' : 'world');
    const lht = /^(Asia\/(Kolkata|Calcutta|Colombo|Dhaka|Karachi|Kathmandu|Thimphu|Tokyo|Singapore|Kuala_Lumpur|Hong_Kong|Macau|Bangkok|Jakarta|Makassar|Jayapura|Brunei)|Europe\/(London|Dublin|Isle_of_Man|Jersey|Guernsey)|Australia\/.*|Pacific\/(Auckland|Fiji)|Africa\/(Johannesburg|Nairobi|Dar_es_Salaam|Kampala|Harare|Lusaka|Maputo|Gaborone|Windhoek|Maseru|Mbabane)|America\/(Jamaica|Barbados|Guyana|Port_of_Spain|Nassau))$/.test(tz);
    const leftHand = region === 'india' ? true : (p.region === 'world' ? false : lht);
    const city = (tz.split('/').pop() || 'UTC').replace(/_/g, ' ').replace('Calcutta', 'Kolkata');
    let time = '';
    try { time = now.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }); } catch (e) {}
    const PAL = {
      morning: { skyTop: '#8ec5ea', skyBot: '#ffd3a1', grass1: '#a7c98a', grass2: '#9cc07f', road1: '#56534d', road2: '#524f49', lane: '#f6f0dc', fog: '#f3dcc0', bld: '#b7a49c', sun: '#ffcf5c', sunX: 0.2, sunY: 0.25, label: 'Morning drive' },
      day: { skyTop: '#4d9de0', skyBot: '#cde9f7', grass1: '#9ccc7c', grass2: '#90c170', road1: '#4a4a47', road2: '#464643', lane: '#ffffff', fog: '#cde9f7', bld: '#9fb3c8', sun: '#fff3b0', sunX: 0.72, sunY: 0.8, label: 'Daytime drive' },
      evening: { skyTop: '#2c2350', skyBot: '#f2894a', grass1: '#5d7346', grass2: '#566b40', road1: '#34322f', road2: '#31302d', lane: '#e9e0c4', fog: '#c9744a', bld: '#4e3a5e', sun: '#ff9a3c', sunX: 0.8, sunY: 0.12, label: 'Sunset drive' },
      night: { skyTop: '#03060f', skyBot: '#172041', grass1: '#0f170f', grass2: '#0c140c', road1: '#1c1c1d', road2: '#19191a', lane: '#d8c46a', fog: '#0b1124', bld: '#0d1226', sun: '#f4f1de', sunX: 0.75, sunY: 0.7, label: 'Night drive' }
    };
    const pal = PAL[period] || PAL.day;
    const kerb = region === 'india' ? ['#14140f', '#ffd21f'] : ['#f6f0dc', '#c9452f'];
    return Object.assign({ period, region, leftHand, city, time, kerb, night: period === 'night' }, pal,
      { hud: city + ' · ' + time + ' · ' + pal.label + ' · ' + (leftHand ? 'Left-hand traffic' : 'Right-hand traffic') });
  }
  build() {
    const SEG = 200;
    const segs = [];
    const lastY = () => (segs.length ? segs[segs.length - 1].p2.y : 0);
    const addSeg = (curve, y) => {
      const n = segs.length;
      segs.push({ i: n, curve, sprites: [], p1: { x: 0, y: lastY(), z: n * SEG }, p2: { x: 0, y, z: (n + 1) * SEG } });
    };
    const ease = (a, b, t) => a + (b - a) * (-Math.cos(t * Math.PI) / 2 + 0.5);
    const easeIn = (a, b, t) => a + (b - a) * t * t;
    const road = (enter, hold, leave, curve, hill) => {
      const y0 = lastY(), y1 = y0 + hill * SEG, tot = enter + hold + leave;
      for (let n = 0; n < enter; n++) addSeg(easeIn(0, curve, n / enter), ease(y0, y1, n / tot));
      for (let n = 0; n < hold; n++) addSeg(curve, ease(y0, y1, (enter + n) / tot));
      for (let n = 0; n < leave; n++) addSeg(ease(curve, 0, n / leave), ease(y0, y1, (enter + hold + n) / tot));
    };
    [[25, 60, 25, 0, 0], [25, 50, 25, 2.2, 18], [25, 50, 25, 0, -18], [25, 80, 25, -3, 0], [25, 50, 25, 0, 26], [25, 60, 25, 3.5, -26], [25, 50, 25, -2, 0], [25, 40, 25, 0, 0]].forEach((r) => road.apply(null, r));
    const rules = [1, 2, 3, 4, 5];
    segs.forEach((s, i) => {
      if (i % 16 === 0) { s.sprites.push({ k: 'lamp', x: -1.4 }); s.sprites.push({ k: 'lamp', x: 1.4 }); }
      if (i % 9 === 4) s.sprites.push({ k: 'tree', x: (i % 18 === 4 ? -1 : 1) * (2.1 + (i % 5) * 0.3) });
      if (i % 70 === 8) s.sprites.push({ k: 'hosp', x: (((i / 70) | 0) % 2 ? -1 : 1) * 3.4 });
      if (i % 70 === 58) s.sprites.push({ k: 'hsign', x: (((i / 70) | 0) % 2 ? 1 : -1) * 1.75 });
      if (i % 70 === 35) s.sprites.push({ k: 'rule', n: rules[(i / 70 | 0) % 5], x: (((i / 70) | 0) % 2 ? 1 : -1) * 1.95 });
    });
    this.segs = segs; this.SEG = SEG; this.trackLen = segs.length * SEG;
    this.pos = 0; this.skyOff = 0; this.wheelA = 0;
    let seed = 7; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
    this.bld = Array.from({ length: 46 }, () => ({ w: 30 + rnd() * 50, h: 20 + rnd() * 70, lit: Array.from({ length: 24 }, () => rnd() < 0.45) }));
    this.stars = Array.from({ length: 90 }, () => ({ x: rnd(), y: rnd(), r: rnd() * 1.3 + 0.3 }));
    this.cars = [];
    for (let i = 0; i < 6; i++) this.cars.push({ z: (i * 0.17 + 0.05) * this.trackLen, lane: 'same', kind: i === 1 ? 'amb' : (i % 2 ? 'car' : 'auto'), col: ['#c9452f', '#f6f0dc', '#2c6fd1', '#ffd21f', '#3a3a30', '#2b8a46'][i] });
    for (let i = 0; i < 6; i++) this.cars.push({ z: (i * 0.165 + 0.12) * this.trackLen, lane: 'opp', kind: i === 2 ? 'amb' : (i % 3 === 1 ? 'auto' : 'car'), col: ['#f6f0dc', '#c9452f', '#3a3a30', '#2c6fd1', '#e9e0c4', '#7a1f1f'][i] });
  }
  startLoop() {
    const still = this.mq && this.mq.matches;
    let last = performance.now();
    const step = (t) => {
      const dt = Math.max(0, Math.min(0.05, (t - last) / 1000)); last = Math.max(last, t);
      if (!still) this.update(dt, t / 1000);
      this.draw(t / 1000);
      if (!still) this.raf = requestAnimationFrame(step);
    };
    this.raf = requestAnimationFrame(step);
  }
  stopLoop() { if (this.raf) cancelAnimationFrame(this.raf); this.raf = 0; }
  update(dt, t) {
    const L = this.trackLen, ph = (this.state && this.state.phase) || 'off';
    const goal = ph === 'drive' ? 6200 : 0;
    this.speed = (this.speed || 0) + (goal - (this.speed || 0)) * Math.min(1, dt * (goal ? 0.7 : 3));
    const SPEED = this.speed;
    this.pos = (((this.pos + SPEED * dt) % L) + L) % L;
    const seg = this.segs[Math.floor(this.pos / this.SEG) % this.segs.length];
    if (!seg) return;
    this.skyOff += seg.curve * dt * 0.035 * (SPEED / 6200);
    this.cars.forEach((c) => {
      const v = (c.lane === 'same' ? (c.kind === 'auto' ? 3300 : 4200) : -5200) * (ph === 'drive' ? 1 : 0.6);
      c.z = (c.z + v * dt + L) % L;
    });
    const target = seg.curve * 7 + Math.sin(t * 0.6) * 2;
    this.wheelA += (target - this.wheelA) * Math.min(1, dt * 3);
    if (this.wheel) this.wheel.style.transform = 'rotate(' + this.wheelA.toFixed(2) + 'deg)';
  }
  draw(t) {
    this.drawMain(t);
    const src = this.cv, cv2 = this.cv2;
    if (!src || !cv2 || !src.width) return;
    const W = Math.max(1, cv2.clientWidth), H = Math.max(1, cv2.clientHeight), dpr = Math.min(1.5, window.devicePixelRatio || 1);
    if (cv2.width !== Math.round(W * dpr) || cv2.height !== Math.round(H * dpr)) { cv2.width = Math.round(W * dpr); cv2.height = Math.round(H * dpr); }
    const g = cv2.getContext('2d');
    const sc = Math.max(cv2.width / src.width, cv2.height / src.height);
    const dw = src.width * sc, dh = src.height * sc;
    g.drawImage(src, (cv2.width - dw) / 2, (cv2.height - dh) * 0.55, dw, dh);
  }
  drawMain(t) {
    const cv = this.cv; if (!cv) return;
    const dpr = Math.min(1.5, window.devicePixelRatio || 1);
    const W = Math.max(1, cv.clientWidth), H = Math.max(1, cv.clientHeight);
    if (cv.width !== Math.round(W * dpr) || cv.height !== Math.round(H * dpr)) { cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); }
    const g = cv.getContext('2d'); g.setTransform(dpr, 0, 0, dpr, 0, 0);
    const E = this.env || this.envFor();
    const segs = this.segs, N = segs.length, SEG = this.SEG, RW = 2000, CAMH = 1050, DEPTH = 0.84, DRAW = 200;
    const hz = H * 0.41;
    const side = E.leftHand ? -1 : 1;
    const playerX = side * 0.3 + Math.sin(t * 0.5) * 0.03;
    // sky
    const sky = g.createLinearGradient(0, 0, 0, hz); sky.addColorStop(0, E.skyTop); sky.addColorStop(1, E.skyBot);
    g.fillStyle = sky; g.fillRect(0, 0, W, hz + 2);
    if (E.night) { g.fillStyle = '#ffffff'; this.stars.forEach((s) => { g.globalAlpha = 0.4 + 0.6 * Math.abs(Math.sin(t * 0.8 + s.x * 40)); g.beginPath(); g.arc(((s.x - this.skyOff * 0.2) % 1 + 1) % 1 * W, s.y * hz * 0.9, s.r, 0, 7); g.fill(); }); g.globalAlpha = 1; }
    const sx = ((E.sunX - this.skyOff * 0.5) % 1 + 1) % 1 * W, sy = hz - E.sunY * hz * 0.8;
    g.save(); g.shadowColor = E.sun; g.shadowBlur = E.night ? 30 : 60; g.fillStyle = E.sun; g.beginPath(); g.arc(sx, sy, E.night ? 22 : 34, 0, 7); g.fill(); g.restore();
    if (E.night) { g.fillStyle = E.skyTop; g.beginPath(); g.arc(sx + 9, sy - 5, 20, 0, 7); g.fill(); }
    // skyline
    let tot = 0; this.bld.forEach((b) => (tot += b.w + 4));
    let bx = -(((this.skyOff * W * 0.6) % tot) + tot) % tot - tot;
    while (bx < W) {
      for (const b of this.bld) {
        g.fillStyle = E.bld; g.fillRect(bx, hz - b.h, b.w, b.h + 2);
        if (b.w > 66 && b.h > 40) { const qx = bx + b.w / 2, qy = hz - b.h - 9; g.fillStyle = '#fff'; g.fillRect(qx - 8, qy - 8, 16, 16); g.fillStyle = '#e5402b'; g.fillRect(qx - 6, qy - 2, 12, 4); g.fillRect(qx - 2, qy - 6, 4, 12); }
        if (E.night || E.period === 'evening') { g.fillStyle = E.night ? '#ffd36b' : 'rgba(255,214,120,.55)'; let k = 0; for (let yy = hz - b.h + 6; yy < hz - 4; yy += 9) for (let xx = bx + 5; xx < bx + b.w - 5; xx += 8) { if (b.lit[k++ % 24]) g.fillRect(xx, yy, 3, 4); } }
        bx += b.w + 4; if (bx > W) break;
      }
    }
    // road
    const base = Math.floor(this.pos / SEG) % N, pct = (this.pos % SEG) / SEG;
    const camY = CAMH + segs[base].p1.y + (segs[base].p2.y - segs[base].p1.y) * pct;
    let x = 0, dx = -(segs[base].curve * pct), maxy = H;
    const proj = (p, cx, cz, loop) => { const Z = p.z + loop - cz; const sc = DEPTH / Z; return { x: W / 2 + sc * (p.x - cx) * W / 2, y: hz - sc * (p.y - camY) * H / 2, w: sc * RW * W / 2, sc }; };
    const vis = [];
    for (let n = 0; n < DRAW; n++) {
      const s = segs[(base + n) % N]; const loop = (base + n) >= N ? this.trackLen : 0;
      const a = proj(s.p1, playerX * RW - x, this.pos, loop); const b = proj(s.p2, playerX * RW - x - dx, this.pos, loop);
      x += dx; dx += s.curve;
      if (s.p1.z + loop - this.pos <= 1 || b.y >= a.y || b.y >= maxy) { continue; }
      const fogA = Math.min(0.85, Math.pow(n / DRAW, 1.6));
      const alt = Math.floor((base + n) / 3) % 2;
      g.fillStyle = alt ? E.grass1 : E.grass2; g.fillRect(0, b.y, W, a.y - b.y + 1);
      const poly = (x1, y1, w1, x2, y2, w2, c) => { g.fillStyle = c; g.beginPath(); g.moveTo(x1 - w1, y1); g.lineTo(x2 - w2, y2); g.lineTo(x2 + w2, y2); g.lineTo(x1 + w1, y1); g.closePath(); g.fill(); };
      poly(a.x, a.y, a.w * 1.12, b.x, b.y, b.w * 1.12, E.kerb[alt]);
      poly(a.x, a.y, a.w, b.x, b.y, b.w, alt ? E.road1 : E.road2);
      const lw = (w) => Math.max(1, w / 60);
      poly(a.x, a.y, lw(a.w) * 1.4, b.x, b.y, lw(b.w) * 1.4, E.lane);
      if (alt) { [-0.5, 0.5].forEach((o) => poly(a.x + a.w * o, a.y, lw(a.w), b.x + b.w * o, b.y, lw(b.w), E.lane)); }
      if (fogA > 0.02) { g.globalAlpha = fogA; g.fillStyle = E.fog; g.fillRect(0, b.y, W, a.y - b.y + 1); g.globalAlpha = 1; }
      vis.push({ s, a, n, clip: maxy, loop });
      maxy = b.y;
    }
    // sprites + cars, far to near
    const carsBySeg = {};
    this.cars.forEach((c) => { const si = Math.floor(c.z / SEG) % N; (carsBySeg[si] = carsBySeg[si] || []).push(c); });
    for (let k = vis.length - 1; k >= 0; k--) {
      const { s, a, n, clip } = vis[k];
      const shade = E.night ? 1 : 1;
      g.save(); g.beginPath(); g.rect(0, 0, W, clip); g.clip();
      s.sprites.forEach((sp) => this.sprite(g, sp, a.x + a.w * sp.x, a.y, a.sc * W / 2, E, n));
      (carsBySeg[s.i] || []).forEach((c) => {
        const off = c.lane === 'same' ? side * 0.74 : -side * (c.kind === 'auto' ? 0.72 : 0.3);
        this.vehicle(g, c, a.x + a.w * off, a.y, a.sc * W / 2, E, c.lane === 'same');
      });
      g.restore();
    }
    // night headlights
    if (E.night) {
      g.save(); g.globalCompositeOperation = 'lighter';
      const cx = W / 2 - side * W * 0.02;
      const hl = g.createRadialGradient(cx, H * 0.95, 10, cx, H * 0.7, H * 0.55);
      hl.addColorStop(0, 'rgba(255,240,190,.35)'); hl.addColorStop(1, 'rgba(255,240,190,0)');
      g.fillStyle = hl; g.beginPath(); g.moveTo(cx - W * 0.35, H); g.lineTo(cx - W * 0.05, hz + 8); g.lineTo(cx + W * 0.05, hz + 8); g.lineTo(cx + W * 0.35, H); g.closePath(); g.fill();
      g.restore();
    }
  }
  sprite(g, sp, x, y, s, E, n) {
    if (sp.k === 'lamp') {
      const h = 1700 * s, w = Math.max(1, 50 * s);
      g.fillStyle = E.night ? '#2a2a2a' : '#6b6a5c'; g.fillRect(x - w / 2, y - h, w, h);
      const arm = 300 * s * (sp.x < 0 ? 1 : -1); g.fillRect(Math.min(x, x + arm), y - h, Math.abs(arm), w);
      if (E.night) { g.save(); g.shadowColor = '#ffd36b'; g.shadowBlur = 40 * s * 10; g.fillStyle = '#fff1b8'; g.beginPath(); g.arc(x + arm, y - h + w * 2, Math.max(1.5, 70 * s), 0, 7); g.fill(); g.restore(); }
    } else if (sp.k === 'tree') {
      const h = 1600 * s, r = 480 * s;
      g.fillStyle = E.night ? '#1a120a' : '#6b4a2b'; g.fillRect(x - r * 0.12, y - h * 0.5, r * 0.24, h * 0.5);
      g.fillStyle = E.night ? '#0e1a0e' : (E.period === 'evening' ? '#3f5a34' : '#3e8e3a'); g.beginPath(); g.arc(x, y - h * 0.62, r, 0, 7); g.fill();
    } else if (sp.k === 'hosp') {
      const w = 3000 * s, h = 2100 * s; if (w < 3) return;
      const L = x - w / 2, T = y - h;
      g.fillStyle = E.night ? '#2b3350' : '#f6f0dc'; g.fillRect(L, T, w, h);
      g.fillStyle = E.night ? '#1d2438' : '#d9cfae'; g.fillRect(L, T, w, h * 0.06);
      g.fillStyle = E.night ? '#3a4466' : '#e7dcbc'; g.fillRect(L + w * 0.62, T - h * 0.28, w * 0.38, h * 0.28);
      const cols = 6, rows = 5;
      for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
        const lit = E.night ? ((r * 7 + c * 3) % 4 !== 0) : false;
        g.fillStyle = lit ? '#ffe9a6' : (E.night ? '#141a2b' : '#8fb4cf');
        g.fillRect(L + w * (0.06 + c * 0.15), T + h * (0.14 + r * 0.14), w * 0.09, h * 0.08);
      }
      g.fillStyle = '#e5402b'; g.fillRect(L + w * 0.08, y - h * 0.2, w * 0.5, h * 0.07);
      if (w > 60) { g.fillStyle = '#fff'; g.font = 'bold ' + Math.max(6, h * 0.05) + 'px JetBrains Mono, monospace'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('EMERGENCY', L + w * 0.33, y - h * 0.165); }
      g.fillStyle = E.night ? '#0d1220' : '#3a3a30'; g.fillRect(L + w * 0.22, y - h * 0.12, w * 0.22, h * 0.12);
      const cx = L + w * 0.81, cy2 = T - h * 0.14, r2 = h * 0.12;
      g.save(); if (E.night || E.period === 'evening') { g.shadowColor = '#ff5a4a'; g.shadowBlur = 30; }
      g.fillStyle = '#fff'; g.beginPath(); g.arc(cx, cy2, r2, 0, 7); g.fill();
      g.fillStyle = '#e5402b'; g.fillRect(cx - r2 * 0.62, cy2 - r2 * 0.2, r2 * 1.24, r2 * 0.4); g.fillRect(cx - r2 * 0.2, cy2 - r2 * 0.62, r2 * 0.4, r2 * 1.24);
      g.restore();
      g.fillStyle = '#2c6fd1'; g.fillRect(L + w * 0.68, y - h * 0.34, w * 0.2, h * 0.2);
      if (w > 40) { g.fillStyle = '#fff'; g.font = (h * 0.15) + 'px Bungee, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('H', L + w * 0.78, y - h * 0.235); }
    } else if (sp.k === 'hsign') {
      const sz = 820 * s, post = 1250 * s, px = Math.max(1, 50 * s);
      g.fillStyle = '#6b6a5c'; g.fillRect(x - px / 2, y - post, px, post);
      const cy = y - post - sz * 0.5;
      g.fillStyle = '#2c6fd1'; g.fillRect(x - sz / 2, cy - sz / 2, sz, sz);
      g.strokeStyle = '#fff'; g.lineWidth = Math.max(1, sz * 0.05); g.strokeRect(x - sz * 0.44, cy - sz * 0.44, sz * 0.88, sz * 0.88);
      g.fillStyle = '#fff'; g.font = (sz * 0.55) + 'px Bungee, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('H', x, cy + sz * 0.03);
      if (sz > 30) { g.fillStyle = '#f6f0dc'; g.fillRect(x - sz * 0.75, cy + sz * 0.56, sz * 1.5, sz * 0.3); g.fillStyle = '#14140f'; g.font = 'bold ' + (sz * 0.15) + 'px JetBrains Mono, monospace'; g.fillText('HOSPITAL ZONE', x, cy + sz * 0.71); }
    } else if (sp.k === 'rule') {
      const sz = 900 * s, post = 1300 * s, px = Math.max(1, 50 * s);
      g.fillStyle = '#6b6a5c'; g.fillRect(x - px / 2, y - post, px, post);
      const cy = y - post - sz * 0.5;
      const lab = ['RULE 1 · PATIENT DATA STAYS OUT', 'RULE 2 · ASK BEFORE YOU TRY', 'RULE 3 · CHECK BEFORE YOU SEND', 'RULE 4 · SPOT AI-MADE SCAMS', 'RULE 5 · REPORT IT FAST'][sp.n - 1];
      g.save();
      if (sp.n === 1) { g.fillStyle = '#fff'; g.beginPath(); g.arc(x, cy, sz / 2, 0, 7); g.fill(); g.lineWidth = sz * 0.12; g.strokeStyle = '#e5402b'; g.stroke(); g.fillStyle = '#14140f'; g.fillRect(x - sz * 0.16, cy - sz * 0.02, sz * 0.32, sz * 0.22); g.lineWidth = sz * 0.05; g.beginPath(); g.arc(x, cy - sz * 0.02, sz * 0.1, Math.PI, 0); g.stroke(); }
      else if (sp.n === 2) { g.translate(x, cy); g.rotate(Math.PI / 4); g.fillStyle = '#ffd21f'; g.fillRect(-sz * 0.36, -sz * 0.36, sz * 0.72, sz * 0.72); g.lineWidth = sz * 0.05; g.strokeStyle = '#14140f'; g.strokeRect(-sz * 0.36, -sz * 0.36, sz * 0.72, sz * 0.72); g.rotate(-Math.PI / 4); g.fillStyle = '#14140f'; g.font = 'bold ' + (sz * 0.5) + 'px Bungee, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('!', 0, sz * 0.03); }
      else if (sp.n === 3) { g.fillStyle = '#2c6fd1'; g.beginPath(); g.arc(x, cy, sz / 2, 0, 7); g.fill(); g.strokeStyle = '#fff'; g.lineWidth = sz * 0.06; g.beginPath(); g.arc(x, cy, sz * 0.28, 0, 7); g.stroke(); g.beginPath(); g.moveTo(x - sz * 0.28, cy); g.lineTo(x + sz * 0.28, cy); g.moveTo(x, cy); g.lineTo(x, cy + sz * 0.28); g.stroke(); }
      else if (sp.n === 4) { g.fillStyle = '#2b8a46'; g.fillRect(x - sz * 0.7, cy - sz * 0.35, sz * 1.4, sz * 0.7); g.strokeStyle = '#fff'; g.lineWidth = sz * 0.04; g.strokeRect(x - sz * 0.66, cy - sz * 0.31, sz * 1.32, sz * 0.62); g.fillStyle = '#fff'; g.font = 'bold ' + (sz * 0.2) + 'px JetBrains Mono, monospace'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('SPOT AI', x, cy - sz * 0.08); g.font = (sz * 0.13) + 'px JetBrains Mono, monospace'; g.fillText('SCAMS', x, cy + sz * 0.15); }
      else { g.fillStyle = '#e5402b'; g.beginPath(); for (let i = 0; i < 8; i++) { const an = Math.PI / 8 + i * Math.PI / 4; g.lineTo(x + Math.cos(an) * sz / 2, cy + Math.sin(an) * sz / 2); } g.closePath(); g.fill(); g.fillStyle = '#fff'; g.font = (sz * 0.17) + 'px Bungee, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('REPORT', x, cy - sz * 0.1); g.fillText('IT FAST', x, cy + sz * 0.12); }
      g.restore();
      if (sz > 26) { const fs = Math.max(6, sz * 0.1); g.font = 'bold ' + fs + 'px JetBrains Mono, monospace'; const tw = g.measureText(lab).width; g.fillStyle = '#fff'; g.fillRect(x - tw / 2 - fs * 0.4, y - post + fs * 0.4, tw + fs * 0.8, fs * 1.5); g.fillStyle = '#14140f'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(lab, x, y - post + fs * 1.15); }
    }
  }
  vehicle(g, c, x, y, s, E, away) {
    if (c.kind === 'amb') c = Object.assign({}, c, { col: '#f7f5ec' });
    const auto = c.kind === 'auto';
    const w = (auto ? 520 : 760) * s, h = (auto ? 620 : 440) * s;
    if (w < 2) return;
    g.save();
    g.fillStyle = 'rgba(0,0,0,.35)'; g.fillRect(x - w * 0.55, y - h * 0.06, w * 1.1, h * 0.1);
    if (auto) {
      g.fillStyle = '#2b8a46'; g.fillRect(x - w / 2, y - h * 0.45, w, h * 0.4);
      g.fillStyle = '#ffd21f'; g.beginPath(); g.moveTo(x - w * 0.5, y - h * 0.45); g.quadraticCurveTo(x - w * 0.5, y - h, x, y - h); g.quadraticCurveTo(x + w * 0.5, y - h, x + w * 0.5, y - h * 0.45); g.closePath(); g.fill();
      g.fillStyle = '#14140f'; g.fillRect(x - w * 0.36, y - h * 0.82, w * 0.72, h * 0.3);
    } else {
      g.fillStyle = c.col; g.beginPath(); g.moveTo(x - w / 2, y - h * 0.1); g.lineTo(x - w / 2, y - h * 0.55); g.quadraticCurveTo(x - w * 0.4, y - h, x - w * 0.25, y - h); g.lineTo(x + w * 0.25, y - h); g.quadraticCurveTo(x + w * 0.4, y - h, x + w / 2, y - h * 0.55); g.lineTo(x + w / 2, y - h * 0.1); g.closePath(); g.fill();
      g.fillStyle = E.night ? '#0b0f18' : '#1c2a33'; g.fillRect(x - w * 0.34, y - h * 0.9, w * 0.68, h * 0.3);
    }
    g.fillStyle = '#14140f'; g.fillRect(x - w * 0.46, y - h * 0.12, w * 0.18, h * 0.12); g.fillRect(x + w * 0.28, y - h * 0.12, w * 0.18, h * 0.12);
    const lc = away ? '#ff3b2f' : '#fff6c4';
    if (E.night || E.period === 'evening') { g.shadowColor = lc; g.shadowBlur = Math.max(6, w * 0.25); }
    g.fillStyle = lc; g.fillRect(x - w * 0.44, y - h * 0.38, w * 0.16, h * 0.08); g.fillRect(x + w * 0.28, y - h * 0.38, w * 0.16, h * 0.08);
    if (c.kind === 'amb') {
      const tt = performance.now() / 1000;
      g.fillStyle = '#e5402b'; g.fillRect(x - w / 2, y - h * 0.42, w, h * 0.1);
      const blink = Math.floor(tt * 6) % 2;
      g.save(); g.shadowBlur = 25; g.shadowColor = blink ? '#3d8bff' : '#ff3b30';
      g.fillStyle = blink ? '#3d8bff' : '#20304f'; g.fillRect(x - w * 0.28, y - h * 1.08, w * 0.24, h * 0.1);
      g.shadowColor = blink ? '#ff3b30' : '#3d8bff';
      g.fillStyle = blink ? '#5a1d18' : '#ff3b30'; g.fillRect(x + w * 0.04, y - h * 1.08, w * 0.24, h * 0.1);
      g.restore();
      if (w > 24) { const cs = h * 0.16, cx = x, cy = y - h * 0.58; g.fillStyle = '#e5402b'; g.fillRect(cx - cs, cy - cs * 0.33, cs * 2, cs * 0.66); g.fillRect(cx - cs * 0.33, cy - cs, cs * 0.66, cs * 2); }
    }
    g.restore();
  }
  __rv0() {
    this.env = this.envFor();
    if (!this.setCanvas) { this.setCanvas2 = (el) => { this.cv2 = el; }; this.setCanvas = (el) => { this.cv = el; }; this.setWheel = (el) => { this.wheel = el; }; }
    const st = this.state || {};
    const ph = st.phase || 'off';
    if (!this.pickers) { this.pickers = {}; ['auto', 'morning', 'day', 'evening', 'night'].forEach((k) => { this.pickers[k] = () => this.setState({ tod: k === 'auto' ? null : k }); }); this.startFn = () => this.startEngine(); this.stopFn = () => this.stopEngine(); }
    const cur = st.tod || 'auto';
    const todBtns = [['auto', 'Live'], ['morning', 'Morning'], ['day', 'Day'], ['evening', 'Sunset'], ['night', 'Night']].map(([k, label]) => ({ label, pick: this.pickers[k], on: cur === k ? 'true' : 'false', bg: cur === k ? '#ffd21f' : 'transparent', fg: cur === k ? '#14140f' : '#f0e3bd' }));
    const THEMES = {
      morning: { key: 'morning', pg: '#f5ead0', pg2: '#fbf5e4', tx: '#14140f', sun: '#ffd94a', ln: '#14140f' },
      day: { key: 'day', pg: '#f0e3bd', pg2: '#f6f0dc', tx: '#14140f', sun: '#ffd21f', ln: '#14140f' },
      evening: { key: 'evening', pg: '#f1c9a0', pg2: '#f7dcc2', tx: '#1d140f', sun: '#ffb43a', ln: '#14140f' },
      night: { key: 'night', pg: '#10172a', pg2: '#18213a', tx: '#f0e3bd', sun: '#ffd21f', ln: '#f0e3bd' }
    };
    const th = THEMES[(this.env && this.env.period) || 'day'] || THEMES.day;
    if (!this.cPick) { this.cPick = [0, 1, 2, 3].map((i) => () => this.setState({ cstep: i })); this.tPick = [0, 1, 2, 3].map((i) => () => this.setState({ track: i })); }
    const ci = typeof st.cstep === 'number' ? st.cstep : 0, ti = typeof st.track === 'number' ? st.track : 0;
    const CS = [['The Clinical Traffic Light', 'What patient information can go where'], ['The Highway Code', '5 rules for AI in patient care'], ['Our Hospital AI Policy', '15 cards · agree one at a time'], ['Your Clinical License', 'Valid for 90 days']];
    const csteps = CS.map(([t, d], i) => ({ n: String(i + 1), t, d, pick: this.cPick[i], on: ci === i ? 'true' : 'false', bg: ci === i ? '#ffd21f' : '#fff', sh: ci === i ? '6px 6px 0 #14140f' : '3px 3px 0 #14140f', tf: ci === i ? 'translateX(8px)' : 'none', dot: i < ci ? '#2fb45a' : (ci === i ? '#e5402b' : '#f6f0dc'), dotFg: i <= ci ? '#fff' : '#14140f' }));
    const CPRE = [
      { kick: 'RULE 1 · QUICK QUESTION', prog: 25, t: 'The Clinical Traffic Light', body: 'One rule to run before anything goes into an AI tool.', footK: 'QUICK CHECK', foot: 'A colleague pastes a discharge summary, with the patient’s name, into a free chatbot to simplify it for the family. Which light is that?',
        lights: [{ k: 'GREEN', c: '#2fb45a', v: 'General medical questions, summarising published guidelines, drafting patient leaflets with no patient details.' }, { k: 'AMBER', c: '#ffb020', v: 'Notes and letters only in approved, contracted tools such as your hospital’s ambient scribe, reviewed before you sign. De-identified cases for teaching.' }, { k: 'RED', c: '#e5402b', v: 'Identifiable patient information in any unapproved tool. Acting on AI output for diagnosis or treatment without your own clinical review.' }] },
      { kick: 'RULE 2 · 5 HABITS', prog: 50, t: 'The Highway Code', body: 'Five rules that apply to every AI tool, now and later.', footK: 'NEXT', foot: 'Then the policy cards, one at a time.',
        rules: [{ n: '1', t: 'Keep patients private', v: 'Run the Traffic Light every time.' }, { n: '2', t: 'Check before it reaches a patient', v: 'Check AI output against the record, guidelines and your own judgement.' }, { n: '3', t: 'You’re still responsible', v: 'AI drafts and suggests; you decide, and you sign.' }, { n: '4', t: 'If in doubt, ask a person', v: 'A colleague or your AI contact is always the safer route.' }, { n: '5', t: 'Say when AI is listening', v: 'Tell patients before a tool records or takes notes.' }] },
      { kick: '15 CARDS · ONE AT A TIME', prog: 75, t: 'Our Hospital AI Policy', body: 'Your hospital’s AI policy as 15 short cards, already written with recommended rules. Your AI lead approves or changes them once; everyone reads a card, taps “I agree”, and the next one appears.', footK: 'QUICK CHECK', foot: 'Several cards have a short question to get right before “I agree”.' },
      { kick: 'LICENSED', prog: 100, t: 'Congratulations, [Name].', body: 'You’re licensed to use AI at [Hospital] until [date]. Download it or add it to your professional development record.', footK: 'RENEWAL', foot: 'Every 90 days: agree to the cards again. If a card changes sooner, the license is on hold until the new one is read.' }
    ];
    const cpre = Object.assign({ lights: [], rules: [], isPolicy: ci === 2, isLight: ci === 0, isCode: ci === 1, isLic: ci === 3 }, CPRE[ci]);
    const TR = [
      { k: 'TRACK 1', t: 'Patient access', d: 'Front desk, scheduling, call centre', kick: 'TRACK 1 · FRONT DESK, SCHEDULING, CALL CENTRE', role: 'Patient access', body: 'The people patients meet first handle names, dates of birth and insurance details all day. They learn where that information can and can’t go, and how to spot a fake caller.', tiles: [{ k: 'RED EXAMPLE', c: '#e5402b', v: 'Pasting a patient list into a chatbot' }, { k: 'GREEN EXAMPLE', c: '#2fb45a', v: 'Rewording a general appointment letter' }, { k: 'WATCH FOR', c: '#2c6fd1', v: 'Voice-cloned calls asking for records' }], cards: ['Phone and email scams using AI-cloned voices of doctors or patients', 'Writing clear patient messages with approved tools', 'When to pass a question to a clinician'] },
      { k: 'TRACK 2', t: 'Finance', d: 'Revenue cycle, billing, coding, purchasing', kick: 'TRACK 2 · REVENUE CYCLE, BILLING, CODING, PURCHASING', role: 'Revenue cycle', body: 'Claims and invoices carry identifiers that must never leave approved systems. Finance staff learn safe uses of AI for coding queries and how to catch AI-made invoice fraud.', tiles: [{ k: 'RED EXAMPLE', c: '#e5402b', v: 'A claim with patient identifiers in a free tool' }, { k: 'AMBER EXAMPLE', c: '#ffb020', v: 'A de-identified coding query in an approved tool' }, { k: 'WATCH FOR', c: '#2c6fd1', v: 'Fake supplier invoices and bank-detail changes' }], cards: ['Coding and documentation queries without identifiers', 'Spotting AI-written invoice and payment fraud', 'Approving AI features inside finance software'] },
      { k: 'TRACK 3', t: 'HR & operations', d: 'HR, rotas, facilities, communications', kick: 'TRACK 3 · HR, ROTAS, FACILITIES, COMMUNICATIONS', role: 'Human resources', body: 'Staff records are confidential too. HR and operations teams learn to use AI for drafting and planning without exposing colleagues’ personal data.', tiles: [{ k: 'RED EXAMPLE', c: '#e5402b', v: 'Staff HR files or sickness records in AI' }, { k: 'GREEN EXAMPLE', c: '#2fb45a', v: 'Drafting a job advert or newsletter' }, { k: 'WATCH FOR', c: '#2c6fd1', v: 'AI-made fake job applicants and documents' }], cards: ['Writing job adverts and policies with AI, safely', 'Keeping rota and HR data out of unapproved tools', 'Checking AI-written public statements before they go out'] },
      { k: 'TRACK 4', t: 'IT & leaders', d: 'IT, security, executives, board', kick: 'TRACK 4 · IT, SECURITY, EXECUTIVES, BOARD', role: 'IT security', body: 'Leaders set the rules and approve the tools. This track covers deciding app requests, shadow AI, vendor data agreements and reporting AI governance to the board.', tiles: [{ k: 'DECIDES', c: '#e5402b', v: 'App requests: approve, reject or ask' }, { k: 'OWNS', c: '#2fb45a', v: 'The approved-tools list' }, { k: 'REPORTS', c: '#2c6fd1', v: 'Coverage by department to the board' }], cards: ['Finding and replacing shadow AI with approved tools', 'Vendor agreements that cover patient data', 'What to report to the board, and how often'] }
    ];
    const trackBtns = TR.map((x, i) => ({ k: x.k, t: x.t, d: x.d, pick: this.tPick[i], on: ti === i ? 'true' : 'false', bg: ti === i ? '#2c6fd1' : '#fff', fg: ti === i ? '#fff' : '#14140f', sh: ti === i ? '6px 6px 0 #14140f' : '3px 3px 0 #14140f', tf: ti === i ? 'translateY(-4px)' : 'none' }));
    const trk = Object.assign({ key: 't' + ti }, TR[ti]);
    const hosp = {
      csteps, cpre, cstepKey: 'c' + ci, trackBtns, trk,
      lanes: [
        { anim: 'rl', col: '#e5402b', tag: 'LANE 1 · CLINICAL STAFF', title: 'The Clinical License.', body: 'Doctors, nurses, pharmacists and allied health professionals agree to your Hospital AI Policy point by point, learn what patient information may go where, and how to check AI output before it reaches a patient.', stats: [{ v: '10 MIN', k: 'TO LICENSED' }, { v: '15', k: 'POLICY CARDS' }, { v: '5', k: 'HIGHWAY RULES' }], cta: 'Explore the clinical lane →', href: '#clinical' },
        { anim: 'rr', col: '#2c6fd1', tag: 'LANE 2 · NON-CLINICAL STAFF', title: 'The Hospital Staff License.', body: 'Patient access, finance, HR, operations, IT and leaders learn the same policy with examples from their own jobs, plus how to spot AI-made scams aimed at hospitals.', stats: [{ v: '15', k: 'JOBS COVERED' }, { v: '10 MIN', k: 'TO LICENSED' }, { v: '1', k: 'SHARED RULEBOOK' }], cta: 'Explore the non-clinical lane →', href: '#staff' }
      ],
      hstats: [{ v: '40%', k: 'of healthcare professionals have come across unauthorised AI tools at work' }, { v: '~20%', k: 'admit using them, including for direct patient care' }, { v: '1 in 2', k: 'who used them did so to work faster' }],
      guide: [
        { bg: '#2c6fd1', tag: 'US · SEP 2025', name: 'Joint Commission & CHAI guidance', body: 'Seven elements for responsible AI use in hospitals, from governance to staff education. Voluntary today, and expected to shape future accreditation.' },
        { bg: '#2b6b3a', tag: 'US · SINCE MAY 2025', name: 'Section 1557 decision-support rule', body: 'Covered providers must take reasonable steps to identify and reduce discrimination when using patient care decision support tools, including AI.' },
        { bg: '#2b6b3a', tag: 'US STATES · IN FORCE', name: 'Telling patients about AI', body: 'Texas (SB 1188 and TRAIGA) and California (AB 3030) require providers to disclose certain uses of AI in patient care and communications.' },
        { bg: '#2c6fd1', tag: 'UK · NHS ENGLAND', name: 'Ambient scribe guidance', body: 'Organisations using AI scribes should train staff on approved use and remind clinicians they remain responsible for reviewing every note.' },
        { bg: '#2b6b3a', tag: 'EU · IN FORCE', name: 'AI Act, Article 4', body: 'Hospitals that deploy AI must take measures to support AI literacy among the staff who use it.' },
        { bg: '#2c6fd1', tag: 'WHO · GLOBAL', name: 'Guidance on generative AI in health', body: 'Over 40 recommendations on large multi-modal models, warning that they can produce false, biased or incomplete statements.' }
      ],
      ctypes: ['REFERENCE', 'CHECKLIST', 'CASE EXAMPLES', 'DRILL'],
      ctopics: [['01', 'AI Basics for Care Teams'], ['02', 'Patient Data & Confidentiality'], ['03', 'Clinical Judgement & Decision Support'], ['04', 'Medicines & Dosing'], ['05', 'Notes, Scribes & Letters'], ['06', 'Imaging, Lab & Diagnostics'], ['07', 'Nursing & Bedside Care'], ['08', 'Talking With Patients & Families'], ['09', 'Fairness & Vulnerable Patients'], ['10', 'Approved Tools & Shadow AI'], ['11', 'Cybersecurity & Medical Devices'], ['12', 'Consent, Law & Records'], ['13', 'Safety Incidents & Reporting'], ['14', 'Front Desk, Billing & Operations'], ['15', 'Research, Teaching & Quality'], ['16', 'Agents, Governance & Oversight'], ['17', 'Support Services']].map(([n, t], i) => ({ n, t, c: ['#e5402b', '#2c6fd1', '#2fb45a', '#ffd21f'][i % 4] })),
      stages: [
        { k: '1 · Prepare', v: 'Approve the 15 policy cards with your AI governance group: accept, or edit if required.', c: '#ffd21f', bg: '#1f1f18', bd: '#3a3a30' },
        { k: '2 · Launch', v: 'Press Start, run ward huddles, Welcome cards go out to every shift.', c: '#ffd21f', bg: '#1f1f18', bd: '#3a3a30' },
        { k: '3 · Complete', v: 'One day-7 reminder, ward managers nudge their teams, licenses are issued.', c: '#ffd21f', bg: '#1f1f18', bd: '#3a3a30' },
        { k: '4 · Embed', v: 'First learning cards, coverage export by department, report to the board.', c: '#2fb45a', bg: '#16261b', bd: '#2b6b3a' }
      ],
      roles: [{ k: 'CMIO or CNIO', v: 'Main admin. Approves the policy and presses Start.' }, { k: 'AI governance lead', v: 'Runs the rollout and keeps the policy current.' }, { k: 'Privacy officer', v: 'Decides requests for new AI tools.' }, { k: 'Patient safety lead', v: 'Sees AI problems staff report through AIDL.' }, { k: 'CISO or IT lead', v: 'Installs AIDL and keeps the approved-tools list.' }],
      tlight: [
        { anim: 'rowG2', ic: '✓', c: '#2fb45a', fg: '#fff', tint: '#e3f5e8', bd: '#2b8a47', k: 'GREEN · GO', t: 'No patient or staff details', v: 'Drafting a general email, rewording a policy, summarising a public guideline, planning a meeting.' },
        { anim: 'rowA2', ic: '!', c: '#ffb020', fg: '#14140f', tint: '#fff1d1', bd: '#c98400', k: 'AMBER · APPROVED TOOLS ONLY', t: 'Internal or de-identified', v: 'Internal documents, rotas or de-identified data, only in a tool the hospital has approved and contracted.' },
        { anim: 'rowR2', ic: '✕', c: '#e5402b', fg: '#fff', tint: '#fde3de', bd: '#b8301f', k: 'RED · NEVER', t: 'Identifiable information', v: 'Patient names, record numbers, dates of birth, insurance details, staff HR files and passwords in any unapproved tool.' }
      ],
      gmap: [
        { k: 'AI policies and governance', q: 'A formal, risk-based structure for AI across the organisation.', a: 'A 15-card Hospital AI Policy every member of staff agrees to one card at a time, with versioning, named admins and a coverage export for the board.' },
        { k: 'Patient privacy and transparency', q: 'Policies on data use, telling patients about AI, and educating staff on how tools work.', a: 'The Traffic Light rule, the Highway Code rule on saying when AI is listening, and learning cards on talking with patients.' },
        { k: 'Data security and data-use protections', q: 'Strong controls and agreements with vendors.', a: 'App requests: staff ask for a tool instead of using it quietly; the privacy officer approves, rejects or asks back, and staff see the approved list.' },
        { k: 'Risk and bias', q: 'Spotting risks and biases that threaten patient safety or access to care.', a: 'Learning cards on bias and fair care, and on checking AI output before it reaches a patient.' },
        { k: 'Safety reporting', q: 'Learning from AI-related safety events.', a: 'Staff learn to report AI problems through your existing incident process; the patient safety lead sees reports raised through AIDL.' }
      ],
      dataPts: ['No patient data, ever. AIDL never asks for it and has no field to hold it.', 'AIDL never sees what anyone types into AI. It records agreements, cards read and quiz results only.', 'Staff records stay minimal: name, role, department and license status.', 'Your admins can export the hospital’s records, and we delete them when you ask.', 'Admins are scoped: each co-admin gets only the rights they need, and the main admin is told about every change.'],
      badges2: ['HIPAA', 'SECTION 1557', 'STATE AI DISCLOSURE LAWS', 'GDPR HEALTH DATA', 'UK GDPR', 'EU AI ACT ART. 4', 'HIPAA', 'SECTION 1557', 'STATE AI DISCLOSURE LAWS', 'GDPR HEALTH DATA', 'UK GDPR', 'EU AI ACT ART. 4'],
      procure: ['Security questionnaire answers', 'Data processing agreement', 'Sub-processor list and hosting regions', 'Accessibility statement']
    };
    if (!this.pPick) { this.pPick = [0, 1, 2, 3, 4, 5, 6, 7].map((i) => () => this.setState({ psize: i })); }
    const SZ = [10, 50, 250, 500, 1000, 2500, 5000, 10000];
    const pi = typeof st.psize === 'number' ? st.psize : 2;
    const pchips = SZ.map((z, i) => ({ t: z.toLocaleString('en-US'), pick: this.pPick[i], on: pi === i ? 'true' : 'false', bg: pi === i ? '#ffd21f' : 'transparent', fg: pi === i ? '#14140f' : '#f0e3bd', bd: pi === i ? '#ffd21f' : '#3a3a30' }));
    const n = SZ[pi], usd = (v) => '$' + v.toLocaleString('en-US');
    // One flat price per user per year, whatever the size (backend plans.py, lib/volumePricing.ts).
    const pcalc = { key: 'p' + pi, users: n.toLocaleString('en-US'), deg: -90 + pi / 7 * 180, arc: Math.max(2, pi / 7 * 100), b: usd(6), a: usd(12), bt: usd(n * 6), at: usd(n * 12),
      band: 'One flat rate', range: 'The same price per person at any size', per: 'per year, paid in advance',
      note: 'Choose a size to see the yearly total. The rate per person never changes, and admins are free and never count.' };
    const extra = { pchips, pcalc };
    return Object.assign(hosp, extra, {
      th, env: this.env, setCanvas: this.setCanvas, setCanvas2: this.setCanvas2, setWheel: this.setWheel,
      off: ph === 'off', starting: ph === 'start', driving: ph === 'drive', startEngine: this.startFn, stopEngine: this.stopFn, todBtns,
      dashFilter: ph === 'off' ? 'brightness(.45) saturate(.6)' : 'none', dashAnim: ph === 'start' ? 'shake .12s linear 10' : 'none',
      plans: [
        { anim: 'rl', popular: false, bg: '#f0e3bd', fg: '#14140f', btnBg: '#14140f', btnFg: '#ffd21f', kicker: 'TRY BEFORE YOU BUY', price: 'Free', unit: 'Up to 5 users · 1 admin', cta: 'Start a trial', items: ['Hospital AI Policy template', 'Onboarding and a 7-day license', '3 learning cards'] },
        { anim: 'rv', popular: false, bg: '#ffd21f', fg: '#14140f', btnBg: '#14140f', btnFg: '#ffd21f', kicker: 'BASIC', price: '$6', unit: 'Per user / year', cta: 'Choose Basic', items: ['Point-by-point policy agreement and license for each user', 'Runs in Slack, Microsoft Teams or Google Workspace', '104 learning cards a year', 'Completion dashboard'] },
        { anim: 'rr', popular: true, bg: '#14140f', fg: '#f0e3bd', btnBg: '#ffd21f', btnFg: '#14140f', kicker: 'ADVANCED', price: '$12', unit: 'Per user / year', cta: 'Choose Advanced →', items: ['Everything in Basic', '208 learning cards a year, four a week', 'Choose the days and time cards arrive', 'Oversight dashboards and audit-ready compliance export'] }
      ]
    });
  }
}
