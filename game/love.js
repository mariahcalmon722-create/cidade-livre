// Sistema de relacionamento (romântico, sem cenas explícitas). A pessoa NUNCA mora na casa: ela visita e volta para a própria casa.
export const PARTNERS = {
  f: { name: 'Clara', pron: 'ela', art: 'a', desc: 'Clara tem cabelo castanho ondulado até os ombros, olhos escuros e um sorriso fácil.' },
  m: { name: 'Rafael', pron: 'ele', art: 'o', desc: 'Rafael é alto, tem barba curta, olhos castanhos e uma risada calma.' },
};
export function makeLove() { return { who: null, aff: 0, rel: 0, nightDay: '', dates: 0, gifts: 0, msgs: 0, msgDay: '', nights: 0, hand: false, visit: false, sofa: false, bed: false }; }
const clampN = (v, lo, hi, d) => (typeof v === 'number' && isFinite(v) ? Math.max(lo, Math.min(hi, v)) : d);
export function sanitizeLove(d) {
  const o = makeLove();
  if (!d || typeof d !== 'object') return o;
  o.who = d.who === 'f' || d.who === 'm' ? d.who : null;
  o.aff = clampN(d.aff, 0, 100, 0); o.rel = d.rel === 1 && o.who ? 1 : 0;
  o.nightDay = typeof d.nightDay === 'string' ? d.nightDay.slice(0, 40) : '';
  o.msgDay = typeof d.msgDay === 'string' ? d.msgDay.slice(0, 40) : '';
  o.dates = Math.floor(clampN(d.dates, 0, 1e6, 0)); o.gifts = Math.floor(clampN(d.gifts, 0, 1e6, 0));
  o.msgs = Math.floor(clampN(d.msgs, 0, 1e6, 0)); o.nights = Math.floor(clampN(d.nights, 0, 1e6, 0));
  if (!o.who) { o.aff = 0; o.rel = 0; }
  return o;
}
export function addAff(l, n) { l.aff = Math.max(0, Math.min(100, l.aff + n)); }
export function status(l) {
  if (!l.who) return 'Você ainda não está falando com ninguém. Escolha alguém para conhecer.';
  const p = PARTNERS[l.who];
  return p.name + '. ' + (l.rel ? 'Vocês estão namorando.' : 'Vocês estão se conhecendo.') + ' Carinho: ' + Math.floor(l.aff) + ' de 100. ' +
    'Encontros: ' + l.dates + '. Presentes: ' + l.gifts + '. ' + p.name + ' mora na própria casa.';
}
export function canNight(l, today) {
  if (!l.who || !l.rel) return 'Você precisa estar namorando para convidar para uma noite em casa.';
  if (l.aff < 70) return 'O carinho ainda não é suficiente. É preciso 70 e está em ' + Math.floor(l.aff) + '. Converse, presenteie e saiam juntos.';
  if (l.nightDay === today) return 'Vocês já passaram uma noite juntos hoje. Convide de novo amanhã.';
  return '';
}
export function nightText(l) {
  const p = PARTNERS[l.who];
  return p.name + ' chega à sua casa com uma garrafa de suco e um sorriso. Vocês jantam à luz de velas, riem de histórias antigas e ficam abraçados no sofá, num momento carinhoso. A noite segue tranquila e vocês passam a noite juntos. A cena escurece suavemente. ' +
    'De manhã, vocês tomam café, ' + p.name + ' se despede com um beijo e volta para a própria casa. Você acorda descansada, com vida cheia.';
}
