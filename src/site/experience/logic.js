// Drive AIDL: see it as an admin or an employee. Data and behaviour of the page ("AIDL website redesign", Dec 2026); the markup is
// src/views/ExperienceView.vue and the translations are in tr/ (the English text is the key).
import { DCLogic } from '../page'
import { IMG } from '../images'

export default class Component extends DCLogic {
  componentWillUnmount() {  this.__clock(false); clearTimeout(this.sayT); this.__hush(); this.__ben(null); }
  __road() {
    // Every stop: [key, chapter, title, what Miles says]
    return {
      a: [
        ['a1', 0, /*tr*/'Add the app', /*tr*/'We start in the admin’s seat with Alex, who looks after AI at Brightwater. Alex adds AIDL to {app}. That’s the whole installation.'],
        ['a2', 0, /*tr*/'Welcome, Alex', /*tr*/'AIDL greets Alex with five steps, in order. Nobody on the team gets a card until the last one.'],
        ['a3', 0, /*tr*/'Approve the Traffic Light', /*tr*/'Red, amber, green: what may go into an AI tool. Alex adds Brightwater’s own example, delivery addresses, and approves the card.'],
        ['a4', 0, /*tr*/'Approve the Highway Code', /*tr*/'Five habits for every trip with AI. Alex reads them once and approves. The team will see exactly this card.'],
        ['a5', 0, /*tr*/'Approve the AI policy', /*tr*/'No blank page here. The policy comes as 13 short cards with recommended answers. Alex can change any of them, or approve them together.'],
        ['a6', 0, /*tr*/'Fill in two details', /*tr*/'Two cards need something only Alex can answer: who to call when AI goes wrong, and which tools are allowed. Both answers go straight onto the team’s cards.'],
        ['a7', 0, /*tr*/'Add the team', /*tr*/'Alex picks people from the directory. No spreadsheets and no forms to send. Lina is made a department lead.'],
        ['a8', 0, /*tr*/'Start the programme', /*tr*/'Four checks done, one button left. When Alex starts the programme, all six people get their Welcome card.'],
        ['a9', 1, /*tr*/'Two short cards a week', /*tr*/'From here AIDL drives itself. License holders get a short awareness card every Monday and Thursday.'],
        ['a10', 1, /*tr*/'Follow the progress', /*tr*/'Someone parked on the way? Alex sees where each person has stopped and sends a friendly reminder with one button.'],
        ['a11', 1, /*tr*/'Deal with a problem', /*tr*/'Maya put data into the wrong tool and said so. Alex is told at once, checks it with Tom, and marks it as dealt with.'],
        ['a12', 1, /*tr*/'Keep the audit record', /*tr*/'Last stop for Alex. Every agreement is on file with a name, a version and a date, ready to download when an auditor asks.'],
        ['end', 2, /*tr*/'The team is on the road', /*tr*/'That’s the admin’s road: five steps to set up, then a quick look now and then. Want to see what Maya sees?']],
      u: [
        ['u1', 0, /*tr*/'The Welcome card', /*tr*/'Now you’re in Maya’s seat. A Welcome card arrives in {app}, where Maya already works. The whole trip takes about 10 minutes.'],
        ['u2', 0, /*tr*/'Pick an avatar', /*tr*/'First, a face for the license. Try it yourself: tap any avatar.'],
        ['u3', 0, /*tr*/'Provisional license', /*tr*/'This is a provisional license with an L for learner. It isn’t valid yet. Maya still has rules to learn.'],
        ['u4', 0, /*tr*/'The Traffic Light', /*tr*/'The first rule, with a quick question to check it landed. Answer it yourself. A wrong answer just means another try.'],
        ['u5', 0, /*tr*/'The Highway Code', /*tr*/'Five habits in plain words. The one I like most: AI drafts, but you’re still the driver.'],
        ['u6', 0, /*tr*/'Agree to the policy', /*tr*/'Now the policy, one card at a time. This is card 5 of 13. Maya reads it, taps “I agree”, and the next one appears.'],
        ['u7', 1, /*tr*/'The license is valid', /*tr*/'All 13 agreed, so the L comes off. Maya has a real AI Driving License with its own number, valid for 90 days.'],
        ['u8', 1, /*tr*/'Anyone can check it', /*tr*/'A customer wants proof? The license number opens a simple check page. It shows a short name, never the full one.'],
        ['u9', 1, /*tr*/'Two short cards a week', /*tr*/'Good drivers keep practising. Twice a week a short card brings one idea to use the same day.'],
        ['u10', 1, /*tr*/'Check a tool first', /*tr*/'Not sure about a tool? Look before you turn. The list shows what is approved, and for which data.'],
        ['u11', 1, /*tr*/'Report a problem', /*tr*/'Data went into the wrong tool. It happens. Maya reports it with one tap, and Alex is told at once.'],
        ['u12', 1, /*tr*/'Renew after 90 days', /*tr*/'A license lasts 90 days. Before it runs out, Maya agrees to the cards again and keeps driving.'],
        ['end', 2, /*tr*/'Maya drives AI safely', /*tr*/'That’s Maya’s road: learn, agree, drive safely. Want to see how Alex set it all up?']]
    };
  }

