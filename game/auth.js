// Contas LOCAIS: ficam só neste aparelho. Nada vai para a internet.
// Cada conta tem o seu próprio progresso salvo. A senha é guardada apenas como hash com sal.
import { File, Paths } from 'expo-file-system';

const ACCOUNTS = 'accounts.json';
const SESSION = 'session.json';
let current = null; // { id, name }

const isWeb = typeof document !== 'undefined' && typeof localStorage !== 'undefined' && !(typeof navigator !== 'undefined' && navigator.product === 'ReactNative');
async function readJson(name) {
  try {
    if (isWeb) { const v = localStorage.getItem('cl:' + name); return v ? JSON.parse(v) : null; }
    const f = new File(Paths.document, name);
    if (!f.exists) return null;
    const text = typeof f.textSync === 'function' ? f.textSync() : await f.text();
    return JSON.parse(text);
  } catch (e) { return null; }
}
function writeJson(name, obj) {
  try {
    if (isWeb) { localStorage.setItem('cl:' + name, JSON.stringify(obj)); return true; }
    const f = new File(Paths.document, name);
    if (f.exists) f.delete();
    f.create();
    f.write(JSON.stringify(obj));
    return true;
  } catch (e) { return false; }
}
function removeFile(name) {
  try { if (isWeb) { localStorage.removeItem('cl:' + name); return; } const f = new File(Paths.document, name); if (f.exists) f.delete(); } catch (e) {}
}

// SHA-256 em JS puro
function sha256(str) {
  const bytes = [];
  for (let i = 0; i < str.length; i++) {
    let c = str.charCodeAt(i);
    if (c < 128) bytes.push(c);
    else if (c < 2048) bytes.push(192 | (c >> 6), 128 | (c & 63));
    else bytes.push(224 | (c >> 12), 128 | ((c >> 6) & 63), 128 | (c & 63));
  }
  const K = [];
  const isPrime = (n) => { for (let i = 2; i * i <= n; i++) if (n % i === 0) return false; return true; };
  const frac = (x) => ((x - Math.floor(x)) * 4294967296) | 0;
  const H = [];
  for (let n = 2, c = 0; c < 64; n++) if (isPrime(n)) { if (c < 8) H[c] = frac(Math.pow(n, 0.5)); K[c] = frac(Math.pow(n, 1 / 3)); c++; }
  const l = bytes.length * 8;
  bytes.push(128);
  while (bytes.length % 64 !== 56) bytes.push(0);
  bytes.push(0, 0, 0, 0, (l >>> 24) & 255, (l >>> 16) & 255, (l >>> 8) & 255, l & 255);
  const rr = (x, n) => (x >>> n) | (x << (32 - n));
  for (let o = 0; o < bytes.length; o += 64) {
    const w = [];
    for (let i = 0; i < 16; i++) w[i] = (bytes[o + 4 * i] << 24) | (bytes[o + 4 * i + 1] << 16) | (bytes[o + 4 * i + 2] << 8) | bytes[o + 4 * i + 3];
    for (let i = 16; i < 64; i++) {
      const s0 = rr(w[i - 15], 7) ^ rr(w[i - 15], 18) ^ (w[i - 15] >>> 3);
      const s1 = rr(w[i - 2], 17) ^ rr(w[i - 2], 19) ^ (w[i - 2] >>> 10);
      w[i] = (w[i - 16] + s0 + w[i - 7] + s1) | 0;
    }
    let [a, b, c, d, e, f, g, h] = H;
    for (let i = 0; i < 64; i++) {
      const S1 = rr(e, 6) ^ rr(e, 11) ^ rr(e, 25);
      const t1 = (h + S1 + ((e & f) ^ (~e & g)) + K[i] + w[i]) | 0;
      const S0 = rr(a, 2) ^ rr(a, 13) ^ rr(a, 22);
      const t2 = (S0 + ((a & b) ^ (a & c) ^ (b & c))) | 0;
      h = g; g = f; f = e; e = (d + t1) | 0; d = c; c = b; b = a; a = (t1 + t2) | 0;
    }
    H[0] = (H[0] + a) | 0; H[1] = (H[1] + b) | 0; H[2] = (H[2] + c) | 0; H[3] = (H[3] + d) | 0;
    H[4] = (H[4] + e) | 0; H[5] = (H[5] + f) | 0; H[6] = (H[6] + g) | 0; H[7] = (H[7] + h) | 0;
  }
  return H.map(x => ('00000000' + (x >>> 0).toString(16)).slice(-8)).join('');
}
function hashPass(pass, salt) {
  let h = pass;
  for (let i = 0; i < 200; i++) h = sha256(salt + ':' + h);
  return h;
}
function norm(name) { return String(name || '').trim().toLowerCase(); }
function normAns(a) { return String(a || '').trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/\s+/g, ' '); }

