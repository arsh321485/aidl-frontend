// AI Driving License: your AI policy, agreed and licensed. Data and behaviour of the page ("AIDL website redesign", Dec 2026); the markup is
// src/views/HomeView.vue and the translations are in tr/ (the English text is the key).
import { DCLogic } from '../page'
import { IMG } from '../images'

export default class Component extends DCLogic {
  componentDidMount() {
    this.platT = setInterval(() => { if (Date.now() < (this.platHold || 0)) return; const c = (this.state || {}).plat || 0; this.setState({ plat: (c + 1) % 3 }); }, 7000);
    this.satT = setInterval(() => { try { const el = document.querySelector('[data-satcar]'); if (!el || !el.getAnimations) return; const an = el.getAnimations().find((a) => a.animationName === 'satCar'); if (!an || an.currentTime == null) return; if (Date.now() < (this.manualUntil || 0)) return; const t = an.currentTime % 12000; const i = Math.min(5, Math.floor(t / 2160)); if ((this.state || {}).stop !== i) this.setState({ stop: i }); } catch (e) {} }, 150);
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
    clearInterval(this.platT);
    clearInterval(this.satT);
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
      if (i % 35 === 17) s.sprites.push({ k: 'tip', n: ((i / 35) | 0) % 6 + 1, x: (((i / 35) | 0) % 2 ? -1 : 1) * 1.9 });
      if (i % 70 === 35) s.sprites.push({ k: 'rule', n: rules[(i / 70 | 0) % 5], x: (((i / 70) | 0) % 2 ? 1 : -1) * 1.95 });
    });
    this.segs = segs; this.SEG = SEG; this.trackLen = segs.length * SEG;
    this.pos = 0; this.skyOff = 0; this.wheelA = 0;
    let seed = 7; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
    this.bld = Array.from({ length: 46 }, () => ({ w: 30 + rnd() * 50, h: 20 + rnd() * 70, lit: Array.from({ length: 24 }, () => rnd() < 0.45) }));
    this.stars = Array.from({ length: 90 }, () => ({ x: rnd(), y: rnd(), r: rnd() * 1.3 + 0.3 }));
    this.cars = [];
    for (let i = 0; i < 6; i++) this.cars.push({ z: (i * 0.17 + 0.05) * this.trackLen, lane: 'same', kind: i % 2 ? 'car' : 'auto', col: ['#c9452f', '#f6f0dc', '#2c6fd1', '#ffd21f', '#3a3a30', '#2b8a46'][i] });
    for (let i = 0; i < 6; i++) this.cars.push({ z: (i * 0.165 + 0.12) * this.trackLen, lane: 'opp', kind: i % 3 === 1 ? 'auto' : 'car', col: ['#f6f0dc', '#c9452f', '#3a3a30', '#2c6fd1', '#e9e0c4', '#7a1f1f'][i] });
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
    if (sp.k === 'tip') { this.tipSign(g, sp, x, y, s); } else if (sp.k === 'lamp') {
      const h = 1700 * s, w = Math.max(1, 50 * s);
      g.fillStyle = E.night ? '#2a2a2a' : '#6b6a5c'; g.fillRect(x - w / 2, y - h, w, h);
      const arm = 300 * s * (sp.x < 0 ? 1 : -1); g.fillRect(Math.min(x, x + arm), y - h, Math.abs(arm), w);
      if (E.night) { g.save(); g.shadowColor = '#ffd36b'; g.shadowBlur = 40 * s * 10; g.fillStyle = '#fff1b8'; g.beginPath(); g.arc(x + arm, y - h + w * 2, Math.max(1.5, 70 * s), 0, 7); g.fill(); g.restore(); }
    } else if (sp.k === 'tree') {
      const h = 1600 * s, r = 480 * s;
      g.fillStyle = E.night ? '#1a120a' : '#6b4a2b'; g.fillRect(x - r * 0.12, y - h * 0.5, r * 0.24, h * 0.5);
      g.fillStyle = E.night ? '#0e1a0e' : (E.period === 'evening' ? '#3f5a34' : '#3e8e3a'); g.beginPath(); g.arc(x, y - h * 0.62, r, 0, 7); g.fill();
    } else if (sp.k === 'rule') {
      const sz = 900 * s, post = 1300 * s, px = Math.max(1, 50 * s);
      g.fillStyle = '#6b6a5c'; g.fillRect(x - px / 2, y - post, px, post);
      const cy = y - post - sz * 0.5;
      const lab = ['RULE 1 · KEEP IT PRIVATE', 'RULE 2 · CHECK FIRST', 'RULE 3 · YOU DRIVE', 'RULE 4 · ADD CONTEXT', 'RULE 5 · MIND WHAT YOU SHARE'][sp.n - 1];
      g.save();
      if (sp.n === 1) { g.fillStyle = '#fff'; g.beginPath(); g.arc(x, cy, sz / 2, 0, 7); g.fill(); g.lineWidth = sz * 0.12; g.strokeStyle = '#e5402b'; g.stroke(); g.fillStyle = '#14140f'; g.fillRect(x - sz * 0.16, cy - sz * 0.02, sz * 0.32, sz * 0.22); g.lineWidth = sz * 0.05; g.beginPath(); g.arc(x, cy - sz * 0.02, sz * 0.1, Math.PI, 0); g.stroke(); }
      else if (sp.n === 2) { g.translate(x, cy); g.rotate(Math.PI / 4); g.fillStyle = '#ffd21f'; g.fillRect(-sz * 0.36, -sz * 0.36, sz * 0.72, sz * 0.72); g.lineWidth = sz * 0.05; g.strokeStyle = '#14140f'; g.strokeRect(-sz * 0.36, -sz * 0.36, sz * 0.72, sz * 0.72); g.rotate(-Math.PI / 4); g.fillStyle = '#14140f'; g.font = 'bold ' + (sz * 0.5) + 'px Bungee, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('!', 0, sz * 0.03); }
      else if (sp.n === 3) { g.fillStyle = '#2c6fd1'; g.beginPath(); g.arc(x, cy, sz / 2, 0, 7); g.fill(); g.strokeStyle = '#fff'; g.lineWidth = sz * 0.06; g.beginPath(); g.arc(x, cy, sz * 0.28, 0, 7); g.stroke(); g.beginPath(); g.moveTo(x - sz * 0.28, cy); g.lineTo(x + sz * 0.28, cy); g.moveTo(x, cy); g.lineTo(x, cy + sz * 0.28); g.stroke(); }
      else if (sp.n === 4) { g.fillStyle = '#2b8a46'; g.fillRect(x - sz * 0.7, cy - sz * 0.35, sz * 1.4, sz * 0.7); g.strokeStyle = '#fff'; g.lineWidth = sz * 0.04; g.strokeRect(x - sz * 0.66, cy - sz * 0.31, sz * 1.32, sz * 0.62); g.fillStyle = '#fff'; g.font = 'bold ' + (sz * 0.2) + 'px JetBrains Mono, monospace'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('CONTEXT →', x, cy - sz * 0.08); g.font = (sz * 0.13) + 'px JetBrains Mono, monospace'; g.fillText('BETTER ANSWER', x, cy + sz * 0.15); }
      else { g.fillStyle = '#e5402b'; g.beginPath(); for (let i = 0; i < 8; i++) { const an = Math.PI / 8 + i * Math.PI / 4; g.lineTo(x + Math.cos(an) * sz / 2, cy + Math.sin(an) * sz / 2); } g.closePath(); g.fill(); g.fillStyle = '#fff'; g.font = (sz * 0.17) + 'px Bungee, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('MIND', x, cy - sz * 0.1); g.fillText('SHARING', x, cy + sz * 0.12); }
      g.restore();
      if (sz > 26) { const fs = Math.max(6, sz * 0.1); g.font = 'bold ' + fs + 'px JetBrains Mono, monospace'; const tw = g.measureText(lab).width; g.fillStyle = '#fff'; g.fillRect(x - tw / 2 - fs * 0.4, y - post + fs * 0.4, tw + fs * 0.8, fs * 1.5); g.fillStyle = '#14140f'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(lab, x, y - post + fs * 1.15); }
    }
  }
  tipSign(g, sp, x, y, s) {
    const sz = 800 * s, post = 1250 * s, px = Math.max(1, 46 * s);
    if (sz < 3) return;
    g.fillStyle = '#6b6a5c'; g.fillRect(x - px / 2, y - post, px, post);
    const cy = y - post - sz * 0.5;
    const lab = ['HALLUCINATIONS AHEAD', 'AI ZONE · STAY ALERT', 'NO PASSWORDS IN PROMPTS', 'APPROVED TOOLS ONLY', 'HUMAN IN THE LOOP', 'LICENSE IN 10 MIN'][sp.n - 1];
    g.save(); g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round';
    if (sp.n === 1) { g.fillStyle = '#fff'; g.strokeStyle = '#e5402b'; g.lineWidth = sz * 0.1; g.beginPath(); g.moveTo(x, cy - sz * 0.45); g.lineTo(x + sz * 0.5, cy + sz * 0.4); g.lineTo(x - sz * 0.5, cy + sz * 0.4); g.closePath(); g.fill(); g.stroke(); g.fillStyle = '#14140f'; g.font = (sz * 0.4) + 'px Bungee, sans-serif'; g.fillText('?', x, cy + sz * 0.12); }
    else if (sp.n === 2) { g.fillStyle = '#fff'; g.beginPath(); g.arc(x, cy, sz / 2, 0, 7); g.fill(); g.lineWidth = sz * 0.11; g.strokeStyle = '#e5402b'; g.stroke(); g.fillStyle = '#14140f'; g.font = (sz * 0.34) + 'px Bungee, sans-serif'; g.fillText('AI', x, cy + sz * 0.02); }
    else if (sp.n === 3) { g.fillStyle = '#fff'; g.beginPath(); g.arc(x, cy, sz / 2, 0, 7); g.fill(); g.lineWidth = sz * 0.1; g.strokeStyle = '#e5402b'; g.stroke(); g.strokeStyle = '#14140f'; g.lineWidth = sz * 0.06; g.beginPath(); g.arc(x - sz * 0.14, cy, sz * 0.1, 0, 7); g.moveTo(x - sz * 0.04, cy); g.lineTo(x + sz * 0.24, cy); g.moveTo(x + sz * 0.16, cy); g.lineTo(x + sz * 0.16, cy + sz * 0.09); g.moveTo(x + sz * 0.24, cy); g.lineTo(x + sz * 0.24, cy + sz * 0.09); g.stroke(); g.strokeStyle = '#e5402b'; g.lineWidth = sz * 0.08; g.beginPath(); g.moveTo(x - sz * 0.32, cy - sz * 0.32); g.lineTo(x + sz * 0.32, cy + sz * 0.32); g.stroke(); }
    else if (sp.n === 4) { g.fillStyle = '#2c6fd1'; g.fillRect(x - sz * 0.7, cy - sz * 0.35, sz * 1.4, sz * 0.7); g.strokeStyle = '#fff'; g.lineWidth = sz * 0.04; g.strokeRect(x - sz * 0.66, cy - sz * 0.31, sz * 1.32, sz * 0.62); g.fillStyle = '#fff'; g.font = 'bold ' + (sz * 0.19) + 'px JetBrains Mono, monospace'; g.fillText('APPROVED', x, cy - sz * 0.09); g.fillText('TOOLS ↑', x, cy + sz * 0.14); }
    else if (sp.n === 5) { g.translate(x, cy); g.rotate(Math.PI / 4); g.fillStyle = '#ffd21f'; g.fillRect(-sz * 0.36, -sz * 0.36, sz * 0.72, sz * 0.72); g.lineWidth = sz * 0.05; g.strokeStyle = '#14140f'; g.strokeRect(-sz * 0.36, -sz * 0.36, sz * 0.72, sz * 0.72); g.rotate(-Math.PI / 4); g.fillStyle = '#14140f'; g.beginPath(); g.arc(0, -sz * 0.13, sz * 0.09, 0, 7); g.fill(); g.beginPath(); g.moveTo(-sz * 0.17, sz * 0.2); g.quadraticCurveTo(0, -sz * 0.12, sz * 0.17, sz * 0.2); g.closePath(); g.fill(); }
    else { g.fillStyle = '#2b8a46'; g.fillRect(x - sz * 0.7, cy - sz * 0.35, sz * 1.4, sz * 0.7); g.strokeStyle = '#fff'; g.lineWidth = sz * 0.04; g.strokeRect(x - sz * 0.66, cy - sz * 0.31, sz * 1.32, sz * 0.62); g.fillStyle = '#fff'; g.font = (sz * 0.18) + 'px Bungee, sans-serif'; g.fillText('LICENSE', x, cy - sz * 0.08); g.font = 'bold ' + (sz * 0.15) + 'px JetBrains Mono, monospace'; g.fillText('→ 10 MIN', x, cy + sz * 0.15); }
    g.restore();
    if (sz > 26) { const fs = Math.max(6, sz * 0.1); g.font = 'bold ' + fs + 'px JetBrains Mono, monospace'; const tw = g.measureText(lab).width; g.fillStyle = '#fff'; g.fillRect(x - tw / 2 - fs * 0.4, y - post + fs * 0.4, tw + fs * 0.8, fs * 1.5); g.fillStyle = '#14140f'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(lab, x, y - post + fs * 1.15); }
  }
  vehicle(g, c, x, y, s, E, away) {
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
    g.restore();
  }
  __rv0() {
    this.env = this.envFor();
    if (!this.setCanvas) { this.setCanvas2 = (el) => { this.cv2 = el; }; this.setCanvas = (el) => { this.cv = el; }; this.setWheel = (el) => { this.wheel = el; }; }
    const steps = (a) => a.map((t, i) => ({ n: '0' + (i + 1), t, k: 'stp' + (i + 1) }));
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
    if (!this.stopPick) { this.stopPick = [0, 1, 2, 3, 4, 5].map((i) => () => { this.manualUntil = Date.now() + 10000; this.setState({ stop: i }); }); }
    const sel = typeof st.stop === 'number' ? st.stop : 0;
    const SP = [[100, 140, 1], [300, 280, 0], [500, 140, 1], [700, 280, 0], [900, 140, 1], [1100, 280, 0]];
    const NAMES = ['Welcome', 'Avatar', 'Traffic Light', 'Highway Code', 'AI policy', 'License'];
    const stopBtns = SP.map(([x, y, top], i) => ({ pick: this.stopPick[i], on: sel === i ? 'true' : 'false', label: 'Show details for stop ' + (i + 1) + ', ' + NAMES[i], x: x - 95, y: top ? y - 105 : y - 25, ring: sel === i ? '#ffd21f' : 'transparent', bg: sel === i ? 'rgba(255,210,31,.08)' : 'transparent' }));
    const DET = [
      { kick: 'ABOUT 10 MINUTES', body: 'Every employee gets a private Welcome message from AIDL in Slack, Microsoft Teams or Google Workspace. No portal, no login: the whole journey happens inside this one message, which updates in place as they go.', pts: ['Says who sent it and how long it takes', 'One Start button to begin', 'A progress bar that fills at every stop'], msgT: 'Welcome to your AI Driving License', msg: 'Pick an avatar, learn two rules and agree to 13 short policy cards. About 10 minutes, and your license is yours.', btn: 'Start', btn2: 'Remind me later', prog: 4 },
      { kick: 'AVATAR · PROVISIONAL LICENSE', body: 'Each person picks the face for their license. Then a provisional license arrives with an L for learner. It isn’t valid yet: there are still rules to learn.', pts: ['Ready-made faces, or build your own', 'Saved straight onto the license', 'The L stays until every step is done'], msgT: 'Pick your avatar', msg: 'This is the face on your AI Driving License.', btn: 'Save to license', btn2: 'Create your own', prog: 20 },
      { kick: 'RULE 1 · QUICK QUESTION', body: 'The Traffic Light rule: a simple way to decide what is safe to put into an AI tool. Green means go, amber means ask first, red means never.', pts: ['Green, amber and red, with examples', 'Matches the tools your admin approved', 'One quick question to check it landed'], msgT: 'The Traffic Light', msg: 'Before you paste anything into AI, check its colour. Green: go. Amber: ask first. Red: never.', btn: 'Got it', btn2: 'See examples', prog: 38 },
      { kick: 'RULE 2 · 5 HABITS', body: 'The Highway Code: five rules for driving AI day to day. Short enough to remember, specific enough to act on.', pts: ['Five rules, one screen each', 'Practical, everyday situations', 'AI drafts, but you’re still the driver'], msgT: 'The Highway Code', msg: 'Five rules for every AI journey. Read them once, keep them for every drive.', btn: 'Next rule', btn2: 'Back', prog: 56 },
      { kick: '13 CARDS · ONE AT A TIME', body: 'Your company’s own AI policy, the one the admin approved, as 13 short cards. The employee reads one, taps “I agree”, and the next one appears. Every agreement is recorded with the date.', pts: ['Written from your approved policy', '13 short cards, no legal wall of text', 'Agreement is logged for your records'], msgT: 'Policy card 5 of 13', msg: 'Read this card, then tap “I agree”. The next one appears right here.', btn: 'I agree', btn2: 'Back', prog: 78 },
      { kick: 'LICENSE ISSUED', body: 'All 13 cards agreed, so the L comes off. The AI Driving License arrives with the employee’s avatar and a unique license number. It is valid for 90 days, then renewed by agreeing to the cards again.', pts: ['Unique number, e.g. AIDL-4417-0932', 'Download it or share it', 'Admins see every license in tracking'], msgT: 'You’re licensed!', msg: 'Your AI Driving License AIDL-4417-0932 is ready. Drive safely.', btn: 'Download', btn2: 'Share', prog: 100 }
    ];
    const det = Object.assign({ n: '0' + (sel + 1), t: NAMES[sel] }, DET[sel]);
    if (!this.pPick) { this.pPick = [0, 1, 2, 3, 4, 5, 6, 7].map((i) => () => this.setState({ psize: i })); this.aPick = [0, 1, 2, 3, 4].map((i) => () => this.setState({ astep: i })); this.cpPick = [0, 1, 2].map((i) => () => this.setState({ cplan: i })); }
    const SZ = [10, 50, 250, 500, 1000, 2500, 5000, 10000];
    const pi = typeof st.psize === 'number' ? st.psize : 2;
    const pchips = SZ.map((z, i) => ({ t: z.toLocaleString('en-US'), pick: this.pPick[i], on: pi === i ? 'true' : 'false', bg: pi === i ? '#ffd21f' : 'transparent', fg: pi === i ? '#14140f' : '#f0e3bd', bd: pi === i ? '#ffd21f' : '#3a3a30' }));
    const n = SZ[pi], usd = (v) => '$' + v.toLocaleString('en-US');
    // One flat price per user per year, whatever the size (backend plans.py, lib/volumePricing.ts).
    const pcalc = { key: 'p' + pi, users: n.toLocaleString('en-US'), deg: -90 + pi / 7 * 180, arc: Math.max(2, pi / 7 * 100), b: usd(6), a: usd(12), bt: usd(n * 6), at: usd(n * 12),
      band: 'One flat rate', range: 'The same price per person at any size', per: 'per year, paid in advance',
      note: 'Choose a size to see the yearly total. The rate per person never changes, and admins are free and never count.' };
    if (!this.platPick) this.platPick = [0, 1, 2].map((i) => () => { this.platHold = Date.now() + 20000; this.setState({ plat: i }); });
    const pli = typeof st.plat === 'number' ? st.plat : 0;
    const PL = [
      { t: 'Slack', logo: IMG.slack, sideBg: '#3f0e40', sideFg: '#e9d9ea', wsFg: '#fff', line: 'rgba(255,255,255,.15)', ws: 'Northwind', sec: 'Channels', items: ['# general', '# aidl', '# design', '# sales'], hi: 1, hiBg: '#1164a3', apps: 'Apps', title: '# aidl', sub: '· 14 members', pin: '📌 PINNED · UPDATES IN PLACE', tag: 'APP', acc: '#ffd21f', btn: '#007a5a', mainBg: '#fff' },
      { t: 'Microsoft Teams', logo: IMG.teams, sideBg: '#f0f0f0', sideFg: '#424242', wsFg: '#242424', line: '#e0e0e0', ws: 'Northwind', sec: 'Teams · AIDL', items: ['General', 'AIDL Admin Center', 'Licenses', 'App requests'], hi: 1, hiBg: '#e8e8fb', apps: 'Apps', title: 'AIDL Admin Center', sub: '· Adaptive Card', pin: '📌 PINNED · UPDATES IN PLACE', tag: 'BOT', acc: '#5b5fc7', btn: '#5b5fc7', mainBg: '#fafafa' },
      { t: 'Google Workspace', logo: IMG.google, sideBg: '#f6f8fc', sideFg: '#202124', wsFg: '#202124', line: '#e0e3e7', ws: 'Gmail', sec: 'Mail', items: ['Inbox', 'AIDL', 'Starred', 'Sent'], hi: 1, hiBg: '#d3e3fd', apps: 'Signed in with Google', title: 'AIDL Admin Center', sub: '· Inbox · AIDL', pin: '✉ ARRIVES IN GMAIL · UPDATES IN PLACE', tag: 'GOOGLE', acc: '#1a73e8', btn: '#1a73e8', mainBg: '#fff' }
    ];
    const P0 = PL[pli];
    const plat = Object.assign({}, P0, { key: 'pl' + pli, isS: pli === 0, isT: pli === 1, isG: pli === 2, items: P0.items.map((t, k) => ({ t, bg: k === P0.hi ? P0.hiBg : 'transparent', fg: k === P0.hi ? (pli === 0 ? '#fff' : '#14140f') : 'inherit', fw: k === P0.hi ? 700 : 400 })) });
    const platBtns = PL.map((x, i) => ({ t: x.t, logo: x.logo, pick: this.platPick[i], on: pli === i ? 'true' : 'false', bg: pli === i ? '#14140f' : '#fff', fg: pli === i ? '#ffd21f' : '#14140f', sh: pli === i ? '5px 5px 0 #e5402b' : '3px 3px 0 #14140f', bar: pli === i ? 'platBar 7s linear both' : 'none' }));
    const ai = typeof st.astep === 'number' ? st.astep : 0;
    const ASN = [['Traffic Light Check', 'Approve · one card'], ['Highway Code', 'Approve · 5 rules'], ['AI policy', '13 cards, already written'], ['Add team', 'People and admin roles'], ['Start', 'One button for everyone']];
    const asteps = ASN.map(([t, sub], i) => ({ t: (i + 1) + '. ' + t, s: sub, pick: this.aPick[i], on: ai === i ? 'true' : 'false', mark: i < ai ? '✓' : String(i + 1), dot: i < ai ? '#2fb45a' : (i === ai ? '#ffd21f' : '#e8e8e8'), dotFg: i < ai ? '#fff' : '#14140f', bg: i === ai ? '#fff6c4' : '#fff', bd: i === ai ? '#ffd21f' : '#eee', tf: i === ai ? 'translateX(6px)' : 'none', n: i + 1, t2: t, sbg: i === ai ? '#fff6c4' : 'transparent', tsh: i === ai ? '#ffd21f' : '#14140f', gst: i < ai ? '✅ Approved by Ashish Sharma' : (i === ai ? '● In progress' : 'Not started yet'), gc: i < ai ? '#188038' : (i === ai ? '#1a73e8' : '#5f6368'), gbg: i === ai ? '#e8f0fe' : '#fff', gbd: i === ai ? '#1a73e8' : '#747775' }));
    const G = { bg: '#2fb45a', fg: '#fff' }, Y = { bg: '#ffd21f', fg: '#14140f' }, K = { bg: '#14140f', fg: '#ffd21f' }, L = { bg: '#e8e8e8', fg: '#14140f' };
    const row = (l, r, c) => Object.assign({ l, r }, c);
    const R = { bg: '#b8301f', fg: '#fff' }, A = { bg: '#ffb020', fg: '#14140f' };
    const APRE = [
      { t: 'Approve the Traffic Light Check', body: 'One quick check before anyone gives information to AI. It comes ready to use, so you only read it and approve.', box: 'Traffic Light Check · preview', rows: [row('Passwords, customer details', 'RED · NEVER', R), row('Internal documents, approved tools only', 'AMBER · ASK FIRST', A), row('Public information', 'GREEN · GO', G), row('Your own data types, on paid plans', 'OPTION', K)], btn: 'Approve', notes: ['Everyone answers one quick question to show it landed', 'Change it later and people are asked to read the new version'] },
      { t: 'Approve the Highway Code', body: 'Five rules for driving AI every day. Read them as your team will see them, then approve.', box: 'The Highway Code · 5 rules', rows: [row('Keep private things private', '1', Y), row('Check before you trust', '2', Y), row('You’re still the driver', '3', Y), row('Better prompt, better answer', '4', Y), row('Mind what you share', '5', Y)], btn: 'Approve', notes: ['The same five rules for everyone', 'Preview every card exactly as your team will see it'] },
      { t: 'Approve your AI policy, card by card', body: '13 short cards, already written with recommended rules. Approve each one as it is, change it, or approve them all together.', box: 'AI policy · 12 of 13 approved', rows: [row('Your AI use is not private', 'APPROVED', G), row('What AI must never do', 'APPROVED', G), row('Data & confidentiality', 'PREVIEW · APPROVE', Y), row('+ 10 more cards', 'MORE', L)], btn: 'Approve all recommended', notes: ['Cards meet industry best practice: accept, or edit if required', 'Name the person to contact about AI problems', 'List the AI tools your company has approved'] },
      { t: 'Bring people into #aidl', body: 'Add people from your Slack, Teams or Google directory, or by email. Then give each one a role.', box: 'Add your team · 3 seats left on Trial', rows: [row('Aisha Khan', 'TEAM MEMBER', G), row('Marcus Webb', 'DEPARTMENT LEAD', Y), row('Lena Fischer', 'FULL ADMIN', K), row('Sam Ortiz', '☐', L)], btn: 'Add people', notes: ['Each person gets an AIDL account and a private Welcome message', 'A department lead sees only their own department', 'The Master admin can never be removed'] },
      { t: 'Press Start, and everyone gets their Welcome', body: 'Unlocks once the cards are approved and your team is added. People who join later start automatically.', box: 'Ready to start · 12 people in #aidl', rows: [row('Agreed to the policy', '8 OF 12', Y), row('Licensed', '5 OF 12', G), row('Learning cards: topics, days and times', 'CHOOSE', K), row('Remind people who haven’t finished', 'REMIND', K)], btn: 'Start for 12', notes: ['A reminder re-sends each person the exact card they’re stuck on', 'Policy changed? Licenses go on hold until the new card is read', 'Download the audit record as CSV whenever you need it'] }
    ];
    const apre = Object.assign({ n: String(ai + 1) }, APRE[ai]);
    const cpi = typeof st.cplan === 'number' ? st.cplan : 1;
    const CPL = [['Trial', '3 cards · 2 a week', 'STARTER SET', 'Trial · 3 cards · 2 cards a week.', 'The starter set, for up to 5 users.', [1, 0, 0, 1, 0]], ['Basic', '104 cards · 2 a week', 'YOU PICK THE TOPICS', 'Basic · 104 cards · 2 cards a week.', 'Cards from the topics you pick, every Monday and Thursday.', [1, 0, 0, 1, 0]], ['Advanced', '208 cards · 4 a week', 'YOU PICK THE DAYS', 'Advanced · 208 cards · 4 cards a week.', 'Cards from all 15 topics, four days a week, on the days you choose.', [1, 1, 0, 1, 1]]];
    const cplans = CPL.map((x, i) => ({ t: x[0], c: x[1], tag: x[2], pick: this.cpPick[i], on: cpi === i ? 'true' : 'false', bg: cpi === i ? '#ffd21f' : 'transparent', fg: cpi === i ? '#14140f' : '#f0e3bd', bd: cpi === i ? '#ffd21f' : '#3a3a30' }));
    const cpre2 = { head: CPL[cpi][3], v: CPL[cpi][4], days: ['MON', 'TUE', 'WED', 'THU', 'FRI'].map((d, k) => ({ d, op: CPL[cpi][5][k] ? 1 : 0, anim: CPL[cpi][5][k] ? 'dropIn 4s ' + (k * 0.25) + 's cubic-bezier(.2,.9,.25,1.2) infinite' : 'none' })) };
    const extra = { plat, platBtns, pchips, pcalc, asteps, apre, aKey: 'a' + ai, aDone: ai, cplans, cpre2, cpKey: 'cp' + cpi };
    return Object.assign(extra, {
      th, stopBtns, det, env: this.env, setCanvas: this.setCanvas, setCanvas2: this.setCanvas2, setWheel: this.setWheel,
      off: ph === 'off', starting: ph === 'start', driving: ph === 'drive', startEngine: this.startFn, stopEngine: this.stopFn, todBtns,
      dashFilter: ph === 'off' ? 'brightness(.45) saturate(.6)' : 'none', dashAnim: ph === 'start' ? 'shake .12s linear 10' : 'none',
      decide: [
        { col: '#2fb45a', k: 'Approve', v: 'Added to the allowed apps list.', dl: 0, car: 'carGo', line: 'transparent' },
        { col: '#ffd21f', k: 'Ask', v: 'A question goes back for more info.', dl: 2, car: 'carAsk', line: 'transparent' },
        { col: '#e5402b', k: 'Reject', v: 'With a reason the employee sees.', dl: 4, car: 'carStop', line: '#f6f0dc' }
      ],
      seats: [
        { tag: 'ADMIN · THE INSTRUCTOR', car: '#ffd21f', title: 'Set the rules, then watch the road.', body: 'Add AIDL to Slack, Microsoft Teams or Google Workspace. It creates its own #aidl channel, makes you Master admin and posts your Admin Center. Five steps, one after another.',
          steps: steps(['Approve the Traffic Light Check', 'Approve the Highway Code', 'Approve 13 policy cards: accept, or edit if required', 'Add your team and give out admin roles', 'Start — everyone gets their Welcome']) },
        { tag: 'EMPLOYEE · THE DRIVER', car: '#e5402b', title: 'Ten minutes to road-ready.', body: 'A private Welcome message walks each person through every step. Pick an avatar, learn two rules, agree to the policy, and the license arrives, valid for 90 days.',
          steps: steps(['Open the Welcome card', 'Pick an avatar', 'Learn the Traffic Light rule', 'Learn the 5-rule Highway Code', 'Agree to the 13 policy cards, one by one', 'Get the license, valid for 90 days']) }
      ],
      topics: [['AI Fundamentals & Judgment', 28], ['Data Protection & Confidentiality', 8], ['Privacy & Personal Data', 11], ['Acceptable Use, Approved Tools & Shadow AI', 20], ['Output Verification & Model Limits', 27], ['AI-Enabled Security Threats', 12], ['Legal, IP & Regulatory', 36], ['Accountability, Disclosure & Ethics', 32], ['Incidents, Reporting & Culture', 24], ['Effective & Productive Use', 110], ['Agents & Automation', 7], ['Governance, Risk & Vendor Management', 100], ['Role & Function Playbooks', 120], ['Technical & IT Practitioner', 90], ['Strategy & Change Leadership', 30]].map(([name, n]) => ({ name, n })),
      topicsRev: ([['AI Fundamentals & Judgment', 28], ['Data Protection & Confidentiality', 8], ['Privacy & Personal Data', 11], ['Acceptable Use, Approved Tools & Shadow AI', 20], ['Output Verification & Model Limits', 27], ['AI-Enabled Security Threats', 12], ['Legal, IP & Regulatory', 36], ['Accountability, Disclosure & Ethics', 32], ['Incidents, Reporting & Culture', 24], ['Effective & Productive Use', 110], ['Agents & Automation', 7], ['Governance, Risk & Vendor Management', 100], ['Role & Function Playbooks', 120], ['Technical & IT Practitioner', 90], ['Strategy & Change Leadership', 30]].map(([name, n]) => ({ name, n }))).slice().reverse(),
      cards: [
        { anim: 'rl', topic: 'DATA PROTECTION & CONFIDENTIALITY', type: 'REFERENCE CARD', title: 'Data Classification Cheat Sheet', no: 'Card 014' },
        { anim: 'rv', topic: 'OUTPUT VERIFICATION & MODEL LIMITS', type: 'CHECKLIST', title: 'The Verification Pass', no: 'Card 029' },
        { anim: 'rr', topic: 'AI-ENABLED SECURITY THREATS', type: 'WORKED EXAMPLES', title: 'Prompt Injection in the Wild', no: 'Card 051' }
      ],
      events: [
        { k: 'JOINS #AIDL', dot: '#2fb45a', v: 'Set up automatically and sent their Welcome message.' },
        { k: 'LEAVES OR REMOVED', dot: '#e5402b', v: 'License paused, future cards stop, Master admin notified.' },
        { k: 'ADDED BACK', dot: '#2fb45a', v: 'License returns; cards continue from where they stopped.' },
        { k: 'PLAN IS FULL', dot: '#ffd21f', v: 'Taken back out of the channel — both they and the Master admin are told why.' },
        { k: 'OTHER ADMIN ACTS', dot: '#ffd21f', v: 'Master admin gets a message: new admin, policy change, card approval, app decision.' }
      ],
      laws: [
        { tag: 'EU · IN FORCE', name: 'EU AI Act, Article 4', body: 'Organisations that deploy AI must make sure staff using it have sufficient AI literacy. Applies since 2 Feb 2025.' },
        { tag: 'ITALY · IN FORCE', name: 'Law 132/2025', body: 'Employers must tell workers when AI is used in their work. Decrees extend AI training across public bodies and the professions.' },
        { tag: 'TEXAS · ANNUAL', name: 'HB 3512', body: 'Public employees who use a computer for 25%+ of their work complete certified AI training every year.' },
        { tag: 'AUSTRALIA · 2026', name: 'APS AI policy v2.0', body: 'Foundational AI training becomes mandatory for all Australian Public Service staff.' }
      ],
      plans: [
        { anim: 'rl', popular: false, bg: '#f0e3bd', fg: '#14140f', btnBg: '#14140f', btnFg: '#ffd21f', kicker: 'TRY BEFORE YOU BUY', price: 'Free', unit: 'Up to 5 users · 1 admin', cta: 'Start a trial', items: ['Company AI Policy template', 'Onboarding and a 7-day license', '3 learning cards'] },
        { anim: 'rv', popular: false, bg: '#ffd21f', fg: '#14140f', btnBg: '#14140f', btnFg: '#ffd21f', kicker: 'BASIC', price: '$6', unit: 'Per user / year', cta: 'Choose Basic', items: ['Point-by-point policy agreement and license for each user', 'Runs in Slack, Microsoft Teams or Google Workspace', '104 learning cards a year', 'Completion dashboard'] },
        { anim: 'rr', popular: true, bg: '#14140f', fg: '#f0e3bd', btnBg: '#ffd21f', btnFg: '#14140f', kicker: 'ADVANCED', price: '$12', unit: 'Per user / year', cta: 'Choose Advanced →', items: ['Everything in Basic', '208 learning cards a year, four a week', 'Choose the days and time cards arrive', 'Oversight dashboards and audit-ready compliance export'] }
      ]
    });
  }
}
