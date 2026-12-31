// AIDL partner programme. Data and behaviour of the page ("AIDL website redesign", Dec 2026); the markup is
// src/views/PartnersView.vue and the translations are in tr/ (the English text is the key).
import { DCLogic } from '../page'

export default class Component extends DCLogic {
  val(k) { const st = this.state || {}; const D = { cc: 6, cu: 100, hc: 2, hu: 600, sc: 4, su: 1000, il: 200 }; return typeof st[k] === 'number' ? st[k] : D[k]; }
  __rv0() {
    const st = this.state || {};

    const P = [
      { k: 'FOR COMPANIES', t: 'AIDL for organisations', p: 'From USD 6 per user / year', c: '#ffd21f', pts: ['Your AI policy, agreed by every employee point by point', 'A verifiable AI Driving License for each person in about 10 minutes', 'Learning cards after the license: 104 a year on Basic, 208 on Advanced', 'Advanced adds oversight dashboards and audit-ready compliance export', 'Runs inside Slack, Microsoft Teams or Google Workspace, for teams of any size'], rows: [['TRIAL', 'Free, up to 5 users and 1 admin'], ['BASIC', 'USD 6 per user / year'], ['ADVANCED', 'USD 12 per user / year'], ['BILLING', 'Annual per active user, paid in advance'], ['ADMINS', 'Always free']], earn: 'Recurring margin on every paid seat, for as long as the customer renews.' },
      { k: 'FOR HOSPITALS', t: 'AIDL for hospitals', p: 'From USD 6 per user / year', c: '#e5402b', pts: ['Two lanes: a Clinical License for doctors, nurses and pharmacists, and a Hospital Staff License for non-clinical teams', 'One Hospital AI Policy and one clear rule for patient data', 'A dated license record for every member of staff', 'AIDL never asks for patient data and never sees what anyone types into AI', 'Runs inside Slack, Microsoft Teams or Google Workspace, fitted around shifts'], rows: [['TRIAL', 'Free, up to 5 users and 1 admin'], ['BASIC', 'USD 6 per user / year'], ['ADVANCED', 'USD 12 per user / year'], ['BILLING', 'Annual per active user, paid in advance'], ['ADMINS', 'Always free']], earn: 'Recurring margin on every paid seat, for as long as the hospital renews.' },
      { k: 'FOR SCHOOLS', t: 'AIDL for Schools', p: 'USD 2 per student or teacher / year', c: '#2fb45a', pts: ['Runs on the AIDL Student & Learner Driver platform', 'Teachers and staff, plus students in grades 6 to 12', 'Students open AIDL from a link in Google Classroom, which signs them in', 'Each school gets its own instance; the portal shows only a student’s name and class code', 'Learn, test and earn the license, with individual gamification'], rows: [['PLAN', 'One plan for every school, no free tier'], ['PRICE', 'USD 2 per student or teacher / year'], ['BILLING', 'Annual or multi-year term, paid upfront'], ['ADDING USERS', 'Any time, prorated for the rest of the term'], ['REDUCING USERS', 'At renewal']], earn: 'Margin on every seat, renewing each school year.' },
      { k: 'FOR INDIVIDUALS', t: 'AI Driving License course', p: 'USD 30 per learner · 25% to you', c: '#2c6fd1', pts: ['The Road Edition course, on the AIDL Student & Learner Driver platform', 'Every lesson mapped to driving, with graphics on every slide', 'Starts by asking each learner about their AI experience and language, then frames questions to suit', 'Ends with an AI Driving License anyone can verify', 'Sell to professionals, job seekers, students and training cohorts'], rows: [['PRICE', 'USD 30 per learner'], ['BILLING', 'One-time purchase']], earn: 'Fixed 25% partner margin: USD 7.50 on every license you sell.' }
    ];
    if (!this.prodPick) {
      this.prodPick = [0, 1, 2, 3].map((i) => () => this.setState({ prod: i }));
      this.faqPick = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => () => this.setState({ faq: (this.state || {}).faq === i ? -1 : i }));
      const set = (k, v) => this.setState({ [k]: v });
      this.est = {};
      const STEPS = { cc: [0, 1, 50], cu: [10, 10, 10000], hc: [0, 1, 50], hu: [10, 50, 10000], sc: [0, 1, 50], su: [50, 50, 5000], il: [0, 25, 5000] };
      Object.keys(STEPS).forEach((k) => { const [mn, step, mx] = STEPS[k]; this.est[k] = { inc: () => { const cur = this.val(k); set(k, Math.min(mx, cur + (k === 'cu' || k === 'hu' ? (cur < 100 ? 10 : cur < 1000 ? 50 : 500) : step))); }, dec: () => { const cur = this.val(k); set(k, Math.max(mn, cur - (k === 'cu' || k === 'hu' ? (cur <= 100 ? 10 : cur <= 1000 ? 50 : 500) : step))); } }; });
      this.optPick = (k, v) => () => set(k, v);
    }
    const pi = typeof st.prod === 'number' ? st.prod : 0;
    const prodBtns = P.map((x, i) => ({ k: x.k, t: x.t, p: x.p, c: x.c, pick: this.prodPick[i], on: pi === i ? 'true' : 'false', bg: pi === i ? '#14140f' : '#fff', fg: pi === i ? '#f6f0dc' : '#14140f', sh: pi === i ? '8px 8px 0 ' + x.c : '4px 4px 0 #14140f', tf: pi === i ? 'translateY(-6px)' : 'none' }));
    const prod = Object.assign({ key: 'p' + pi }, P[pi], { rows: P[pi].rows.map(([k, v]) => ({ k, v })) });
    const v = (k) => this.val(k);
    const rate = (plan) => plan === 'adv' ? 12 : 6; // US dollars per user per year, any size
    const cPlan = st.cPlan || 'basic', hPlan = st.hPlan || 'basic', m = typeof st.m === 'number' ? st.m : 20;
    const cS = v('cc') * v('cu') * rate(cPlan);
    const hS = v('hc') * v('hu') * rate(hPlan);
    const sS = v('sc') * v('su') * 2, iS = v('il') * 30;
    const cE = cS * m / 100, hE = hS * m / 100, sE = sS * m / 100, iE = iS * 0.25, tot = cE + hE + sE + iE;
    const fm = (x) => 'USD ' + Math.round(x).toLocaleString('en-US');
    const opt = (k, cur, list) => list.map(([val, t]) => ({ t, pick: this.optPick(k, val), on: cur === val ? 'true' : 'false', bg: cur === val ? '#ffd21f' : 'transparent', fg: cur === val ? '#14140f' : '#ffd21f' }));
    const est = { key: 'e' + Math.round(tot), total: fm(tot), sales: fm(cS + hS + sS + iS),
      parts: [{ t: 'Companies', v: fm(cE), c: '#ffd21f', w: tot ? cE / tot * 100 : 25 }, { t: 'Hospitals', v: fm(hE), c: '#e5402b', w: tot ? hE / tot * 100 : 25 }, { t: 'Schools', v: fm(sE), c: '#2fb45a', w: tot ? sE / tot * 100 : 25 }, { t: 'Individual course · 25% margin', v: fm(iE), c: '#2c6fd1', w: tot ? iE / tot * 100 : 25 }],
      cPlan: opt('cPlan', cPlan, [['basic', 'BASIC · USD 6'], ['adv', 'ADVANCED · USD 12']]), hPlan: opt('hPlan', hPlan, [['basic', 'BASIC · USD 6'], ['adv', 'ADVANCED · USD 12']]),
      mOpts: opt('m', m, [[10, '10%'], [15, '15%'], [20, '20%'], [25, '25%'], [30, '30%']]) };
    ['cc', 'cu', 'hc', 'hu', 'sc', 'su', 'il'].forEach((k) => { est[k] = { v: v(k).toLocaleString('en-US'), inc: this.est[k].inc, dec: this.est[k].dec }; });
    const FQ = [
      ['How much can I earn?', 'On the AI Driving License course you keep a fixed 25% margin: USD 7.50 on every USD 30 license. Margins on subscriptions for companies, hospitals and schools are agreed in your partner agreement, and you keep earning each time the customer renews. Use the estimator above to size your first year.'],
      ['What do my customers pay?', 'Companies and hospitals: Basic is USD 6 and Advanced USD 12 per user per year, a flat rate at any team size, paid annually in advance. Admins are always free. Schools pay USD 2 per student or teacher per year. The course is USD 30 per learner. Prices are in US dollars, before local taxes.'],
      ['Do I need to sell all four products?', 'No. Choose the products that fit your customers. Many partners start with one audience and add others later.'],
      ['Where does each product run?', 'AIDL for organisations and AIDL for hospitals run inside Slack, Microsoft Teams or Google Workspace, so there is no new app to roll out. AIDL for Schools and the AI Driving License course run on the AIDL Student & Learner Driver platform; school students open it from Google Classroom.'],
      ['Can customers try before they buy?', 'Yes. Organisations and hospitals can start on the free Trial for up to 5 users and 1 admin. It includes an AI policy template, onboarding and the license, and 3 learning cards.'],
      ['What if a customer has no AI policy?', 'Sell the policy-building service. Our team writes the policy with the customer through a short questionnaire or a 30-minute call, revises it until they approve it, then AIDL turns it into point-by-point agreements and a license for every person.'],
      ['Can I sell to organisations with more than 10,000 people?', 'Yes. Above 10,000 users AIDL offers a custom contract. Bring the opportunity to us and we will quote it with you.'],
      ['Can I put my own brand on it?', 'You sell under the AIDL brand. You build your own AIDL partner page to the aidrivinglicence.ai brand guidelines, using the brand kit we give you.'],
      ['Is there a fee to apply?', 'No. Applying is free. Commercial terms are agreed with you on a call before you sign anything.'],
      ['What happens after I apply?', 'We review your application and reply by email. If your business is a fit, we book a call to agree products, territory and margins, then send the partner agreement.']
    ];
    const fo = typeof st.faq === 'number' ? st.faq : 0;
    const faqs = FQ.map(([q, a], i) => ({ q, a, pick: this.faqPick[i], on: fo === i ? 'true' : 'false', rot: fo === i ? 45 : 0, rows: fo === i ? '1fr' : '0fr', bg: fo === i ? '#ffd21f' : '#fff' }));
    return { prodBtns, prod, est, faqs };
  }
}
