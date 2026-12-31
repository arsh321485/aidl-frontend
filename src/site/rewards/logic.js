// Your rewards. Data and behaviour of the page ("AIDL website redesign", Dec 2026); the markup is
// src/views/RewardsView.vue and the translations are in tr/ (the English text is the key).
import { DCLogic } from '../page'

// props (set by the view): { state: 'loading' | 'ready' | 'locked' | 'error', info: RewardsInfo | null, message }
const PAGE = 24;
const COLOURS = ['#ffd21f', '#5fd086', '#8ecbea', '#ff8a72'];
const TAG = 'M3 12V4a1 1 0 0 1 1-1h8l9 9-9 9ZM7.5 7.5h.01';
const GATES = {
  locked: { tag: 'REWARDS ARE LOCKED', title: 'Rewards are only for a valid license', text: 'Your AI Driving License isn’t valid right now, so rewards are paused. Renew it to unlock them again.' },
  error: { tag: 'REWARDS', title: 'We couldn’t open your rewards' }
};
// Calendar days, not 24-hour blocks: a code ending tomorrow morning doesn't "end today".
const midnight = (d) => new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();
const daysLeft = (iso) => Math.max(0, Math.round((midnight(new Date(iso)) - midnight(new Date())) / 864e5));

export default class Component extends DCLogic {
  componentWillUnmount() { clearTimeout(this.copyT); }
  async copy(o) {
    try {
      await navigator.clipboard.writeText(o.code);
    } catch (e) {
      // Older browsers / no clipboard permission: select the code so people can copy it themselves.
      const el = document.querySelector('.rw-code[data-id="' + CSS.escape(o.id) + '"]');
      if (el) window.getSelection()?.selectAllChildren(el);
      return;
    }
    this.setState({ copied: o.id });
    clearTimeout(this.copyT);
    this.copyT = setTimeout(() => this.setState({ copied: null }), 2600);
  }
  __rv0() {
    const st = this.state || {};
    if (!this.onQ) {
      this.onQ = (e) => this.setState({ q: e.target.value, shown: PAGE });
      this.onSort = (e) => this.setState({ sort: e.target.value, shown: PAGE });
      this.showMore = () => this.setState({ shown: ((this.state || {}).shown || PAGE) + PAGE });
    }
    const D = this.__i18n(), lang = D[st.lang] ? st.lang : 'en', M = lang === 'en' ? {} : D[lang];
    const t = (s, v) => { let r = M[s] || s; for (const k in (v || {})) r = r.replace('{' + k + '}', () => v[k]); return r; };
    const loc = { en: 'en-GB', ar: 'ar-u-nu-latn', hi: 'hi-IN-u-nu-latn', es: 'es', fr: 'fr' }[lang];
    const day = (iso) => new Date(iso).toLocaleDateString(loc, { day: 'numeric', month: 'short', year: 'numeric' });

    const { state = 'loading', info = null, message = '' } = this.props;
    const active = !!info && info.licence_status === 'ACTIVE';
    const loading = state === 'loading', open = state === 'ready' && active, closed = !loading && !open;
    const all = open ? info.offers : [], hasOffers = all.length > 0;
    const q = st.q || '', words = q.toLowerCase().trim(), sort = st.sort || 'soon', shown = st.shown || PAGE;
    const hits = all.filter((o) => (o.brand + ' ' + o.title + ' ' + o.description + ' ' + o.code).toLowerCase().includes(words));
    hits.sort(sort === 'shop' ? (a, b) => a.brand.localeCompare(b.brand, undefined, { sensitivity: 'base' })
      : (a, b) => (a.ends_at || '9999').localeCompare(b.ends_at || '9999') || a.brand.localeCompare(b.brand));
    const colour = {}; all.forEach((o) => { colour[o.brand] ??= COLOURS[Object.keys(colour).length % COLOURS.length]; });
    const offers = hits.slice(0, shown).map((o) => {
      const d = o.ends_at ? daysLeft(o.ends_at) : null, done = st.copied === o.id;
      return { id: o.id, shop: o.brand, title: o.title, desc: o.description, code: o.code, link: o.link, c: colour[o.brand], icon: TAG, done, hasEnd: d !== null, copy: () => this.copy(o),
        ends: d === null ? '' : d === 0 ? t('Ends today') : d === 1 ? t('Ends in 1 day') : d <= 7 ? t('Ends in {n} days', { n: d }) : t('Ends {date}', { date: day(o.ends_at) }),
        fuel: Math.max(6, Math.min(100, Math.round((d || 0) / 45 * 100))) + '%', fc: d === 0 ? '#e5402b' : d <= 7 ? '#f2a516' : '#2fb45a', eb: d === 0 ? '#ffc9c0' : d <= 7 ? '#ffe1a8' : '#fff',
        bt: done ? t('Copied ✓') : t('Copy'), bb: done ? '#5fd086' : '#ffd21f', aria: t('Copy code {code} for {shop}', { code: o.code, shop: o.brand }), go: t('Use it on {shop}', { shop: o.brand }) };
    });
    const stat = (n, label, bg) => ({ digits: String(n).split(''), label, bg });
    const none = open && !hasOffers, country = info?.country_name || '', anim = open ? ' infinite' : '';
    const gate = state === 'error' ? { ...GATES.error, text: message } : { ...GATES.locked, text: info?.message || GATES.locked.text };
    return {
      loading, wait: t('Loading your rewards…'), open, closed, hasOffers, offers, q, sort, onQ: this.onQ, onSort: this.onSort, showMore: this.showMore, more: hits.length > shown,
      hello: t('Hi {name}. Thanks for driving AI safely: copy a code and use it on the shop’s site.', { name: info?.name || '' }),
      number: info?.licence_number || '', country: country && t('Codes for shops in {country}', { country }),
      ph: t('Search a shop or offer, e.g. electronics, 10%'), arrow: lang === 'ar' ? '←' : '→',
      showing: t('Showing {a} of {b} codes', { a: offers.length, b: hits.length }),
      validUntil: info?.expires_at ? t('License valid until {date}', { date: day(info.expires_at) }) : '',
      stats: [stat(all.length, t('codes'), '#ffd21f'), stat(new Set(all.map((o) => o.brand)).size, t('shops'), '#f6f0dc'), stat(all.filter((o) => o.ends_at && daysLeft(o.ends_at) <= 7).length, t('end within 7 days'), '#ff8a72')],
      empty: none || (hasOffers && !hits.length),
      emptyTitle: none ? (country ? t('No codes for {country} yet', { country }) : t('No codes for your country yet')) : t('No codes match'),
      emptyText: none ? t('New codes are added from time to time. Check back soon.') : t('Try another search word.'),
      gate,
      h1: lang === 'es' || lang === 'fr' ? 'clamp(34px, 4.6vw, 66px)' : 'clamp(46px, 6.2vw, 90px)',
      sceneLabel: closed ? t('A car waits at the rewards gate with the barrier down') : t('A car shows its license at the rewards gate and the barrier lifts'),
      carStyle: open ? 'animation: tgCar 8s cubic-bezier(.45,.05,.4,1)' + anim : 'animation: tgIdle .5s ease-in-out infinite',
      armStyle: 'transform-origin: 525px 296px; ' + (open ? 'transform: rotate(76deg); animation: tgArm 8s ease-in-out infinite' : closed ? 'animation: tgStop 4s ease-in-out infinite' : '')
    };
  }
}