  // Current language, translator and the timed list of stops.
  __now() {
    const st = this.state || {}, D = this.__i18n(), lang = D[st.lang] ? st.lang : 'en', M = lang === 'en' ? {} : D[lang];
    const t = (s, v) => { let r = M[s] || s; for (const k in (v || {})) r = r.replace('{' + k + '}', v[k]); return r; };
    const pf = st.pf || 's', app = { s: 'Slack', t: 'Microsoft Teams', g: 'Google Workspace' }[pf], role = st.role || 'a';
    let at = 0;
    const list = this.__road()[role].map((x) => {
      const say = t(x[3], { app }), dur = x[0] === 'end' ? 0 : Math.ceil(Math.max(8, say.split(/\s+/).length / 2.6 + 4.5)) * 1000;
      const o = { k: x[0], ch: x[1], t: t(x[2]), say, dur, at }; at += dur; return o;
    });
    return { st, lang, t, pf, app, role, list, total: at, i: Math.min(st.i || 0, list.length - 1), ms: st.ms || 0 };
  }
  __tick() {
    const n = this.__now(), cur = n.list[n.i];
    if (!n.st.playing) return;
    if (cur.k === 'end') { this.__stop(); return; }
    const ms = Math.min(cur.dur, n.ms + 200 * (n.st.sp || 1));
    if (cur.k === 'u4' && n.st.quiz !== 1 && ms > cur.dur * 0.68) { this.setState({ quiz: 1, ms }); return; }
    if (ms >= cur.dur) { if (this.talking) return; this.__to(n.i + 1); return; }
    this.setState({ ms });
  }
  __to(i, more) {
    const n = this.__now(), role = (more && more.role) || n.role, last = this.__road()[role].length - 1, j = Math.max(0, Math.min(last, i));
    const s = { ms: 0, ...(more || {}), i: j };
    if (role !== n.role || j !== n.i || (more && more.role)) s.quiz = null;
    if (j === last) s.playing = false;
    this.setState(s);
    const on = s.playing !== undefined ? s.playing : n.st.playing;
    this.__clock(on); this.__speak(on || j === last);
  }
  __clock(on) { clearInterval(this.timer); this.timer = null; if (on) this.timer = setInterval(() => this.__tick(), 200); }
  __stop() { this.__clock(false); this.__hush(); this.setState({ playing: false }); }
  __hush() { this.talking = false; this.utter = null; try { window.speechSynthesis.cancel(); } catch (e) {} }
  __speak(on) {
    this.__hush(); clearTimeout(this.sayT);
    if (!on) return;
    // Wait for the new stop to be on screen, then read its text.
    this.sayT = setTimeout(() => {
      const n = this.__now(); if (!n.st.voice || !window.speechSynthesis) return;
      try {
        const u = new SpeechSynthesisUtterance(n.list[n.i].say);
        u.lang = { en: 'en-GB', ar: 'ar-SA', hi: 'hi-IN', es: 'es-ES', fr: 'fr-FR' }[n.lang]; u.rate = Math.min(1.6, n.st.sp || 1);
        u.onstart = () => { if (this.utter === u) this.talking = true; };
        u.onend = u.onerror = () => { if (this.utter === u) this.talking = false; };
        this.utter = u; window.speechSynthesis.speak(u);
      } catch (e) {}
    }, 120);
  }
  __seat(role) {
    const calm = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    this.__to(0, { role, playing: !calm });
    const el = this.sec; if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 6, behavior: calm ? 'auto' : 'smooth' });
  }

  // License benefits: walk through the seven stops while the section is on screen
  __ben(el) {
    if (el === this.benEl) return; // Vue hands the element over again on every update
    this.benEl = el;
    if (this.benIO) { this.benIO.disconnect(); this.benIO = null; }
    clearInterval(this.benT); this.benT = null;
    if (!el || !window.IntersectionObserver) return;
    this.benCalm = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    this.benIO = new IntersectionObserver((es) => {
      const seen = es[es.length - 1].isIntersecting; clearInterval(this.benT); this.benT = null;
      if (seen) this.benT = setInterval(() => { const b = this.state || {}; if (b.bPlay ?? !this.benCalm) this.setState({ bi: ((b.bi ?? 0) + 1) % 7 }); }, 3000);
    }, { rootMargin: '-25% 0px' });
    this.benIO.observe(el);
  }

  __rv0() {
    const n = this.__now(), { st, lang, t, pf, app, role, list, total, i, ms } = n;
    if (!this.go) {
      this.benRef = (el) => this.__ben(el);
      this.bgo = {}; for (let k = 1; k < 8; k++) this.bgo['s' + k] = () => this.setState({ bi: k - 1, bPlay: false });
      this.benToggle = () => this.setState({ bPlay: !((this.state || {}).bPlay ?? !this.benCalm) });
      this.secRef = (el) => { this.sec = el; };
      this.go = { a: () => this.__seat('a'), u: () => this.__seat('u') };
      this.setPf = { s: () => this.setState({ pf: 's' }), t: () => this.setState({ pf: 't' }), g: () => this.setState({ pf: 'g' }) };
      this.next = () => this.__to(this.__now().i + 1);
      this.back = () => this.__to(this.__now().i - 1);
      this.restart = () => this.__to(0, { playing: true });
      this.toggle = () => { const c = this.__now(); if (c.st.playing) return this.__stop(); if (c.i === c.list.length - 1) return this.restart(); this.setState({ playing: true }); this.__clock(true); this.__speak(true); };
      this.speed = () => { const s = [1, 1.5, 2, 0.75], c = s.indexOf((this.state || {}).sp || 1); this.setState({ sp: s[(c + 1) % 4] }); };
      this.voice = () => { const v = !(this.state || {}).voice; this.setState({ voice: v }); if (v) this.__speak(true); else this.__hush(); };
      this.seek = (e) => {
        const c = this.__now(), v = Number(e.target.value); let j = c.list.length - 1;
        for (let k = 0; k < c.list.length - 1; k++) if (v < c.list[k].at + c.list[k].dur) { j = k; break; }
        if (j !== c.i) this.__to(j, { ms: Math.max(0, v - c.list[j].at) }); else this.setState({ ms: Math.max(0, v - c.list[j].at) });
      };
    }
    const cur = list[i], end = cur.k === 'end', loc = { en: 'en-GB', ar: 'ar-u-nu-latn', hi: 'hi-IN-u-nu-latn', es: 'es', fr: 'fr' }[lang];
    const day = (d) => new Date(Date.now() + d * 864e5).toLocaleDateString(loc, { day: 'numeric', month: 'short', year: 'numeric' });
    const s = {}; for (const r of ['a', 'u']) for (let k = 1; k < 13; k++) s[r + k] = false; s.end = false; s[cur.k] = true;
    const pos = (f) => (f % 8 * 100 / 7).toFixed(3) + '% ' + Math.floor(f / 8) * 25 + '%', face = st.face ?? 3;
    // The chat app around the card
    const admin = role === 'a', adding = cur.k === 'a1', web = cur.k === 'u8', chan = 'aidl-command-center';
    const P = {
      s: { logo: IMG.slack, sb: '#3f0e40', sf: '#e9d9ea', st: '#fff', hi: '#1164a3', hf: '#fff', bg: '#fff', font: "Lato, 'Helvetica Neue', Arial, sans-serif", r: '6px', ws: 'Brightwater' },
      t: { logo: IMG.teams, sb: '#f0f0f0', sf: '#424242', st: '#242424', hi: '#dcdcf7', hf: '#33367a', bg: '#fafafa', font: "'Segoe UI', system-ui, sans-serif", r: '6px', ws: t('Chat') },
      g: { logo: IMG.google, sb: '#f6f8fc', sf: '#202124', st: '#202124', hi: '#d3e3fd', hf: '#001d35', bg: '#fff', font: "Roboto, 'Helvetica Neue', Arial, sans-serif", r: '99px', ws: 'Gmail' }
    }[pf];
    const it = (x, on, logo) => ({ t: x, logo: !!logo, bg: on ? P.hi : 'transparent', fg: on ? P.hf : P.sf, fw: on ? 700 : 400, fs: '14px', p: '6px 8px' });
    const hd = (x) => ({ t: x, logo: false, bg: 'transparent', fg: P.sf, fw: 700, fs: '12.5px', p: '10px 8px 3px' });
    const mate = admin ? 'Maya Iyer' : 'Lina Haddad', inA = admin && !adding, inU = !admin && !web;
    const items = pf === 's' ? [hd(t('Channels')), it('# general'), it('# deliveries'), ...(inA ? [it('# ' + chan, true)] : []), hd(t('Direct messages')), it(mate), it('Owen Price'), ...(admin && adding ? [] : [hd(t('Apps')), it('AIDL', inU, true)])]
      : pf === 't' ? [...(admin && adding ? [] : [it('AIDL', inU, true)]), it(mate), it('Owen Price'), hd(t('Teams and channels')), it('General'), it('Deliveries'), ...(inA ? [it(chan, true)] : [])]
      : [{ ...it(t('Compose')), bg: '#c2e7ff', fg: '#001d35', fw: 700, p: '12px 14px' }, it(t('Inbox'), !adding && !web), it(t('Starred')), it(t('Sent')), ...(admin && adding ? [] : [it('AIDL', false, true)])];
    const head = adding ? app : web ? t('Public license check') : admin && pf !== 'g' ? (pf === 's' ? '# ' : '') + chan : 'AIDL';
    const sub = adding ? t('Add an app') : web ? t('opens in the browser') : pf === 'g' ? t('Inbox') : admin ? t('private admin channel') : t('direct message');
    // License
    const prov = cur.k === 'u3', soon = cur.k === 'u12';
    const lic = { title: t('AI DRIVING LICENSE'), pos: pos(face), prov, valid: !prov, stamp: t('VALID'), no: prov ? t('NOT VALID YET') : 'AIDL-4821-0376',
      rows: prov ? [{ k: t('Status'), v: t('Provisional') }] : soon ? [{ k: t('Status'), v: t('3 days left') }, { k: t('Valid until'), v: day(3) }] : [{ k: t('Issued'), v: day(0) }, { k: t('Valid until'), v: day(90) }],
      aria: t('AI DRIVING LICENSE') + ', Maya Iyer, ' + (prov ? t('NOT VALID YET') : t('Valid')) };
    const faces = [3, 0, 1, 2, 5, 7, 9, 10, 13, 15, 17, 18, 20, 22, 24, 27, 30, 33].map((f, j) => ({ pos: pos(f), on: f === face ? 'true' : 'false', l: t('Avatar {n}', { n: j + 1 }), pick: () => this.setState({ face: f, ms: Math.min(this.__now().ms, 4000) }) }));
    const qz = st.quiz ?? null, quiz = [[t('Red'), '#e23a2e'], [t('Amber'), '#ffb000'], [t('Green'), '#2ec866']].map((q, j) => ({ t: q[0], c: q[1], m: qz === j ? (j === 1 ? '✓' : '✗') : '', bg: qz === j ? (j === 1 ? '#d3f0dc' : '#ffd8d1') : '#fff', pick: () => this.setState({ quiz: j, ms: Math.min(this.__now().ms, cur.dur * 0.4) }) }));
    const week = [0, 1, 2, 3, 4].map((d) => ({ n: new Date(2026, 11, 28 + d).toLocaleDateString(loc, { weekday: 'short' }), on: d === 0 || d === 3, bg: d === 0 || d === 3 ? '#ffd21f' : '#fff', bd: d === 0 || d === 3 ? '#14140f' : '#d8cfb2' }));
    const rr = (a, b, c, d, j) => ({ a, b, c, d, bg: j === 0 ? '#14140f' : j % 2 ? '#fff' : '#f8f2de', fg: j === 0 ? '#ffd21f' : '#14140f', fw: j === 0 ? 700 : 400 });
    const rec = [rr(t('Name'), t('Agreed to'), t('Version'), t('Date'), 0), rr('Maya Iyer', t('Data and confidentiality'), 'v1', day(-6), 1), rr('Maya Iyer', t('AI tools at work'), 'v1', day(-6), 2), rr('Lina Haddad', t('Report a problem'), 'v1', day(-5), 3), rr('Daniel Osei', t('Passwords and sign-in'), 'v1', day(-4), 4), rr('Sofia Marques', t('Other people’s work'), 'v1', day(-2), 5)];
    const fin = admin ? { t: t('The team is on the road'), list: [t('Road rules approved'), t('13 policy cards approved'), t('6 people added'), t('Two awareness cards a week'), t('Problems seen and dealt with'), t('A record ready for the audit')], ob: t('Now drive as User'), other: this.go.u }
      : { t: t('Maya drives AI safely'), list: [t('Avatar on the license'), t('Road rules learned'), t('Policy cards agreed'), t('Valid license for 90 days'), t('Knows which tools are approved'), t('Knows how to report a problem')], ob: t('Now drive as Admin'), other: this.go.a };
    // Player
    const playing = !!st.playing, sp = st.sp || 1, val = end ? total : Math.min(total, cur.at + ms), mm = (x) => Math.floor(x / 60000) + ':' + String(Math.floor(x / 1000) % 60).padStart(2, '0');
    const chs = admin ? [t('Setting up'), t('Running it')] : [t('Learner'), t('Licensed driver')], m = list.length - 1;
    const bi = st.bi ?? 0, bPlay = st.bPlay ?? !this.benCalm, bn = {}; for (let k = 1; k < 8; k++) bn['s' + k] = k === bi + 1 ? 'true' : 'false';
    return { secRef: this.secRef, benRef: this.benRef, bgo: this.bgo, bn, benToggle: this.benToggle, benLab: bPlay ? t('Pause') : t('Play'), benIco: bPlay ? 'M5 4h5v16H5zM14 4h5v16h-5z' : 'M6 3l15 9-15 9z',
      go: this.go, setPf: this.setPf, on: { a: admin ? 'true' : 'false', u: admin ? 'false' : 'true' }, onPf: { s: pf === 's' ? 'true' : 'false', t: pf === 't' ? 'true' : 'false', g: pf === 'g' ? 'true' : 'false' },
      s, cur, sayKey: role + i, stop: end ? t('End of the road') : chs[cur.ch] + ' · ' + t('Stop {n} of {m}', { n: i + 1, m }), arrow: lang === 'ar' ? '←' : '→',
      pcls: (playing ? 'talk' : '') + (playing && ms > cur.dur - 750 * sp ? ' press' : ''),
      pf: { ...P, items, head, sub, hl: P.logo }, who: admin ? { n: 'Alex Morgan', r: t('Admin'), pos: pos(12) } : { n: 'Maya Iyer', r: t('User'), pos: pos(face) },
      x: { add: t('Add AIDL to {app}', { app }), dir: t('Brightwater directory in {app}', { app }), d0: day(0), d90: day(90) },
      lic, faces, quiz, qmsg: qz === null ? '' : qz === 1 ? t('Right. Client contracts are amber: only in a tool approved for them, with names taken out.') : t('Not quite. Look at the three lights again.'), qc: qz === 1 ? '#14552a' : '#a32a17', qoff: qz !== 1, qbtn: qz === 1 ? 'hot' : 'hot wait', week, rec, fin,
      route: list.slice(0, m).map((r, j) => ({ t: r.t, m: j < i ? '✓' : String(j + 1), s: j < i ? 'done' : j === i ? 'now' : 'todo', cur: j === i ? 'step' : 'false', go: () => this.__to(j) })),
      pmax: total, pval: val, ppc: (val / total * 100).toFixed(2), seek: this.seek, back: this.back, next: this.next, toggle: this.toggle, restart: this.restart, speed: this.speed, voice: this.voice,
      noBack: i === 0, noNext: end, plab: playing ? t('Pause') : t('Play'), pico: playing ? 'M5 4h5v16H5zM14 4h5v16h-5z' : 'M6 3l15 9-15 9z', clock: mm(val) + ' / ' + mm(total),
      sp: sp + '×', spAria: t('Speed {n}', { n: sp + '×' }), von: st.voice ? 'true' : 'false',
      h1: lang === 'en' ? 'clamp(42px, 5.4vw, 78px)' : 'clamp(38px, 4.6vw, 66px)' };
  }

}
