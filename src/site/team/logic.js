// The AIDL crew. Data and behaviour of the page ("AIDL website redesign", Dec 2026); the markup is
// src/views/TeamView.vue and the translations are in tr/ (the English text is the key).
import { DCLogic } from '../page'

const PHOTOS = import.meta.glob('../../assets/team/*.jpg', { eager: true, import: 'default', query: '?url' });

export default class Component extends DCLogic {
  __rv0() {
    const st = this.state || {};

    const PEOPLE = [["Ashish Sharma", "Founder", "lead"], ["Subeer Mishra", "Head Compliance", "lead"], ["Abdu Nafih", "Consultant", "lead"], ["Rohit Sehrawat", "Assurance Service Lead", "lead"], ["Arsh Mittal", "AI Engineer Lead", "eng"], ["Yash Rohatgi", "CX Products Lead", "prod"], ["Asha Singh", "GTM Lead", "gtm"], ["Priyanshi Arora", "Product specialist", "prod"], ["Khushi", "Product specialist", "prod"], ["Anshul Chutani", "AI Engineer", "eng"], ["Sakshi Vanjare", "System Engineer", "eng"], ["Bharti Mali", "Software Engineer", "eng"], ["Ritika Bhikonde", "System Engineer", "eng"], ["Dikshika Manker", "System Engineer", "eng"], ["Neha Alapati", "AI Developer", "eng"], ["Anmol Gupta", "VAPT Engineer", "eng"], ["Shivraj Choudhary", "AI Engineer", "eng"], ["Miriam", "Sales", "gtm"], ["Khder", "Sales", "gtm"]];
    const photo = (n) => PHOTOS['../../assets/team/' + n.split(' ')[0].toLowerCase() + '.jpg'];
    const G = { lead: ['Leadership', '#e5402b'], eng: ['Engineering', '#2c6fd1'], prod: ['Product & CX', '#2b8a46'], gtm: ['Sales & GTM', '#c98a00'] };
    if (!this.fPick) this.fPick = ['all', 'lead', 'eng', 'prod', 'gtm'].map((k) => () => this.setState({ grp: k }));
    const grp = st.grp || 'all';
    const crew = PEOPLE.map(([n, r, g], i) => ({ n, r, g: G[g][0], c: G[g][1], gk: g, ini: n.split(' ').map((w) => w[0]).join('').slice(0, 2).toUpperCase() + (n.split(' ').length === 1 ? n[1].toUpperCase() : ''), num: String(i + 1).padStart(2, '0'), plate: i === 0 ? '#ffd21f' : '#f6f0dc', lbg: ['#16233a', 'linear-gradient(135deg, #f7f6f2, #d9d7cd 50%, #f2f0e9)', 'linear-gradient(135deg, #ff9d00, #e23a2e 50%, #7a1f2b)', '#12613c'][i % 4], lfg: ['#e8eef7', '#14140f', '#fff4dd', '#f2f7f2'][i % 4], lacc: ['#ffcc00', '#c62f24', '#ffcc00', '#ffcc00'][i % 4], lframe: ['#e8eef7', '#14140f', '#fff4dd', '#f2f7f2'][i % 4], ldot: ['rgba(232,238,247,.06)', 'rgba(20,20,15,.05)', 'rgba(255,244,221,.08)', 'rgba(242,247,242,.06)'][i % 4], photo: photo(n) ? 'url(' + photo(n) + ') center / cover no-repeat, #dfe4ef' : '#ffd21f', fallback: photo(n) ? '' : n.slice(0, 2).toUpperCase(), bg: i === 0 ? '#fff6c4' : '#f6f0dc' })).filter((p) => grp === 'all' || p.gk === grp);
    return { crew, gridKey: 'g' + grp };
  }
}
