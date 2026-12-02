/* حفظ التقدم في المتصفح (مع حماية من فشل التخزين) */
const store = {
  get() { try { return JSON.parse(localStorage.getItem('lit-state')) || {}; } catch (e) { return {}; } },
  set(s) { try { localStorage.setItem('lit-state', JSON.stringify(s)); } catch (e) {} }
};
let state = Object.assign({ visited: false, done: {}, last: null, mode: 'visual', ship: null }, store.get());
const save = () => store.set(state);
