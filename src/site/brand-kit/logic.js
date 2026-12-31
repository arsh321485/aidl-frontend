// AIDL brand kit. Data and behaviour of the page ("AIDL website redesign", Dec 2026); the markup is
// src/views/BrandKitView.vue and the translations are in tr/ (the English text is the key).
import { DCLogic } from '../page'

export default class Component extends DCLogic {
  __rv0() {
    const st = this.state || {};

    const SW = [['Ink', '#14140F', '20 20 15', '0 0 25 92', 'Text, top bars, borders, shadows.'], ['Cream', '#F5ECD2', '245 236 210', '0 4 14 4', 'Main page background.'], ['License yellow', '#FFCC00', '255 204 0', '0 20 100 0', 'Buttons, highlights, headline shadows.'], ['Road red', '#E23A2E', '226 58 46', '0 74 80 11', 'Warnings, stop signs, accents.'], ['Valid green', '#2EC866', '46 200 102', '77 0 49 22', 'Valid status, start signs.'], ['Sand', '#F0E3BD', '240 227 189', '0 5 21 6', 'Panels and secondary areas.']];
    if (!this.copyFns) this.copyFns = SW.map((x, i) => () => { try { navigator.clipboard && navigator.clipboard.writeText(x[1]); } catch (e) {} this.setState({ copied: i }); clearTimeout(this.cpT); this.cpT = setTimeout(() => this.setState({ copied: -1 }), 1600); });
    const cp = typeof st.copied === 'number' ? st.copied : -1;
    const swatches = SW.map(([n, hex, rgb, cmyk, use], i) => ({ n, hex, rgb, cmyk, use, copy: this.copyFns[i], tag: cp === i ? '✓ COPIED' : 'COPY', op: cp === i ? 1 : 0.85 }));
    return { swatches };
  }
}