async function loadAccounts() { const a = await readJson(ACCOUNTS); return a && Array.isArray(a.users) ? a : { users: [] }; }

export async function loadLocal(uid) { return readJson('save-' + (uid || 'guest') + '.json'); }
export function saveLocal(uid, data) { return writeJson('save-' + (uid || 'guest') + '.json', data); }

export async function signUp(name, password, question, answer) {
  const n = String(name || '').trim();
  const acc = await loadAccounts();
  if (acc.users.some(u => norm(u.name) === norm(n))) return { ok: false, error: 'Já existe uma conta com esse nome neste aparelho. Toque em Entrar.' };
  const salt = Math.random().toString(36).slice(2) + Date.now().toString(36);
  const user = { id: 'u' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6), name: n, salt, hash: hashPass(password, salt) };
  if (question && answer) { user.q = String(question).trim(); user.ah = hashPass(normAns(answer), salt); }
  acc.users.push(user);
  if (!writeJson(ACCOUNTS, acc)) return { ok: false, error: 'Não foi possível salvar a conta neste aparelho.' };
  current = { id: user.id, name: user.name };
  writeJson(SESSION, { uid: user.id });
  return { ok: true, user: current };
}
export async function signIn(name, password) {
  const acc = await loadAccounts();
  const u = acc.users.find(x => norm(x.name) === norm(name));
  if (!u || u.hash !== hashPass(password, u.salt)) return { ok: false, error: 'Nome ou senha incorretos.' };
  current = { id: u.id, name: u.name };
  writeJson(SESSION, { uid: u.id });
  return { ok: true, user: current };
}
export async function restore() {
  const s = await readJson(SESSION);
  if (!s || !s.uid) return null;
  const acc = await loadAccounts();
  const u = acc.users.find(x => x.id === s.uid);
  if (!u) return null;
  current = { id: u.id, name: u.name };
  return { user: current };
}
// Recuperação de senha: pergunta de segurança guardada neste aparelho.
export async function getRecovery(name) {
  const acc = await loadAccounts();
  const u = acc.users.find(x => norm(x.name) === norm(name));
  if (!u) return { ok: false, error: 'Não existe conta com esse nome neste aparelho.' };
  return { ok: true, question: u.q || null };
}
export async function resetPassword(name, answer, newPass, newQ, newA) {
  const acc = await loadAccounts();
  const u = acc.users.find(x => norm(x.name) === norm(name));
  if (!u) return { ok: false, error: 'Não existe conta com esse nome neste aparelho.' };
  if (u.q && u.ah) {
    if (u.ah !== hashPass(normAns(answer), u.salt)) return { ok: false, error: 'A resposta da pergunta de segurança não confere.' };
  }
  const salt = Math.random().toString(36).slice(2) + Date.now().toString(36);
  u.salt = salt; u.hash = hashPass(newPass, salt);
  const q = (newQ || (u.q || '')).trim(); const a = newA ? normAns(newA) : '';
  if (newQ && newA) { u.q = String(newQ).trim(); u.ah = hashPass(a, salt); }
  else if (u.q && u.ah) { u.ah = hashPass(normAns(answer), salt); }
  if (!writeJson(ACCOUNTS, acc)) return { ok: false, error: 'Não foi possível salvar a nova senha neste aparelho.' };
  current = { id: u.id, name: u.name };
  writeJson(SESSION, { uid: u.id });
  return { ok: true, user: current };
}
export async function signOut() { current = null; removeFile(SESSION); }
export function currentUser() { return current; }
export async function hasAccounts() { return (await loadAccounts()).users.length > 0; }

// Salva no aparelho, na conta atual (ou como visitante).
export async function persist(data, uid) {
  return { ok: saveLocal(uid || 'guest', data) };
}
// Ao entrar: usa o progresso da conta; se não houver, leva o de visitante.
export async function chooseSave(user) {
  const mine = await loadLocal(user.id);
  if (mine) return { save: mine, note: '' };
  const guest = await loadLocal('guest');
  if (guest) return { save: guest, note: 'O progresso que estava neste aparelho foi levado para a sua conta.' };
  return { save: null, note: '' };
}
