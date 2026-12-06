import React, { useEffect, useRef, useState, useCallback, useMemo } from 'react';
import {
  View, Text, StyleSheet, PanResponder, Pressable, Modal,
  useWindowDimensions, Platform, AccessibilityInfo, AppState, ScrollView,
} from 'react-native';
import {
  GRID, CELL, ROAD_W, WORLD_SIZE, districtAt, DISTRICT_COLORS, CAR_TYPES, MISSIONS,
} from './constants';
import { generateWorld, cellCenter, collideBuildings, pseudoRand } from './world';
import { AudioEngine } from './audio';
import * as Auth from './auth';
import AuthScreen from './AuthScreen';
import { ITEMS, ITEM, SLOT_ORDER, SLOT_NAMES, DEFAULT_OUTFIT, outfitText, PLACES, SKIN_OPTIONS, HAIR_OPTIONS, HAIR_LENGTHS, START_OUTFITS, charText, genderize, forGender, fixUnder, EYE_OPTIONS, KID_NAMES, KID_AGES } from './interiors';
import { pocketPhrase, pocketName } from './interiors';
import { FOODS as FOODS_T, eatWays } from './home';
const FOODS_OK = (id) => !!FOODS_T[id] && !!(FOODS_T[id].eat || FOODS_T[id].drink);
import { placeObjects, PLACE_TYPES, leaveBlock, leaveReset } from './places';
import { makeHome, sanitizeHome, settleHome, houseObjects, handActions, houseStatus, offAll, houseSummary, offAllHouse, itemName, POCKET_IDS, giveItem, removeItem, holdingIds, bagItemActions, packText, handText, kidRoomNow, kidsBedList, presenceText } from './home';
import { PARTNERS, makeLove, sanitizeLove, addAff, status as loveStatus, canNight, nightText } from './love';

const JOY_RADIUS = 50;
const TICK_MS = 33; // ~30fps — mantém o jogo leve em aparelhos mais fracos
const CAR_NAMES = { popular: 'carro popular', taxi: 'táxi', esportivo: 'carro esportivo', van: 'van', policia: 'viatura' };
const DISTRICT_NAMES = { periferia: 'Periferia', centro: 'Centro', orla: 'Orla' };
const RADIO_NAMES = ['Rádio desligado', 'Rádio Samba do Asfalto', 'Rádio Eletrônica 24 horas', 'Rádio Jazz da Madrugada'];
const GPS_KINDS = [
  { k: 'mission', label: 'Objetivo da missão' }, { k: 'garage', label: 'Garagem' }, { k: 'weapon', label: 'Loja de Armas mais próxima' },
  { k: 'clothes', label: 'Loja de Roupas mais próxima' }, { k: 'store', label: 'Loja de Conveniência mais próxima' },
  { k: 'house_sale', label: 'Casa à venda mais próxima' }, { k: 'house_own', label: 'Sua casa' },
  { k: 'bank', label: 'Banco mais próximo' }, { k: 'busstop', label: 'Ponto de ônibus mais próximo' }, { k: 'church', label: 'Igreja mais próxima' },
  { k: 'firestation', label: 'Quartel dos bombeiros mais próximo' }, { k: 'hospital', label: 'Hospital mais próximo' }, { k: 'pier', label: 'Píer mais próximo' },
  { k: 'shipyard', label: 'Estaleiro mais próximo' }, { k: 'veraneio', label: 'Casa de veraneio mais próxima' }, { k: 'workshop', label: 'Oficina mecânica mais próxima' },
  { k: 'electronics', label: 'Loja de eletrônicos mais próxima' }, { k: 'restaurant', label: 'Restaurante mais próximo' }, { k: 'bakery', label: 'Padaria mais próxima' }, { k: 'school', label: 'Escola mais próxima' },
];
const HOUSE_THEMES = [
  ['Azul', '#42a5f5', 'azul', 'azul', 'azuis', 'azuis', 'um quadro de ondas do mar'],
  ['Verde', '#43a047', 'verde', 'verde', 'verdes', 'verdes', 'uma samambaia grande num vaso'],
  ['Rosa', '#ec407a', 'rosa', 'rosa', 'rosa', 'rosa', 'um tapete peludo cor-de-rosa'],
  ['Amarela', '#fdd835', 'amarelo', 'amarela', 'amarelos', 'amarelas', 'girassóis num vaso de barro'],
  ['Lilás', '#ab47bc', 'lilás', 'lilás', 'lilases', 'lilases', 'um vaso de lavanda'],
  ['Terracota', '#c1623a', 'terracota', 'terracota', 'terracota', 'terracota', 'cerâmicas artesanais na estante'],
  ['Turquesa', '#26c6da', 'turquesa', 'turquesa', 'turquesa', 'turquesa', 'conchas do mar numa tigela'],
  ['Vermelha', '#e53935', 'vermelho', 'vermelha', 'vermelhos', 'vermelhas', 'um relógio de parede vermelho'],
  ['Laranja', '#fb8c00', 'laranja', 'laranja', 'laranja', 'laranja', 'uma luminária cor de laranja'],
  ['Grafite', '#78909c', 'grafite', 'grafite', 'grafite', 'grafite', 'um quadro preto e branco'],
  ['Vinho', '#880e4f', 'vinho', 'vinho', 'vinho', 'vinho', 'uma adega pequena de madeira'],
  ['Marfim', '#d7ccc8', 'marfim', 'marfim', 'marfins', 'marfins', 'um espelho de moldura dourada'],
  ['Salmão', '#ff8a65', 'salmão', 'salmão', 'salmão', 'salmão', 'almofadas bordadas à mão'],
  ['Menta', '#80cbc4', 'menta', 'menta', 'menta', 'menta', 'um aquário com peixinhos'],
  ['Dourada', '#ffb300', 'dourado', 'dourada', 'dourados', 'douradas', 'um lustre dourado'],
  ['Roxa', '#7e57c2', 'roxo', 'roxa', 'roxos', 'roxas', 'um tapete roxo de losangos'],
  ['Pêssego', '#ffcc80', 'pêssego', 'pêssego', 'pêssego', 'pêssego', 'um cesto de frutas na mesa'],
  ['Café', '#6d4c41', 'café', 'café', 'café', 'café', 'uma estante de madeira escura'],
  ['Oliva', '#9e9d24', 'oliva', 'oliva', 'oliva', 'oliva', 'um cacto grande num vaso'],
  ['Coral', '#ff7043', 'coral', 'coral', 'coral', 'coral', 'um painel de conchas na parede'],
].map(a => ({ nome: 'Casa ' + a[0], cor: a[0], hex: a[1], m: a[2], f: a[3], mp: a[4], fp: a[5], acc: a[6] }));
const ACH = [
  ['primeiro_carro', 'Primeiro carro', 'Dirigir um carro.'], ['dono', 'Proprietária', 'Comprar uma segunda casa.'],
  ['estilo', 'Estilosa', 'Comprar 5 peças de roupa.'], ['procurado', 'Procurada', 'Chegar a 3 estrelas.'],
  ['cacador', 'Caçadora de viaturas', 'Derrotar 5 policiais ou viaturas.'], ['rica', 'Milionária', 'Ter 500 mil somando carteira e banco.'],
  ['andarilha', 'Andarilha', 'Andar 40 quadras a pé.'], ['piloto', 'Piloto da cidade', 'Dirigir 150 quadras.'],
  ['missoes5', 'Cinco missões', 'Concluir 5 missões.'], ['missoes15', 'Dona da cidade', 'Concluir as 15 missões.'],
  ['colecionadora', 'Colecionadora', 'Pegar 5 itens no chão.'], ['conversadora', 'Conversadora', 'Conversar com 5 pedestres.'],
  ['banqueira', 'Banqueira', 'Depositar 100 mil no banco.'],
];
const WEAPON_NAMES = { fists: 'Punhos', pistol: 'Pistola', rifle: 'Rifle', shotgun: 'Escopeta' };
const PICKUP_INFO = {
  cash: { name: 'uma maleta de dinheiro', glyph: '$', color: '#43a047' },
  health: { name: 'um kit médico', glyph: '+', color: '#e53935' },
  ammo: { name: 'uma caixa de munição', glyph: '•', color: '#fb8c00' },
};
function dayPhase(clock) { const h = clock / 60; return h < 5 ? 'madrugada' : h < 12 ? 'manhã' : h < 18 ? 'tarde' : 'noite'; }
function nightLevel(clock) {
  const h = clock / 60;
  if (h >= 20 || h < 5) return 0.55;
  if (h >= 18) return ((h - 18) / 2) * 0.55;
  if (h < 7) return ((7 - h) / 2) * 0.55;
  return 0;
}
const NAMES_F = ['Ana', 'Beatriz', 'Carla', 'Dona Lúcia', 'Eliana', 'Fernanda', 'Gabriela', 'Helena', 'Juliana', 'Marta', 'Rita', 'Sônia'];
const NAMES_M = ['Antônio', 'Bruno', 'Carlos', 'Davi', 'Eduardo', 'Felipe', 'Geraldo', 'Heitor', 'João', 'Marcos', 'Seu Zé', 'Tiago'];
const SKINS = ['#e0a37a', '#c68642', '#8d5524', '#f1c27d', '#a0522d'];
const HAIRS = ['#2b1b10', '#1a1a1a', '#5a3a1a', '#8a8a8a', '#c9a227'];
const CLOTHES = [['vermelha', '#c0392b'], ['azul', '#2f6fb3'], ['verde', '#2e8b57'], ['amarela', '#e0b020'], ['roxa', '#7b4fa0'],
  ['laranja', '#e67e22'], ['branca', '#ecf0f1'], ['rosa', '#e91e8c'], ['cinza', '#7f8c8d']];
const EXTRAS = ['com uma mochila nas costas', 'de boné', 'de óculos escuros', 'carregando sacolas de compras', 'falando ao celular',
  'com fones de ouvido', 'empurrando um carrinho de bebê', 'passeando com um cachorro', 'de uniforme de entregador', 'segurando um guarda-chuva',
  'com um violão nas costas', 'comendo um lanche', 'andando devagar', 'com pressa'];
function makeCivilian(x, y, angle) {
  const r = Math.random;
  const female = r() < 0.5;
  const age = ['jovem', 'adulto', 'adulto', 'idoso'][Math.floor(r() * 4)];
  const col = CLOTHES[Math.floor(r() * CLOTHES.length)];
  const extra = EXTRAS[Math.floor(r() * EXTRAS.length)];
  const who = female ? (age === 'idoso' ? 'uma senhora idosa' : age === 'jovem' ? 'uma moça' : 'uma mulher')
    : (age === 'idoso' ? 'um senhor idoso' : age === 'jovem' ? 'um rapaz' : 'um homem');
  return {
    x, y, angle, legPhase: r() * 6, hp: 40, speed: (age === 'idoso' ? 24 : 34) + r() * 24, turnT: 2 + r() * 4,
    shirt: col[1], skin: SKINS[Math.floor(r() * SKINS.length)], hair: HAIRS[Math.floor(r() * HAIRS.length)],
    desc: who + ' de ' + (female ? 'blusa ' : 'camisa ') + col[0] + ', ' + extra, told: 0, flee: 0, dead: false,
    name: female ? NAMES_F[Math.floor(r() * NAMES_F.length)] : NAMES_M[Math.floor(r() * NAMES_M.length)],
  };
}
function cap1(t) { return t.charAt(0).toUpperCase() + t.slice(1); }
const LANDMARKS = {
  periferia: ['uma fileira de casas simples', 'um mercadinho de bairro', 'um campinho de futebol de terra', 'uma oficina mecânica',
    'um terreno com mato alto', 'uma igrejinha', 'casas com roupas penduradas no varal', 'um bar com mesas na calçada', 'uma padaria com cheiro de pão'],
  centro: ['um prédio comercial alto', 'um banco com fachada de vidro', 'um restaurante movimentado', 'uma praça com fonte',
    'um hotel de luxo', 'uma loja de departamentos', 'um estacionamento coberto', 'um prédio de apartamentos', 'um ponto de ônibus cheio'],
  orla: ['um quiosque de praia', 'um calçadão com coqueiros', 'um píer de madeira', 'um hotel de frente para o mar',
    'barracas de artesanato', 'um estaleiro com barcos', 'um farol', 'casas de veraneio', 'uma sorveteria'],
};
function streetV(i) { return 'Avenida ' + String.fromCharCode(65 + (i % 26)); }
function streetH(i) { return 'Rua ' + (i + 1); }
// Tempo REAL do celular: hora e data de verdade.
const DIAS = ['domingo', 'segunda-feira', 'terça-feira', 'quarta-feira', 'quinta-feira', 'sexta-feira', 'sábado'];
const MESES = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];
function realMinutes() { const d = new Date(); return d.getHours() * 60 + d.getMinutes() + d.getSeconds() / 60; }
function dateText() { const d = new Date(); return DIAS[d.getDay()] + ', ' + d.getDate() + ' de ' + MESES[d.getMonth()] + ' de ' + d.getFullYear(); }
function hmText(clock) { const m = Math.floor(clock % 60); return Math.floor(clock / 60) + ' horas' + (m ? ' e ' + m + ' minutos' : ''); }
function timeText(clock) { return hmText(clock) + ', ' + dayPhase(clock); }

function dist(a, b) { return Math.hypot(a.x - b.x, a.y - b.y); }
function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
function angleDiff(a, b) { let d = (b - a) % (Math.PI * 2); if (d > Math.PI) d -= Math.PI * 2; if (d < -Math.PI) d += Math.PI * 2; return d; }

function makeCar(type, x, y, angle, isPolice) {
  const t = CAR_TYPES[type];
  return {
    type, x, y, angle, speed: 0,
    w: t.w, h: t.h, maxSpeed: t.maxSpeed, accel: t.accel, brake: t.brake, turnRate: t.turn,
    hp: t.hp, maxHp: t.hp, color: t.color, fuel: 100,
    driver: null, turnCooldown: 0, onFire: false, fireTimer: 0,
    isPolice: !!isPolice,
  };
}

function makeState() {
  const { buildings, shops } = generateWorld();
  const g0 = cellCenter(2, 2);
  const hs = shops.filter(h => h.type === 'house').sort((a, b) => Math.hypot(a.x - g0.x, a.y - g0.y) - Math.hypot(b.x - g0.x, b.y - g0.y))[0];
  let garage = g0;
  if (hs) { hs.bought = true; hs.label = 'Sua Casa'; hs.starter = true; garage = { x: hs.x, y: hs.y + 55 }; }
  let idn = '';
  for (let i = 0; i < 8; i++) idn += Math.floor(Math.random() * 10);
  return {
      buildings, shops,
      cars: [],
      pedestrians: [],
      bullets: [],
      particles: [],
      player: {
        x: garage.x, y: garage.y, angle: 0, speed: 0, hp: 100, armor: 0,
        radius: 11, inCar: null, legPhase: 0, punchCD: 0, shootCD: 0, shirt: '#2f6fb3',
      },
      camera: { x: garage.x, y: garage.y },
      money: 100000, wanted: 0, hiddenTimer: 0,
      keys: hs ? [Math.round(hs.x) + '_' + Math.round(hs.y)] : [], wallet: 'pocket', payMethod: 'dinheiro', coins: 20,
      credit: { limit: 10000, used: 0 }, pix: { key: null, log: [] }, pixT: 120, idNumber: idn,
      voiceMode: 'reader', addrRate: 0.75, love: makeLove(), home: makeHome(), gear: { pbank: 100, fone: false }, battery: 100, charging: null, notifs: [], batBand: 4,
      outfit: Object.assign({}, DEFAULT_OUTFIT), char: { gender: null, skin: 'morena_clara', hair: 'castanho', hairLen: 'curto' }, pile: {}, out: { carteira: false, chaveiro: false, fone_ouvido: false }, backpack: [], wardrobe: [], clothesBought: 0, robbedAt: 0,
      weapon: 'fists', ammo: { pistol: 0, rifle: 0, shotgun: 0 },
      stats: { seconds: 0, walked: 0, driven: 0, cops: 0, pickups: 0, talks: 0, deaths: 0 }, ach: {}, bank: 100000, bankIn: 0, gps: null, gpsT: 0, gpsPos: null, radio: 0, radioKey: -1, lastPos: null, achT: 0,
      pickups: [], civilians: [], lastLocKey: '', lastLocSay: 0, lastCivSay: 0, shopCells: null, clock: realMinutes(), rain: false, nextRain: 80, nextPickup: 12, taxiDone: 0, phase: null,
      spawnPoint: { x: garage.x, y: garage.y },
      missionIndex: 0, missionState: null, policeDefeated: 0,
      taxiJob: null, gameOver: false,
      banner: { main: '', sub: '', mainUntil: 0, subUntil: 0 },
      promptText: null,
  };
}

export default function GameScreen() {
  const { width: VW, height: VH } = useWindowDimensions();

  // ---- estado mutável do jogo (fica em ref pra não re-renderizar tudo a cada frame) ----
  const g = useRef(null);
  if (!g.current) g.current = makeState();
  const input = useRef({ joyX: 0, joyY: 0, run: false, punchPressed: false, shootHeld: false, enterPressed: false, placePressed: false });
  const [tick, setTick] = useState(0);
  const [shopMenu, setShopMenu] = useState(null);
  const [joyVisible, setJoyVisible] = useState(false);
  const [joyPos, setJoyPos] = useState({ base: { x: 0, y: 0 }, stick: { x: 0, y: 0 } });
  const started = useRef(false);
  const [showStart, setShowStart] = useState(true);
  const [srEnabled, setSrEnabled] = useState(false);
  const [buttonMode, setButtonMode] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [phoneOpen, setPhoneOpen] = useState(false);
  const [peopleOpen, setPeopleOpen] = useState(false);
  const [charOpen, setCharOpen] = useState(false);
  const [draft, setDraft] = useState({ gender: null, skin: 'morena_clara', hair: 'castanho', hairLen: 'curto', outfit: 0 });
  const [pocketOpen, setPocketOpen] = useState(false);
  const [phoneScreen, setPhoneScreen] = useState('home');
  const [objKey, setObjKey] = useState(null);
  const [houseMap, setHouseMap] = useState(false);
  const [interior, setInterior] = useState(null); // { shop, room }
  const interiorRef = useRef(null); interiorRef.current = interior;
  const [bagOpen, setBagOpen] = useState(false);
  const [wardrobeOpen, setWardrobeOpen] = useState(false);
  const [iMsg, setIMsg] = useState('');
  const [, setUi] = useState(0);
  const [lowFx, setLowFx] = useState(false);
  const [user, setUser] = useState(null);
  const [saveMsg, setSaveMsg] = useState('');
  const userRef = useRef(null);
  const srRef = useRef(false);
  const menuOpenRef = useRef(false);
  const pulseTimer = useRef(null);
  const steerTimer = useRef(null);
  menuOpenRef.current = !!shopMenu || menuOpen || phoneOpen || peopleOpen || charOpen || pocketOpen || !!interior || bagOpen;
  const controlsByButtons = buttonMode || srEnabled;

  useEffect(() => {
    let mounted = true;
    function apply(v) {
      srRef.current = !!v;
      AudioEngine.setSpeechEnabled(!v); // com leitor ativo, os avisos vão pelo próprio leitor
      if (mounted) setSrEnabled(!!v);
    }
    AccessibilityInfo.isScreenReaderEnabled().then(apply).catch(() => {});
    const sub = AccessibilityInfo.addEventListener('screenReaderChanged', apply);
    return () => { mounted = false; if (sub && sub.remove) sub.remove(); };
  }, []);

  const camera = g.current.camera;

  // ---- traffic inicial ----
  function spawnTraffic() {
    const cars = [];
    for (let i = 0; i < 10; i++) {
      const cx = 1 + Math.floor(Math.random() * (GRID - 2));
      const cy = 1 + Math.floor(Math.random() * (GRID - 2));
      const c = cellCenter(cx, cy);
      const types = ['popular', 'taxi', 'esportivo', 'van'];
      const type = types[Math.floor(Math.random() * types.length)];
      const car = makeCar(type, c.x, c.y, Math.floor(Math.random() * 4) * (Math.PI / 2), false);
      car.driver = 'ai';
      cars.push(car);
    }
    g.current.cars = cars;
  }

  // =========================================================
  // ACESSIBILIDADE (leitor de tela)
  // =========================================================
  function fixPocket(t) {
    try { const st = g.current; const o = st.outfit.bottom ? st.outfit : Object.assign({}, st.outfit, { bottom: st.pile && st.pile.bottom }); return genderize(pocketPhrase(String(t), o), st.char && st.char.gender); } catch (e) { return t; }
  }
  function say(text) {
    if (!text || !srRef.current) return;
    text = fixPocket(text);
    if (g.current.voiceMode !== 'reader') { AudioEngine.speakGame(text); return; }
    try { AccessibilityInfo.announceForAccessibility(text); } catch (e) {}
  }
  function report(text) {
    if (srRef.current) say(text);
    else showBanner(text, '');
  }
  // direção na tela (cima, baixo, esquerda, direita)
  function screenDir(dx, dy) {
    const ang = (Math.atan2(dy, dx) * 180) / Math.PI;
    const names = ['a direita', 'baixo e a direita', 'baixo', 'baixo e a esquerda', 'a esquerda', 'cima e a esquerda', 'cima', 'cima e a direita'];
    return names[Math.round(((ang + 360) % 360) / 45) % 8];
  }
  // posição em relação a você (frente, direita, esquerda, atrás), conforme o lado para onde você está virado
  function compass(dx, dy) {
    const p = g.current.player;
    const heading = p.inCar ? p.inCar.angle : p.angle;
    const d = angleDiff(heading, Math.atan2(dy, dx)) * 180 / Math.PI;
    const names = ['à frente', 'à frente e à direita', 'à direita', 'atrás e à direita', 'atrás', 'atrás e à esquerda', 'à esquerda', 'à frente e à esquerda'];
    return names[Math.round(((d + 360) % 360) / 45) % 8];
  }
  function describeTarget(label, t) {
    const p = g.current.player;
    const d = dist(p, t);
    if (d < 0.6 * CELL) return label + ', bem perto.';
    const n = Math.round(d / CELL);
    return label + ', a ' + n + (n === 1 ? ' quadra' : ' quadras') + ' ' + compass(t.x - p.x, t.y - p.y) + '.';
  }
  function nearestOf(list) {
    const p = g.current.player;
    let best = null, bd = 1e9;
    for (const it of list) { const d = dist(p, it); if (d < bd) { bd = d; best = it; } }
    return best;
  }
  function whereAmI() {
    const s = g.current, p = s.player;
    const cx = clamp(Math.floor(p.x / CELL), 0, GRID - 1), cy = clamp(Math.floor(p.y / CELL), 0, GRID - 1);
    const parts = ['Você está no bairro ' + DISTRICT_NAMES[districtAt(cx, cy)] + '. ' + locationText(false)];
    if (p.inCar) {
      const c = p.inCar;
      parts.push('Dirigindo ' + CAR_NAMES[c.type] + ', virado para ' + screenDir(Math.cos(c.angle), Math.sin(c.angle)) +
        ', velocidade ' + Math.round((Math.abs(c.speed) / c.maxSpeed) * 100) + ' por cento.');
    } else {
      parts.push('A pé, virado para ' + screenDir(Math.cos(p.angle), Math.sin(p.angle)) + '.');
      const car = nearestOf(s.cars.filter(c => !c.isPolice));
      if (car) parts.push(describeTarget('Carro mais próximo: ' + CAR_NAMES[car.type], car));
    }
    const shop = nearestOf(s.shops);
    if (shop) parts.push(describeTarget('Lugar mais próximo: ' + shop.label, shop));
    const cop = nearestOf(s.cars.filter(c => c.isPolice));
    if (cop) parts.push(describeTarget('Viatura', cop));
    if (p.x < 200 || p.y < 200 || p.x > WORLD_SIZE - 200 || p.y > WORLD_SIZE - 200) parts.push('Você está perto da borda do mapa.');
    report(parts.join(' '));
  }
  function lookAround() {
    const s = g.current, p = s.player;
    const parts = [];
    const hd = p.angle;
    const dirs = [['à frente', 0], ['à direita', Math.PI / 2], ['atrás', Math.PI], ['à esquerda', -Math.PI / 2]].map(d => [d[0], Math.cos(hd + d[1]), Math.sin(hd + d[1])]);
    const free = [], blocked = [];
    for (const d of dirs) {
      let wall = false;
      for (let k = 1; k <= 3; k++) {
        if (collideBuildings(s.buildings, p.x + d[1] * 28 * k, p.y + d[2] * 28 * k, 14, 14)) { wall = true; break; }
      }
      (wall ? blocked : free).push(d[0]);
    }
    parts.push(free.length ? 'Caminho livre ' + free.join(', ') + '.' : 'Você está cercado por paredes.');
    if (blocked.length) parts.push('Parede ' + blocked.join(', ') + '.');
    const near = 2.5 * CELL;
    const cars = s.cars.filter(c => c !== p.inCar && !c.isPolice && dist(c, p) < near).slice(0, 3);
    cars.forEach(c => parts.push(describeTarget(CAR_NAMES[c.type].charAt(0).toUpperCase() + CAR_NAMES[c.type].slice(1), c)));
    s.cars.filter(c => c.isPolice && dist(c, p) < near).slice(0, 2).forEach(c => parts.push(describeTarget('Viatura', c)));
    s.pedestrians.filter(x => dist(x, p) < near).slice(0, 3).forEach(x => parts.push(describeTarget('Policial a pé', x)));
    s.shops.filter(x => dist(x, p) < near).slice(0, 2).forEach(x => parts.push(describeTarget(x.label, x)));
    s.pickups.filter(x => dist(x, p) < near * 1.5).slice(0, 2).forEach(x => parts.push(describeTarget(PICKUP_INFO[x.type].name.replace(/^uma? /, '').replace(/^./, c => c.toUpperCase()), x)));
    s.civilians.filter(x => dist(x, p) < near).slice(0, 3).forEach(x => parts.push(describeCivilian(x)));
    if (s.home.kidsOut && s.home.kidsOut.length) parts.push('Seus filhos caminham de mãos dadas ao seu lado: ' + s.home.kidsOut.map(i => s.home.kids[i] && s.home.kids[i].name).filter(Boolean).join(' e ') + '.');
    parts.push(locationText(true));
    parts.push('Agora é ' + timeText(s.clock) + (s.rain ? ', e está chovendo.' : '.'));
    if (!cars.length && parts.length <= 3) parts.push('Não há carros, pessoas ou lugares por perto.');
    report(parts.join(' '));
  }
  function shopDesc(sh) {
    const money = 'Você tem ' + Math.floor(g.current.money) + ' de dinheiro. ';
    const d = {
      garage: 'Sua base. Aqui você pode curar a vida, pintar o carro para perder a polícia e definir onde renasce.',
      weapon: 'Compre pistola, rifle, escopeta, munição e colete à prova de balas. Também dá para equipar as armas que você já tem.',
      clothes: 'Troque a cor da camisa do seu personagem.',
      house: sh.bought ? 'Casa sua. Defina como ponto de renascimento.' : 'Casa à venda por ' + sh.price + '. Comprar cria um novo ponto de renascimento.',
      store: 'Compre um lanche para recuperar um pouco de vida.',
    }[sh.type] || '';
    return money + d;
  }
  function statusReport() {
    const s = g.current, p = s.player;
    const wName = WEAPON_NAMES[s.weapon].toLowerCase();
    report(charText(s.char) + ' ' + 'Vida ' + Math.round(clamp(p.hp, 0, 100)) + ' por cento. Colete ' + Math.round(clamp(p.armor, 0, 100)) +
      ' por cento. Dinheiro ' + Math.floor(s.money) + '. Procurado: ' + s.wanted + (s.wanted === 1 ? ' estrela' : ' estrelas') +
      ' de 3. Arma: ' + wName + (s.weapon === 'fists' ? '.' : ', ' + s.ammo[s.weapon] + ' balas.') +
      ' Hoje é ' + dateText() + '. Hora: ' + timeText(s.clock) + (s.rain ? '. Está chovendo.' : '.'));
  }
  function missionReport() {
    const s = g.current, ms = s.missionState;
    const parts = [];
    if (!ms) parts.push('Nenhuma missão ativa agora.');
    else {
      const m = ms.m;
      parts.push('Missão ' + m.id + ': ' + m.title + '. ' + m.desc);
      if (m.type === 'REACH_ZONE') {
        parts.push(describeTarget('Destino', ms.zone));
        parts.push('Tempo restante: ' + Math.max(0, Math.ceil(m.timeLimit - ms.progress)) + ' segundos.');
      } else if (m.type === 'ROB_STORE') {
        const st = nearestOf(s.shops.filter(x => x.type === 'store'));
        if (st) parts.push(describeTarget('Loja de conveniência mais próxima', st));
      } else if (m.type === 'BUY_HOUSE') {
        const h = nearestOf(s.shops.filter(x => x.type === 'house' && !x.bought));
        if (h) parts.push(describeTarget('Casa à venda mais próxima', h));
      } else if (m.type === 'ENTER_CAR') {
        const c = nearestOf(s.cars.filter(x => !x.isPolice));
        if (c) parts.push(describeTarget('Carro mais próximo: ' + CAR_NAMES[c.type], c));
      } else if (m.type === 'DEFEAT_COUNT') {
        parts.push(s.policeDefeated + ' de ' + m.count + ' policiais derrotados.');
      } else if (m.type === 'SURVIVE_WANTED') {
        parts.push('Você aguentou ' + Math.floor(ms.progress) + ' de ' + m.seconds + ' segundos.');
      } else if (m.type === 'BUY_CLOTHES') {
        parts.push((s.clothesBought - ms.baseC) + ' de ' + m.count + ' peças compradas.');
        const cl = nearestOf(s.shops.filter(x => x.type === 'clothes'));
        if (cl) parts.push(describeTarget('Loja de roupas mais próxima', cl));
      } else if (m.type === 'TAXI_COUNT') {
        parts.push((s.taxiDone - ms.base) + ' de ' + m.count + ' corridas feitas. Táxis aparecem no trânsito.');
        const tx = nearestOf(s.cars.filter(x => x.type === 'taxi'));
        if (tx) parts.push(describeTarget('Táxi mais próximo', tx));
      } else if (m.type === 'OWN_SHOTGUN') {
        const wp = nearestOf(s.shops.filter(x => x.type === 'weapon'));
        if (wp) parts.push(describeTarget('Loja de armas mais próxima', wp));
      }
    }
    if (s.taxiJob) parts.push(describeTarget('Destino do passageiro de táxi', s.taxiJob.drop));
    report(parts.join(' '));
  }
  // controles por botões (alternativa ao joystick)
  function faceTxt() {
    const a = g.current.player.angle || 0;
    return 'virado para ' + screenDir(Math.cos(a), Math.sin(a));
  }
  function dirStart(jx, jy) {
    const i = input.current, car = g.current.player.inCar;
    if (car) { i.brake = false; if (jx !== 0) i.joyX = jx; if (jy !== 0) i.joyY = jy; }
    else { i.backward = false; i.joyX = jx; i.joyY = jy; }
  }
  function dirEnd(jx, jy) {
    const i = input.current, car = g.current.player.inCar;
    if (car) { if (jx !== 0) i.joyX = 0; if (jy !== 0) i.joyY = 0; }
    else { i.joyX = 0; i.joyY = 0; }
  }
  function dirActivate(jx, jy) { // ativação pelo leitor de tela (toque duplo)
    const i = input.current, car = g.current.player.inCar;
    if (!car) { i.backward = false; i.joyX = jx; i.joyY = jy; say('Andando para ' + screenDir(jx, jy) + '.'); return; }
    if (jy > 0) {
      if (car.speed > 8) { i.joyY = 0; i.brake = true; say('Freando.'); }
      else {
        i.brake = false; i.joyY = 1; say(jx ? 'Ré virando.' : 'Ré.');
        clearTimeout(pulseTimer.current);
        pulseTimer.current = setTimeout(() => { input.current.joyY = 0; }, 800);
      }
    } else if (jy < 0) { i.brake = false; i.joyY = -1; say(jx ? 'Acelerando e virando.' : 'Acelerando.'); }
    if (jx !== 0) {
      i.joyX = jx;
      clearTimeout(steerTimer.current);
      steerTimer.current = setTimeout(() => { input.current.joyX = 0; }, 450);
    }
  }
  function stopAll() {
    const i = input.current, car = g.current.player.inCar;
    i.joyX = 0; i.joyY = 0; i.backward = false;
    if (car) i.brake = true;
    say(car ? 'Freando.' : 'Parado, ' + faceTxt() + '.');
  }
  function doJump() {
    const pl = g.current.player;
    if (pl.inCar) { say('Saia do carro para pular.'); return; }
    if (pl.jumpT > 0) return;
    pl.jumpT = 0.001; AudioEngine.jump(); AudioEngine.vibrate(15);
    say('Você pulou.');
  }
  function backStart() {
    const i = input.current, pl = g.current.player;
    if (pl.inCar) return;
    const a = pl.angle || 0;
    i.backward = true; i.joyX = -Math.cos(a); i.joyY = -Math.sin(a);
  }
  function backActivate() {
    if (g.current.player.inCar) { say('Dentro do carro, use Frear e os botões de dirigir para dar ré.'); return; }
    backStart(); say('Andando para trás, ainda ' + faceTxt() + '.');
  }
  function walkMode() { input.current.run = false; input.current.mode = 'normal'; say('Andando normalmente.'); }
  function toggleMode(m) {
    const i = input.current;
    if (g.current.player.inCar) { say('Saia do carro para andar assim.'); return; }
    i.run = false;
    i.mode = i.mode === m ? 'normal' : m;
    say(i.mode === 'furtivo' ? 'Modo furtivo ligado. Você anda na ponta dos pés, em silêncio.' : i.mode === 'lento' ? 'Caminhada lenta ligada. Você anda devagar, sem pressa.' : 'Andando normalmente.');
    refresh();
  }
  // tipo de piso sob os pés, para escolher o som dos passos
  function surfaceAt(x, y) {
    const s = g.current, rain = !!s.rain;
    const mx = ((x % CELL) + CELL) % CELL, my = ((y % CELL) + CELL) % CELL, hw = ROAD_W / 2;
    const road = mx < hw || mx > CELL - hw || my < hw || my > CELL - hw;
    const d = districtAt(Math.floor(x / CELL), Math.floor(y / CELL));
    if (road) return rain ? 'pocas' : 'rua';
    if (d === 'orla') return 'areia';
    if (d === 'periferia') return rain ? 'lama' : 'grama';
    return rain ? 'pocas' : 'chao';
  }
  // piso de dentro de casa e dos lugares
  function roomSurface(sh, room) {
    if (!sh) return 'chao';
    if (sh.type === 'house' || sh.type === 'moradia') {
      if (room === 'varanda') return 'madeira';
      if (room === 'heliponto') return 'metal';
      if (['banheiro', 'cozinha', 'garagem', 'piscina', 'social', 'lavanderia', 'area_servico'].includes(room)) return 'chao';
      return 'casa';
    }
    if (sh.type === 'garage') return 'chao';
    if (sh.type === 'pier' || (sh.type === 'veraneio' && room === 'varanda_v')) return 'madeira';
    if (sh.type === 'shipyard' && room === 'doca') return 'metal';
    return 'chao';
  }
  function goFront() {
    const a = g.current.player.angle || 0;
    return [Math.cos(a), Math.sin(a)];
  }
  function shootOnce() {
    if (!srRef.current) return;
    const s = g.current;
    if (s.player.inCar) { say('Saia do carro para atirar.'); return; }
    if (s.weapon === 'fists') { say('Você está desarmado. Compre uma arma na loja de armas.'); return; }
    if (s.ammo[s.weapon] <= 0) { say('Sem munição.'); return; }
    input.current.shootHeld = true;
    setTimeout(() => { input.current.shootHeld = false; }, 120);
  }
  function dirBtn(key, label, hint, glyph, tag, jx, jy, pos) {
    return (
      <Pressable
        key={key}
        style={({ pressed }) => [styles.btn, styles.dirBtn, pos, pressed && styles.btnOn]}
        accessibilityRole="button"
        accessibilityLabel={label}
        accessibilityHint={hint}
        onPressIn={() => { if (!srRef.current) AudioEngine.vibrate(10); dirStart(jx, jy); }}
        onPressOut={() => { if (!srRef.current) dirEnd(jx, jy); }}
        onPress={() => { if (srRef.current) dirActivate(jx, jy); }}
      >
        <Text style={styles.dirGlyph} importantForAccessibility="no" accessibilityElementsHidden>{glyph}</Text>
        <Text style={styles.dirTag} importantForAccessibility="no" accessibilityElementsHidden maxFontSizeMultiplier={1.2}>{tag}</Text>
      </Pressable>
    );
  }

  function showBanner(main, sub) {
    const s = g.current;
    const now = Date.now();
    s.banner.main = main; s.banner.mainUntil = now + 3200;
    if (sub) { s.banner.sub = sub; s.banner.subUntil = now + 4200; }
    say(sub ? main + '. ' + sub : main);
  }

  // =========================================================
  // MISSÕES
  // =========================================================
  function startMission(i) {
    const s = g.current;
    if (!started.current) return;
    if (i >= MISSIONS.length) {
      showBanner('Você é o dono da cidade!', 'Todas as missões concluídas.');
      AudioEngine.reward();
      return;
    }
    const m = MISSIONS[i];
    s.missionState = { m, progress: 0, zone: null, gotWanted: false, base: s.taxiDone, baseC: s.clothesBought };
    if (m.type === 'REACH_ZONE') {
      const cx = 3 + Math.floor(Math.random() * (GRID - 6));
      const cy = 3 + Math.floor(Math.random() * (GRID - 6));
      s.missionState.zone = cellCenter(cx, cy);
    }
    if (m.type === 'DEFEAT_COUNT') s.policeDefeated = 0;
    showBanner('Missão ' + m.id + ': ' + m.title, m.desc);
    narrate(m.title + '. ' + m.desc);
  }
  function completeMission() {
    const s = g.current;
    const m = s.missionState.m;
    s.money += 500 + m.id * 100;
    AudioEngine.reward();
    showBanner('Missão concluída!', '+$' + (500 + m.id * 100));
    narrate('Missão concluída.');
    s.missionIndex++;
    s.missionState = null;
    saveNow(false);
    setTimeout(() => startMission(s.missionIndex), 2500);
  }
  function failMission(reason) {
    const s = g.current;
    showBanner('Missão falhou', reason || '');
    narrate('Missão falhou.');
    s.missionState = null;
    setTimeout(() => startMission(s.missionIndex), 2000);
  }
  function updateMission(dt) {
    const s = g.current;
    const ms = s.missionState;
    if (!ms) return;
    const m = ms.m;
    const player = s.player;
    if (m.type === 'ENTER_CAR') {
      if (player.inCar) completeMission();
    } else if (m.type === 'GET_WANTED_AND_LOSE') {
      if (!ms.gotWanted && s.wanted >= m.minStars) ms.gotWanted = true;
      if (ms.gotWanted && s.wanted === 0) completeMission();
    } else if (m.type === 'ROB_STORE') {
      let near = false;
      for (const sh of s.shops) { if (sh.type === 'store' && dist(player, sh) < sh.r + 20) { near = true; break; } }
      if (near) {
        ms.progress += dt;
        if (ms.progress >= m.seconds) { s.money += 300; setWanted(Math.max(s.wanted, 1)); completeMission(); }
      } else ms.progress = Math.max(0, ms.progress - dt);
    } else if (m.type === 'REACH_ZONE') {
      ms.progress += dt;
      if (ms.progress > m.timeLimit) { failMission('Tempo esgotado.'); return; }
      if (dist(player, ms.zone) < 40) completeMission();
    } else if (m.type === 'DEFEAT_COUNT') {
      if (s.policeDefeated >= m.count) completeMission();
    } else if (m.type === 'SURVIVE_WANTED') {
      if (s.wanted >= m.minStars) { ms.progress += dt; if (ms.progress >= m.seconds) completeMission(); }
      else ms.progress = 0;
    } else if (m.type === 'BUY_CLOTHES') {
      if (s.clothesBought - ms.baseC >= m.count) completeMission();
    } else if (m.type === 'TAXI_COUNT') {
      if (s.taxiDone - ms.base >= m.count) completeMission();
    } else if (m.type === 'OWN_SHOTGUN') {
      if (s.weapon === 'shotgun') completeMission();
    }
    // BUY_HOUSE completa via openShopMenu/buyHouse
  }

  // =========================================================
  // LOCAIS POR ONDE VOCÊ PASSA
  // =========================================================
  function landmarkAt(cx, cy) {
    const s = g.current;
    if (cx < 0 || cy < 0 || cx >= GRID || cy >= GRID) return null;
    if (!s.shopCells) {
      s.shopCells = {};
      for (const sh of s.shops) s.shopCells[Math.floor(sh.x / CELL) + '_' + Math.floor(sh.y / CELL)] = sh;
    }
    const sh = s.shopCells[cx + '_' + cy];
    if (sh) return (sh.type === 'house' ? (sh.bought ? 'a sua casa' : 'uma casa à venda') : 'a ' + sh.label.charAt(0).toLowerCase() + sh.label.slice(1));
    const list = LANDMARKS[districtAt(cx, cy)];
    return list[Math.floor(pseudoRand(cx * 31 + cy * 57 + 3) * list.length) % list.length];
  }
  function roadInfo(x, y) {
    const vi = clamp(Math.round(x / CELL), 0, GRID), hi = clamp(Math.round(y / CELL), 0, GRID);
    const onV = Math.abs(x - vi * CELL) < ROAD_W / 2 + 2, onH = Math.abs(y - hi * CELL) < ROAD_W / 2 + 2;
    return { vi, hi, onV, onH };
  }
  function locationText(withSides) {
    const p = g.current.player;
    const cx = clamp(Math.floor(p.x / CELL), 0, GRID - 1), cy = clamp(Math.floor(p.y / CELL), 0, GRID - 1);
    const r = roadInfo(p.x, p.y);
    const parts = [];
    if (r.onV && r.onH) parts.push('Cruzamento da ' + streetV(r.vi) + ' com a ' + streetH(r.hi) + '.');
    else if (r.onV) parts.push(streetV(r.vi) + ', entre a ' + streetH(cy) + ' e a ' + streetH(cy + 1) + '.');
    else if (r.onH) parts.push(streetH(r.hi) + ', entre a ' + streetV(cx) + ' e a ' + streetV(cx + 1) + '.');
    else parts.push('Dentro da quadra entre a ' + streetV(cx) + ' e a ' + streetV(cx + 1) + ', na ' + streetH(cy) + '.');
    const lm = landmarkAt(cx, cy);
    if (lm) parts.push('Aqui perto: ' + lm + '.');
    if (withSides) {
      const sides = [['Para cima', 0, -1], ['Para a direita', 1, 0], ['Para baixo', 0, 1], ['Para a esquerda', -1, 0]];
      sides.forEach(d => { const l = landmarkAt(cx + d[1], cy + d[2]); if (l) parts.push(d[0] + ', ' + l + '.'); });
    }
    return parts.join(' ');
  }
  function updateLocation() {
    const s = g.current, p = s.player;
    const cx = clamp(Math.floor(p.x / CELL), 0, GRID - 1), cy = clamp(Math.floor(p.y / CELL), 0, GRID - 1);
    const r = roadInfo(p.x, p.y);
    // para sozinho ao passar perto de um lugar conhecido
    const lm0 = landmarkAt(cx, cy);
    if (lm0 && lm0 !== s.lastStopLm && !p.inCar && (input.current.joyX || input.current.joyY)) {
      s.lastStopLm = lm0; input.current.joyX = 0; input.current.joyY = 0; input.current.backward = false;
      say('Você parou perto de: ' + lm0 + '.');
    } else if (!lm0) s.lastStopLm = null;
    // nome da rua, falado pela voz do jogo, sempre que você muda de rua
    const rk = (r.onV ? 'V' + r.vi : '') + (r.onH ? 'H' + r.hi : '');
    if (rk !== s.lastRoadKey) {
      s.lastRoadKey = rk;
      const nowS = Date.now();
      if (rk && nowS - (s.lastStreetSay || 0) > 2500) {
        s.lastStreetSay = nowS;
        speakAddr(r.onV && r.onH ? 'Cruzamento da ' + streetV(r.vi) + ' com a ' + streetH(r.hi) : r.onV ? streetV(r.vi) : streetH(r.hi), s.addrRate || 0.75);
        s.lastLocSay = nowS; s.lastLocKey = cx + '_' + cy + '_' + (r.onV ? 'V' + r.vi : '') + (r.onH ? 'H' + r.hi : '');
        return;
      }
    }
    const key = cx + '_' + cy + '_' + (r.onV ? 'V' + r.vi : '') + (r.onH ? 'H' + r.hi : '');
    if (key === s.lastLocKey) return;
    const now = Date.now();
    if (now - s.lastLocSay < 6000) return; // não conta a chave: tenta de novo no próximo quadro
    s.lastLocKey = key; s.lastLocSay = now;
    speakAddr(locationText(false), s.addrRate || 0.75);
  }

  // =========================================================
  // PEDESTRES (CIVIS)
  // =========================================================
  function describeCivilian(c) {
    const p = g.current.player;
    const d = dist(p, c);
    const where = d < 0.5 * CELL ? 'bem perto, ' + compass(c.x - p.x, c.y - p.y) : 'a ' + Math.round(d / CELL) + ' quadra(s) ' + compass(c.x - p.x, c.y - p.y);
    const mv = c.flee > 0 ? 'fugindo para ' + screenDir(Math.cos(c.angle), Math.sin(c.angle)) : 'caminhando para ' + screenDir(Math.cos(c.angle), Math.sin(c.angle));
    return 'Pedestre: ' + c.desc + ', ' + where + ', ' + mv + '.';
  }
  function hurtCivilian(c, dmg, why) {
    const s = g.current;
    if (c.dead) return;
    c.hp -= dmg; c.flee = 4;
    if (c.hp <= 0) {
      c.dead = true;
      say(why === 'car' ? 'Você atropelou um pedestre!' : 'Você derrubou um pedestre!');
      addCrime(2, 420);
      AudioEngine.vibrate(60);
    } else addCrime(1, 300);
  }
  function updateCivilians(dt) {
    const s = g.current, p = s.player;
    const want = lowFx ? 8 : 14;
    s.civilians = s.civilians.filter(c => !c.dead && dist(c, p) < 8 * CELL);
    if (s.civilians.length < want) {
      const ang = Math.random() * Math.PI * 2, d = (3 + Math.random() * 4) * CELL;
      const vertical = Math.random() < 0.5;
      const side = (Math.random() < 0.5 ? -1 : 1) * (ROAD_W / 2 - 4);
      let x, y, a;
      if (vertical) { x = clamp(Math.round((p.x + Math.cos(ang) * d) / CELL), 1, GRID - 1) * CELL + side; y = clamp(p.y + Math.sin(ang) * d, 40, WORLD_SIZE - 40); a = Math.random() < 0.5 ? Math.PI / 2 : -Math.PI / 2; }
      else { y = clamp(Math.round((p.y + Math.sin(ang) * d) / CELL), 1, GRID - 1) * CELL + side; x = clamp(p.x + Math.cos(ang) * d, 40, WORLD_SIZE - 40); a = Math.random() < 0.5 ? 0 : Math.PI; }
      s.civilians.push(makeCivilian(x, y, a));
    }
    const now = Date.now();
    const shotRecently = now - (s.lastShotAt || 0) < 3000;
    for (const c of s.civilians) {
      if (shotRecently && c.flee <= 0 && dist(c, p) < 260) { c.flee = 3; c.angle = Math.atan2(c.y - p.y, c.x - p.x); }
      const v = c.flee > 0 ? 105 : (c.pauseUntil > now ? 0 : c.speed);
      if (c.flee > 0) c.flee -= dt;
      c.turnT -= dt;
      if (c.turnT <= 0 && c.flee <= 0) {
        c.turnT = 2 + Math.random() * 4;
        const gx = Math.abs(c.x - Math.round(c.x / CELL) * CELL), gy = Math.abs(c.y - Math.round(c.y / CELL) * CELL);
        if (gx < 22 && gy < 22 && Math.random() < 0.5) {
          const horiz = Math.abs(Math.cos(c.angle)) > 0.5;
          if (horiz) { c.x = Math.round(c.x / CELL) * CELL + (Math.random() < 0.5 ? -1 : 1) * (ROAD_W / 2 - 4); c.angle = Math.random() < 0.5 ? Math.PI / 2 : -Math.PI / 2; }
          else { c.y = Math.round(c.y / CELL) * CELL + (Math.random() < 0.5 ? -1 : 1) * (ROAD_W / 2 - 4); c.angle = Math.random() < 0.5 ? 0 : Math.PI; }
        }
      }
      const nx = c.x + Math.cos(c.angle) * v * dt, ny = c.y + Math.sin(c.angle) * v * dt;
      if (nx < 30 || ny < 30 || nx > WORLD_SIZE - 30 || ny > WORLD_SIZE - 30 || collideBuildings(s.buildings, nx, ny, 12, 12)) { c.angle += Math.PI; c.flee = 0; }
      else { c.x = nx; c.y = ny; c.legPhase += dt * (c.flee > 0 ? 14 : 7); }
      // avisa por voz quando alguém passa perto
      const d = dist(c, p);
      if (!p.inCar && !c.dead) {
        if (d < 60 && !c.stopHere && (input.current.joyX || input.current.joyY)) {
          c.stopHere = true; c.pauseUntil = now + 25000;
          input.current.joyX = 0; input.current.joyY = 0; input.current.backward = false;
          say('Você parou perto de ' + describeCivilian(c) + ' Abra Pedestre para perguntar alguma coisa.');
          s.lastCivSay = now; c.told = now;
        } else if (d > 180) c.stopHere = false;
      }
      if (d < 85 && now - c.told > 30000 && now - s.lastCivSay > 3500) {
        c.told = now; s.lastCivSay = now;
        say(describeCivilian(c));
      }
      // atropelamento
      if (p.inCar && Math.abs(p.inCar.speed) > 70 && d < p.inCar.w * 0.6) hurtCivilian(c, 999, 'car');
    }
  }

  // =========================================================
  // MUNDO: HORA DO DIA, CHUVA, ITENS NO CHÃO, AVISOS DE LUGARES
  // =========================================================
  function spawnPickup() {
    const s = g.current, p = s.player;
    if (s.pickups.length >= 3) return;
    const types = ['cash', 'cash', 'health', 'ammo'];
    const type = types[Math.floor(Math.random() * types.length)];
    const ang = Math.random() * Math.PI * 2, d = (2 + Math.random() * 4) * CELL;
    const cx = clamp(Math.round((p.x + Math.cos(ang) * d) / CELL), 1, GRID - 1);
    const cy = clamp(Math.round((p.y + Math.sin(ang) * d) / CELL), 1, GRID - 1);
    const pk = { type, x: cx * CELL, y: cy * CELL + (Math.random() - 0.5) * CELL * 0.6, expires: Date.now() + 90000, value: 200 + Math.floor(Math.random() * 400) };
    s.pickups.push(pk);
    report(describeTarget('Apareceu ' + PICKUP_INFO[type].name, pk));
  }
  function collectPickup(pk) {
    const s = g.current;
    pk.taken = true; g.current.stats.pickups++; g.current.coins += Math.floor(Math.random() * 5);
    let msg;
    if (pk.type === 'cash') { s.money += pk.value; msg = 'Maleta pega: mais ' + pk.value + ' de dinheiro.'; }
    else if (pk.type === 'health') { s.player.hp = Math.min(100, s.player.hp + 40); msg = 'Kit médico: vida recuperada.'; }
    else {
      const w = s.weapon === 'fists' ? 'pistol' : s.weapon;
      s.ammo[w] += 20; msg = 'Munição: mais 20 balas de ' + WEAPON_NAMES[w].toLowerCase() + '.';
    }
    AudioEngine.pickup(); AudioEngine.vibrate(40);
    showBanner(msg, '');
    say(msg);
  }
  function updateWorld(dt) {
    const s = g.current, p = s.player;
    const stt = s.stats; stt.seconds += dt;
    if (s.lastPos) {
      const dd = Math.hypot(p.x - s.lastPos.x, p.y - s.lastPos.y);
      if (dd < 200) { if (p.inCar) stt.driven += dd; else stt.walked += dd; }
    }
    s.lastPos = { x: p.x, y: p.y };
    const rk = (p.inCar || s.gear.fone) ? s.radio : 0;
    if (rk !== s.radioKey) { s.radioKey = rk; AudioEngine.setRadio(rk); }
    s.pixT -= dt;
    if (s.pixT <= 0) { s.pixT = 150 + Math.random() * 150; if (s.pix.key) receivePix(); }
    s.achT -= dt;
    if (s.achT <= 0) { s.achT = 1; checkAch(); }
    if (!s.charging) s.battery = Math.max(0, s.battery - dt / 120); // 1% a cada 2 minutos
    const bnow = batteryNow();
    const bb = bnow <= 0 ? 0 : bnow <= 5 ? 1 : bnow <= 10 ? 2 : bnow <= 20 ? 3 : 4;
    if (bb < s.batBand) {
      const msg = ['O celular desligou, sem bateria. Carregue em casa ou peça no caixa de uma loja.', 'Bateria do celular em 5 por cento.', 'Bateria do celular em 10 por cento.', 'Bateria do celular em 20 por cento. Procure um carregador.'][bb];
      report(msg); notify(msg);
      if (bb === 0) { s.gps = null; s.gpsPos = null; }
    }
    s.batBand = bb;
    updateGps(dt);
    s.clock = realMinutes(); // hora real do aparelho
    const ph = dayPhase(s.clock);
    if (s.phase && ph !== s.phase) {
      const t = { 'manhã': 'Amanheceu.', tarde: 'Começou a tarde.', noite: 'Anoiteceu. A tela fica mais escura.', madrugada: 'É madrugada.' }[ph];
      say(t); showBanner(t, '');
    }
    s.phase = ph;
    s.nextRain -= dt;
    if (s.nextRain <= 0) {
      s.rain = !s.rain;
      s.nextRain = s.rain ? 40 + Math.random() * 50 : 90 + Math.random() * 110;
      AudioEngine.setRain(s.rain);
      const t = s.rain ? 'Começou a chover. Os carros escorregam mais.' : 'A chuva parou.';
      say(t); showBanner(t, '');
    }
    if (s.rain && Math.random() < dt / 14) { AudioEngine.thunder(); AudioEngine.vibrate(60); }
    s.nextPickup -= dt;
    if (s.nextPickup <= 0) { s.nextPickup = 35 + Math.random() * 25; spawnPickup(); }
    const now = Date.now();
    for (const pk of s.pickups) {
      const d = dist(pk, p);
      if (d < 28) collectPickup(pk);
      else if (d < 1.5 * CELL && !pk.told) { pk.told = true; say(describeTarget('Perto de ' + PICKUP_INFO[pk.type].name, pk)); }
    }
    s.pickups = s.pickups.filter(pk => !pk.taken && now < pk.expires);
    // avisa lugares que você está se aproximando
    if (!s.shopSeen) s.shopSeen = {};
    if (now - (s.lastShopSay || 0) > 9000) {
      for (const sh of s.shops) {
        const d = dist(sh, p);
        if (d < 2.2 * CELL && d > sh.r + 26) {
          const key = Math.round(sh.x) + '_' + Math.round(sh.y);
          if (now - (s.shopSeen[key] || 0) > 60000) {
            s.shopSeen[key] = now; s.lastShopSay = now;
            say(describeTarget('Perto de você: ' + sh.label, sh));
            break;
          }
        }
      }
    }
  }

  function maybeSpawnTaxiJob() {
    const s = g.current;
    if (s.taxiJob || !s.player.inCar || s.player.inCar.type !== 'taxi') return;
    const cx = 2 + Math.floor(Math.random() * (GRID - 4));
    const cy = 2 + Math.floor(Math.random() * (GRID - 4));
    s.taxiJob = { drop: cellCenter(cx, cy) };
    showBanner('Corrida de táxi', 'Leve o passageiro até o ponto no mapa.');
  }
  function updateTaxiJob() {
    const s = g.current;
    if (!s.taxiJob) return;
    if (dist(s.player, s.taxiJob.drop) < 40) {
      s.money += 150; s.taxiDone++; AudioEngine.reward();
      showBanner('Corrida concluída', '+$150');
      s.taxiJob = null;
    }
  }

  // =========================================================
  // POLÍCIA / ESTRELAS
  // =========================================================
  function setWanted(n) {
    const s = g.current;
    n = clamp(n, 0, 3);
    if (n > s.wanted) {
      AudioEngine.vibrate(60);
      AudioEngine.speak('Suspeito à vista, unidades respondendo.', true);
    }
    if (n !== s.wanted) say(n === 0 ? 'Procurado removido. Sem estrelas.' : 'Procurado: ' + n + (n === 1 ? ' estrela.' : ' estrelas.'));
    s.wanted = n;
    s.hiddenTimer = 0;
    syncPoliceForce();
  }
  function addCrime(amount, witnessRadius) {
    const s = g.current;
    let witnessed = false;
    for (const c of s.cars) { if (c.isPolice && dist(s.player, c) < witnessRadius) { witnessed = true; break; } }
    for (const p of s.pedestrians) { if (dist(s.player, p) < witnessRadius) { witnessed = true; break; } }
    if (witnessed || s.wanted > 0) setWanted(s.wanted + amount);
  }
  function syncPoliceForce() {
    const s = g.current;
    s.cars = s.cars.filter(c => !c.isPolice);
    s.pedestrians = [];
    const desired = s.wanted >= 1 ? (s.wanted === 1 ? 1 : s.wanted === 2 ? 2 : 4) : 0;
    for (let i = 0; i < desired; i++) {
      const ang = Math.random() * Math.PI * 2;
      const r = 260 + Math.random() * 140;
      const x = clamp(s.player.x + Math.cos(ang) * r, 40, WORLD_SIZE - 40);
      const y = clamp(s.player.y + Math.sin(ang) * r, 40, WORLD_SIZE - 40);
      const pc = makeCar('policia', x, y, ang, true);
      pc.driver = 'police';
      s.cars.push(pc);
    }
    if (s.wanted >= 2) {
      const nPed = s.wanted === 2 ? 2 : 3;
      for (let i = 0; i < nPed; i++) {
        const ang = Math.random() * Math.PI * 2;
        const x = clamp(s.player.x + Math.cos(ang) * 220, 40, WORLD_SIZE - 40);
        const y = clamp(s.player.y + Math.sin(ang) * 220, 40, WORLD_SIZE - 40);
        s.pedestrians.push({ x, y, angle: ang, hp: 60, legPhase: 0, shootCD: Math.random() });
      }
    }
    if (s.wanted >= 1) AudioEngine.startSiren();
  }
  // ---------- sons e acontecimentos da cidade ----------
  function startFire(manual) {
    const s = g.current;
    if (s.fire && s.fire.until > Date.now()) { if (manual) inform('Os bombeiros já estão a caminho de um incêndio.'); return; }
    const cands = s.shops.filter(x => !['house', 'garage', 'firestation', 'locksmith', 'pier'].includes(x.type));
    if (!cands.length) return;
    const near = cands.slice().sort((a, b) => dist(a, s.player) - dist(b, s.player)).slice(0, 8);
    const sh = near[Math.floor(Math.random() * near.length)];
    s.fire = { x: sh.x, y: sh.y, label: sh.label, until: Date.now() + 150000 };
    AudioEngine.fireNl(10000); AudioEngine.vibrate([0, 200, 100, 200]);
    const msg = 'Emergência! Está pegando fogo em: ' + describeTarget(sh.label, sh) + ' A sirene dos bombeiros soa.';
    notify('Incêndio: ' + sh.label);
    if (interiorRef.current) narrate(msg); else say(msg);
  }
  function busRide(cur) {
    const s = g.current;
    const list = s.shops.filter(x => x.type === 'busstop' && x !== cur && dist(x, cur) > CELL * 1.5).sort((a, b) => dist(a, s.player) - dist(b, s.player));
    if (!list.length) return false;
    const dest = list[Math.floor(Math.random() * Math.min(4, list.length))];
    const txt = describeTarget('O ônibus seguiu para o ponto de destino', dest);
    s.player.x = clamp(dest.x, 40, WORLD_SIZE - 40); s.player.y = clamp(dest.y + 52, 40, WORLD_SIZE - 40);
    s.busPaid = false; s.busTurn = false; s.busArrived = false;
    AudioEngine.bus();
    setInterior({ shop: dest, room: 'ponto' });
    narrate('O ônibus balança pelas ruas, para em semáforos, buzina e faz curvas. Você olha a cidade pela janela. ' + txt + ' Os freios rangem, a porta se abre com um chiado e você desce no ponto. ' + roomIntro(dest, 'ponto'));
    return true;
  }
  function cityAmbience(dt) {
    const s = g.current, p = s.player, ci = interiorRef.current, now = Date.now();
    let traffic = false, beach = false;
    if (!ci) {
      const cx = clamp(Math.floor(p.x / CELL), 0, GRID - 1), cy = clamp(Math.floor(p.y / CELL), 0, GRID - 1);
      const orla = districtAt(cx, cy) === 'orla';
      const sf = surfaceAt(p.x, p.y);
      const moving = p.inCar ? Math.abs(p.inCar.speed || 0) > 10 : (p.speed || 0) > 5;
      traffic = moving && (sf === 'rua' || sf === 'pocas' || !!p.inCar);
      beach = orla && !p.inCar && !traffic;
    } else beach = ['pier', 'veraneio', 'shipyard'].includes(ci.shop.type) && ['deck', 'doca', 'varanda_v'].includes(ci.room);
    AudioEngine.setTraffic(traffic); AudioEngine.setBeach(beach);
    if (s.fire && now > s.fire.until) {
      s.fire = null; AudioEngine.fireGb(9000);
      const m = 'Os bombeiros apagaram o incêndio. O caminhão volta para a garagem do quartel com a sirene ligada.';
      if (ci) narrate(m); else say(m);
    }
    if (ci) return;
    if (!s.nextCity) s.nextCity = now + 30000;
    if (now > s.nextCity) {
      s.nextCity = now + 45000 + Math.random() * 60000;
      const r = Math.random(), road = surfaceAt(p.x, p.y) === 'rua' || surfaceAt(p.x, p.y) === 'pocas';
      if (r < 0.3 && road) { AudioEngine.moto(); say('Uma moto passa roncando ao seu lado e se afasta.'); }
      else if (r < 0.55) { AudioEngine.honks(); say('Buzinas soam no trânsito, ao longe.'); }
      else if (r < 0.75) { AudioEngine.ambulance(9000); say('Uma ambulância passa pela rua com a sirene ligada e as luzes girando.'); }
      else if (r < 0.9 && s.wanted === 0) { AudioEngine.policePass(8000); say('Uma viatura da polícia passa pela rua com a sirene ligada.'); }
    }
    if (!s.nextFire) s.nextFire = now + 4 * 60000;
    if (now > s.nextFire) { s.nextFire = now + (6 + Math.random() * 6) * 60000; startFire(false); }
  }
  function updateWanted(dt) {
    const s = g.current;
    if (s.wanted <= 0) { AudioEngine.updateSiren(false, 0); return; }
    AudioEngine.updateSiren(true, s.wanted);
    let seen = false;
    for (const c of s.cars) if (c.isPolice && dist(c, s.player) < 260) { seen = true; break; }
    if (!seen) for (const p of s.pedestrians) if (dist(p, s.player) < 220) { seen = true; break; }
    if (!seen) {
      s.hiddenTimer += dt;
      if (s.hiddenTimer > 20) { setWanted(0); showBanner('Você escapou da polícia', ''); }
    } else s.hiddenTimer = 0;
    if (s.player.hp <= 0 && !s.gameOver) onPlayerDown();
  }
  function onPlayerDown() {
    const s = g.current;
    s.gameOver = true;
    showBanner('Você foi derrubado...', 'Levado ao hospital mais próximo.');
    setTimeout(() => {
      s.player.hp = 100; s.player.armor = 0;
      s.player.x = s.spawnPoint.x; s.player.y = s.spawnPoint.y;
      s.player.inCar = null; AudioEngine.stopEngine();
      const lost = Math.min(s.money, Math.max(100, Math.floor(s.money * 0.1)));
      s.money -= lost; s.stats.deaths++;
      say('Você foi levado ao hospital e pagou ' + Math.floor(lost) + '. O dinheiro do banco está seguro.');
      setWanted(0);
      s.gameOver = false;
    }, 2200);
  }
  function killPed(p) { p.dead = true; g.current.stats.cops++; g.current.policeDefeated++; g.current.money += 40; }

  function spawnBullet(x, y, angle, from, life) {
    g.current.bullets.push({ x, y, vx: Math.cos(angle) * 480, vy: Math.sin(angle) * 480, life: life || 0.8, from });
  }
  function spawnSparks(x, y) {
    for (let i = 0; i < 8; i++) g.current.particles.push({ x, y, vx: (Math.random() - 0.5) * 140, vy: (Math.random() - 0.5) * 140, life: 0.4, type: 'spark' });
  }
  function spawnSmoke(x, y) {
    g.current.particles.push({ x: x + (Math.random() - 0.5) * 10, y: y + (Math.random() - 0.5) * 10, vx: (Math.random() - 0.5) * 10, vy: -20 - Math.random() * 10, life: 0.9, type: 'smoke' });
  }

  // =========================================================
  // MOVIMENTO DO JOGADOR A PÉ
  // =========================================================
  function handlePlayerFoot(dt) {
    const s = g.current;
    const player = s.player;
    if (player.inCar) { AudioEngine.walkStop(); return; }
    const inp = input.current;
    if (player.jumpT > 0) { player.jumpT += dt; if (player.jumpT >= 0.6) { player.jumpT = 0; AudioEngine.land(); } }
    const mag = Math.hypot(inp.joyX, inp.joyY);
    const moving = mag > 0.12;
    const targetSpeed = inp.run ? 165 : inp.mode === 'furtivo' ? 62 : inp.mode === 'lento' ? 50 : 95;
    if (moving) {
      const dirAngle = Math.atan2(inp.joyY, inp.joyX);
      if (!inp.backward) player.angle = dirAngle;
      const spd = Math.min(mag, 1) * targetSpeed * (inp.backward ? 0.6 : 1);
      const nx = player.x + Math.cos(dirAngle) * spd * dt;
      const ny = player.y + Math.sin(dirAngle) * spd * dt;
      let movedAny = false;
      if (!collideBuildings(s.buildings, nx, player.y, player.radius * 1.6, player.radius * 1.6)) { player.x = nx; movedAny = true; }
      if (!collideBuildings(s.buildings, player.x, ny, player.radius * 1.6, player.radius * 1.6)) { player.y = ny; movedAny = true; }
      if (!movedAny) {
        const tNow = Date.now();
        if (tNow - (s.lastBlocked || 0) > 2500) { s.lastBlocked = tNow; say('Bloqueado por uma parede à frente.'); AudioEngine.vibrate(30); }
      }
      const oldPhase = player.legPhase;
      const md = inp.run ? 'correr' : (inp.mode === 'furtivo' || inp.mode === 'lento') ? inp.mode : 'normal';
      player.legPhase += dt * (inp.run ? 16 : md === 'furtivo' ? 8 : md === 'lento' ? 6 : 11);
      if (player.jumpT > 0) AudioEngine.walkStop(); else AudioEngine.walkLoop(surfaceAt(player.x, player.y), md);
      player.speed = spd;
    } else {
      player.speed = 0; AudioEngine.walkStop();
    }
    player.x = clamp(player.x, 20, WORLD_SIZE - 20);
    player.y = clamp(player.y, 20, WORLD_SIZE - 20);
    if (s.home && s.home.kidsOut && s.home.kidsOut.length && !player.inCar) {
      s.kidTrail = s.kidTrail || [];
      const lt = s.kidTrail[0];
      if (!lt || Math.hypot(player.x - lt.x, player.y - lt.y) > 9) { s.kidTrail.unshift({ x: player.x, y: player.y, a: player.angle, ph: player.legPhase }); if (s.kidTrail.length > 60) s.kidTrail.length = 60; }
    }

    if (inp.enterPressed) {
      inp.enterPressed = false;
      let nearest = null, nd = 64;
      for (const c of s.cars) { const d = dist(player, c); if (d < nd) { nd = d; nearest = c; } }
      if (nearest && nearest.driver !== 'player') {
        if (nearest.isPolice) addCrime(1, 500);
        nearest.driver = 'player';
        player.inCar = nearest;
        inp.joyX = 0; inp.joyY = 0; inp.brake = false;
        { const ko = (s.home.kidsOut || []).map(i => s.home.kids[i]).filter(Boolean);
          if (ko.length) say('Você abre a porta de trás e ajuda ' + ko.map(k => k.name).join(' e ') + ' a subir no banco de trás. Você prende o cinto de segurança de cada criança, confere se está bem apertado, fecha a porta e se senta ao volante. As crianças estão atrás, seguras.'); }
        say('Dirigindo ' + CAR_NAMES[nearest.type] + '. Use Acelerar, Frear e os botões de virar.');
        AudioEngine.startEngine();
        maybeSpawnTaxiJob();
      } else if (nearest) { say('Esse carro já está ocupado.'); }
      else say('Não há nenhum carro por perto para entrar.');
    }
    if (inp.placePressed) {
      inp.placePressed = false;
      let found = null;
      for (const sh of s.shops) { if (dist(player, sh) < sh.r + 26) { found = sh; break; } }
      if (found) { inp.joyX = 0; inp.joyY = 0; openDoor(found); }
      else say('Não há nenhum lugar por perto para entrar. Chegue mais perto de uma porta.');
    }
    if (inp.punchPressed) {
      inp.punchPressed = false;
      if (player.punchCD <= 0) {
        player.punchCD = 0.5;
        AudioEngine.punch();
        const fx = player.x + Math.cos(player.angle) * 22, fy = player.y + Math.sin(player.angle) * 22;
        for (const p of s.pedestrians) {
          if (dist({ x: fx, y: fy }, p) < 26) { p.hp -= 35; AudioEngine.vibrate(30); if (p.hp <= 0) killPed(p); }
        }
        for (const c of s.civilians) { if (!c.dead && dist({ x: fx, y: fy }, c) < 26) { AudioEngine.vibrate(30); hurtCivilian(c, 35, 'punch'); } }
      }
    }
    if (player.punchCD > 0) player.punchCD -= dt;
    if (player.shootCD > 0) player.shootCD -= dt;

    if (inp.shootHeld && s.weapon !== 'fists') {
      const cd = s.weapon === 'rifle' ? 0.35 : s.weapon === 'shotgun' ? 0.75 : 0.28;
      if (player.shootCD <= 0 && s.ammo[s.weapon] > 0) {
        player.shootCD = cd;
        s.ammo[s.weapon]--;
        AudioEngine.shoot(s.weapon);
        s.lastShotAt = Date.now();
        AudioEngine.vibrate(25);
        spawnBullet(player.x, player.y, player.angle, 'player', s.weapon === 'shotgun' ? 0.35 : undefined);
        if (s.weapon === 'shotgun') {
          for (const da of [-0.3, -0.15, 0.15, 0.3]) spawnBullet(player.x, player.y, player.angle + da, 'player', 0.35);
        }
        if (s.weapon === 'rifle') {
          spawnBullet(player.x, player.y, player.angle + 0.06, 'player');
          spawnBullet(player.x, player.y, player.angle - 0.06, 'player');
        }
        addCrime(1, 420);
      }
    }
  }

  // =========================================================
  // DIRIGINDO
  // =========================================================
  function handleDriving(dt) {
    const s = g.current;
    const car = s.player.inCar;
    if (!car) return;
    const inp = input.current;
    if (inp.brake) {
      inp.joyY = 0;
      car.speed -= Math.sign(car.speed) * car.brake * (s.rain ? 0.65 : 1) * dt;
      if (Math.abs(car.speed) < 6) { car.speed = 0; inp.brake = false; }
    }
    const throttle = inp.brake ? 0 : clamp(-inp.joyY, -1, 1);
    const steer = clamp(inp.joyX, -1, 1);
    if (Math.abs(throttle) > 0.05) car.speed += throttle * car.accel * dt;
    else {
      car.speed -= Math.sign(car.speed) * car.brake * 0.4 * dt;
      if (Math.abs(car.speed) < 4) car.speed = 0;
    }
    car.speed = clamp(car.speed, -car.maxSpeed * 0.5, car.maxSpeed);
    if (Math.abs(car.speed) > 4) {
      const turnFactor = clamp(Math.abs(car.speed) / 60, 0.2, 1);
      car.angle += steer * car.turnRate * turnFactor * (s.rain ? 0.8 : 1) * dt * Math.sign(car.speed || 1);
    }
    const nx = car.x + Math.cos(car.angle) * car.speed * dt;
    const ny = car.y + Math.sin(car.angle) * car.speed * dt;
    const hitX = collideBuildings(s.buildings, nx, car.y, car.w, car.h);
    const hitY = collideBuildings(s.buildings, car.x, ny, car.w, car.h);
    if (!hitX) car.x = nx;
    if (!hitY) car.y = ny;
    if ((hitX || hitY) && Math.abs(car.speed) > 40) {
      const impact = Math.abs(car.speed) / car.maxSpeed;
      car.hp -= impact * 40;
      AudioEngine.crash(impact);
      { const tc = Date.now(); if (tc - (s.lastCrashSay || 0) > 2000) { s.lastCrashSay = tc; say('Batida. Vida do carro ' + Math.max(0, Math.round((car.hp / car.maxHp) * 100)) + ' por cento.'); } }
      AudioEngine.vibrate(Math.min(120, 40 + impact * 80));
      spawnSparks(car.x, car.y);
      car.speed *= -0.25;
      if (car.hp <= 0 && !car.onFire) car.onFire = true;
    }
    car.x = clamp(car.x, 20, WORLD_SIZE - 20);
    car.y = clamp(car.y, 20, WORLD_SIZE - 20);
    s.player.x = car.x; s.player.y = car.y;

    const speedFrac = Math.abs(car.speed) / car.maxSpeed;
    AudioEngine.updateEngine(speedFrac, true);

    if (car.onFire) {
      car.fireTimer += dt;
      spawnSmoke(car.x, car.y);
      if (car.fireTimer > 2.2) {
        s.player.inCar = null;
        AudioEngine.stopEngine();
        s.player.hp -= 25;
        s.cars = s.cars.filter(c => c !== car);
        spawnSparks(car.x, car.y);
        AudioEngine.vibrate([0, 80, 40, 80]);
      }
    }

    if (inp.placePressed) { inp.placePressed = false; say('Saia do carro antes de entrar num lugar.'); }
    if (inp.enterPressed) {
      inp.enterPressed = false;
      car.driver = 'ai_free';
      s.player.inCar = null;
      inp.joyX = 0; inp.joyY = 0; inp.brake = false;
      { const ko = (s.home.kidsOut || []).map(i => s.home.kids[i]).filter(Boolean); say(ko.length ? 'Você saiu do carro, abriu a porta de trás, soltou o cinto de segurança de ' + ko.map(k => k.name).join(' e ') + ' e ajudou a descer. Todos de mãos dadas na calçada.' : 'Você saiu do carro.'); }
      AudioEngine.stopEngine();
      s.player.x = car.x + Math.cos(car.angle + Math.PI / 2) * 30;
      s.player.y = car.y + Math.sin(car.angle + Math.PI / 2) * 30;
    }
  }

  // =========================================================
  // IA DE CARROS / POLÍCIA / PEDESTRES
  // =========================================================
  function driveAITraffic(c, dt) {
    c.speed = clamp(c.speed + (c.maxSpeed * 0.5 - c.speed) * dt * 0.8, 0, c.maxSpeed * 0.55);
    c.turnCooldown -= dt;
    if (c.turnCooldown <= 0) {
      if (Math.random() < 0.25) c.angle += (Math.random() < 0.5 ? 1 : -1) * Math.PI / 2;
      c.turnCooldown = 2 + Math.random() * 3;
    }
  }
  function driveAIPolice(c, dt) {
    const s = g.current;
    const targetAngle = Math.atan2(s.player.y - c.y, s.player.x - c.x);
    const diff = angleDiff(c.angle, targetAngle);
    c.angle += clamp(diff, -c.turnRate * dt, c.turnRate * dt);
    const d = dist(c, s.player);
    c.speed = clamp(c.speed + ((d > 40 ? c.maxSpeed : 0) - c.speed) * dt * 1.2, 0, c.maxSpeed);
    if (d < 46 && !s.player.inCar && Math.random() < 0.02) {
      spawnBullet(c.x, c.y, targetAngle, 'police');
      AudioEngine.shoot('pistol');
    }
  }
  function updateCars(dt) {
    const s = g.current;
    for (const c of s.cars) {
      if (c === s.player.inCar) continue;
      if (c.driver === 'ai' || c.driver === 'ai_free') driveAITraffic(c, dt);
      else if (c.driver === 'police') driveAIPolice(c, dt);
      const nx = c.x + Math.cos(c.angle) * c.speed * dt;
      const ny = c.y + Math.sin(c.angle) * c.speed * dt;
      if (!collideBuildings(s.buildings, nx, c.y, c.w, c.h)) c.x = nx; else c.speed *= 0.3;
      if (!collideBuildings(s.buildings, c.x, ny, c.w, c.h)) c.y = ny; else c.speed *= 0.3;
      c.x = clamp(c.x, 20, WORLD_SIZE - 20); c.y = clamp(c.y, 20, WORLD_SIZE - 20);
      if (c.isPolice && dist(c, s.player) < c.w + s.player.radius + 6 && Math.abs(c.speed) > 30 && !s.player.inCar) {
        s.player.hp -= 12 * dt * 10;
      }
    }
    s.cars = s.cars.filter(c => {
      if (c.isPolice && c.hp <= 0) { s.policeDefeated++; s.stats.cops++; return false; }
      return true;
    });
  }
  function updatePedestrians(dt) {
    const s = g.current;
    for (const p of s.pedestrians) {
      if (p.dead) continue;
      const targetAngle = Math.atan2(s.player.y - p.y, s.player.x - p.x);
      p.angle += angleDiff(p.angle, targetAngle) * Math.min(1, dt * 3);
      const d = dist(p, s.player);
      if (d > 90) {
        const nx = p.x + Math.cos(p.angle) * 70 * dt, ny = p.y + Math.sin(p.angle) * 70 * dt;
        if (!collideBuildings(s.buildings, nx, p.y, 14, 14)) p.x = nx;
        if (!collideBuildings(s.buildings, p.x, ny, 14, 14)) p.y = ny;
        p.legPhase += dt * 10;
      } else {
        p.shootCD -= dt;
        if (p.shootCD <= 0) {
          p.shootCD = 0.9 + Math.random() * 0.6;
          spawnBullet(p.x, p.y, p.angle, 'police');
          AudioEngine.shoot('pistol');
        }
      }
    }
    s.pedestrians = s.pedestrians.filter(p => !p.dead);
  }
  function updateBulletsAndParticles(dt) {
    const s = g.current;
    const player = s.player;
    for (const b of s.bullets) {
      b.x += b.vx * dt; b.y += b.vy * dt; b.life -= dt;
      if (b.from === 'player') {
        for (const p of s.pedestrians) if (!p.dead && dist(b, p) < 14) { p.hp -= 50; b.life = 0; if (p.hp <= 0) killPed(p); }
        for (const c of s.civilians) if (!c.dead && dist(b, c) < 14) { b.life = 0; hurtCivilian(c, 50, 'shot'); }
        for (const c of s.cars) if (c.driver !== 'player' && dist(b, c) < Math.max(c.w, c.h) / 2) { c.hp -= 18; b.life = 0; if (c.hp < 0.001) c.onFire = true; }
      } else if (dist(b, player) < 16) {
        let dmg = 14;
        if (player.armor > 0) { const a = Math.min(player.armor, dmg * 0.7); player.armor -= a; dmg -= a; }
        player.hp -= dmg; b.life = 0;
        AudioEngine.vibrate(40);
      }
    }
    s.bullets = s.bullets.filter(b => b.life > 0);
    for (const p of s.particles) { p.x += p.vx * dt; p.y += p.vy * dt; p.life -= dt; if (p.type === 'smoke') p.vy -= 5 * dt; }
    s.particles = s.particles.filter(p => p.life > 0);
  }

  function updateCamera() {
    const s = g.current;
    let cx = s.player.x, cy = s.player.y;
    const halfW = VW / 2, halfH = VH / 2;
    cx = clamp(cx, halfW, WORLD_SIZE - halfW);
    cy = clamp(cy, halfH, WORLD_SIZE - halfH);
    s.camera.x = cx; s.camera.y = cy;
  }

  // =========================================================
  // LOOP PRINCIPAL
  // =========================================================
  function update(dt) {
    { const s0 = g.current; s0.keepT = (s0.keepT || 0) - dt; if (s0.keepT <= 0) { s0.keepT = 2; AudioEngine.keepAlive(); } }
    const s = g.current;
    if (s.gameOver) { updateCamera(); return; }
    handlePlayerFoot(dt);
    handleDriving(dt);
    updateCars(dt);
    updatePedestrians(dt);
    updateBulletsAndParticles(dt);
    updateWanted(dt);
    updateMission(dt);
    updateTaxiJob();
    updateWorld(dt);
    updateCivilians(dt);
    updateLocation();
    cityAmbience(dt);
    updateCamera();

    const hpBand = s.player.hp <= 25 ? 2 : s.player.hp <= 50 ? 1 : 0;
    if (hpBand > (s.hpBand || 0)) say(hpBand === 2 ? 'Vida crítica!' : 'Vida baixa.');
    s.hpBand = hpBand;
    const dn = districtAt(clamp(Math.floor(s.player.x / CELL), 0, GRID - 1), clamp(Math.floor(s.player.y / CELL), 0, GRID - 1));
    if (s.district && dn !== s.district) say('Entrando no bairro ' + DISTRICT_NAMES[dn] + '.');
    s.district = dn;
    if (s.wanted > 0) {
      const tp = Date.now();
      if (tp - (s.lastCopSay || 0) > 7000) {
        const cop = nearestOf(s.cars.filter(c => c.isPolice));
        if (cop && dist(cop, s.player) < 5 * CELL) { s.lastCopSay = tp; say(describeTarget('Viatura se aproximando', cop)); }
      }
    }

    // atualiza texto de "prompt" de ação (usar/entrar/sair)
    const player = s.player;
    let promptTxt = null;
    if (!player.inCar) {
      let nearest = null, nd = 64;
      for (const c of s.cars) { const d = dist(player, c); if (d < nd) { nd = d; nearest = c; } }
      if (nearest) promptTxt = 'ENTRAR no ' + nearest.type;
      else for (const sh of s.shops) if (dist(player, sh) < sh.r + 26) { promptTxt = 'Usar: ' + sh.label; break; }
    } else promptTxt = 'SAIR do carro';
    if (promptTxt && promptTxt !== s.promptText) {
      if (promptTxt.indexOf('Usar: ') === 0 && !player.inCar && (input.current.joyX || input.current.joyY)) { input.current.joyX = 0; input.current.joyY = 0; input.current.backward = false; }
      if (promptTxt.indexOf('ENTRAR no ') === 0) say('Perto de: ' + (CAR_NAMES[promptTxt.slice(10)] || 'carro') + '. Toque em Entrar no carro.');
      else if (promptTxt.indexOf('Usar: ') === 0) say('Perto da porta de: ' + promptTxt.slice(6) + '. ' + (/^Sua Casa/.test(promptTxt.slice(6)) || promptTxt.slice(6) === 'Casa à Venda' ? 'Casa de telhado de duas águas, com quintal cercado de branco e a porta virada para a rua. ' : '') + 'Toque em Entrar para abrir a porta e entrar.');
    }
    s.promptText = promptTxt;
  }

  useEffect(() => {
    if (showStart) return;
    let alive = true;
    const tickMs = lowFx ? 50 : TICK_MS;
    const id = setInterval(() => {
      if (!alive) return;
      if (!menuOpenRef.current) update(tickMs / 1000); // jogo pausa enquanto o menu da loja está aberto
      if (!menuOpenRef.current) setTick(t => t + 1);
    }, tickMs);
    return () => { alive = false; clearInterval(id); };
  }, [showStart, VW, VH, lowFx]);

  // =========================================================
  // CASAS E LOJAS POR DENTRO, MOCHILA E GUARDA-ROUPA
  // =========================================================
  function speakAddr(text, rate) {
    if (g.current.voiceMode !== 'game' && srRef.current) { say(text); return; }
    AudioEngine.speakAddress(text, rate);
  }
  function narrate(text) { if (srRef.current) say(text); else AudioEngine.speak(text); }
  function refresh() { setUi(n => n + 1); }
  // sons contínuos da casa seguem o estado: fechou a torneira ou desligou o chuveiro, o som para
  function syncHomeSounds() {
    try {
      const st = g.current, h = st.home;
      const here = interior && interior.shop && interior.shop.type === 'house';
      const room = here ? interior.room : null;
      AudioEngine.setLoop('tap_loop', !!(room && h && h.tap && h.tap[room]), 0.45);
      AudioEngine.setLoop('shower_loop', !!(room && h && ((room === 'banheiro' && h.shower) || (room === 'social' && h.showerS) || (room === 'piscina' && h.showerP))), 0.5);
      AudioEngine.setLoop('airfryer_loop', !!(room === 'cozinha' && h && h.appl && h.appl.airfryer && h.appl.airfryer.on), 0.4);
    } catch (e) {}
  }
  useEffect(() => { syncHomeSounds(); });
  function inform(text) { text = fixPocket(text); setIMsg(text); narrate(text); refresh(); }
  function haveItem(id) { const st = g.current; return st.backpack.includes(id) || st.wardrobe.includes(id) || Object.values(st.outfit).includes(id); }
  function namesOf(ids) { return ids.length ? ids.map(i => ITEM[i].name).join(', ') : 'nada'; }
  function roomIntro(sh, key) {
    let t = PLACES[sh.type].rooms[key].desc;
    if (sh.type === 'house' && sh.bought) t = themedDesc(t, sh);
    if (sh.type === 'house' && !sh.bought) t += ' Esta casa está à venda por ' + sh.price + '.';
    if (sh.type === 'house' && sh.bought) t += presenceText(g.current.home, key);
    if (sh.type === 'house' && sh.bought) t += ' ' + houseStatus(g.current.home, key) + ' Todos os objetos aparecem direto em cada cômodo, e você mexe em quantos quiser.';
    if (PLACE_TYPES.includes(sh.type)) t += ' Todos os objetos do lugar aparecem direto, e você mexe em quantos quiser. ' + handText(g.current.home);
    try { return genderize(t, g.current.char && g.current.char.gender); } catch (e) { return t; }
  }
  function openDoor(sh) {
    const place = PLACES[sh.type];
    if (!place) return;
    let pre = 'Você ';
    if (sh.type === 'house' && sh.bought) {
      if (!g.current.keys.includes(houseKey(sh))) {
        narrate('A porta está trancada e você não está com a chave desta casa. Você pode chamar um chaveiro para pagar e fazer uma chave nova.');
        input.current.joyX = 0; input.current.joyY = 0; setObjKey(null); setIMsg('');
        setInterior({ shop: { type: 'locksmith', label: 'Chaveiro', x: sh.x, y: sh.y, r: sh.r, house: sh }, room: 'porta' });
        return;
      }
      pre = 'Você tirou a chave do bolso, destrancou a porta e ';
      if (g.current.home.kidsOut && g.current.home.kidsOut.length) { pre = 'As crianças entram correndo na frente. ' + pre; g.current.home.kidsOut = []; g.current.kidTrail = []; }
    }
    AudioEngine.door(); AudioEngine.vibrate(30);
    input.current.joyX = 0; input.current.joyY = 0;
    setWardrobeOpen(false); setIMsg(''); setObjKey(null);
    const evIn = settleHome(g.current.home, Date.now());
    setInterior({ shop: sh, room: place.start });
    narrate(pre + 'abriu ' + place.door + ' e entrou. ' + roomIntro(sh, place.start) + (evIn.length ? ' Enquanto você estava fora: ' + evIn.join(' ') : ''));
  }
  function goRoom(to, door) {
    if (!interior) return;
    const sh = interior.shop;
    setWardrobeOpen(false); setIMsg(''); setObjKey(null); setHouseMap(false);
    if (to === '@out' && sh.type === 'locksmith') { setInterior(null); narrate('Você desiste e fica na calçada, em frente à porta trancada.'); return; }
    if (to === '@out') { const lb = leaveBlock(sh, g.current.home); if (lb) { narrate(lb); return; } }
    if (to === '@out' && (!g.current.outfit.top || !g.current.outfit.bottom)) {
      narrate('Você está sem roupa. Vista-se antes de sair de casa: use o cabide no banheiro ou o guarda-roupa.');
      return;
    }
    if (to === '@out') { const miss = ['carteira', 'chaveiro'].filter(k => !withYou(k)); if (miss.length) { narrate('Você esqueceu ' + miss.map(itemName).join(' e ') + ' em algum lugar da casa. Pegue antes de sair.'); return; } }
    if (g.current.love) { g.current.love.sofa = false; g.current.love.bed = false; }
    try { const tl = g.current.home.toilet; if (tl) Object.keys(tl).forEach(k => { tl[k].on = false; }); } catch (e) {}
    if (g.current.home && g.current.home.bath && g.current.home.bath.under) g.current.home.bath.under = false;
    try { leaveReset(g.current.home); } catch (e) {}
    if (to === '@out') {
      sh.knock = null; AudioEngine.door(); g.current.atmAuth = false; if (sh.type === 'bank') g.current.heist = false;
      const wasCharging = !!g.current.charging;
      unplugPhone();
      const lv = g.current.love; const lvTxt = lv.visit && lv.who ? PARTNERS[lv.who].name + ' sai com você, se despede com um beijo na porta e volta para a própria casa. ' : ''; endVisit();
      setInterior(null); setBagOpen(false);
      narrate(lvTxt + 'Você abriu a porta e saiu' + (sh.type === 'house' && sh.bought ? ', trancou com a chave e guardou a chave no bolso' : '') + '. ' + (wasCharging ? 'O celular foi desconectado do carregador. ' : '') + locationText(false));
      return;
    }
    if (sh.type === 'busstop' && to === 'ponto' && interior.room === 'onibus') { const s0 = g.current; s0.busPaid = false; s0.busTurn = false; s0.busArrived = false; AudioEngine.bus(); }
    if (sh.type === 'firestation' && to === 'garagem_q') AudioEngine.fireGb(8000);
    if (door) AudioEngine.door();
    { const sf = (to === 'heliponto' || interior.room === 'heliponto') ? 'metal' : roomSurface(sh, to); setTimeout(() => AudioEngine.stepsBurst(sf, input.current.mode, 1700), door ? 500 : 0); }
    setInterior({ shop: sh, room: to });
    narrate(roomIntro(sh, to));
  }
  function openBag() {
    const st = g.current;
    setBagOpen(true);
    const z = st.home.bag && st.home.bag.zip && st.home.bag.zip.principal;
    narrate(z ? 'Você pega a mochila, com o zíper principal aberto. Dentro dela: ' + (st.backpack.length ? namesOf(st.backpack) : 'nenhuma roupa') + '. ' + outfitText(st.outfit)
      : 'Você pega a mochila. O zíper principal está fechado. Toque em Abrir o zíper da mochila para ver o que tem dentro. Os bolsos de fora têm os seus próprios zíperes.');
  }
  function bagZip(open) {
    const st = g.current; if (!st.home.bag) return;
    st.home.bag.zip.principal = !!open;
    if (open) inform('Você puxa o zíper principal da mochila e abre. Dentro dela: ' + (st.backpack.length ? 'roupas: ' + namesOf(st.backpack) + '. ' : 'nenhuma roupa. ') + 'Veja também os compartimentos abaixo.');
    else inform('Você puxa o zíper principal e fecha a mochila.');
    saveNow(false);
  }
  function closeBag() { const st = g.current; if (st.home.bag) st.home.bag.zip.principal = false; setBagOpen(false); narrate('Você fecha o zíper e larga a mochila.'); }
  const shoeKind = (id) => (/^tenis/.test(id) ? 'tenis' : /^(chinelo|sandalia)/.test(id) ? 'chinelos' : /^bota/.test(id) ? 'botas' : 'outros');
  const isShoe = (id) => ITEM[id] && ITEM[id].slot === 'shoes';
  function openWardrobe() { const st = g.current; setWardrobeOpen(true); inform('Você abriu o guarda-roupa. Dentro dele: ' + namesOf(st.wardrobe.filter(i => !isShoe(i) && ITEM[i].slot !== 'under')) + '. As roupas íntimas ficam na gaveta de baixo. Os sapatos ficam na sapateira do quarto.'); }
  function closeWardrobe() { setWardrobeOpen(false); inform('Você fechou o guarda-roupa.'); }
  function buyItem(id) {
    const st = g.current, it = ITEM[id];
    if (haveItem(id)) inform('Você já tem ' + it.name + '.');
    else if (!canPay(it.price)) inform(noFunds(it.price));
    else {
      const how = takePay(it.price);
      st.backpack.push(id); st.clothesBought++;
      AudioEngine.reward();
      inform('Você comprou ' + it.name + ' por ' + it.price + '. ' + how + ' Está guardada na sua mochila. Para vestir, abra a mochila ou use o provador.');
      saveNow(false);
    }
  }
  function slotHint(id) { return ITEM[id].slot === 'coat' ? 'Veste por cima da blusa, sem tirar a blusa. Precisa estar de blusa' : 'Troca a peça de ' + SLOT_NAMES[ITEM[id].slot] + ' que você está usando'; }
  function dressBlock(slot, id) {
    const st = g.current, o = st.outfit, g2 = st.char && st.char.gender;
    if (id && ITEM[id] && !forGender(ITEM[id], g2)) return 'Essa peça não é do seu personagem.';
    if (slot === 'bottom' && !o.under) return 'Vista a ' + (g2 === 'f' ? 'calcinha' : 'cueca') + ' antes. A roupa íntima vai por baixo da calça ou do short.';
    if (slot === 'under' && o.under && o.bottom) return 'Tire a calça ou o short antes de trocar a roupa íntima.';
    if (slot === 'robe' && (o.top || o.coat || o.bottom)) return 'Tire a blusa, o casaco e a calça antes de vestir o roupão. Ele se veste sobre a roupa íntima ou sem nada.';
    if ((slot === 'top' || slot === 'coat' || slot === 'bottom') && o.robe) return 'Tire o roupão antes de se vestir.';
    return '';
  }
  function stripBlock(slot) {
    const o = g.current.outfit;
    if (slot === 'under' && o.bottom) return 'Tire a calça ou o short antes. A roupa íntima fica por baixo.';
    if (slot === 'top' && o.coat) return 'Tire o casaco primeiro. Ele está por cima da blusa.';
    return '';
  }
  function equipItem(id, fromBag) {
    const st = g.current, it = ITEM[id];
    const src = fromBag ? st.backpack : st.wardrobe;
    const i = src.indexOf(id);
    if (i < 0) return;
    if (it.slot === 'coat' && !st.outfit.top) { inform('O casaco vai por cima da blusa, não dá para usar só o casaco. Vista uma blusa antes.'); return; }
    { const bl = dressBlock(it.slot, id); if (bl) { inform(bl); return; } }
    src.splice(i, 1);
    const prev = st.outfit[it.slot];
    if (prev) src.push(prev);
    st.outfit[it.slot] = id;
    AudioEngine.footstep();
    inform('Você vestiu ' + it.name + '.' + (prev ? ' Guardou ' + ITEM[prev].name + (fromBag ? ' na mochila.' : ' no guarda-roupa.') : '') + ' ' + outfitText(st.outfit));
    saveNow(false);
  }
  function outfitList() { const st = g.current; return SLOT_ORDER.filter(k => st.outfit[k] && ITEM[st.outfit[k]]).map(k => ({ slot: k, id: st.outfit[k], name: ITEM[st.outfit[k]].name })); }
  function pileList() { const st = g.current; st.pile = st.pile || {}; return SLOT_ORDER.filter(k => st.pile[k] && ITEM[st.pile[k]]).map(k => ({ slot: k, id: st.pile[k], name: ITEM[st.pile[k]].name })); }
  function stripSlot(slot) { const st = g.current; st.pile = st.pile || {}; const id = st.outfit[slot]; if (!id) return; st.pile[slot] = id; st.outfit[slot] = null; AudioEngine.footstep(); }
  function dressSlot(slot) {
    const st = g.current; st.pile = st.pile || {}; const id = st.pile[slot]; if (!id) return;
    const prev = st.outfit[slot]; if (prev) st.backpack.push(prev);
    st.outfit[slot] = id; delete st.pile[slot]; AudioEngine.footstep();
  }
  function stripText(slot, name) {
    const T = { coat: 'Você abre o zíper e tira ' + name + ', e pendura no cabide. A blusa continua vestida.', top: 'Você tira ' + name + ' pela cabeça e pendura no cabide.', bottom: 'Você tira ' + name + ', dobra e pendura no cabide. A carteira, o celular e as chaves ficam no bolso dela.', socks: 'Você tira ' + name + ' e deixa sobre o banquinho.', shoes: 'Você descalça ' + name + ' e deixa ao lado da porta.', hat: 'Você tira ' + name + ' e pendura no gancho.' };
    const left = outfitList().length;
    return T[slot] + (left ? '' : ' Agora você está sem roupa. Pode ligar o chuveiro e entrar debaixo da água.');
  }
  function takeOff(slot) {
    const st = g.current, id = st.outfit[slot];
    if (!id) return;
    { const bl = stripBlock(slot); if (bl) { inform(bl); return; } }
    st.outfit[slot] = null; st.backpack.push(id);
    inform('Você tirou ' + ITEM[id].name + ' e guardou na mochila. ' + outfitText(st.outfit));
    saveNow(false);
  }
  function moveItem(id, fromBag) {
    const st = g.current;
    const src = fromBag ? st.backpack : st.wardrobe, dst = fromBag ? st.wardrobe : st.backpack;
    const i = src.indexOf(id);
    if (i < 0) return;
    src.splice(i, 1); dst.push(id);
    inform(fromBag ? 'Você guardou ' + ITEM[id].name + ' no guarda-roupa.' : 'Você pegou ' + ITEM[id].name + ' do guarda-roupa e colocou na mochila.');
    saveNow(false);
  }
  function equipActions(list, fromBag, A) {
    list.forEach(id => A.push({ label: 'Vestir ' + ITEM[id].name, hint: slotHint(id), onPress: () => equipItem(id, fromBag) }));
  }
  function buyHouse(sh) {
    const st = g.current;
    if (!canPay(sh.price)) { inform(noFunds(sh.price)); return; }
    const how = takePay(sh.price);
    sh.bought = true; sh.label = 'Sua Casa'; st.keys.push(houseKey(sh)); refreshHouseLabels(); AudioEngine.reward();
    refresh();
    inform('Você apresentou o documento de identidade e assinou a escritura. ' + how + ' Parabéns, a casa é sua! Você recebeu a chave e guardou no chaveiro, no bolso. Agora pode usar o sofá, a cozinha, a cama, o banheiro e o guarda-roupa no quarto.');
    saveNow(false);
    if (st.missionState && st.missionState.m.type === 'BUY_HOUSE') completeMission();
  }
  function pay(cost, fn, msg) {
    const st = g.current;
    if (canPay(cost)) { const how = takePay(cost); fn(); AudioEngine.reward(); inform(msg + ' ' + how); saveNow(false); }
    else inform(noFunds(cost));
  }
  function roomActions(sh, key) {
    const st = g.current, t = sh.type, A = [];
    if (t === 'house') {
      if (!sh.bought && key === 'sala') A.push({ label: 'Comprar a casa por ' + sh.price, onPress: () => buyHouse(sh) });
      return A;
    }
    const sec = (slot) => ITEMS.filter(i => i.slot === slot && forGender(i, st.char.gender)).forEach(it => A.push({
      label: haveItem(it.id) ? it.name + ', você já tem' : 'Comprar ' + it.name + ' por ' + it.price,
      hint: 'Vai para a sua mochila', onPress: () => buyItem(it.id),
    }));
    const mirror = () => A.push({ label: 'Olhar no espelho', hint: 'Descreve como você está vestido', onPress: () => inform('Você se olha no espelho. ' + outfitText(st.outfit)) });
    if (t === 'clothes') {
      if (key === 'salao') A.push({ label: 'Falar com a atendente', onPress: () => inform('A atendente sorri e diz: seja bem-vindo! Tudo que você comprar vai direto para a sua mochila. Use o provador para vestir as peças.') });
      else if (key === 'blusas') { sec('top'); sec('coat'); }
      else if (key === 'calcas') sec('bottom');
      else if (key === 'meias') { sec('socks'); sec('under'); sec('robe'); }
      else if (key === 'tenis') sec('shoes');
      else if (key === 'chapeus') sec('hat');
      else if (key === 'acessorios') { sec('glasses'); sec('watch'); sec('neck'); }
      else if (key === 'provador') {
        equipActions(st.backpack, true, A);
        ['hat', 'glasses', 'neck', 'watch', 'socks', 'shoes'].forEach(k => { if (st.outfit[k]) A.push({ label: 'Tirar ' + ITEM[st.outfit[k]].name, onPress: () => takeOff(k) }); });
        mirror();
        if (!st.backpack.length) A.push({ label: 'Sua mochila está vazia', hint: 'Compre peças nas seções da loja', onPress: () => inform('Sua mochila está vazia. Compre peças nas seções da loja.') });
      }
    } else if (t === 'house') {
      if (!sh.bought) {
        if (key === 'sala') A.push({ label: 'Comprar a casa por ' + sh.price, onPress: () => buyHouse(sh) });
      } else if (key === 'sala') {
        A.push({ label: 'Sentar no sofá e descansar', onPress: () => { st.player.hp = Math.min(100, st.player.hp + 10); inform('Você se senta no sofá macio e descansa um pouco. Vida: ' + Math.round(st.player.hp) + ' por cento.'); } });
        A.push({ label: 'Ligar a televisão', onPress: () => inform(['O jornal fala de trânsito intenso no Centro e de chuva passageira na Orla.', 'Passa um programa de auditório. A plateia aplaude alto.', 'Um filme de ação passa na TV. Há uma perseguição de carros.'][Math.floor(Math.random() * 3)]) });
      } else if (key === 'cozinha') {
        A.push({ label: 'Abrir a geladeira e comer algo', hint: 'Recupera 25 de vida', onPress: () => { st.player.hp = Math.min(100, st.player.hp + 25); inform('Você abre a geladeira, pega um sanduíche e um suco e come. Vida: ' + Math.round(st.player.hp) + ' por cento.'); } });
        A.push({ label: 'Beber um copo de água', onPress: () => { st.player.hp = Math.min(100, st.player.hp + 5); inform('Você bebe um copo de água gelada.'); } });
      } else if (key === 'quarto') {
        A.push({ label: 'Dormir na cama e descansar', hint: 'Recupera toda a vida e salva o jogo', onPress: () => { st.player.hp = 100; st.rain = false; AudioEngine.setRain(false); inform('Você dorme algumas horas e acorda descansado. Vida cheia. O jogo foi salvo. Agora é ' + dateText() + ', ' + hmText(realMinutes()) + '.'); saveNow(false); } });
        mirror();
        A.push({ label: 'Usar esta casa como ponto de renascimento', onPress: () => { st.spawnPoint = { x: sh.x, y: sh.y + 55 }; inform('Esta casa agora é o seu ponto de renascimento.'); saveNow(false); } });
        if (!wardrobeOpen) A.push({ label: 'Abrir o guarda-roupa', hint: 'Mostra só as roupas guardadas', onPress: openWardrobe });
        else {
          wardrobeList(A);
          A.push({ label: 'Fechar o guarda-roupa', onPress: closeWardrobe });
        }
      } else if (key === 'banheiro') {
        A.push({ label: 'Tomar banho', onPress: () => { st.player.hp = Math.min(100, st.player.hp + 10); inform('Você toma um banho quente e relaxante. Vida: ' + Math.round(st.player.hp) + ' por cento.'); } });
        mirror();
      }
    } else if (t === 'weapon') {
      if (key === 'balcao') {
        ['pistol', 'rifle', 'shotgun'].filter(w => w !== st.weapon && st.ammo[w] > 0).forEach(w => A.push({
          label: 'Equipar ' + WEAPON_NAMES[w].toLowerCase() + ', ' + st.ammo[w] + ' balas',
          onPress: () => { st.weapon = w; inform('Arma equipada: ' + WEAPON_NAMES[w] + '.'); },
        }));
        A.push({ label: 'Comprar pistola com 30 balas por 500', onPress: () => pay(500, () => { st.weapon = 'pistol'; st.ammo.pistol += 30; }, 'Você comprou uma pistola e 30 balas e já a equipou.') });
        A.push({ label: 'Comprar rifle com 60 balas por 1500', onPress: () => pay(1500, () => { st.weapon = 'rifle'; st.ammo.rifle += 60; }, 'Você comprou um rifle e 60 balas e já o equipou.') });
        A.push({ label: 'Comprar escopeta com 20 cartuchos por 900', onPress: () => pay(900, () => { st.weapon = 'shotgun'; st.ammo.shotgun += 20; }, 'Você comprou uma escopeta e 20 cartuchos e já a equipou.') });
      } else if (key === 'vitrine') {
        A.push({ label: 'Comprar colete à prova de balas por 400', onPress: () => pay(400, () => { st.player.armor = 100; }, 'Você vestiu um colete novo. Colete em 100 por cento.') });
        A.push({ label: 'Comprar 30 balas extras por 250', hint: 'Para a arma que você está usando', onPress: () => pay(250, () => { if (st.weapon !== 'fists') st.ammo[st.weapon] += 30; }, st.weapon === 'fists' ? 'Você não tem arma equipada, então a munição não foi usada.' : 'Você comprou 30 balas extras.') });
      }
    } else if (t === 'store') {
      if (key === 'prateleiras') {
        A.push({ label: 'Comprar um lanche por 30', hint: 'Recupera 20 de vida', onPress: () => pay(30, () => { st.player.hp = Math.min(100, st.player.hp + 20); }, 'Você comeu um sanduíche. Vida recuperada.') });
        A.push({ label: 'Comprar uma água gelada por 10', onPress: () => pay(10, () => { st.player.hp = Math.min(100, st.player.hp + 5); }, 'Você bebeu uma água gelada.') });
        A.push({ label: 'Comprar mantimentos para a geladeira por 80', hint: 'Repõe ovos, frutas, sucos, leite, pizza, massa de pão, sanduíches e água', onPress: () => pay(80, () => { const f = st.home.fridge.stock; f.ovos += 6; f.maca += 3; f.banana += 3; f.suco += 2; f.leite += 2; f.pizza += 1; f.massa += 1; f.sanduiche += 2; f.agua += 2; }, 'Você comprou mantimentos. Eles serão guardados na geladeira da sua casa.') });
        A.push({ label: 'Comprar um refrigerante da máquina por 3 moedas', hint: 'Recupera 8 de vida', onPress: () => { if (st.coins >= 3) { st.coins -= 3; st.player.hp = Math.min(100, st.player.hp + 8); inform('Você põe 3 moedas na máquina e pega um refrigerante gelado. Moedas restantes: ' + st.coins + '.'); saveNow(false); } else inform('Você só tem ' + st.coins + ' moedas.'); } });
      } else if (key === 'caixa') {
        A.push({ label: 'Conversar com o atendente', onPress: () => inform('O atendente resmunga: hoje o movimento está fraco.') });
        A.push({ label: 'Pedir ao atendente para carregar o celular', hint: 'Carrega até pelo menos 60 por cento', onPress: () => { st.battery = Math.max(Math.floor(batteryNow()), 60); st.charging = null; inform('O atendente liga o seu celular num carregador atrás do balcão. Bateria agora em ' + Math.floor(st.battery) + ' por cento.'); } });
        A.push({ label: 'Assaltar o caixa', hint: 'Rende 300, mas deixa a polícia atrás de você', onPress: () => {
          const now = Date.now();
          if (now - st.robbedAt < 60000) { inform('O caixa está vazio. Espere um pouco para tentar de novo.'); return; }
          st.robbedAt = now; st.money += 300; setWanted(Math.max(st.wanted, 1));
          AudioEngine.vibrate([0, 80, 40, 80]);
          inform('Você ameaça o atendente, que entrega 300 do caixa. Você ficou procurado!');
          if (st.missionState && st.missionState.m.type === 'ROB_STORE') completeMission();
        } });
      }
    } else if (t === 'garage') {
      if (key === 'galpao') {
        A.push({ label: 'Descansar na maca e curar', hint: 'Grátis', onPress: () => { st.player.hp = 100; inform('Você descansa na maca e usa o kit de primeiros socorros. Vida cheia.'); } });
        A.push({ label: 'Usar esta garagem como ponto de renascimento', onPress: () => { st.spawnPoint = { x: sh.x, y: sh.y }; inform('A garagem agora é o seu ponto de renascimento.'); saveNow(false); } });
      } else if (key === 'oficina') {
        A.push({ label: 'Pintar o carro e limpar a ficha por 300', hint: 'Remove as estrelas de procurado', onPress: () => pay(300, () => setWanted(0), 'O mecânico pinta o carro e troca as placas. Suas estrelas foram removidas.') });
      }
    }
    return A;
  }
  function roomExtra(sh, key) {
    const st = g.current;
    const parts = [];
    if (sh.type === 'house' && !sh.bought) parts.push('Esta casa está à venda por ' + sh.price + '. Compre na sala para usar os móveis.');
    if (sh.type === 'house' && sh.bought && key === 'quarto') parts.push(wardrobeOpen ? 'O guarda-roupa está aberto. Dentro dele: ' + namesOf(st.wardrobe.filter(i => ITEM[i].slot !== 'under' && !isShoe(i))) + '. Na mochila: ' + namesOf(st.backpack) + '.' : 'O guarda-roupa está fechado.');
    if (sh.type === 'house' && sh.bought) { const hs = houseStatus(st.home, key); if (hs) parts.push(hs); }
    if (sh.type !== 'house') parts.push('Você tem ' + Math.floor(st.money) + ' de dinheiro.');
    return parts.join(' ');
  }

  // =========================================================
  // CELULAR: GUIA GPS, BANCO, CARRO POR APLICATIVO, CONVERSAS, RÁDIO, CONQUISTAS
  // =========================================================
  function relDir(t) {
    const p = g.current.player;
    const heading = p.inCar ? p.inCar.angle : p.angle;
    const d = angleDiff(heading, Math.atan2(t.y - p.y, t.x - p.x)), a = Math.abs(d);
    if (a < 0.45) return 'em frente';
    if (a > 2.45) return 'atrás de você';
    return (a < 1.2 ? 'um pouco ' : '') + 'à ' + (d > 0 ? 'direita' : 'esquerda');
  }
  function gpsTarget(k) {
    const s = g.current;
    const near = (f) => nearestOf(s.shops.filter(f));
    if (['garage', 'weapon', 'clothes', 'store', 'bank', 'busstop', 'church', 'firestation', 'hospital', 'pier', 'shipyard', 'veraneio', 'workshop', 'electronics', 'restaurant', 'bakery', 'school'].includes(k)) return near(x => x.type === k);
    if (k === 'house_sale') return near(x => x.type === 'house' && !x.bought);
    if (k === 'house_own') return near(x => x.type === 'house' && x.bought);
    if (k === 'mission') {
      const ms = s.missionState;
      if (s.taxiJob) return s.taxiJob.drop;
      if (!ms) return null;
      const m = ms.m;
      if (ms.zone) return ms.zone;
      if (m.type === 'ROB_STORE') return near(x => x.type === 'store');
      if (m.type === 'BUY_HOUSE') return near(x => x.type === 'house' && !x.bought);
      if (m.type === 'OWN_SHOTGUN') return near(x => x.type === 'weapon');
      if (m.type === 'BUY_CLOTHES') return near(x => x.type === 'clothes');
      if (m.type === 'ENTER_CAR') return nearestOf(s.cars.filter(c => !c.isPolice));
      if (m.type === 'TAXI_COUNT') return nearestOf(s.cars.filter(c => c.type === 'taxi'));
    }
    return null;
  }
  function startGps(k, label) {
    const s = g.current;
    if (!gpsTarget(k)) { inform('Não encontrei esse destino agora.'); return; }
    s.gps = { k, label }; s.gpsT = 0;
    setPhoneOpen(false);
    narrate('Guia ligado: ' + label + '. Vou avisar a direção a cada poucos segundos. Para desligar, abra o celular.');
  }
  function updateGps(dt) {
    const s = g.current;
    if (!s.gps) { s.gpsPos = null; return; }
    s.gpsT -= dt;
    if (s.gpsT > 0) return;
    s.gpsT = 5;
    const t = gpsTarget(s.gps.k);
    if (!t) { report('Guia: destino indisponível. Guia desligado.'); s.gps = null; s.gpsPos = null; return; }
    s.gpsPos = { x: t.x, y: t.y };
    const d = dist(s.player, t);
    if (d < Math.max((t.r || 0) + 34, 50)) { report('Guia: você chegou em ' + s.gps.label + '.'); AudioEngine.vibrate([0, 60, 40, 60]); s.gps = null; s.gpsPos = null; return; }
    const n = Math.round(d / CELL);
    report('Guia: ' + s.gps.label + ', ' + (n < 1 ? 'a menos de uma quadra' : 'a ' + n + (n === 1 ? ' quadra' : ' quadras')) + ', ' + relDir(t) + '');
  }
  function unlockAch(a) {
    const s = g.current;
    s.ach[a[0]] = true; s.money += 1000;
    AudioEngine.reward(); AudioEngine.vibrate([0, 60, 40, 60]);
    showBanner('Conquista: ' + a[1], a[2] + ' Bônus de 1000.'); notify('Conquista: ' + a[1]);
    say('Conquista desbloqueada: ' + a[1] + '. ' + a[2] + ' Bônus de 1000.');
  }
  function checkAch() {
    const s = g.current, st = s.stats;
    const cond = {
      primeiro_carro: !!s.player.inCar, dono: s.shops.filter(x => x.type === 'house' && x.bought).length >= 2, estilo: s.clothesBought >= 5,
      procurado: s.wanted >= 3, cacador: st.cops >= 5, rica: s.money + s.bank >= 500000, andarilha: st.walked >= 40 * CELL,
      piloto: st.driven >= 150 * CELL, missoes5: s.missionIndex >= 5, missoes15: s.missionIndex >= 15,
      colecionadora: st.pickups >= 5, conversadora: st.talks >= 5, banqueira: s.bankIn >= 100000,
    };
    for (const a of ACH) { if (!s.ach[a[0]] && cond[a[0]]) { unlockAch(a); break; } }
  }
  function batteryNow() {
    const st = g.current;
    if (st.charging) return Math.min(100, st.charging.b0 + (Date.now() - st.charging.since) / 3000);
    return st.battery;
  }
  function plugPhone() { const st = g.current; if (!st.charging) st.charging = { since: Date.now(), b0: st.battery }; }
  function unplugPhone() { const st = g.current; if (st.charging) { st.battery = batteryNow(); st.charging = null; } }
  const NEWS = [
    'Manchete: Prefeitura promete mais policiais nas ruas da cidade.', 'Manchete: Chuva forte pode voltar à noite, segundo a previsão.',
    'Manchete: Roubo de carros cai pela metade no último mês, diz a polícia.', 'Manchete: Nova loja de roupas inaugura no centro com descontos.',
    'Manchete: Rádio Neon lidera audiência entre os motoristas.', 'Manchete: Taxistas pedem mais corridas para o fim de semana.',
  ];
  function newsText() { return NEWS[Math.floor(Math.random() * NEWS.length)]; }
  function bankText() { const st = g.current; return 'Saldo na conta: ' + Math.floor(st.bank) + '. Dinheiro na carteira: ' + Math.floor(st.money) + '. ' + (st.pix.key ? 'Chave Pix: ' + st.pix.key + '.' : 'Nenhuma chave Pix cadastrada.'); }
  function mailText() {
    const st = g.current;
    return 'Caixa de entrada com 2 mensagens. Do banco: seu saldo é ' + Math.floor(st.bank) + '. De um amigo: "Quando você vier à cidade, passa aqui para um café." ' + (st.notifs.length ? 'Também há ' + st.notifs.length + ' notificações do celular.' : '');
  }
  function diaryLine() { const st = g.current; return 'Dia na cidade. Tenho ' + Math.floor(st.money) + ' na carteira e ' + Math.floor(st.bank) + ' no banco. ' + (st.rain ? 'Chovendo.' : 'Sem chuva.'); }
  function usePbank() {
    const st = g.current, gr = st.gear;
    const cur = Math.floor(batteryNow());
    if (cur >= 100) { inform('O celular já está com a bateria cheia.'); return; }
    if (gr.pbank <= 0) { inform('O carregador portátil está sem carga. Recarregue numa tomada da casa.'); return; }
    unplugPhone();
    const need = 100 - cur, give = Math.min(need, Math.floor(gr.pbank));
    st.battery = Math.min(100, cur + give); gr.pbank -= give; st.batBand = 4;
    inform('Você liga o cabo do carregador portátil ao celular. Ele carrega ' + give + ' por cento. Bateria do celular: ' + Math.floor(st.battery) + '. Restam ' + Math.floor(gr.pbank) + ' por cento no carregador portátil.');
  }
  function chargePbank() { g.current.gear.pbank = 100; inform('Você conecta o carregador portátil na tomada. A luz indicadora fica verde: carga em 100 por cento.'); }
  function toggleFone() {
    if (g.current.out.fone_ouvido && !g.current.gear.fone) { inform('O fone de ouvido não está no bolso. Pegue-o de onde você deixou.'); return; }
    const st = g.current;
    st.gear.fone = !st.gear.fone;
    if (st.gear.fone) inform('Você pega o fone de ouvido branco do bolso, liga o cabo ao celular e coloca nos ouvidos. O som ambiente fica mais abafado. A rádio do celular agora toca em qualquer lugar. Estação: ' + RADIO_NAMES[st.radio] + '.');
    else { inform('Você tira o fone de ouvido e guarda no bolso. O som ambiente volta.'); }
    st.radioKey = -1;
    if (!st.gear.fone && !st.player.inCar) { st.radioKey = 0; AudioEngine.setRadio(0); }
    else { st.radioKey = st.radio; AudioEngine.setRadio(st.radio); }
  }
  function nextRadio() {
    const st = g.current;
    st.radio = (st.radio + 1) % RADIO_NAMES.length;
    st.radioKey = st.radio; AudioEngine.setRadio(st.radio);
    inform('Estação: ' + RADIO_NAMES[st.radio] + '.');
  }
  function notify(t) { const st = g.current; AudioEngine.notify(); st.notifs.push(t); st.notifs = st.notifs.slice(-10); }
  function wardrobeList(A) {
    const st = g.current;
    equipActions(st.wardrobe.filter(i => !isShoe(i) && ITEM[i].slot !== 'under'), false, A);
    st.backpack.filter(i => !isShoe(i) && ITEM[i].slot !== 'under').forEach(id => A.push({ label: 'Guardar ' + ITEM[id].name + ' no guarda-roupa', hint: 'Tira da mochila e pendura no guarda-roupa', onPress: () => moveItem(id, true) }));
    ['robe', 'coat', 'hat', 'glasses', 'neck', 'watch', 'socks'].forEach(k => { if (st.outfit[k]) A.push({ label: 'Tirar ' + ITEM[st.outfit[k]].name + ' e guardar no guarda-roupa', onPress: () => { const id = st.outfit[k]; st.outfit[k] = null; st.wardrobe.push(id); inform('Você tirou ' + ITEM[id].name + ' e guardou no guarda-roupa. ' + outfitText(st.outfit)); saveNow(false); } }); });
    return A;
  }
  function wardrobeActions() {
    const st = g.current, A = [];
    if (!wardrobeOpen) { A.push({ label: 'Abrir o guarda-roupa', hint: 'Mostra só as roupas guardadas', onPress: openWardrobe }); return A; }
    wardrobeList(A);
    A.push({ label: 'Fechar o guarda-roupa', onPress: closeWardrobe });
    return A;
  }
  function outsideText() {
    const st = g.current, p = st.player;
    const cx = clamp(Math.floor(p.x / CELL), 0, GRID - 1), cy = clamp(Math.floor(p.y / CELL), 0, GRID - 1);
    const near = st.civilians.filter(c => dist(c, p) < 3 * CELL).length;
    return 'Pela janela você vê a rua. São ' + timeText(st.clock) + (st.rain ? ' e está chovendo, com gotas escorrendo no vidro' : ', sem chuva') + '. Do outro lado há ' + landmarkAt(cx, cy) + '. ' +
      (near ? 'Algumas pessoas passam pela calçada.' : 'A calçada está vazia.');
  }
  function sleepNow() {
    const st = g.current;
    st.player.hp = 100; st.rain = false; AudioEngine.setRain(false); st.home.dirty++;
    inform('Você dorme algumas horas e acorda descansado. Vida cheia. O jogo foi salvo. Agora é ' + dateText() + ', ' + hmText(realMinutes()) + '.');
    saveNow(false);
  }
  function homeCtx(sh, room) {
    const st = g.current;
    return {
      walkKids: (idxs) => { const st = g.current; st.home.kidsOut = idxs.slice(); st.kidTrail = []; goRoom('@out', true); }, shop: sh, handText: () => handText(st.home), goto: (to) => goRoom(to, true), ownerName: (x) => ['Dona Marta', 'Seu Alberto', 'Dona Rosa', 'Seu João', 'Dona Lúcia', 'Seu Carlos'][Math.floor(Math.abs(x.x * 7 + x.y * 3) / 10) % 6], knockOk: (x) => (Math.floor(Math.abs(x.x + x.y)) + new Date().getHours()) % 4 !== 0,
      makeKey: () => { const k = houseKey(sh.house); if (!g.current.keys.includes(k)) g.current.keys.push(k); }, hasKey: () => !!(sh.house && g.current.keys.includes(houseKey(sh.house))), enterHouse: () => { const hs = sh.house; setInterior(null); setTimeout(() => openDoor(hs), 50); },
      wanted: (n) => { if (g.current.wanted < n) setWanted(n); }, fire: () => startFire(true), busGo: () => busRide(sh),
      repairCars: () => { let n = 0; g.current.cars.forEach(c => { if (c.driver === 'parked' && CAR_TYPES[c.type]) { c.hp = CAR_TYPES[c.type].hp; n++; } }); return n; },
      spend: (cost, ok, msg) => pay(cost, ok, msg), payWith: (m, cost, ok, msg) => { st.payMethod = m; pay(cost, ok, msg); },
      h: st.home, s: st, room, inform, heal: (n) => { st.player.hp = Math.min(100, st.player.hp + n); },
      shoeList: (kind) => g.current.wardrobe.filter(id => isShoe(id) && shoeKind(id) === kind).map(id => ({ id, name: ITEM[id].name })), bagShoes: () => g.current.backpack.filter(isShoe).map(id => ({ id, name: ITEM[id].name, kind: shoeKind(id) })), wearingShoe: () => (g.current.outfit.shoes ? { id: g.current.outfit.shoes, name: ITEM[g.current.outfit.shoes].name, kind: shoeKind(g.current.outfit.shoes) } : null), wearShoe: (id, fromBag) => equipItem(id, fromBag), stowShoe: (id) => moveItem(id, true), shoeOff: () => { const st = g.current, id = st.outfit.shoes; if (!id) return; st.outfit.shoes = null; st.wardrobe.push(id); inform('Você tirou ' + ITEM[id].name + ' e guardou na sapateira, na prateleira certa.'); saveNow(false); },
      itemLabel: (id) => (ITEM[id] ? ITEM[id].name : id), takePile: (slot) => { const st = g.current; if (st.pile) delete st.pile[slot]; }, dressBlock, stripBlock, wardrobeUnder: () => g.current.wardrobe.filter(id => ITEM[id] && ITEM[id].slot === 'under' && forGender(ITEM[id], g.current.char.gender)), wearUnder: (id) => equipItem(id, false), underWorn: () => (g.current.outfit.under ? { id: g.current.outfit.under, name: ITEM[g.current.outfit.under].name } : null), gender: () => g.current.char.gender,
      partnerInBed, companyName, companyText, companyActions, pocketPut, outfitList, pileList, strip: stripSlot, dress: dressSlot, stripText, wardrobeActions, wardrobeOpen: () => wardrobeOpen, outfit: () => outfitText(st.outfit), outside: outsideText,
      charging: () => !!st.charging, battery: () => Math.floor(batteryNow()), plug: plugPhone, unplug: unplugPhone, sleep: sleepNow,
      fone: () => st.gear.fone, pbank: () => Math.floor(st.gear.pbank), chargePbank, clock: clockText, news: newsText, bankText, mailText, diaryLine,
      loveNight, loveDinner, loveStatus: () => loveStatus(st.love), radioName: () => RADIO_NAMES[st.radio], nextRadio, pixLog: pixStatement,
    };
  }
  function clockText() { return hmText(realMinutes()) + ', ' + dateText(); }
  function phoneDescription(screen) {
    const st = g.current;
    const bat = Math.floor(batteryNow());
    if (screen === 'home') return 'Barra de cima: hora ' + clockText() + ', bateria em ' + bat + ' por cento' + (st.charging ? ', carregando' : '') + ', sinal de rede cheio' + (st.notifs.length ? ', ' + st.notifs.length + ' notificações' : '') + '. Na tela há uma grade de ícones redondos em três linhas: Mapa, Banco e Pix; Carros, Pessoas e Rádio; Conquistas, Estatísticas e Relógio. Embaixo ficam o botão de notificações e o botão de bloquear a tela. Na lateral há uma entrada de cabo. O carregador portátil fica na mochila e o fone de ouvido, no bolso.';
    if (screen === 'mapa') return 'Aplicativo de mapa com guia por voz. Toque num destino para ligar o guia, que avisa direção e distância. ' + (st.gps ? 'Guia ligado para ' + st.gps.label + '.' : 'O guia está desligado.');
    if (screen === 'banco') return 'Aplicativo do banco. Saldo na conta: ' + Math.floor(st.bank) + '. Dinheiro na carteira: ' + Math.floor(st.money) + '. O dinheiro do banco não se perde se você for derrubada. Aqui você deposita, saca, vê e paga a fatura do cartão de crédito e faz Pix. Fatura atual: ' + Math.floor(st.credit.used) + '.';
    if (screen === 'pix') return 'Aplicativo Pix, em roxo e branco. ' + (st.pix.key ? 'Sua chave é ' + st.pix.key + '.' : 'Você ainda não tem chave cadastrada.') + ' Saldo: ' + Math.floor(st.bank) + '.';
    if (screen === 'carros') return 'Aplicativo de carros. Escolha um modelo e ele chega perto de você. Forma de pagamento atual: ' + PAY_NAMES[st.payMethod] + '.';
    if (screen === 'pessoas') return 'Conversa com pedestres, sem usar o celular. Aqui você pergunta ao pedestre mais próximo onde ficam as lojas, que horas são e onde você está. Ao passar por um pedestre, você para sozinho perto dele.';
    if (screen === 'encontros') return 'Aplicativo Encontros, para conhecer alguém, conversar, presentear e sair juntos. ' + loveStatus(st.love);
    if (screen === 'radio') return 'Aplicativo de rádio do carro. Estação atual: ' + RADIO_NAMES[st.radio] + '. A música toca dentro de um carro ou quando você usa o fone de ouvido.';
    if (screen === 'conquistas') return 'Lista de conquistas: ' + ACH.filter(a => st.ach[a[0]]).length + ' de ' + ACH.length + ' conquistadas.';
    if (screen === 'stats') return statsText();
    if (screen === 'relogio') return 'Relógio digital. Agora são ' + clockText() + ', ' + dayPhase(realMinutes()) + '. Tempo: ' + (st.rain ? 'chovendo' : 'sem chuva') + '. Bateria: ' + bat + ' por cento.';
    if (screen === 'notif') return st.notifs.length ? 'Você tem ' + st.notifs.length + ' notificações.' : 'Nenhuma notificação.';
    return '';
  }
  const PHONE_TITLES = { home: 'Tela inicial', mapa: 'Mapa', banco: 'Banco', pix: 'Pix', carros: 'Carros', pessoas: 'Pessoas', encontros: 'Encontros', radio: 'Rádio', conquistas: 'Conquistas', stats: 'Estatísticas', relogio: 'Relógio', notif: 'Notificações' };
  function goPhone(screen) {
    setPhoneScreen(screen); setIMsg('');
    narrate(PHONE_TITLES[screen] + '. ' + phoneDescription(screen));
  }
  function openPhone() {
    const st = g.current;
    setMenuOpen(false);
    if (batteryNow() <= 0) {
      narrate('Você tira o celular do bolso e aperta o botão lateral, mas a tela continua preta. A bateria acabou. Carregue na tomada ou no carregador da sua casa, ou peça ao atendente de uma loja.');
      return;
    }
    st.battery = batteryNow();
    if (st.charging) st.charging.b0 = st.battery, st.charging.since = Date.now();
    setIMsg(''); setPhoneScreen('home'); setPhoneOpen(true);
    narrate('Você pega o celular do bolso. É um aparelho preto, retangular, com tela de vidro de seis polegadas, capinha azul-escura e um botão de ligar na lateral. Você desbloqueia com o polegar. Tela inicial. ' + phoneDescription('home'));
  }
  function openPeople() {
    setMenuOpen(false); setIMsg(''); setPeopleOpen(true);
    narrate('Conversa com pedestres. ' + phoneDescription('pessoas'));
  }
  function finishChar() {
    const st = g.current, d = draft;
    if (!d.gender) { try { AccessibilityInfo.announceForAccessibility('Escolha primeiro se o personagem é um homem ou uma mulher.'); } catch (e) {} return; }
    st.char = { gender: d.gender, skin: d.skin, hair: d.hair, hairLen: d.hairLen };
    if (!d.keep) st.outfit = Object.assign({}, DEFAULT_OUTFIT, START_OUTFITS[d.gender][d.outfit].outfit);
    { const gk = (id) => !ITEM[id] || forGender(ITEM[id], d.gender);
      Object.keys(st.outfit).forEach(k => { if (st.outfit[k] && !gk(st.outfit[k])) st.outfit[k] = null; });
      st.wardrobe = st.wardrobe.filter(gk); st.backpack = st.backpack.filter(gk); fixUnder(st.outfit, d.gender); }
    if (st.home) {
      st.home.ws = 0;
      const old = st.home.kids || [];
      st.home.kids = draft.kidsOn ? (draft.kids || []).slice(0, 6).map((k, i) => Object.assign({}, k, { sleep: old[i] && old[i].name === k.name ? old[i].sleep : undefined })) : [];
    }
    seedWardrobe(st);
    setCharOpen(false);
    refresh(); saveNow(false);
    narrate(genderize('Seja bem-vindo ao Cidade Livre! ', d.gender) + 'Personagem salvo. ' + charText(st.char) + ' ' + outfitText(st.outfit) + ' Bom jogo!');
  }
  function closePeople() { setPeopleOpen(false); setIMsg(''); narrate('Você voltou para a rua.'); }
  function closePhone() { setPhoneOpen(false); narrate('Você bloqueou a tela e guardou o celular no bolso.'); }
  function deposit(amount) {
    const s = g.current;
    const a = amount === 'all' ? Math.floor(s.money) : Math.min(amount, Math.floor(s.money));
    if (a <= 0) { inform('Você não tem dinheiro na carteira para depositar.'); return; }
    s.money -= a; s.bank += a; s.bankIn += a;
    inform('Você depositou ' + a + '. Banco: ' + Math.floor(s.bank) + '. Carteira: ' + Math.floor(s.money) + '.'); saveNow(false);
  }
  function withdraw(amount) {
    const s = g.current;
    const a = amount === 'all' ? Math.floor(s.bank) : Math.min(amount, Math.floor(s.bank));
    if (a <= 0) { inform('Você não tem dinheiro no banco para sacar.'); return; }
    s.bank -= a; s.money += a;
    inform('Você sacou ' + a + '. Banco: ' + Math.floor(s.bank) + '. Carteira: ' + Math.floor(s.money) + '.'); saveNow(false);
  }
  function callCar(type, cost) {
    const s = g.current, p = s.player;
    if (p.inCar) { inform('Saia do carro antes de chamar outro.'); return; }
    if (!canPay(cost)) { inform(noFunds(cost)); return; }
    const ct = CAR_TYPES[type];
    let pos = null;
    for (const [dx, dy] of [[70, 0], [-70, 0], [0, 70], [0, -70], [100, 0], [-100, 0], [0, 100], [0, -100]]) {
      const x = clamp(p.x + dx, 30, WORLD_SIZE - 30), y = clamp(p.y + dy, 30, WORLD_SIZE - 30);
      if (!collideBuildings(s.buildings, x, y, ct.w, ct.h)) { pos = { x, y, dx, dy }; break; }
    }
    if (!pos) { inform('Não há espaço livre aqui. Vá para uma rua e tente de novo.'); return; }
    const how = takePay(cost);
    const car = makeCar(type, pos.x, pos.y, 0, false);
    car.driver = 'parked';
    s.cars.push(car);
    AudioEngine.horn();
    setPhoneOpen(false);
    narrate('Seu ' + CAR_NAMES[type] + ' chegou, bem perto, ' + compass(pos.dx, pos.dy) + '. ' + how + ' Toque em Entrar no carro para dirigir.');
    saveNow(false);
  }
  function loveAct(kind) {
    const s = g.current, l = s.love, p = l.who && PARTNERS[l.who];
    if (kind === 'f' || kind === 'm') {
      if (l.who && l.who !== kind) { inform('Você já está com ' + PARTNERS[l.who].name + '. Termine antes de conhecer outra pessoa.'); return; }
      if (l.who === kind) { inform(loveStatus(l)); return; }
      l.who = kind; l.aff = 10; l.rel = 0;
      inform('Você combina uma conversa com ' + PARTNERS[kind].name + '. ' + PARTNERS[kind].desc + ' Vocês trocam números. Carinho: 10.'); saveNow(false); return;
    }
    if (!p) { inform('Escolha alguém para conhecer primeiro.'); return; }
    if (kind === 'msg') {
      l.msgs++; addAff(l, 3);
      inform('Você manda uma mensagem divertida e ' + p.name + ' responde com risadas e um coração. Carinho: ' + Math.floor(l.aff) + '.');
    } else if (kind === 'gift') {
      const c = 150;
      if (!canPay(c)) { inform(noFunds(c)); return; }
      const r = takePay(c); l.gifts++; addAff(l, 8);
      inform('Você envia um buquê e uma caixa de chocolates para ' + p.name + '. ' + p.name + ' adora. ' + r + ' Carinho: ' + Math.floor(l.aff) + '.');
    } else if (kind === 'date') {
      const c = 300;
      if (!canPay(c)) { inform(noFunds(c)); return; }
      const r = takePay(c); l.dates++; addAff(l, 12); s.player.hp = Math.min(100, s.player.hp + 10);
      inform('Vocês passeiam pela praça, tomam sorvete e conversam até o pôr do sol. ' + p.name + ' segura a sua mão. ' + r + ' Carinho: ' + Math.floor(l.aff) + '.');
    } else if (kind === 'ask') {
      if (l.rel) { inform('Vocês já estão namorando.'); return; }
      if (l.aff < 50) { inform('Ainda é cedo. O carinho precisa estar em 50 e está em ' + Math.floor(l.aff) + '.'); return; }
      l.rel = 1; addAff(l, 10); AudioEngine.kiss();
      inform('Você pede ' + p.name + ' em namoro. ' + p.name + ' sorri, diz sim e abraça você forte. Vocês estão namorando! Carinho: ' + Math.floor(l.aff) + '.');
    } else if (kind === 'end') {
      inform('Você termina com ' + p.name + ' de forma tranquila e respeitosa. Vocês seguem caminhos diferentes.');
      Object.assign(l, makeLove());
    }
    saveNow(false);
  }
  function endVisit(msg) {
    const l = g.current.love; l.visit = false; l.hand = false; l.sofa = false; l.bed = false; l.want = null;
    return msg;
  }
  function bedHolder(room) { const h = g.current.home; return room === 'quarto' ? h : (h.beds && h.beds[room]) || null; }
  function partnerInBed() { const l = g.current.love; return l && l.visit && l.bed && l.who ? PARTNERS[l.who].name : null; }
  function companyName() { const l = g.current.love; return l.who ? PARTNERS[l.who].name : ''; }
  function companyText(room) {
    const l = g.current.love; if (!l.who || !l.visit) return '';
    const p = PARTNERS[l.who];
    return p.name + ' está com você em casa. ' + p.desc + (l.hand ? ' Vocês estão de mãos dadas.' : '') + (l.sofa ? ' Estão sentados juntos no sofá.' : '') + (l.bed ? ' Estão deitados juntos na cama, abraçados.' : '') + ' Carinho: ' + Math.floor(l.aff) + ' de 100.';
  }
  function companyActions(room) {
    const s = g.current, l = s.love, p = l.who && PARTNERS[l.who];
    if (!p || !l.visit) return [];
    const A = [];
    const T = ['Vocês falam sobre o dia, sobre os planos para o fim de semana e riem de lembranças.', 'Vocês trocam histórias de infância e ' + p.name + ' conta uma piada que faz você rir alto.', 'Vocês conversam sobre sonhos e lugares que querem conhecer juntos.', p.name + ' pergunta como foi o seu dia e ouve com atenção.'];
    A.push({ label: 'Conversar com ' + p.name, onPress: () => { addAff(l, 3); l.msgs++; inform(T[l.msgs % T.length] + ' Carinho: ' + Math.floor(l.aff) + '.'); saveNow(false); } });
    A.push(l.hand
      ? { label: 'Soltar a mão de ' + p.name, onPress: () => { l.hand = false; inform('Você solta a mão de ' + p.name + ' com delicadeza.'); } }
      : { label: 'Dar a mão a ' + p.name, onPress: () => { l.hand = true; addAff(l, 2); inform('Você segura a mão de ' + p.name + '. Os dedos se entrelaçam e ' + p.pron + ' sorri. Carinho: ' + Math.floor(l.aff) + '.'); saveNow(false); } });
    A.push({ label: 'Abraçar ' + p.name, onPress: () => { addAff(l, 2); AudioEngine.kiss(); inform('Você abraça ' + p.name + ' com carinho. ' + p.name + ' encosta a cabeça no seu ombro. Carinho: ' + Math.floor(l.aff) + '.'); saveNow(false); } });
    const h = s.home;
    A.push({ label: 'Perguntar o que ' + p.name + ' quer comer ou beber', onPress: () => {
      const W = [['suco', 'um copo de suco de laranja gelado'], ['agua', 'um copo de água'], ['cafe', 'uma caneca de café quentinho'], ['sanduiche', 'um sanduíche'], ['pizza_pronta', 'um pedaço de pizza'], ['bolo_pronto', 'uma fatia de bolo'], ['leite', 'um copo de leite']];
      const pick = W[Math.floor(Math.random() * W.length)];
      l.want = pick[0];
      inform('Você pergunta: o que você quer comer ou beber? ' + p.name + ' pensa um pouco e responde: eu queria ' + pick[1] + ', se não for dar trabalho. Prepare e sirva, segurando o que for servir.');
    } });
    const wantMatch = (id) => { const b = String(id).replace(/_q$/, ''); const w = l.want; if (!w) return false; if (w === 'cafe') return b === 'cafe' || b === 'cafe_doce'; if (w === 'sanduiche') return /^(sanduiche|sand_)/.test(b); if (w === 'pizza_pronta') return b === 'pizza_pronta' || b === 'pizza_fatias'; return b === w; };
    Array.from(new Set(holdingIds(h))).filter(FOODS_OK).forEach(id => A.push({ label: 'Servir ' + itemName(id) + ' a ' + p.name, hint: 'Ela come ou bebe o que você servir', onPress: () => {
      if (!removeItem(h, id)) return;
      const f = FOODS_T[id], drink = !!f.drink;
      const way = drink ? 'bebe devagar' : (eatWays(id).includes('mao') ? 'come com as mãos' : eatWays(id).includes('garfo') ? 'come com o garfo e a faca' : 'come com a colher');
      const ok = wantMatch(id);
      addAff(l, ok ? 6 : 3); if (ok) l.want = null;
      const left = f.leaves;
      if (left) giveItem(h, left);
      inform('Você serve ' + itemName(id) + ' a ' + p.name + '. ' + p.name + ' agradece, ' + way + ' e ' + (ok ? 'diz que era exatamente o que queria.' : l.want ? 'diz que está ótimo, mas ainda estava com vontade de outra coisa.' : 'elogia o sabor.') + (left ? ' Você recolhe ' + itemName(left) + '.' : '') + ' Carinho: ' + Math.floor(l.aff) + '.');
      saveNow(false);
    } }));
    if (room === 'sala') {
      if (!l.sofa) A.push({ label: 'Sentar no sofá com ' + p.name, onPress: () => { l.sofa = true; inform('Vocês se sentam lado a lado no sofá grande. As almofadas afundam um pouco. ' + p.name + ' se acomoda perto de você.'); } });
      else {
        A.push({ label: 'Conversar no sofá com ' + p.name, onPress: () => { addAff(l, 4); inform('Vocês conversam baixinho, de pernas cruzadas no sofá, com uma almofada no colo. Carinho: ' + Math.floor(l.aff) + '.'); saveNow(false); } });
        A.push({ label: 'Assistir TV com ' + p.name + ' no sofá', onPress: () => { addAff(l, 3); inform('Vocês escolhem um filme leve e assistem juntos, rindo das mesmas cenas. Carinho: ' + Math.floor(l.aff) + '.'); saveNow(false); } });
        A.push({ label: 'Levantar do sofá com ' + p.name, onPress: () => { l.sofa = false; inform('Vocês se levantam do sofá.'); } });
      }
    }
    if (room === 'quarto' || room === 'suite' || room === 'hospedes') {
      if (!l.bed) A.push({ label: 'Deitar na cama com ' + p.name, onPress: () => {
        if (!l.rel || l.aff < 40) { inform(p.name + ' sorri sem jeito e diz que prefere esperar um pouco mais. Você respeita. É preciso estar namorando e com carinho 40. Carinho agora: ' + Math.floor(l.aff) + '.'); return; }
        l.bed = true; { const bh = bedHolder(room); if (bh) bh.lying = true; }
        inform('Vocês se deitam juntos na cama, de lado, abraçados. ' + p.name + ' apoia a cabeça no seu peito e vocês conversam em voz baixa.');
      } });
      else {
        { const bh = bedHolder(room); if (bh) A.push(bh.covered
          ? { label: 'Tirar a coberta de cima de vocês dois', onPress: () => { bh.covered = false; inform('Você afasta a coberta de cima de vocês dois. ' + p.name + ' faz uma careta e ri.'); } }
          : { label: 'Pegar a coberta e cobrir vocês dois', onPress: () => { bh.covered = true; addAff(l, 1); inform('Você puxa a coberta dos pés da cama e cobre você e ' + p.name + ' até os ombros. ' + p.name + ' sorri e se aconchega.'); saveNow(false); } }); }
        A.push({ label: 'Conversar deitados com ' + p.name, onPress: () => { addAff(l, 3); inform('Deitados, vocês conversam sobre o futuro e trocam carinhos. Carinho: ' + Math.floor(l.aff) + '.'); saveNow(false); } });
        A.push({ label: 'Tentar um momento mais íntimo com ' + p.name, hint: 'Depende do carinho e do consentimento. A cena escurece', onPress: () => {
          const bad = canNight(l, dateText());
          if (bad) { inform(p.name + ' beija a sua testa, sorri e diz que prefere esperar. Você respeita e continua abraçado. ' + bad); return; }
          l.nightDay = dateText(); l.nights++; addAff(l, 5); s.player.hp = 100; s.home.dirty++; AudioEngine.chime();
          inform(p.name + ' aceita, com um sorriso. Vocês se beijam, a luz diminui e a cena escurece. ' + 'De manhã, vocês tomam café juntos e ' + p.name + ' se despede com um beijo e volta para a própria casa. Você acorda descansado, com vida cheia.');
          { const bh = bedHolder(room); if (bh) { bh.lying = false; bh.covered = false; } }
          endVisit(); saveNow(false);
        } });
        A.push({ label: 'Levantar da cama com ' + p.name, onPress: () => { l.bed = false; const bh = bedHolder(room); if (bh) { bh.lying = false; bh.covered = false; } inform('Vocês se levantam da cama.'); } });
      }
    }
    A.push({ label: 'Levar ' + p.name + ' até a porta e se despedir', onPress: () => { endVisit(); AudioEngine.kiss(); inform('Você leva ' + p.name + ' até a porta, vocês se abraçam e ' + p.name + ' volta para a própria casa. Ela não mora aqui.'); saveNow(false); } });
    return A;
  }
  function holdHand() {
    const l = g.current.love, p = l.who && PARTNERS[l.who];
    if (!p) { inform('Conheça alguém primeiro.'); return; }
    if (l.aff < 15) { inform(p.name + ' sorri, mas ainda está tímida. É preciso carinho 15 para dar a mão. Agora: ' + Math.floor(l.aff) + '.'); return; }
    l.hand = !l.hand; if (l.hand) addAff(l, 2);
    inform(l.hand ? 'Você segura a mão de ' + p.name + '. Vocês andam lado a lado. Carinho: ' + Math.floor(l.aff) + '.' : 'Você solta a mão de ' + p.name + '.'); saveNow(false);
  }
  function leadHome() {
    const s = g.current, l = s.love, p = l.who && PARTNERS[l.who];
    if (!p) { inform('Conheça alguém primeiro.'); return; }
    if (l.visit) { inform(p.name + ' já está na sua casa. Entre nela para ficar com ' + p.pron + '.'); return; }
    if (l.aff < 25) { inform('Ainda é cedo para levar ' + p.name + ' à sua casa. É preciso carinho 25 e está em ' + Math.floor(l.aff) + '.'); return; }
    if (!l.hand) { inform('Dê a mão a ' + p.name + ' antes, para guiar ' + p.pron + ' até a sua casa.'); return; }
    const hs = s.shops.find(x => x.type === 'house' && (x.bought || x.starter));
    if (!hs || dist(s.player, hs) > 450) { inform('Vocês estão de mãos dadas. Caminhe com ' + p.name + ' até a frente da sua casa e peça de novo.'); return; }
    l.visit = true; addAff(l, 3);
    inform('Vocês chegam de mãos dadas à porta da sua casa. ' + p.name + ' espera ao seu lado. Toque em Entrar para abrir a porta. Dentro, você poderá sentar no sofá, conversar e muito mais. ' + p.name + ' vai embora para a própria casa no fim da visita.'); saveNow(false);
  }
  function loveNight() {
    const s = g.current, l = s.love, today = dateText();
    const bad = canNight(l, today);
    if (bad) { inform(bad); return; }
    l.nightDay = today; l.nights++; addAff(l, 5);
    s.player.hp = 100; s.home.dirty++; AudioEngine.chime();
    inform(nightText(l)); saveNow(false);
  }
  function loveDinner() {
    const s = g.current, l = s.love;
    if (!l.who) { inform('Você precisa conhecer alguém para convidar para jantar. Use o aplicativo Encontros no celular.'); return; }
    if (l.aff < 30) { inform('O carinho ainda é pouco para um jantar em casa. É preciso 30 e está em ' + Math.floor(l.aff) + '.'); return; }
    addAff(l, 6); s.player.hp = Math.min(100, s.player.hp + 15); saveNow(false);
    inform(PARTNERS[l.who].name + ' chega para jantar. Vocês comem na mesa posta, conversam e brindam com suco. Depois ' + PARTNERS[l.who].name + ' vai embora para a própria casa. Carinho: ' + Math.floor(l.aff) + '.');
  }
  function askCivilian(topic) {
    const s = g.current;
    const c = nearestOf(s.civilians.filter(x => !x.dead));
    if (!c || dist(c, s.player) > 120) { inform('Não há ninguém perto. Chegue perto de um pedestre: você para sozinho quando passa por um.'); return; }
    const near = (type, txt) => { const t = nearestOf(s.shops.filter(x => x.type === type)); return t ? describeTarget(txt, t) : 'Não conheço nenhum por aqui.'; };
    const who = c.name + ' diz: ';
    let ans;
    if (topic === 'roupas') ans = near('clothes', 'A loja de roupas fica');
    else if (topic === 'armas') ans = near('weapon', 'A loja de armas fica');
    else if (topic === 'conveniencia') ans = near('store', 'A conveniência mais próxima fica');
    else if (topic === 'garagem') ans = near('garage', 'A garagem fica');
    else if (topic === 'hora') ans = 'Hoje é ' + dateText() + '. Agora são ' + timeText(realMinutes()) + '.';
    else ans = 'Você está aqui: ' + locationText(true);
    c.told = Date.now(); c.pauseUntil = Date.now() + 20000; s.stats.talks++;
    inform(who + ans);
  }
  function talkToCivilian() {
    const s = g.current;
    const c = nearestOf(s.civilians.filter(x => !x.dead));
    if (!c || dist(c, s.player) > 100) { inform('Não há ninguém perto para conversar. Chegue mais perto de um pedestre.'); return; }
    const who = /^uma/.test(c.desc) ? 'Ela' : 'Ele';
    const lines = [];
    const sh = (type, txt) => { const t = nearestOf(s.shops.filter(x => x.type === type)); if (t) lines.push(describeTarget(txt, t)); };
    sh('clothes', 'Tem uma loja de roupas boa'); sh('weapon', 'A loja de armas fica'); sh('store', 'A conveniência mais próxima fica'); sh('garage', 'A garagem aqui da cidade fica'); sh('bank', 'O banco fica'); sh('busstop', 'O ponto de ônibus mais perto fica'); sh('church', 'A igreja fica'); sh('hospital', 'O hospital fica');
    lines.push(s.rain ? 'Que chuva chata, hein?' : 'O tempo está bom hoje.');
    lines.push('Hoje é ' + dateText() + '. Agora são ' + timeText(realMinutes()) + '.');
    lines.push(s.wanted > 0 ? 'Cuidado, a polícia está na sua cola!' : 'A cidade está tranquila, por enquanto.');
    if (s.pickups.length) lines.push(describeTarget('Vi uma coisa brilhando no chão', s.pickups[0]));
    lines.push('Dizem que a Orla é a parte mais bonita da cidade.', 'Um táxi sempre ajuda quando se está com pressa.');
    c.told = Date.now(); s.stats.talks++;
    inform('Você conversa com ' + c.desc + '. ' + who + ' se chama ' + c.name + ' e diz: ' + lines[Math.floor(Math.random() * lines.length)]);
  }
  function cycleRadio() {
    const s = g.current;
    s.radio = (s.radio + 1) % RADIO_NAMES.length;
    inform(RADIO_NAMES[s.radio] + (s.radio && !s.player.inCar && !s.gear.fone ? '. Ela toca quando você estiver dentro de um carro ou usando o fone de ouvido.' : '.'));
    saveNow(false);
  }
  function statsText() {
    const s = g.current, st = s.stats;
    return 'Tempo de jogo: ' + Math.floor(st.seconds / 60) + ' minutos. A pé: ' + Math.floor(st.walked / CELL) + ' quadras. Dirigindo: ' + Math.floor(st.driven / CELL) +
      ' quadras. Policiais derrotados: ' + st.cops + '. Itens pegos: ' + st.pickups + '. Conversas: ' + st.talks + '. Vezes derrubada: ' + st.deaths + '. Missões concluídas: ' + s.missionIndex + ' de ' + MISSIONS.length + '.';
  }

  // =========================================================
  // CARTEIRA, DOCUMENTO, CARTÕES, MOEDAS, CHAVES E PIX
  // =========================================================
  const PAY_NAMES = { dinheiro: 'dinheiro em notas', debito: 'cartão de débito', credito: 'cartão de crédito', pix: 'Pix' };
  function houseTheme(sh) {
    const hs = g.current.shops.filter(x => x.type === 'house');
    const i = Math.max(0, hs.indexOf(sh));
    return HOUSE_THEMES[i % HOUSE_THEMES.length];
  }
  function themedDesc(desc, sh) {
    const th = houseTheme(sh);
    // só as PAREDES têm a cor da casa; móveis, cortinas, lençóis e objetos mantêm as próprias cores
    const d = desc
      .replace(/paredes (cor de vinho|beges|cor de creme|amarelas|cinza-claras|verde-musgo)/g, 'paredes ' + th.fp)
      .replace(/paredes de azulejo branco/g, 'paredes de azulejo ' + th.m);
    return d + ' Esta é a ' + th.nome + ': as paredes são ' + th.fp + '. Os móveis e objetos têm as suas próprias cores.';
  }
  function refreshHouseLabels() { g.current.shops.forEach(x => { if (x.type === 'house' && x.bought) x.label = 'Sua ' + houseTheme(x).nome; }); }
  function houseKey(sh) { return Math.round(sh.x) + '_' + Math.round(sh.y); }
  function houseName(sh) {
    const cx = clamp(Math.floor(sh.x / CELL), 0, GRID - 1), cy = clamp(Math.floor(sh.y / CELL), 0, GRID - 1);
    const own = sh.bought ? houseTheme(sh).nome + ', ' : '';
    return own + 'casa na ' + DISTRICT_NAMES[districtAt(cx, cy)] + ', perto da ' + streetV(cx) + ' com a ' + streetH(cy);
  }
  function canPay(cost) {
    const s = g.current, m = s.payMethod;
    if (m === 'debito' || m === 'pix') return s.bank >= cost;
    if (m === 'credito') return s.credit.used + cost <= s.credit.limit;
    return s.money >= cost;
  }
  function takePay(cost) {
    const s = g.current, m = s.payMethod;
    if (m === 'debito') { AudioEngine.payCard(); s.bank -= cost; return 'Pago no cartão de débito. Saldo do banco: ' + Math.floor(s.bank) + '.'; }
    if (m === 'pix') { AudioEngine.money(); s.bank -= cost; s.pix.log.push('Pago por Pix: ' + cost); s.pix.log = s.pix.log.slice(-20); return 'Pago por Pix. Saldo do banco: ' + Math.floor(s.bank) + '.'; }
    if (m === 'credito') { AudioEngine.payCard(); s.credit.used += cost; return 'Pago no cartão de crédito. Fatura: ' + Math.floor(s.credit.used) + ' de ' + s.credit.limit + '.'; }
    AudioEngine.payCash(); s.money -= cost; return 'Pago em dinheiro. Na carteira: ' + Math.floor(s.money) + '.';
  }
  function noFunds(cost) {
    const s = g.current, m = s.payMethod;
    if (m === 'debito' || m === 'pix') return 'Saldo do banco insuficiente. Custa ' + cost + ' e o saldo é ' + Math.floor(s.bank) + '. Deposite dinheiro no celular ou troque a forma de pagamento na carteira.';
    if (m === 'credito') return 'Limite do cartão de crédito insuficiente. Custa ' + cost + ' e restam ' + Math.floor(s.credit.limit - s.credit.used) + ' de limite.';
    return 'Dinheiro insuficiente na carteira. Custa ' + cost + ' e você tem ' + Math.floor(s.money) + '. Saque no celular ou troque a forma de pagamento.';
  }
  function keysText() {
    const s = g.current;
    if (!s.keys.length) return 'O chaveiro está vazio.';
    return 'Chaveiro com ' + s.keys.length + (s.keys.length === 1 ? ' chave' : ' chaves') + ': ' + s.keys.map(k => { const sh = s.shops.find(x => houseKey(x) === k); return 'chave da ' + (sh ? houseName(sh) : 'casa'); }).join('; ') + '.';
  }
  function walletContents() {
    const s = g.current;
    return 'Dentro dela: ' + Math.floor(s.money) + ' em notas, ' + s.coins + ' moedas, o documento de identidade, o cartão de débito final 4821 e o cartão de crédito final 7305, com limite de ' + s.credit.limit + ' e fatura de ' + Math.floor(s.credit.used) + '. Forma de pagamento atual: ' + PAY_NAMES[s.payMethod] + '.';
  }
  function withYou(id) { const st = g.current; if (!st.out[id]) return true; if (holdingIds(st.home).includes(id)) return true; const b = st.home.bag && st.home.bag.items; return !!b && Object.keys(b).some(k => b[k].includes(id)); }
  function pocketTake(id) {
    const st = g.current; if (st.out[id]) return;
    if (id === 'fone_ouvido' && st.gear.fone) { inform('O fone está nos seus ouvidos. Tire-o primeiro.'); return; }
    st.out[id] = true; if (id === 'carteira') st.wallet = 'away';
    giveItem(st.home, id);
    inform('Você tira ' + itemName(id) + ' do bolso e segura na mão. Agora pode colocar em qualquer lugar: na mesa, no chão, na mochila, no cabide ou no bolso de outra roupa.');
    saveNow(false);
  }
  function pocketPut(id) {
    const st = g.current; if (!st.out[id]) return;
    if (!removeItem(st.home, id)) { inform('Você não está segurando ' + itemName(id) + '.'); return; }
    st.out[id] = false; if (id === 'carteira') st.wallet = 'pocket';
    inform('Você guarda ' + itemName(id) + ' no bolso.');
    saveNow(false);
  }
  function openPocket() {
    const s = g.current;
    setMenuOpen(false); setIMsg(''); if (s.wallet !== 'away') s.wallet = 'pocket'; setPocketOpen(true);
    narrate('Você mexe no bolso. ' + pocketContentsText() + ' ' + (g.current.out.chaveiro ? '' : keysText()));
  }
  function pocketContentsText() { const o = g.current.out; const inP = [!o.carteira && 'uma carteira de couro marrom', !o.chaveiro && 'um chaveiro', !o.fone_ouvido && !g.current.gear.fone && 'um fone de ouvido branco'].filter(Boolean); const outP = POCKET_IDS.filter(k => o[k]).map(itemName); return (inP.length ? 'Há ' + inP.join(', ') + '.' : 'O bolso está vazio.') + (outP.length ? ' Fora do bolso: ' + outP.join(', ') + '.' : ''); }
  function closePocket() { if (g.current.wallet !== 'away') g.current.wallet = 'pocket'; setPocketOpen(false); narrate('Você guardou tudo no bolso.'); }
  function walletTake() { g.current.wallet = 'hand'; inform('Você tirou a carteira de couro do bolso. Ela está fechada na sua mão.'); }
  function walletOpenIt() { g.current.wallet = 'open'; inform('Você abriu a carteira. ' + walletContents()); }
  function walletCloseIt() { g.current.wallet = 'hand'; inform('Você fechou a carteira. Ela continua na sua mão.'); }
  function walletStash() { g.current.wallet = 'pocket'; inform('Você guardou a carteira no bolso.'); }
  function readId() {
    const s = g.current;
    const n = s.idNumber;
    const name = userRef.current ? userRef.current.name : 'Jogador sem conta';
    inform('Documento de identidade. Nome: ' + name + '. Registro geral número ' + n.slice(0, 2) + '.' + n.slice(2, 5) + '.' + n.slice(5) + '. Naturalidade: Cidade Livre. Na foto, um homem de cabelo curto, olhando de frente.');
  }
  function setPay(m) { g.current.payMethod = m; inform('Agora você paga com ' + PAY_NAMES[m] + '.'); saveNow(false); }
  function billText() {
    const s = g.current;
    return 'Cartão de crédito final 7305. Fatura atual: ' + Math.floor(s.credit.used) + '. Limite: ' + s.credit.limit + '. Disponível: ' + Math.floor(s.credit.limit - s.credit.used) + '. Saldo do banco: ' + Math.floor(s.bank) + '.';
  }
  function payBill(amount) {
    const s = g.current;
    const due = Math.floor(s.credit.used);
    if (due <= 0) { inform('Não há fatura de crédito para pagar.'); return; }
    const a = Math.min(due, Math.floor(s.bank), typeof amount === 'number' ? amount : Infinity);
    if (a <= 0) { inform('O saldo do banco está zerado. Deposite dinheiro pelo celular primeiro.'); return; }
    s.bank -= a; s.credit.used -= a;
    inform('Você pagou ' + a + ' da fatura com o saldo do banco. Fatura restante: ' + Math.floor(s.credit.used) + '.'); saveNow(false);
  }
  function civNear() {
    const s = g.current;
    const c = nearestOf(s.civilians.filter(x => !x.dead));
    return c && dist(c, s.player) <= 100 ? c : null;
  }
  function giveCoins() {
    const s = g.current, c = civNear();
    if (!c) { inform('Não há ninguém perto. Chegue mais perto de um pedestre.'); return; }
    if (s.coins < 2) { inform('Você tem só ' + s.coins + ' moedas.'); return; }
    s.coins -= 2;
    inform('Você dá 2 moedas para ' + c.name + ', que agradece com um sorriso. Moedas restantes: ' + s.coins + '.'); saveNow(false);
  }
  function registerPix() {
    const s = g.current;
    const base = (userRef.current ? userRef.current.name : 'jogador').toLowerCase().replace(/[^a-z0-9]/g, '') || 'jogador';
    s.pix.key = base + '@cidadelivre';
    inform('Chave Pix cadastrada: ' + base + ' arroba cidadelivre. Agora você pode receber Pix.'); saveNow(false);
  }
  function pixSend(amount) {
    const s = g.current;
    if (!s.pix.key) { inform('Cadastre a sua chave Pix primeiro.'); return; }
    const c = civNear();
    if (!c) { inform('Não há ninguém perto para receber o Pix. Chegue mais perto de um pedestre.'); return; }
    if (s.bank < amount) { inform('Saldo do banco insuficiente. O saldo é ' + Math.floor(s.bank) + '.'); return; }
    s.bank -= amount;
    s.pix.log.push('Enviado ' + amount + ' para ' + c.name); s.pix.log = s.pix.log.slice(-20);
    AudioEngine.pickup();
    inform('Você enviou ' + amount + ' por Pix para ' + c.name + '. ' + c.name + ' agradece. Saldo do banco: ' + Math.floor(s.bank) + '.'); saveNow(false);
  }
  function receivePix() {
    const s = g.current;
    const names = ['Dona Lúcia', 'Tio Zé', 'Marcos', 'a loja de roupas', 'um amigo', 'Fernanda'];
    const from = names[Math.floor(Math.random() * names.length)], amount = 50 + Math.floor(Math.random() * 350);
    s.bank += amount;
    s.pix.log.push('Recebido ' + amount + ' de ' + from); s.pix.log = s.pix.log.slice(-20);
    AudioEngine.pickup(); AudioEngine.vibrate(40);
    report('Pix recebido de ' + from + ': ' + amount + '. Saldo no banco: ' + Math.floor(s.bank) + '.');
    notify('Pix recebido de ' + from + ': ' + amount);
  }
  function pixStatement() {
    const s = g.current;
    inform(s.pix.log.length ? 'Últimas movimentações do Pix: ' + s.pix.log.slice(-5).reverse().join('; ') + '.' : 'Ainda não há movimentações de Pix.');
  }

  // ---------- SALVAR / CARREGAR (só neste aparelho) ----------
  function serialize() {
    const s = g.current;
    return {
      v: 2, savedAt: new Date().toISOString(), clock: s.clock, taxiDone: s.taxiDone,
      home: s.home, love: s.love, addrRate: s.addrRate, voiceMode: s.voiceMode, voiceV3: true, gear: s.gear, battery: batteryNow(),
      keys: s.keys, payMethod: s.payMethod, coins: s.coins, credit: s.credit, pix: s.pix, idNumber: s.idNumber,
      startV2: true, bank: s.bank, bankIn: s.bankIn, stats: s.stats, ach: s.ach, radio: s.radio,
      outfit: s.outfit, pile: s.pile, out: s.out, char: s.char, backpack: s.backpack, wardrobe: s.wardrobe, clothesBought: s.clothesBought,
      money: s.money, weapon: s.weapon, ammo: s.ammo, armor: s.player.armor, hp: s.player.hp,
      shirt: s.player.shirt, missionIndex: s.missionIndex, spawn: s.spawnPoint,
      loc: (() => {
        try {
          const pl = s.player, h = s.home, ci = interiorRef.current, c = pl.inCar;
          return {
            x: Math.round(pl.x), y: Math.round(pl.y), a: pl.angle || 0,
            inside: ci && ci.shop ? { key: houseKey(ci.shop), type: ci.shop.type, room: ci.room } : null,
            car: c ? { type: c.type, x: Math.round(c.x), y: Math.round(c.y), a: c.angle || 0, hp: c.hp, fuel: c.fuel, isPolice: !!c.isPolice } : null,
            ko: (h.kidsOut || []).slice(), ka: Object.assign({}, h.kidsAt || {}),
            kr: (h.kids || []).map((k, i) => kidRoomNow(h, k, i)),
          };
        } catch (e) { return null; }
      })(),
      houses: s.shops.filter(x => x.type === 'house' && x.bought).map(x => Math.round(x.x) + '_' + Math.round(x.y)),
    };
  }
  function applySave(d) {
    if (!d || typeof d !== 'object') return;
    const s = g.current;
    const num = (v, lo, hi, def) => (typeof v === 'number' && isFinite(v) ? clamp(v, lo, hi) : def);
    s.money = num(d.money, 0, 1e9, s.money);
    s.weapon = ['fists', 'pistol', 'rifle', 'shotgun'].includes(d.weapon) ? d.weapon : 'fists';
    s.ammo = { pistol: num(d.ammo && d.ammo.pistol, 0, 9999, 0), rifle: num(d.ammo && d.ammo.rifle, 0, 9999, 0), shotgun: num(d.ammo && d.ammo.shotgun, 0, 9999, 0) };
    if (!d.outfit) s.money = Math.max(s.money, 100000); // jogo salvo antes das roupas: ganha o dinheiro inicial novo
    const okId = (id) => typeof id === 'string' && !!ITEM[id];
    if (d.outfit && typeof d.outfit === 'object') {
      const o = {};
      const od = Object.assign({}, d.outfit);
      if (od.top === 'top_jaqueta') { od.top = 'top_preta'; od.coat = 'top_jaqueta'; }
      SLOT_ORDER.forEach(k => { const id = od[k]; o[k] = okId(id) && ITEM[id].slot === k ? id : null; });
      if (o.coat && !o.top) o.coat = null;
      s.outfit = o;
    }
    s.char = { gender: null, skin: 'morena_clara', hair: 'castanho', hairLen: 'curto' };
    if (d.char && (d.char.gender === 'm' || d.char.gender === 'f')) {
      s.char.gender = d.char.gender;
      if (SKIN_OPTIONS.some(x => x.id === d.char.skin)) s.char.skin = d.char.skin;
      if (HAIR_OPTIONS.some(x => x.id === d.char.hair)) s.char.hair = d.char.hair;
      if (HAIR_LENGTHS.some(x => x.id === d.char.hairLen)) s.char.hairLen = d.char.hairLen;
    }
    s.out = { carteira: false, chaveiro: false, fone_ouvido: false };
    s.pile = {};
    if (d.pile && d.pile.top === 'top_jaqueta') { d.pile = Object.assign({}, d.pile, { top: null, coat: 'top_jaqueta' }); }
    if (d.pile && typeof d.pile === 'object') SLOT_ORDER.forEach(k => { const id = d.pile[k]; if (okId(id) && ITEM[id].slot === k && !s.outfit[k]) s.pile[k] = id; });
    s.backpack = Array.isArray(d.backpack) ? d.backpack.filter(okId) : [];
    s.wardrobe = Array.isArray(d.wardrobe) ? d.wardrobe.filter(okId) : [];
    try { fixUnder(s.outfit, s.char.gender); if (s.outfit) { Object.keys(s.outfit).forEach(k => { if (s.outfit[k] && ITEM[s.outfit[k]] && !forGender(ITEM[s.outfit[k]], s.char.gender)) s.outfit[k] = null; }); fixUnder(s.outfit, s.char.gender); } } catch (e) {}
    s.clothesBought = Math.floor(num(d.clothesBought, 0, 9999, 0));
    s.shops.forEach(x => { if (x.type === 'house' && x.bought) x.label = 'Sua Casa'; });
    setTimeout(() => { try { refreshHouseLabels(); } catch (e) {} }, 0);
    const hk = s.shops.filter(x => x.type === 'house' && x.bought).map(houseKey);
    s.keys = hk; // quem tem casa sempre tem a chave dela
    s.payMethod = ['dinheiro', 'debito', 'credito', 'pix'].includes(d.payMethod) ? d.payMethod : 'dinheiro';
    s.coins = Math.floor(num(d.coins, 0, 1e6, 20));
    if (d.credit && typeof d.credit === 'object') s.credit = { limit: num(d.credit.limit, 1000, 1e6, 10000), used: num(d.credit.used, 0, 1e6, 0) };
    if (d.pix && typeof d.pix === 'object') s.pix = { key: typeof d.pix.key === 'string' ? d.pix.key.slice(0, 60) : null, log: Array.isArray(d.pix.log) ? d.pix.log.filter(x => typeof x === 'string').slice(-20) : [] };
    if (typeof d.idNumber === 'string' && /^\d{8}$/.test(d.idNumber)) s.idNumber = d.idNumber;
    s.home = sanitizeHome(d.home); s.love = sanitizeLove(d.love);
    try { seedWardrobe(s); } catch (e) {}
    { const hs = JSON.stringify(s.home || {}); POCKET_IDS.forEach(k => { if (d.out && d.out[k] === true && hs.includes('"' + k + '"')) s.out[k] = true; }); }
    if (s.out.carteira) s.wallet = 'away';

    s.voiceMode = (d.voiceV3 && d.voiceMode === 'game') ? 'game' : 'reader';
    s.addrRate = typeof d.addrRate === 'number' && isFinite(d.addrRate) ? Math.max(0.5, Math.min(1.1, d.addrRate)) : 0.75;
    s.gear = { pbank: num(d.gear && d.gear.pbank, 0, 100, 100), fone: !!(d.gear && d.gear.fone) }; s.battery = num(d.battery, 0, 100, 100);
    s.bank = num(d.bank, 0, 1e12, 0); s.bankIn = num(d.bankIn, 0, 1e12, 0);
    // Contas antigas: dinheiro inicial padronizado uma única vez (R$ 100.000 na carteira e R$ 100.000 no banco)
    if (!d.startV2) { s.money = 100000; s.bank = 100000; setTimeout(() => { try { narrate('Seu dinheiro foi ajustado: R$ 100.000 na carteira e R$ 100.000 no saldo do banco.'); } catch (e) {} }, 2500); }
    s.radio = Math.floor(num(d.radio, 0, 3, 0));
    if (d.stats && typeof d.stats === 'object') Object.keys(s.stats).forEach(k => { s.stats[k] = num(d.stats[k], 0, 1e12, 0); });
    if (d.ach && typeof d.ach === 'object') ACH.forEach(a => { if (d.ach[a[0]] === true) s.ach[a[0]] = true; });
    s.clock = realMinutes();
    s.taxiDone = Math.floor(num(d.taxiDone, 0, 9999, 0));
    s.player.armor = num(d.armor, 0, 100, 0);
    s.player.hp = num(d.hp, 30, 100, 100);
    if (typeof d.shirt === 'string' && /^#[0-9a-fA-F]{3,6}$/.test(d.shirt)) s.player.shirt = d.shirt;
    s.missionIndex = Math.floor(num(d.missionIndex, 0, MISSIONS.length, 0));
    const owned = Array.isArray(d.houses) ? d.houses : [];
    s.shops.forEach(x => { if (x.type === 'house' && owned.indexOf(Math.round(x.x) + '_' + Math.round(x.y)) >= 0) x.bought = true; });
    if (d.spawn && typeof d.spawn.x === 'number' && typeof d.spawn.y === 'number') {
      const sp = { x: clamp(d.spawn.x, 0, WORLD_SIZE), y: clamp(d.spawn.y, 0, WORLD_SIZE) };
      s.spawnPoint = sp;
    }
    for (let k = 0; k < 3 && collideBuildings(s.buildings, s.spawnPoint.x, s.spawnPoint.y, 20, 20); k++) s.spawnPoint = { x: s.spawnPoint.x, y: s.spawnPoint.y + 55 };
    s.player.x = s.spawnPoint.x; s.player.y = s.spawnPoint.y;
    if (d.loc && typeof d.loc.x === 'number' && typeof d.loc.y === 'number') { s.player.x = clamp(d.loc.x, 20, WORLD_SIZE - 20); s.player.y = clamp(d.loc.y, 20, WORLD_SIZE - 20); if (typeof d.loc.a === 'number' && isFinite(d.loc.a)) s.player.angle = d.loc.a; }
    s.camera = { x: s.player.x, y: s.player.y };
  }
  function saveNow(announce) {
    if (!started.current) return;
    Auth.persist(serialize(), userRef.current && userRef.current.id).then(r => {
      const m = r && r.ok ? 'Jogo salvo neste aparelho.' : 'Não foi possível salvar o jogo.';
      setSaveMsg(m);
      if (announce) say(m);
    });
  }
  // devolve o personagem, o carro e as crianças exatamente onde foram deixados ao sair do jogo
  function restoreLoc(d) {
    try {
      const s = g.current, L = d && d.loc;
      if (!L || typeof L !== 'object') return null;
      const h = s.home, nk = (h.kids || []).length;
      h.kidsOut = Array.isArray(L.ko) ? L.ko.filter(i => Number.isInteger(i) && i >= 0 && i < nk).slice(0, 6) : [];
      h.kidsAt = {};
      if (L.ka && typeof L.ka === 'object') Object.keys(L.ka).forEach(k => { const i = Number(k); if (L.ka[k] === 'school' && Number.isInteger(i) && i >= 0 && i < nk && !h.kidsOut.includes(i)) h.kidsAt[i] = 'school'; });
      if (Array.isArray(L.kr)) (h.kids || []).forEach((k, i) => { if (typeof L.kr[i] === 'string') { k.stayRoom = L.kr[i]; k.stayUntil = Date.now() + 15 * 60000; } });
      s.kidTrail = [];
      if (L.car && CAR_TYPES[L.car.type] && !L.inside) {
        const car = makeCar(L.car.type, clamp(Number(L.car.x) || s.player.x, 20, WORLD_SIZE - 20), clamp(Number(L.car.y) || s.player.y, 20, WORLD_SIZE - 20), Number(L.car.a) || 0, !!L.car.isPolice);
        if (typeof L.car.hp === 'number') car.hp = clamp(L.car.hp, 1, car.maxHp);
        if (typeof L.car.fuel === 'number') car.fuel = clamp(L.car.fuel, 0, 100);
        car.driver = 'player'; s.cars = (s.cars || []).filter(c => Math.hypot(c.x - car.x, c.y - car.y) > 60); s.cars.push(car);
        s.player.inCar = car; s.player.x = car.x; s.player.y = car.y; s.camera = { x: car.x, y: car.y };
        AudioEngine.startEngine();
        return 'Você voltou para o carro, exatamente onde parou.' + (h.kidsOut.length ? ' ' + h.kidsOut.map(i => h.kids[i].name).join(' e ') + ' ' + (h.kidsOut.length > 1 ? 'estão' : 'está') + ' no banco de trás, com o cinto preso.' : '');
      }
      s.camera = { x: s.player.x, y: s.player.y };
      const I = L.inside;
      if (I && typeof I.key === 'string' && PLACES[I.type]) {
        const sh = s.shops.find(x => x.type === I.type && houseKey(x) === I.key);
        if (sh && PLACES[sh.type].rooms[I.room]) {
          if (sh.type === 'moradia') sh.knock = { stage: 2, who: 'o morador' };
          if (sh.type === 'house') h.kidsOut = [];
          setInterior({ shop: sh, room: I.room });
          return 'Você voltou para onde estava. ' + roomIntro(sh, I.room);
        }
      }
      if (h.kidsOut.length) return 'Você está de volta na rua, onde parou, com ' + h.kidsOut.map(i => h.kids[i].name).join(' e ') + ' de mãos dadas ao seu lado.';
      return null;
    } catch (e) { return null; }
  }
  function handleReady({ user: u, save, note }) {
    userRef.current = u; setUser(u);
    if (save) applySave(save);
    started.current = true;
    setShowStart(false);
    if (!g.current.char.gender) { setDraft({ gender: null, skin: 'morena_clara', hair: 'castanho', hairLen: 'curto', outfit: 0, keep: !!(save && save.outfit), keepAvail: !!(save && save.outfit), kidsOn: !!(g.current.home.kids && g.current.home.kids.length), kids: (g.current.home.kids || []).map(k => Object.assign({}, k)) }); setCharOpen(true); }
    AudioEngine.init().catch(() => {}).then(() => {
      spawnTraffic();
      const back = save ? restoreLoc(save) : null;
      startMission(g.current.missionIndex);
      if (note) say(note);
      else if (save) say(back || 'Progresso carregado.');
      if (!save) setTimeout(() => { const hs = g.current.shops.find(x => x.starter); if (hs) narrate('Você mora numa ' + houseName(hs) + '. Você começa na frente da sua casa. Toque em Entrar para usar a chave e abrir a porta. Seus documentos, cartões e dinheiro estão na carteira, no bolso. Abra o Menu e escolha Carteira e bolso para vê-los.'); }, 11000);
      setTimeout(() => say('Você controla um homem de camisa azul e boné preto, visto de cima. A cidade é uma grade de 25 por 25 quadras: Periferia à esquerda, Centro no meio, Orla à direita e embaixo. Os botões de direção andam para cima, para baixo, para a esquerda e para a direita.'), 5000);
      setTimeout(() => say('Controles: os botões de direção ficam embaixo, à esquerda, com diagonais. Os botões de ação ficam embaixo, à direita. No topo estão Status, Onde estou, Ao redor, Missão e Menu.'), 15000);
    });
  }
  // TECLADO (versão para Windows/navegador): setas ou WASD andam/dirigem, Shift corre, Espaço pula (freia no carro),
  // E ou Enter entra/sai, F soca, Ctrl atira, C anda furtivo, V caminhada lenta, Esc abre o menu
  useEffect(() => {
    if (Platform.OS !== 'web' || typeof window === 'undefined') return;
    const held = {};
    const dirOf = (k) => (k === 'ArrowUp' || k === 'w' || k === 'W' ? 'u' : k === 'ArrowDown' || k === 's' || k === 'S' ? 'd' : k === 'ArrowLeft' || k === 'a' || k === 'A' ? 'l' : k === 'ArrowRight' || k === 'd' || k === 'D' ? 'r' : null);
    const apply = () => {
      if (!started.current) return;
      const i = input.current, car = g.current.player.inCar;
      let x = (held.r ? 1 : 0) - (held.l ? 1 : 0), y = (held.d ? 1 : 0) - (held.u ? 1 : 0);
      const m = Math.hypot(x, y); if (m > 1) { x /= m; y /= m; }
      i.joyX = x; i.joyY = y;
      if (car) { if (y !== 0) i.brake = false; } else i.backward = false;
    };
    const typing = (e) => { const tg = e.target && e.target.tagName; return tg === 'INPUT' || tg === 'TEXTAREA' || tg === 'SELECT'; };
    const down = (e) => {
      if (typing(e) || e.metaKey || e.altKey || !started.current) return;
      const d = dirOf(e.key);
      if (d) { held[d] = true; apply(); e.preventDefault(); return; }
      const tg = e.target && e.target.tagName;
      if (e.key === 'Shift') { input.current.run = true; input.current.mode = 'normal'; return; }
      if (e.key === ' ' || e.code === 'Space') {
        if (tg === 'BUTTON' || (e.target && e.target.getAttribute && e.target.getAttribute('role') === 'button')) return;
        e.preventDefault();
        if (g.current.player.inCar) { input.current.brake = true; input.current.joyY = 0; } else doJump();
        return;
      }
      if (e.key === 'e' || e.key === 'E') { if (!e.repeat) input.current.enterPressed = true; return; }
      if (e.key === 'f' || e.key === 'F') { if (!e.repeat) input.current.placePressed = true; return; }
      if (e.key === 'f' || e.key === 'F') { if (!e.repeat) input.current.punchPressed = true; return; }
      if (e.key === 'Control') { input.current.shootHeld = true; return; }
      if ((e.key === 'c' || e.key === 'C') && !e.repeat) { toggleMode('furtivo'); return; }
      if ((e.key === 'v' || e.key === 'V') && !e.repeat) { toggleMode('lento'); return; }
    };
    const up = (e) => {
      const d = dirOf(e.key);
      if (d) { held[d] = false; apply(); return; }
      if (e.key === 'Shift') input.current.run = false;
      if (e.key === 'Control') input.current.shootHeld = false;
      if (e.key === ' ' || e.code === 'Space') input.current.brake = false;
    };
    const blur = () => { Object.keys(held).forEach(k => { held[k] = false; }); input.current.run = false; input.current.shootHeld = false; apply(); };
    window.addEventListener('keydown', down); window.addEventListener('keyup', up); window.addEventListener('blur', blur);
    return () => { window.removeEventListener('keydown', down); window.removeEventListener('keyup', up); window.removeEventListener('blur', blur); };
  }, []);

  // salvamento automático: a cada 20 segundos e ao sair do app
  useEffect(() => {
    if (showStart) return;
    const id = setInterval(() => saveNow(false), 20000);
    const sub = AppState.addEventListener('change', st => { if (st !== 'active') saveNow(false); else AudioEngine.refreshOutput(); });
    return () => { clearInterval(id); sub && sub.remove && sub.remove(); };
  }, [showStart]);

  useEffect(() => {
    if (!interior && !phoneOpen) return;
    const id = setInterval(() => {
      const ev = settleHome(g.current.home, Date.now());
      if (ev.length && interior) narrate(ev.join(' '));
      setUi(n => n + 1);
    }, 2000);
    return () => clearInterval(id);
  }, [!!interior, phoneOpen]);

  function resetWorld() {
    started.current = false;
    input.current.joyX = 0; input.current.joyY = 0;
    stopAll && stopAll();
    AudioEngine.setRain(false); AudioEngine.setRadio(0);
    g.current = makeState();
    userRef.current = null; setUser(null);
    setMenuOpen(false); setShopMenu(null); setSaveMsg('');
    setShowStart(true);
  }
  function leaveToAuth(signOut) {
    Auth.persist(serialize(), userRef.current && userRef.current.id).then(async () => {
      if (signOut) await Auth.signOut();
      resetWorld();
    });
  }
  function toggleButtons() {
    if (srRef.current) { say('Com leitor de tela, os controles por botões ficam sempre ligados.'); return; }
    input.current.joyX = 0; input.current.joyY = 0;
    setButtonMode(m => !m);
  }

  // =========================================================
  // ENTRADA: JOYSTICK (PanResponder) + BOTÕES
  // =========================================================
  const joyPanResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onPanResponderGrant: (evt) => {
        const { pageX, pageY } = evt.nativeEvent;
        setJoyPos({ base: { x: pageX, y: pageY }, stick: { x: pageX, y: pageY } });
        setJoyVisible(true);
      },
      onPanResponderMove: (evt) => {
        setJoyPos(prev => {
          const { pageX, pageY } = evt.nativeEvent;
          let dx = pageX - prev.base.x, dy = pageY - prev.base.y;
          const d = Math.hypot(dx, dy);
          if (d > JOY_RADIUS) { dx = dx / d * JOY_RADIUS; dy = dy / d * JOY_RADIUS; }
          input.current.joyX = dx / JOY_RADIUS;
          input.current.joyY = dy / JOY_RADIUS;
          return { base: prev.base, stick: { x: prev.base.x + dx, y: prev.base.y + dy } };
        });
      },
      onPanResponderRelease: () => {
        input.current.joyX = 0; input.current.joyY = 0;
        setJoyVisible(false);
      },
      onPanResponderTerminate: () => {
        input.current.joyX = 0; input.current.joyY = 0;
        setJoyVisible(false);
      },
    })
  ).current;

  // =========================================================
  // LOJAS
  // =========================================================
  function buy(cost, fn) {
    const s = g.current;
    if (s.money >= cost) { s.money -= cost; fn(); showBanner('Compra realizada', ''); saveNow(false); }
    else showBanner('Dinheiro insuficiente', '');
    setShopMenu(null);
  }
  function shopOptions(sh) {
    const s = g.current;
    if (!sh) return [];
    if (sh.type === 'garage') {
      return [
        { label: 'Pintar e limpar ficha ($300)', onPress: () => { if (s.money >= 300) { s.money -= 300; setWanted(0); showBanner('Carro pintado', 'Estrelas removidas.'); } else showBanner('Dinheiro insuficiente', ''); setShopMenu(null); } },
        { label: 'Definir como ponto de respawn', onPress: () => { s.spawnPoint = { x: sh.x, y: sh.y }; showBanner('Ponto de respawn atualizado', ''); setShopMenu(null); } },
        { label: 'Curar (grátis)', onPress: () => { s.player.hp = 100; showBanner('Vida restaurada', ''); setShopMenu(null); } },
      ];
    }
    if (sh.type === 'weapon') {
      const equips = ['pistol', 'rifle', 'shotgun'].filter(w => w !== s.weapon && s.ammo[w] > 0).map(w => ({
        label: 'Equipar ' + WEAPON_NAMES[w].toLowerCase() + ' (' + s.ammo[w] + ' balas)',
        onPress: () => { s.weapon = w; showBanner('Arma equipada', WEAPON_NAMES[w]); say('Arma equipada: ' + WEAPON_NAMES[w] + '.'); setShopMenu(null); },
      }));
      return [
        ...equips,
        { label: 'Escopeta + 20 cartuchos ($900)', onPress: () => buy(900, () => { s.weapon = 'shotgun'; s.ammo.shotgun += 20; }) },
        { label: 'Pistola + 30 balas ($500)', onPress: () => buy(500, () => { s.weapon = 'pistol'; s.ammo.pistol += 30; }) },
        { label: 'Rifle + 60 balas ($1500)', onPress: () => buy(1500, () => { s.weapon = 'rifle'; s.ammo.rifle += 60; }) },
        { label: 'Munição extra (+30) ($250)', onPress: () => buy(250, () => { if (s.weapon !== 'fists') s.ammo[s.weapon] += 30; }) },
        { label: 'Colete à prova de balas ($400)', onPress: () => buy(400, () => { s.player.armor = 100; }) },
      ];
    }
    if (sh.type === 'clothes') {
      return [
        { label: 'Camisa vermelha ($100)', onPress: () => buy(100, () => { s.player.shirt = '#c0392b'; }) },
        { label: 'Camisa azul ($100)', onPress: () => buy(100, () => { s.player.shirt = '#2f6fb3'; }) },
        { label: 'Camisa preta ($100)', onPress: () => buy(100, () => { s.player.shirt = '#222'; }) },
      ];
    }
    if (sh.type === 'house') {
      if (sh.bought) {
        return [{ label: 'Definir como ponto de respawn', onPress: () => { s.spawnPoint = { x: sh.x, y: sh.y + 55 }; showBanner('Casa definida como base', ''); setShopMenu(null); } }];
      }
      return [{
        label: 'Comprar casa ($' + sh.price + ')', onPress: () => {
          if (s.money >= sh.price) {
            s.money -= sh.price; sh.bought = true; saveNow(false);
            showBanner('Casa comprada!', 'Novo ponto de salvamento disponível.');
            if (s.missionState && s.missionState.m.type === 'BUY_HOUSE') completeMission();
          } else showBanner('Dinheiro insuficiente', '');
          setShopMenu(null);
        },
      }];
    }
    if (sh.type === 'store') {
      return [{ label: 'Comprar lanche (+20 vida) ($30)', onPress: () => buy(30, () => { s.player.hp = Math.min(100, s.player.hp + 20); }) }];
    }
    return [];
  }

  // =========================================================
  // RENDER
  // =========================================================
  const s = g.current;
  const player = s.player;
  const cam = s.camera;
  function toScreen(x, y) { return { x: x - cam.x + VW / 2, y: y - cam.y + VH / 2 }; }

  const startCx = Math.max(0, Math.floor((cam.x - VW / 2) / CELL) - 1);
  const endCx = Math.min(GRID - 1, Math.floor((cam.x + VW / 2) / CELL) + 1);
  const startCy = Math.max(0, Math.floor((cam.y - VH / 2) / CELL) - 1);
  const endCy = Math.min(GRID - 1, Math.floor((cam.y + VH / 2) / CELL) + 1);

  const shopColors = { garage: '#2e7d32', weapon: '#b71c1c', clothes: '#6a1b9a', store: '#ef6c00', restaurant: '#d84315', bakery: '#f9a825', school: '#1565c0', hospital: '#ef5350', moradia: '#8d6e63' };
  const boughtCount = s.shops.reduce((n, x) => n + (x.bought ? 1 : 0), 0);
  const layerKey = startCx + '_' + endCx + '_' + startCy + '_' + endCy + '_' + boughtCount;
  // camada estática (ruas, prédios, lojas): só é refeita ao mudar de quadra — o resto do tempo só desliza
  const worldLayer = useMemo(() => {
    const x0 = startCx * CELL, x1 = (endCx + 1) * CELL, y0 = startCy * CELL, y1 = (endCy + 1) * CELL;
    const els = [];
    for (let cy = startCy; cy <= endCy; cy++) {
      for (let cx = startCx; cx <= endCx; cx++) {
        const col = DISTRICT_COLORS[districtAt(cx, cy)];
        els.push(<View key={'c' + cx + '_' + cy} style={{ position: 'absolute', left: cx * CELL, top: cy * CELL, width: CELL, height: CELL, backgroundColor: col.road }} />);
      }
    }
    for (let cx = startCx; cx <= endCx + 1; cx++) els.push(<View key={'v' + cx} style={{ position: 'absolute', left: cx * CELL - 1, top: y0, width: 2, height: y1 - y0, backgroundColor: 'rgba(255,220,80,0.5)' }} />);
    for (let cy = startCy; cy <= endCy + 1; cy++) els.push(<View key={'h' + cy} style={{ position: 'absolute', top: cy * CELL - 1, left: x0, height: 2, width: x1 - x0, backgroundColor: 'rgba(255,220,80,0.5)' }} />);
    s.buildings.forEach((b, i) => {
      if (b.x + b.w < x0 - 40 || b.x > x1 + 40 || b.y + b.h < y0 - 40 || b.y > y1 + 40) return;
      if (b.house) return;
      const col = DISTRICT_COLORS[b.district];
      els.push(
        <View key={'b' + i} style={{ position: 'absolute', left: b.x - 6, top: b.y - 6, width: b.w + 12, height: b.h + 12, backgroundColor: 'rgba(255,255,255,0.5)' }}>
          <View style={{ position: 'absolute', left: 6, top: 6, width: b.w, height: b.h, backgroundColor: col.building, borderWidth: 2, borderColor: col.buildingEdge }} />
        </View>
      );
    });
    s.shops.forEach((sh, i) => {
      if (sh.x < x0 - 60 || sh.x > x1 + 60 || sh.y < y0 - 60 || sh.y > y1 + 60) return;
      if (sh.type === 'house') {
        const own = !!sh.bought;
        const L = sh.x - 42, T = sh.y - 42;
        const roof = own ? houseTheme(sh).hex : '#2f6aa8', roof2 = own ? houseTheme(sh).hex + 'cc' : '#3d7fc4';
        els.push(
          <View key={'s' + i} style={{ position: 'absolute', left: L, top: T, width: 84, height: 84 }}>
            {/* quintal com cerca branca */}
            <View style={{ position: 'absolute', left: 0, top: 0, width: 84, height: 84, backgroundColor: '#4f8f3f', borderWidth: 2, borderColor: '#f1ede2' }} />
            {/* caminho de pedra da porta até a rua */}
            <View style={{ position: 'absolute', left: 38, top: 62, width: 8, height: 22, backgroundColor: '#b9b2a2' }} />
            {/* portão na cerca */}
            <View style={{ position: 'absolute', left: 34, top: 82, width: 16, height: 3, backgroundColor: '#6d4c41' }} />
            {/* corpo da casa: telhado de duas águas visto de cima */}
            <View style={{ position: 'absolute', left: 14, top: 20, width: 56, height: 44, backgroundColor: roof, borderWidth: 2, borderColor: '#3a2a22' }} />
            <View style={{ position: 'absolute', left: 16, top: 22, width: 52, height: 20, backgroundColor: roof2 }} />
            <View style={{ position: 'absolute', left: 16, top: 41, width: 52, height: 2, backgroundColor: '#3a2a22' }} />
            {/* chaminé */}
            <View style={{ position: 'absolute', left: 54, top: 26, width: 8, height: 8, backgroundColor: '#6b6b6b', borderWidth: 1, borderColor: '#333' }} />
            {/* porta virada para a rua */}
            <View style={{ position: 'absolute', left: 37, top: 60, width: 10, height: 6, backgroundColor: '#5d3a1a', borderWidth: 1, borderColor: '#fff' }} />
            {own && <View style={{ position: 'absolute', left: 6, top: 4, width: 36, height: 12, backgroundColor: '#4fc3f7', borderWidth: 1, borderColor: '#e1f5fe' }} />}
            {own && <View style={{ position: 'absolute', left: 58, top: 50, width: 10, height: 10, borderRadius: 5, backgroundColor: '#fdd835', borderWidth: 1, borderColor: '#333' }} />}
            {!own && <View style={{ position: 'absolute', left: 4, top: 66, width: 3, height: 12, backgroundColor: '#fff' }} />}
            {!own && <View style={{ position: 'absolute', left: 1, top: 60, width: 18, height: 9, backgroundColor: '#e53935', borderWidth: 1, borderColor: '#fff' }} />}
          </View>,
          <Text key={'sl' + i} style={[styles.shopLabel, { position: 'absolute', left: sh.x - 60, top: T - 15, width: 120, textAlign: 'center' }]} numberOfLines={1}>{sh.label}</Text>
        );
        return;
      }
      const color = shopColors[sh.type] || '#444';
      els.push(
        <View key={'s' + i} style={{ position: 'absolute', left: sh.x - sh.r, top: sh.y - sh.r, width: sh.r * 2, height: sh.r * 2, alignItems: 'center' }}>
          <Text style={styles.shopLabel} numberOfLines={1}>{sh.label}</Text>
          <View style={{ width: sh.r * 2, height: sh.r * 2, borderRadius: sh.r, backgroundColor: color, opacity: 0.85, borderWidth: 2, borderColor: '#fff' }} />
        </View>
      );
    });
    return els;
  }, [layerKey]);

  const visibleCars = s.cars.filter(c => { const p = toScreen(c.x, c.y); return p.x > -60 && p.x < VW + 60 && p.y > -60 && p.y < VH + 60; });
  const visiblePeds = s.pedestrians.filter(p => { if (p.dead) return false; const q = toScreen(p.x, p.y); return q.x > -40 && q.x < VW + 40 && q.y > -40 && q.y < VH + 40; });
  const visibleCivs = s.civilians.filter(c => { const q = toScreen(c.x, c.y); return q.x > -40 && q.x < VW + 40 && q.y > -40 && q.y < VH + 40; });
  const visiblePickups = s.pickups.filter(pk => { const q = toScreen(pk.x, pk.y); return q.x > -30 && q.x < VW + 30 && q.y > -30 && q.y < VH + 30; });
  const night = nightLevel(s.clock);
  const visibleBullets = s.bullets;
  const visibleParticles = lowFx ? s.particles.slice(0, 16) : s.particles.slice(0, 60);


  const now = Date.now();
  const showMain = s.banner.mainUntil > now;
  const showSub = s.banner.subUntil > now;

  const wName = WEAPON_NAMES[s.weapon];
  const ammoTxt = s.weapon === 'fists' ? '' : ' — ' + s.ammo[s.weapon] + ' balas';

  return (
    <View style={styles.root}>
      {showStart ? (
        <AuthScreen onReady={handleReady} />
      ) : (
        <>
          {/* MUNDO */}
          <View style={StyleSheet.absoluteFill} pointerEvents="none" accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
            <View style={{ position: 'absolute', left: 0, top: 0, width: 1, height: 1, overflow: 'visible', transform: [{ translateX: VW / 2 - cam.x }, { translateY: VH / 2 - cam.y }] }}>
              {worldLayer}
            </View>
            {visiblePickups.map((pk, i) => {
              const q = toScreen(pk.x, pk.y);
              const info = PICKUP_INFO[pk.type];
              const pulse = 1 + 0.12 * Math.sin(Date.now() / 220);
              return (
                <View key={'pk' + i} style={{ position: 'absolute', left: q.x - 14, top: q.y - 14, width: 28, height: 28, borderRadius: 14, backgroundColor: info.color, borderWidth: 2, borderColor: '#fff', alignItems: 'center', justifyContent: 'center', transform: [{ scale: pulse }] }}>
                  <Text style={{ color: '#fff', fontWeight: '900', fontSize: 16 }}>{info.glyph}</Text>
                </View>
              );
            })}
            {visibleParticles.map((pt, i) => {
              const p = toScreen(pt.x, pt.y);
              if (pt.type === 'spark') return <View key={'p' + i} style={{ position: 'absolute', left: p.x - 1, top: p.y - 1, width: 2, height: 2, backgroundColor: '#ffcc33' }} />;
              return <View key={'p' + i} style={{ position: 'absolute', left: p.x - 6, top: p.y - 6, width: 12, height: 12, borderRadius: 6, backgroundColor: 'rgba(120,120,120,0.4)' }} />;
            })}
            {visibleCars.map((c, i) => <CarSprite key={'car' + i} car={c} screen={toScreen(c.x, c.y)} night={night} kids={c === player.inCar ? (s.home.kidsOut || []).map(ki => s.home.kids[ki]).filter(Boolean).map(k => ({ skin: (SKIN_OPTIONS.find(o => o.id === k.skin) || SKIN_OPTIONS[1]).color, hair: (HAIR_OPTIONS.find(o => o.id === k.hair) || HAIR_OPTIONS[1]).color })) : null} />)}
            {visiblePeds.map((p, i) => <DollSprite key={'ped' + i} x={toScreen(p.x, p.y).x} y={toScreen(p.x, p.y).y} angle={p.angle} legPhase={p.legPhase} shirt="#1a2340" cap="#0d1730" skin="#e0a37a" />)}
            {visibleBullets.map((b, i) => {
              const p = toScreen(b.x, b.y);
              return <View key={'bu' + i} style={{ position: 'absolute', left: p.x - 2, top: p.y - 1, width: 4, height: 2, backgroundColor: b.from === 'player' ? '#fff59d' : '#ff8a80' }} />;
            })}
            {visibleCivs.map((c, i) => { const q = toScreen(c.x, c.y); return <DollSprite key={'cv' + i} x={q.x} y={q.y} angle={c.angle} legPhase={c.legPhase} shirt={c.shirt} cap={c.hair} skin={c.skin} />; })}
            {!player.inCar && (s.home.kidsOut || []).map((ki, j) => { const k = s.home.kids[ki]; if (!k) return null; const sd = (j % 2 ? 1 : -1) * (15 + 13 * Math.floor(j / 2)), ang = player.angle + Math.PI / 2; const q = toScreen(player.x + Math.cos(ang) * sd, player.y + Math.sin(ang) * sd); const sk = (SKIN_OPTIONS.find(o => o.id === k.skin) || SKIN_OPTIONS[1]).color, hc = (HAIR_OPTIONS.find(o => o.id === k.hair) || HAIR_OPTIONS[1]).color; return <DollSprite key={'kid' + ki} x={q.x} y={q.y} angle={player.angle} legPhase={player.legPhase} shirt={['#e74c3c', '#f1c40f', '#2ecc71'][ki % 3]} cap={hc} skin={sk} scale={k.age <= 5 ? 0.62 : 0.78} />; })}
            {!player.inCar && (() => { const p = toScreen(player.x, player.y); return <DollSprite x={p.x} y={p.y - (player.jumpT > 0 ? Math.sin(Math.PI * player.jumpT / 0.6) * 18 : 0)} angle={player.angle} legPhase={player.legPhase} skin={charSkin(s.char)} {...outfitProps(s.outfit, charHair(s.char))} />; })()}
            {(night > 0.02 || s.rain) && <View style={[StyleSheet.absoluteFill, { backgroundColor: 'rgba(5,10,40,' + Math.min(0.75, night + (s.rain ? 0.12 : 0)).toFixed(2) + ')' }]} />}
            {s.rain && Array.from({ length: lowFx ? 10 : 32 }).map((_, i) => (
              <View key={'rn' + i} style={{ position: 'absolute', left: (i * 97 + tick * 4) % VW, top: (i * 151 + tick * 26) % VH, width: 1.5, height: 14, backgroundColor: 'rgba(190,210,255,0.5)', transform: [{ rotate: '12deg' }] }} />
            ))}
          </View>

          {/* HUD */}
          <View style={styles.hud} pointerEvents="none">
            <View style={[styles.panel, styles.topLeft]} accessible accessibilityRole="text" accessibilityLabel={'Vida ' + Math.round(clamp(player.hp, 0, 100)) + ' por cento. Colete ' + Math.round(clamp(player.armor, 0, 100)) + ' por cento.'}>
              <Text style={styles.hudLabel}>❤️ Vida</Text>
              <View style={styles.bar}><View style={[styles.barFill, { width: clamp(player.hp, 0, 100) + '%', backgroundColor: '#e33' }]} /></View>
              <Text style={[styles.hudLabel, { marginTop: 4 }]}>🛡️ Colete</Text>
              <View style={styles.bar}><View style={[styles.barFill, { width: clamp(player.armor, 0, 100) + '%', backgroundColor: '#39c' }]} /></View>
            </View>
            <View style={[styles.panel, styles.topRight]} accessible accessibilityRole="text" accessibilityLabel={'Dinheiro ' + Math.floor(s.money) + '. Procurado: ' + s.wanted + (s.wanted === 1 ? ' estrela' : ' estrelas') + ' de 3.'}>
              <Text style={styles.money}>$ {Math.floor(s.money)}</Text>
              <Text style={styles.stars}>{'★'.repeat(s.wanted) + '☆'.repeat(3 - s.wanted)}</Text>
            </View>
            <View style={[styles.panel, styles.bottomLeft]} accessible accessibilityRole="text" accessibilityLabel={'Arma: ' + wName + ammoTxt + '. Hora: ' + timeText(s.clock) + (s.rain ? '. Chovendo.' : '.')}>
              <Text style={styles.hudLabel}>Arma: {wName}{ammoTxt}</Text>
              <Text style={styles.hudLabel}>{night > 0.3 ? '🌙' : '☀️'} {Math.floor(s.clock / 60)}:{('0' + Math.floor(s.clock % 60)).slice(-2)}{s.rain ? ' 🌧️' : ''}</Text>
            </View>
            <Minimap s={s} />
            {showMain && <Text style={styles.msgBanner} accessibilityElementsHidden importantForAccessibility="no">{s.banner.main}</Text>}
            {showSub && <Text style={styles.subBanner} accessibilityElementsHidden importantForAccessibility="no">{s.banner.sub}</Text>}
            {!!s.promptText && <Text style={styles.promptBanner} accessibilityElementsHidden importantForAccessibility="no">{s.promptText}</Text>}
          </View>

          {/* CONTROLES */}
          {!controlsByButtons && (
            <View style={styles.leftZone} {...joyPanResponder.panHandlers} accessible={false} importantForAccessibility="no" />
          )}
          {!controlsByButtons && joyVisible && (
            <>
              <View style={[styles.joyBase, { left: joyPos.base.x - 55, top: joyPos.base.y - 55 }]} />
              <View style={[styles.joyStick, { left: joyPos.stick.x - 23, top: joyPos.stick.y - 23 }]} />
            </>
          )}

          {controlsByButtons && (
            <View style={styles.dpad} pointerEvents="box-none">
              {player.inCar ? (
                <>
                  {dirBtn('ul', 'Acelerar virando à esquerda', 'Acelera e vira o volante para a esquerda', '↖', 'ACEL', -1, -1, styles.dpUL)}
                  {dirBtn('u', 'Acelerar', 'Continua acelerando até você frear', '▲', 'ACEL', 0, -1, styles.dpUp)}
                  {dirBtn('ur', 'Acelerar virando à direita', 'Acelera e vira o volante para a direita', '↗', 'ACEL', 1, -1, styles.dpUR)}
                  {dirBtn('l', 'Virar à esquerda', 'Vira o volante para a esquerda por um instante', '◀', 'VIRAR', -1, 0, styles.dpLeft)}
                  {dirBtn('r', 'Virar à direita', 'Vira o volante para a direita por um instante', '▶', 'VIRAR', 1, 0, styles.dpRight)}
                  {dirBtn('dl', 'Ré virando à esquerda', 'Dá ré virando para a esquerda', '↙', 'RÉ', -1, 1, styles.dpDL)}
                  {dirBtn('d', 'Frear ou dar ré', 'Freia se o carro estiver em movimento, senão dá ré', '▼', 'FREIO', 0, 1, styles.dpDown)}
                  {dirBtn('dr', 'Ré virando à direita', 'Dá ré virando para a direita', '↘', 'RÉ', 1, 1, styles.dpDR)}
                </>
              ) : (
                <>
                  {dirBtn('ul', 'Andar para cima e para a esquerda', 'Anda na diagonal até você tocar em Parar', '↖', '', -1, -1, styles.dpUL)}
                  {dirBtn('u', 'Andar para cima', 'Anda para cima na tela até você tocar em Parar', '▲', 'CIMA', 0, -1, styles.dpUp)}
                  {dirBtn('ur', 'Andar para cima e para a direita', 'Anda na diagonal até você tocar em Parar', '↗', '', 1, -1, styles.dpUR)}
                  {dirBtn('l', 'Andar para a esquerda', 'Anda para a esquerda até você tocar em Parar', '◀', 'ESQ', -1, 0, styles.dpLeft)}
                  {dirBtn('r', 'Andar para a direita', 'Anda para a direita até você tocar em Parar', '▶', 'DIR', 1, 0, styles.dpRight)}
                  {dirBtn('dl', 'Andar para baixo e para a esquerda', 'Anda na diagonal até você tocar em Parar', '↙', '', -1, 1, styles.dpDL)}
                  {dirBtn('d', 'Andar para baixo', 'Anda para baixo na tela até você tocar em Parar', '▼', 'BAIXO', 0, 1, styles.dpDown)}
                  {dirBtn('dr', 'Andar para baixo e para a direita', 'Anda na diagonal até você tocar em Parar', '↘', '', 1, 1, styles.dpDR)}
                </>
              )}
              <Pressable
                style={({ pressed }) => [styles.btn, styles.dirBtn, styles.dpStop, pressed && styles.btnOn]}
                accessibilityRole="button"
                accessibilityLabel={player.inCar ? 'Frear até parar' : 'Parar'}
                accessibilityHint="Interrompe o movimento"
                onPress={stopAll}
              >
                <Text style={styles.dirGlyph} importantForAccessibility="no" accessibilityElementsHidden>■</Text>
                <Text style={styles.dirTag} importantForAccessibility="no" accessibilityElementsHidden>PARAR</Text>
              </Pressable>
            </View>
          )}

          <View style={styles.utilRow} pointerEvents="box-none">
            <Pressable style={styles.utilBtn} accessibilityRole="button" accessibilityLabel="Status"
              accessibilityHint="Lê vida, colete, dinheiro, estrelas e arma" onPress={statusReport}>
              <Text style={styles.utilText} maxFontSizeMultiplier={1.3}>STATUS</Text>
            </Pressable>
            <Pressable style={styles.utilBtn} accessibilityRole="button" accessibilityLabel="Onde estou"
              accessibilityHint="Descreve o bairro, a direção e o que há por perto" onPress={whereAmI}>
              <Text style={styles.utilText} maxFontSizeMultiplier={1.3}>ONDE ESTOU</Text>
            </Pressable>
            <Pressable style={styles.utilBtn} accessibilityRole="button" accessibilityLabel="Ao redor"
              accessibilityHint="Diz onde há paredes e o que existe por perto: carros, policiais e lugares" onPress={lookAround}>
              <Text style={styles.utilText} maxFontSizeMultiplier={1.3}>AO REDOR</Text>
            </Pressable>
            <Pressable style={styles.utilBtn} accessibilityRole="button" accessibilityLabel="Missão"
              accessibilityHint="Repete o objetivo atual e a direção do destino" onPress={missionReport}>
              <Text style={styles.utilText} maxFontSizeMultiplier={1.3}>MISSÃO</Text>
            </Pressable>
            <Pressable style={styles.utilBtn} accessibilityRole="button" accessibilityLabel={pocketName(g.current.outfit).replace(/^bolso /, "Bolso ")}
              accessibilityHint="Abre o bolso na hora: carteira, documento, cartões, moedas, chaves e fone de ouvido" onPress={openPocket}>
              <Text style={styles.utilText} maxFontSizeMultiplier={1.3}>BOLSO</Text>
            </Pressable>
            <Pressable style={styles.utilBtn} accessibilityRole="button" accessibilityLabel="Mochila"
              accessibilityHint="Abre a mochila na hora: guardar e pegar objetos, vestir e tirar roupas" onPress={openBag}>
              <Text style={styles.utilText} maxFontSizeMultiplier={1.3}>MOCHILA</Text>
            </Pressable>
            <Pressable style={styles.utilBtn} accessibilityRole="button" accessibilityLabel="Pedestre"
              accessibilityHint="Pergunte ao pedestre mais próximo onde ficam lugares, que horas são e onde você está" onPress={openPeople}>
              <Text style={styles.utilText} maxFontSizeMultiplier={1.3}>PEDESTRE</Text>
            </Pressable>
            <Pressable style={styles.utilBtn} accessibilityRole="button" accessibilityLabel="Celular"
              accessibilityHint="Abre o celular: guia GPS, banco, chamar carro, conversar, rádio e conquistas" onPress={openPhone}>
              <Text style={styles.utilText} maxFontSizeMultiplier={1.3}>CELULAR</Text>
            </Pressable>
            <Pressable
              style={styles.utilBtn}
              accessibilityRole="button"
              accessibilityLabel="Menu"
              accessibilityHint="Abre o menu: salvar o jogo, controles por botões e conta"
              onPress={() => { saveNow(false); setMenuOpen(true); }}
            >
              <Text style={styles.utilText} maxFontSizeMultiplier={1.3}>MENU</Text>
            </Pressable>
          </View>

          <View style={styles.rightZone} pointerEvents="box-none">
            <Pressable
              style={[styles.btn, styles.btnEnter]}
              accessibilityRole="button"
              accessibilityLabel={player.inCar ? 'Sair do carro' : 'Entrar no carro'}
              accessibilityHint="Entra no carro mais próximo ou sai do carro em que você está"
              onPress={() => { input.current.enterPressed = true; }}
            >
              <Text style={styles.btnText} maxFontSizeMultiplier={1.3}>{player.inCar ? 'SAIR DO\nCARRO' : 'ENTRAR\nNO CARRO'}</Text>
            </Pressable>
            <Pressable
              style={[styles.btn, styles.btnPlace]}
              accessibilityRole="button"
              accessibilityLabel="Entrar"
              accessibilityHint="Entra no lugar mais próximo: casa, loja, banco, igreja, ponto de ônibus, píer e outros"
              onPress={() => { input.current.placePressed = true; }}
            >
              <Text style={styles.btnText} maxFontSizeMultiplier={1.3}>ENTRAR</Text>
            </Pressable>
            <Pressable
              style={[styles.btn, styles.btnJump]}
              accessibilityRole="button"
              accessibilityLabel="Pular"
              accessibilityHint="Dá um pulo no lugar"
              onPress={doJump}
            >
              <Text style={styles.btnText} maxFontSizeMultiplier={1.3}>PULAR</Text>
            </Pressable>
            <Pressable
              style={[styles.btn, styles.btnWalk, !input.current.run && styles.btnOn]}
              accessibilityRole="button"
              accessibilityLabel="Andar"
              accessibilityHint="Volta a andar devagar, depois de correr"
              onPress={walkMode}
            >
              <Text style={styles.btnText} maxFontSizeMultiplier={1.3}>ANDAR</Text>
            </Pressable>
            {!player.inCar && (
              <Pressable
                style={[styles.btn, styles.btnSneak, input.current.mode === 'furtivo' && styles.btnOn]}
                accessibilityRole={srEnabled ? 'switch' : 'button'}
                accessibilityLabel="Andar furtivo"
                accessibilityHint="Liga ou desliga o andar furtivo, na ponta dos pés, devagar e em silêncio"
                accessibilityState={srEnabled ? { checked: input.current.mode === 'furtivo' } : undefined}
                onPress={() => toggleMode('furtivo')}
              >
                <Text style={styles.btnText} maxFontSizeMultiplier={1.3}>FURTIVO</Text>
              </Pressable>
            )}
            {!player.inCar && (
              <Pressable
                style={[styles.btn, styles.btnSlow, input.current.mode === 'lento' && styles.btnOn]}
                accessibilityRole={srEnabled ? 'switch' : 'button'}
                accessibilityLabel="Caminhada lenta"
                accessibilityHint="Liga ou desliga a caminhada lenta, sem pressa"
                accessibilityState={srEnabled ? { checked: input.current.mode === 'lento' } : undefined}
                onPress={() => toggleMode('lento')}
              >
                <Text style={styles.btnText} maxFontSizeMultiplier={1.3}>DEVAGAR</Text>
              </Pressable>
            )}
            {!player.inCar && (
              <Pressable
                style={[styles.btn, styles.btnFront]}
                accessibilityRole="button"
                accessibilityLabel="Andar para a frente"
                accessibilityHint="Anda para o lado em que você está virado, até você tocar em Parar"
                onPressIn={() => { if (!srRef.current) { const f = goFront(); dirStart(f[0], f[1]); } }}
                onPressOut={() => { if (!srRef.current) dirEnd(0, 0); }}
                onPress={() => { if (srRef.current) { const f = goFront(); dirActivate(f[0], f[1]); say('Andando para a frente, ' + faceTxt() + '.'); } }}
              >
                <Text style={styles.btnText} maxFontSizeMultiplier={1.3}>FRENTE</Text>
              </Pressable>
            )}
            {!player.inCar && (
              <Pressable
                style={[styles.btn, styles.btnBack]}
                accessibilityRole="button"
                accessibilityLabel="Andar para trás"
                accessibilityHint="Anda de costas, sem virar, até você tocar em Parar"
                onPressIn={() => { if (!srRef.current) backStart(); }}
                onPressOut={() => { if (!srRef.current) { input.current.joyX = 0; input.current.joyY = 0; input.current.backward = false; } }}
                onPress={backActivate}
              >
                <Text style={styles.btnText} maxFontSizeMultiplier={1.3}>ATRÁS</Text>
              </Pressable>
            )}
            <Pressable
              style={[styles.btn, styles.btnRun, !!input.current.run && styles.btnOn]}
              accessibilityRole={srEnabled ? 'switch' : 'button'}
              accessibilityLabel="Correr"
              accessibilityHint={srEnabled ? 'Liga ou desliga a corrida' : 'Segure para correr'}
              accessibilityState={srEnabled ? { checked: !!input.current.run } : undefined}
              onPressIn={() => { if (!srRef.current) { input.current.run = true; input.current.mode = 'normal'; } }}
              onPressOut={() => { if (!srRef.current) input.current.run = false; }}
              onPress={() => { if (srRef.current) { input.current.run = !input.current.run; if (input.current.run) input.current.mode = 'normal'; say(input.current.run ? 'Corrida ligada.' : 'Corrida desligada.'); } }}
            >
              <Text style={styles.btnText} maxFontSizeMultiplier={1.3}>CORRER</Text>
            </Pressable>
            <Pressable
              style={[styles.btn, styles.btnPunch]}
              accessibilityRole="button"
              accessibilityLabel="Socar"
              accessibilityHint="Soca na direção em que você está virado"
              onPress={() => { input.current.punchPressed = true; }}
            >
              <Text style={styles.btnText} maxFontSizeMultiplier={1.3}>SOCO</Text>
            </Pressable>
            <Pressable
              style={[styles.btn, styles.btnShoot]}
              accessibilityRole="button"
              accessibilityLabel="Atirar"
              accessibilityHint="Atira na direção em que você está virado"
              onPressIn={() => { if (!srRef.current) input.current.shootHeld = true; }}
              onPressOut={() => { if (!srRef.current) input.current.shootHeld = false; }}
              onPress={shootOnce}
            >
              <Text style={styles.btnText} maxFontSizeMultiplier={1.3}>ATIRAR</Text>
            </Pressable>
          </View>

          {/* MENU DO JOGO */}
          <Modal visible={menuOpen} transparent animationType="fade" onRequestClose={() => setMenuOpen(false)}>
            <View style={styles.menuOverlay}>
              <View style={styles.menuBox} accessibilityViewIsModal>
                <Text style={styles.menuTitle} accessibilityRole="header">Menu</Text>
                <Text style={styles.menuDesc}>
                  {user ? 'Conta neste aparelho: ' + user.name + '.' : 'Jogando sem conta.'} O progresso fica salvo só neste aparelho. {saveMsg}
                </Text>
                <Pressable style={styles.menuOpt} onPress={() => { const s = g.current; const r = s.addrRate || 0.75; s.addrRate = r > 0.7 ? 0.55 : r > 0.6 ? 1.0 : 0.75; const nm = s.addrRate < 0.6 ? 'muito devagar' : s.addrRate < 0.9 ? 'devagar' : 'normal'; AudioEngine.speakAddress('Endereço falado ' + nm + '.', s.addrRate); setUi(u => u + 1); }} accessibilityRole="button" accessibilityLabel={'Velocidade da voz do endereço: ' + ((g.current.addrRate || 0.75) < 0.6 ? 'muito devagar' : (g.current.addrRate || 0.75) < 0.9 ? 'devagar' : 'normal')} accessibilityHint="Toque para trocar entre muito devagar, devagar e normal">
                  <Text style={styles.menuOptText}>Velocidade do endereço</Text>
                </Pressable>
                <Pressable style={styles.menuOpt} onPress={() => { const s = g.current; s.voiceMode = s.voiceMode === 'reader' ? 'game' : 'reader'; if (s.voiceMode === 'reader') { try { AccessibilityInfo.announceForAccessibility('Mensagens pelo leitor de tela, o TalkBack.'); } catch (e) {} } else AudioEngine.speakGame('Mensagens pela voz do jogo, que sai pelo fone.'); setUi(u => u + 1); }} accessibilityRole="button" accessibilityLabel={'Voz das mensagens: ' + (g.current.voiceMode === 'reader' ? 'leitor de tela' : 'voz do jogo, que sai pelo fone')} accessibilityHint="Toque para trocar entre a voz do jogo, que acompanha o fone, e a voz do leitor de tela">
                  <Text style={styles.menuOptText}>Voz das mensagens</Text>
                </Pressable>
                <Pressable style={styles.menuOpt} onPress={openPocket} accessibilityRole="button" accessibilityLabel="Carteira e bolso" accessibilityHint="Abre o bolso: carteira de couro, documento, cartões, moedas e chaves">
                  <Text style={styles.menuOptText}>Carteira e bolso</Text>
                </Pressable>
                <Pressable style={styles.menuOpt} onPress={openPhone} accessibilityRole="button" accessibilityLabel="Abrir celular" accessibilityHint="Guia GPS, banco, chamar carro, conversar, rádio e conquistas">
                  <Text style={styles.menuOptText}>Abrir celular</Text>
                </Pressable>
                <Pressable style={styles.menuOpt} onPress={() => { const c = g.current.char || {}; setDraft({ gender: c.gender || null, skin: c.skin || 'morena_clara', hair: c.hair || 'castanho', hairLen: c.hairLen || 'curto', outfit: 0, keep: true, keepAvail: true, kidsOn: !!(g.current.home.kids && g.current.home.kids.length), kids: (g.current.home.kids || []).map(k => Object.assign({}, k)) }); setMenuOpen(false); setCharOpen(true); }} accessibilityRole="button" accessibilityLabel="Perfil: mudar gênero e aparência do personagem" accessibilityHint="Escolha masculino ou feminino, pele e cabelo. O jogo passa a tratar você de acordo com a escolha">
                  <Text style={styles.menuOptText}>Perfil: gênero e aparência</Text>
                </Pressable>
                {!!(g.current.home.kidsOut && g.current.home.kidsOut.length) && <Pressable style={styles.menuOpt} onPress={() => { g.current.home.kidsOut = []; g.current.kidTrail = []; setMenuOpen(false); narrate('Você leva as crianças de volta para casa, de mãos dadas, e deixa todas em segurança no quarto.'); refresh(); }} accessibilityRole="button" accessibilityLabel="Levar as crianças de volta para casa" accessibilityHint="As crianças param de te acompanhar no mapa e voltam para casa">
                  <Text style={styles.menuOptText}>Levar as crianças de volta para casa</Text>
                </Pressable>}
                <Pressable style={styles.menuOpt} onPress={() => { setMenuOpen(false); openBag(); }} accessibilityRole="button" accessibilityLabel="Abrir mochila" accessibilityHint="Vê e veste as roupas que você comprou">
                  <Text style={styles.menuOptText}>Abrir mochila</Text>
                </Pressable>
                <Pressable style={styles.menuOpt} onPress={() => saveNow(true)} accessibilityRole="button" accessibilityLabel="Salvar agora">
                  <Text style={styles.menuOptText}>Salvar agora</Text>
                </Pressable>
                <Pressable style={styles.menuOpt} onPress={toggleButtons} accessibilityRole="switch"
                  accessibilityLabel="Controles por botões" accessibilityState={{ checked: controlsByButtons }}
                  accessibilityHint={srEnabled ? 'Sempre ligado com leitor de tela' : 'Troca o joystick por botões de direção'}>
                  <Text style={styles.menuOptText}>Controles por botões: {controlsByButtons ? 'ligado' : 'desligado'}</Text>
                </Pressable>
                <Pressable style={styles.menuOpt} onPress={() => { setLowFx(v => !v); say(lowFx ? 'Modo economia desligado.' : 'Modo economia ligado. Menos efeitos e menos quadros por segundo.'); }} accessibilityRole="switch"
                  accessibilityLabel="Modo economia" accessibilityState={{ checked: lowFx }}
                  accessibilityHint="Deixa o jogo mais leve em aparelhos fracos, com menos chuva e menos fumaça">
                  <Text style={styles.menuOptText}>Modo economia: {lowFx ? 'ligado' : 'desligado'}</Text>
                </Pressable>
                {user ? (
                  <Pressable style={styles.menuOpt} onPress={() => leaveToAuth(true)} accessibilityRole="button"
                    accessibilityLabel="Sair da conta" accessibilityHint="Salva o jogo e volta para a tela de entrada">
                    <Text style={styles.menuOptText}>Sair da conta</Text>
                  </Pressable>
                ) : (
                  <Pressable style={styles.menuOpt} onPress={() => leaveToAuth(false)} accessibilityRole="button"
                    accessibilityLabel="Entrar ou criar conta" accessibilityHint="Salva o jogo e volta para a tela de entrada">
                    <Text style={styles.menuOptText}>Entrar ou criar conta</Text>
                  </Pressable>
                )}
                <Pressable style={[styles.menuOpt, styles.menuClose]} onPress={() => setMenuOpen(false)} accessibilityRole="button" accessibilityLabel="Continuar jogando">
                  <Text style={styles.menuOptText}>Continuar jogando</Text>
                </Pressable>
              </View>
            </View>
          </Modal>

          {/* DENTRO DE CASAS E LOJAS */}
          <Modal visible={!!interior && !bagOpen} animationType="slide" onRequestClose={() => { if (interior) narrate(roomIntro(interior.shop, interior.room)); }}>
            {interior ? (() => {
              const sh = interior.shop, place = PLACES[sh.type], room = place.rooms[interior.room];
              const isHouse = sh.type === 'house';
              const isNewPlace = PLACE_TYPES.includes(sh.type);
              const hasObjs = isHouse || isNewPlace;
              const live = isNewPlace || (isHouse && sh.bought);
              const ctx = hasObjs ? homeCtx(sh, interior.room) : null;
              const objs = isHouse ? houseObjects(interior.room, ctx) : isNewPlace ? placeObjects(sh.type, interior.room, ctx) : [];
              const obj = hasObjs && objKey ? objs.find(o => o.key === objKey) : null;
              const handTxt = live ? handText(s.home) : '';
              const hActs = live ? handActions(ctx) : [];
              const extra = roomExtra(sh, interior.room);
              if (isHouse && sh.bought && houseMap) {
                return (
                  <View style={styles.inRoot} accessibilityViewIsModal>
                    <ScrollView contentContainerStyle={styles.inScroll}>
                      <Text style={[styles.inPlace, isHouse && sh.bought ? { color: houseTheme(sh).hex } : null]}>{sh.label}</Text>
                      <Text style={styles.inTitle} accessibilityRole="header">Mapa da casa</Text>
                      <Text style={styles.inDesc}>Você está em: {room.name}. Escolha um cômodo para ir direto até lá.</Text>
                      {!!iMsg && <Text style={styles.inMsg} accessibilityLiveRegion={g.current.voiceMode === 'reader' ? 'polite' : 'none'}>{iMsg}</Text>}
                      {Object.keys(place.rooms).map(k => <PBtn key={'m' + k} label={(k === interior.room ? 'Você está aqui: ' : 'Ir para: ') + place.rooms[k].name} onPress={() => goRoom(k, false)} />)}
                      <PBtn alt label="Ouvir o que está ligado na casa inteira" onPress={() => inform(houseSummary(s.home))} />
                      <PBtn alt label="Desligar tudo na casa inteira" hint="Fecha e desliga tudo em todos os cômodos, inclusive as luzes" onPress={() => { const done = offAllHouse(s.home); inform(done.length ? 'Você desligou ou fechou na casa inteira: ' + done.join(', ') + '.' : 'Já está tudo desligado.'); }} />
                      <PBtn alt label={'Voltar para ' + room.name} onPress={() => { setHouseMap(false); setIMsg(''); narrate('Você voltou para ' + room.name + '.'); }} />
                    </ScrollView>
                  </View>
                );
              }
              if (obj) {
                const oa = live ? obj.actions() : [];
                return (
                  <View style={styles.inRoot} accessibilityViewIsModal>
                    <ScrollView contentContainerStyle={styles.inScroll} keyboardShouldPersistTaps="handled">
                      <Text style={styles.inPlace}>{room.name}</Text>
                      <Text style={styles.inTitle} accessibilityRole="header">{obj.name}</Text>
                      <Text style={styles.inDesc}>{fixPocket(obj.desc())}</Text>
                      {isHouse && !sh.bought && <Text style={styles.inExtra}>Esta casa ainda não é sua. Por enquanto você só pode olhar.</Text>}
                      {!!iMsg && <Text style={styles.inMsg} accessibilityLiveRegion={g.current.voiceMode === 'reader' ? 'polite' : 'none'}>{iMsg}</Text>}
                      {!!handTxt && <Text style={styles.inExtra}>{handTxt}</Text>}
                      {oa.length > 0 && <Text style={styles.inH} accessibilityRole="header">O que fazer com {obj.name}</Text>}
                      {oa.map((a, i) => <PBtn key={'oa' + i} label={a.label} hint={a.hint} onPress={a.onPress} />)}
                      {hActs.length > 0 && <Text style={styles.inH} accessibilityRole="header">Com o que está na sua mão</Text>}
                      {hActs.map((a, i) => <PBtn key={'ha' + i} alt label={a.label} hint={a.hint} onPress={a.onPress} />)}
                      <PBtn alt label={'Voltar para ' + room.name} onPress={() => { setObjKey(null); setIMsg(''); narrate('Você voltou para ' + room.name + '.'); }} />
                    </ScrollView>
                  </View>
                );
              }
              const acts = roomActions(sh, interior.room);
              return (
                <View style={styles.inRoot} accessibilityViewIsModal>
                  <ScrollView contentContainerStyle={styles.inScroll} keyboardShouldPersistTaps="handled">
                    <Text style={[styles.inPlace, isHouse && sh.bought ? { color: houseTheme(sh).hex } : null]}>{sh.label}</Text>
                    <Text style={styles.inTitle} accessibilityRole="header">{room.name}</Text>
                    <Text style={styles.inDesc}>{isHouse && sh.bought ? themedDesc(room.desc, sh) : room.desc}</Text>
                    {isHouse && sh.bought && !!presenceText(s.home, interior.room) && <Text style={styles.inExtra}>{presenceText(s.home, interior.room).trim()}</Text>}
                    {isHouse && sh.bought && interior.room === 'infantil' && <BunkScene list={kidsBedList(s.home)} hex={houseTheme(sh).hex} />}
                    {!!extra && <Text style={styles.inExtra}>{extra}</Text>}
                    {!!handTxt && <Text style={styles.inExtra}>{handTxt}</Text>}
                    {!!iMsg && <Text style={styles.inMsg} accessibilityLiveRegion={g.current.voiceMode === 'reader' ? 'polite' : 'none'}>{iMsg}</Text>}
                    {acts.length > 0 && <Text style={styles.inH} accessibilityRole="header">{isHouse ? 'Compra' : 'Aqui'}</Text>}
                    {acts.map((a, i) => <PBtn key={'a' + i} label={a.label} hint={a.hint} onPress={a.onPress} />)}
                    {objs.map(o => {
                      const oa = live ? o.actions() : [];
                      return (
                        <View key={o.key} style={{ marginTop: 14 }}>
                          <Text style={styles.inH} accessibilityRole="header">{o.name}</Text>
                          <Text style={styles.inDesc}>{fixPocket(o.desc())}</Text>
                          {oa.map((a, i) => <PBtn key={o.key + i} label={a.label} hint={a.hint} onPress={() => { const was = Object.values(s.home.safes || {}).some(x => x && x.open); a.onPress(); AudioEngine.houseSound(a.label); if (o.key === 'computador' && !/^(Examinar|Levantar|Desligar)/.test(a.label)) AudioEngine.keyboard(); if (!was && Object.values(s.home.safes || {}).some(x => x && x.open)) AudioEngine.houseSound('Fechar a porta do cofre'); }} />)}
                        </View>
                      );
                    })}
                    {(room.things || []).map((t, i) => (
                      <View key={'t' + i} style={{ marginTop: 14 }}>
                        <Text style={styles.inH} accessibilityRole="header">{t.name}</Text>
                        <Text style={styles.inDesc}>{t.desc}</Text>
                        <PBtn alt label={'Olhar ' + t.name} onPress={() => inform(t.name + '. ' + t.desc)} />
                      </View>
                    ))}
                    {hActs.length > 0 && <Text style={styles.inH} accessibilityRole="header">Com o que está na sua mão</Text>}
                    {hActs.map((a, i) => <PBtn key={'ha' + i} alt label={a.label} hint={a.hint} onPress={a.onPress} />)}
                    {isHouse && sh.bought && <PBtn alt label="Desligar tudo que está ligado neste cômodo" hint="Fogão, forno, televisão, chuveiro, torneiras e luz" onPress={() => { const done = offAll(s.home, interior.room); inform(done.length ? 'Você desligou ou fechou: ' + done.join(', ') + '.' : 'Não há nada ligado neste cômodo.'); }} />}
                    <Text style={styles.inH} accessibilityRole="header">Portas e passagens</Text>
                    {room.exits.map((e, i) => <PBtn key={'e' + i} alt label={e.label} onPress={() => goRoom(e.to, e.door)} />)}
                    <Text style={styles.inH} accessibilityRole="header">Outros</Text>
                    {isHouse && sh.bought && <PBtn alt label="Mapa da casa: ir direto para outro cômodo" hint="Lista todos os cômodos, mostra o que está ligado e desliga tudo na casa" onPress={() => { setHouseMap(true); setIMsg(''); narrate('Mapa da casa. Escolha um cômodo.'); }} />}
                    <PBtn alt label="Abrir a mochila" hint="Vê as roupas que você carrega e veste uma delas" onPress={openBag} />
                    <PBtn alt label="Ouvir a descrição do cômodo de novo" onPress={() => narrate(roomIntro(sh, interior.room))} />
                  </ScrollView>
                </View>
              );
            })() : <View />}
          </Modal>

          {/* BOLSO E CARTEIRA */}
          <Modal visible={pocketOpen} animationType="slide" onRequestClose={closePocket}>
            <View style={styles.inRoot} accessibilityViewIsModal>
              <ScrollView contentContainerStyle={styles.inScroll}>
                <Text style={styles.inTitle} accessibilityRole="header">{s.wallet === 'open' ? 'Carteira aberta' : s.wallet === 'hand' ? 'Carteira na mão' : 'Bolso ' + pocketName(s.outfit).replace(/^bolso /, '')}</Text>
                <Text style={styles.inDesc}>
                  {s.wallet === 'pocket' ? pocketPhrase('No bolso',s.outfit)+' há uma carteira de couro marrom, um chaveiro e um fone de ouvido branco, solto, fora da carteira. ' + keysText()
                    : s.wallet === 'away' ? 'A carteira não está no seu bolso agora. Ela está em outro lugar ou na sua mão.'
                    : s.wallet === 'hand' ? 'Você segura a carteira de couro marrom, fechada. O chaveiro continua ' + pocketPhrase('no bolso', s.outfit) + '.'
                    : walletContents()}
                </Text>
                {!!iMsg && <Text style={styles.inMsg} accessibilityLiveRegion={g.current.voiceMode === 'reader' ? 'polite' : 'none'}>{iMsg}</Text>}
                <Text style={styles.inExtra}>{pocketContentsText()}</Text>
                {s.wallet === 'pocket' && (
                  <>
                    <PBtn label="Pegar a carteira na mão para abrir" onPress={walletTake} />
                    <PBtn label="Tirar a carteira do bolso para largar em outro lugar" hint="Fica na sua mão; depois você pode pôr na mesa, no chão, na mochila ou no bolso de outra roupa" onPress={() => pocketTake('carteira')} />
                  </>
                )}
                {!s.out.chaveiro && <PBtn label="Ouvir o que tem no chaveiro" onPress={() => inform(keysText())} />}
                {!s.out.chaveiro && <PBtn label="Tirar o chaveiro do bolso" hint="Fica na sua mão; depois você pode largar em qualquer lugar" onPress={() => pocketTake('chaveiro')} />}
                {!s.out.fone_ouvido && !s.gear.fone && <PBtn label="Tirar o fone de ouvido do bolso, sem colocar" hint="Fica na sua mão" onPress={() => pocketTake('fone_ouvido')} />}
                {POCKET_IDS.filter(k => s.out[k] && holdingIds(s.home).includes(k)).map(k => <PBtn key={'pp' + k} alt label={'Guardar ' + itemName(k) + ' no bolso'} onPress={() => pocketPut(k)} />)}
                {s.wallet === 'hand' && (
                  <>
                    <PBtn label="Abrir a carteira" onPress={walletOpenIt} />
                    <PBtn alt label="Guardar a carteira no bolso" onPress={walletStash} />
                  </>
                )}
                {s.wallet !== 'open' && (
                  <PBtn label={s.gear.fone ? 'Tirar o fone de ouvido' : 'Colocar o fone de ouvido'} hint="Com o fone, a rádio do celular toca em qualquer lugar" onPress={toggleFone} />
                )}
                {s.wallet === 'open' && (
                  <>
                    <PBtn label="Ler o documento de identidade" onPress={readId} />
                    <PBtn label="Contar o dinheiro e as moedas" onPress={() => inform('Você conta ' + Math.floor(s.money) + ' em notas e ' + s.coins + ' moedas.')} />
                    <PBtn label="Olhar o cartão de débito" onPress={() => inform('Cartão de débito de plástico azul, final 4821, ligado ao saldo do banco: ' + Math.floor(s.bank) + '.')} />
                    <PBtn label="Olhar o cartão de crédito" onPress={() => inform('Cartão de crédito preto, final 7305. Limite de ' + s.credit.limit + ', fatura de ' + Math.floor(s.credit.used) + ', disponível ' + Math.floor(s.credit.limit - s.credit.used) + '.')} />
                    <Text style={styles.inH} accessibilityRole="header">Forma de pagamento nas compras</Text>
                    {['dinheiro', 'debito', 'credito', 'pix'].map(m => (
                      <PBtn key={m} alt={s.payMethod !== m} label={'Pagar com ' + PAY_NAMES[m] + (s.payMethod === m ? ', selecionado' : '')} onPress={() => setPay(m)} />
                    ))}
                    <PBtn label="Pagar a fatura do crédito com o saldo do banco" onPress={payBill} />
                    <PBtn label="Dar 2 moedas ao pedestre mais próximo" onPress={giveCoins} />
                    <PBtn alt label="Fechar a carteira" onPress={walletCloseIt} />
                  </>
                )}
                <PBtn alt label="Fechar o bolso" hint="Guarda a carteira e fecha esta tela" onPress={closePocket} />
              </ScrollView>
            </View>
          </Modal>

          {/* CRIAÇÃO DO PERSONAGEM */}
          <Modal visible={charOpen} animationType="slide" onRequestClose={() => {}}>
            <View style={styles.inRoot} accessibilityViewIsModal>
              <ScrollView contentContainerStyle={styles.inScroll}>
                <Text style={styles.inTitle} accessibilityRole="header">Criar personagem</Text>
                <Text style={styles.inDesc}>Escolha como é o seu personagem. O jogo vai falar com você no masculino ou no feminino, conforme a sua escolha. Depois toque em Começar a jogar.</Text>
                <Text style={styles.inExtra} accessibilityRole="header">Gênero</Text>
                {[['m', 'Homem'], ['f', 'Mulher']].map(([v, n]) => <PBtn key={'g' + v} alt={draft.gender !== v} label={n + (draft.gender === v ? ', escolhido' : '')} onPress={() => setDraft(Object.assign({}, draft, { gender: v, outfit: 0 }))} />)}
                <Text style={styles.inExtra} accessibilityRole="header">Pele</Text>
                {SKIN_OPTIONS.map(o => <PBtn key={'sk' + o.id} alt={draft.skin !== o.id} label={o.name + (draft.skin === o.id ? ', escolhida' : '')} onPress={() => setDraft(Object.assign({}, draft, { skin: o.id }))} />)}
                <Text style={styles.inExtra} accessibilityRole="header">Cor do cabelo</Text>
                {HAIR_OPTIONS.map(o => <PBtn key={'hr' + o.id} alt={draft.hair !== o.id} label={'Cabelo ' + o.name + (draft.hair === o.id ? ', escolhido' : '')} onPress={() => setDraft(Object.assign({}, draft, { hair: o.id }))} />)}
                <Text style={styles.inExtra} accessibilityRole="header">Tamanho do cabelo</Text>
                {HAIR_LENGTHS.map(o => <PBtn key={'hl' + o.id} alt={draft.hairLen !== o.id} label={'Cabelo ' + o.name + (draft.hairLen === o.id ? ', escolhido' : '')} onPress={() => setDraft(Object.assign({}, draft, { hairLen: o.id }))} />)}
                {!!draft.gender && <Text style={styles.inExtra} accessibilityRole="header">Roupa inicial</Text>}
                {!!draft.gender && START_OUTFITS[draft.gender].map((o, i) => <PBtn key={'of' + i} alt={draft.keep || draft.outfit !== i} label={o.name + (!draft.keep && draft.outfit === i ? ', escolhida' : '')} onPress={() => setDraft(Object.assign({}, draft, { outfit: i, keep: false }))} />)}
                {!!draft.gender && !!draft.keepAvail && <PBtn alt={!draft.keep} label={'Manter a roupa que já estou usando' + (draft.keep ? ', escolhido' : '')} onPress={() => setDraft(Object.assign({}, draft, { keep: true }))} />}
                <Text style={styles.inExtra} accessibilityRole="header">Filhos</Text>
                <Text style={styles.inDesc}>É opcional. Se escolher ter filhos, eles moram com você, dormem no beliche do quarto das crianças, brincam pela casa e saem com você para passear.</Text>
                <PBtn alt={!!draft.kidsOn} label={'Não ter filhos' + (!draft.kidsOn ? ', escolhido' : '')} onPress={() => setDraft(Object.assign({}, draft, { kidsOn: false }))} />
                <PBtn alt={!draft.kidsOn} label={'Ter filhos' + (draft.kidsOn ? ', escolhido' : '')} onPress={() => setDraft(Object.assign({}, draft, { kidsOn: true, kids: (draft.kids && draft.kids.length) ? draft.kids : [{ name: 'Miguel', g: 'm', age: 4, skin: draft.skin || 'morena_clara', hair: 'castanho', hairLen: 'curto', eyes: 'castanhos' }, { name: 'Helena', g: 'f', age: 8, skin: draft.skin || 'morena_clara', hair: 'castanho', hairLen: 'longo', eyes: 'castanhos' }] }))} />
                {!!draft.kidsOn && [1, 2, 3, 4, 5, 6].map(n => <PBtn key={'kn' + n} alt={(draft.kids || []).length !== n} label={n + (n === 1 ? ' filho' : ' filhos') + ((draft.kids || []).length === n ? ', escolhido' : '')} onPress={() => { const base = [4, 8, 6, 10, 3, 12].map((age, i) => ({ name: KID_NAMES[i % 2 ? 'f' : 'm'][Math.floor(i / 2) % 3 + (i > 1 ? 1 : 0)], g: i % 2 ? 'f' : 'm', age, skin: draft.skin || 'morena_clara', hair: ['castanho', 'castanho', 'preto', 'loiro', 'ruivo', 'preto'][i], hairLen: i % 2 ? 'longo' : 'curto', eyes: ['castanhos', 'castanhos', 'pretos', 'azuis', 'verdes', 'mel'][i] })); const cur = draft.kids || []; setDraft(Object.assign({}, draft, { kids: base.map((b, i) => cur[i] || b).slice(0, n) })); }} />)}
                {!!draft.kidsOn && (draft.kids || []).map((k, i) => {
                  const up = (patch) => setDraft(Object.assign({}, draft, { kids: draft.kids.map((x, j) => (j === i ? Object.assign({}, x, patch) : x)) }));
                  const names = KID_NAMES[k.g] || KID_NAMES.m;
                  return (
                    <View key={'kid' + i} style={{ marginTop: 10 }}>
                      <Text style={styles.inExtra} accessibilityRole="header">{'Filho ' + (i + 1) + ': ' + k.name + ', ' + (k.g === 'f' ? 'menina' : 'menino') + ', ' + k.age + ' anos'}</Text>
                      {[['m', 'Menino'], ['f', 'Menina']].map(([v, n]) => <PBtn key={'kg' + i + v} alt={k.g !== v} label={n + (k.g === v ? ', escolhido' : '')} onPress={() => up({ g: v, name: KID_NAMES[v][i % KID_NAMES[v].length] })} />)}
                      <PBtn alt label={'Nome: ' + k.name + '. Toque para trocar o nome'} onPress={() => up({ name: names[(names.indexOf(k.name) + 1) % names.length] })} />
                      <PBtn alt label={'Idade: ' + k.age + ' anos. Toque para mudar a idade'} onPress={() => up({ age: KID_AGES[(KID_AGES.indexOf(k.age) + 1) % KID_AGES.length] })} />
                      {SKIN_OPTIONS.map(o => <PBtn key={'ks' + i + o.id} alt={k.skin !== o.id} label={'Filho ' + (i + 1) + ', ' + o.name + (k.skin === o.id ? ', escolhida' : '')} onPress={() => up({ skin: o.id })} />)}
                      {HAIR_OPTIONS.map(o => <PBtn key={'kh' + i + o.id} alt={k.hair !== o.id} label={'Filho ' + (i + 1) + ', cabelo ' + o.name + (k.hair === o.id ? ', escolhido' : '')} onPress={() => up({ hair: o.id })} />)}
                      {HAIR_LENGTHS.map(o => <PBtn key={'kl' + i + o.id} alt={k.hairLen !== o.id} label={'Filho ' + (i + 1) + ', cabelo ' + o.name + (k.hairLen === o.id ? ', escolhido' : '')} onPress={() => up({ hairLen: o.id })} />)}
                      {EYE_OPTIONS.map(o => <PBtn key={'ke' + i + o.id} alt={k.eyes !== o.id} label={'Filho ' + (i + 1) + ', ' + o.name + (k.eyes === o.id ? ', escolhido' : '')} onPress={() => up({ eyes: o.id })} />)}
                    </View>
                  );
                })}
                <PBtn label="Começar a jogar" hint="Cria o personagem e começa" onPress={finishChar} />
              </ScrollView>
            </View>
          </Modal>

          {/* PEDESTRES (separado do celular) */}
          <Modal visible={peopleOpen} animationType="slide" onRequestClose={closePeople}>
            <View style={styles.inRoot} accessibilityViewIsModal>
              <ScrollView contentContainerStyle={styles.inScroll}>
                <Text style={styles.inTitle} accessibilityRole="header">Pedestres</Text>
                <Text style={styles.inDesc}>{phoneDescription('pessoas')}</Text>
                {!!iMsg && <Text style={styles.inMsg} accessibilityLiveRegion={g.current.voiceMode === 'reader' ? 'polite' : 'none'}>{iMsg}</Text>}
                <PBtn label="Falar com o pedestre mais próximo" hint="Precisa estar a poucos passos dele" onPress={talkToCivilian} />
                <PBtn label="Perguntar onde fica a loja de roupas" onPress={() => askCivilian('roupas')} />
                <PBtn label="Perguntar onde fica a loja de armas" onPress={() => askCivilian('armas')} />
                <PBtn label="Perguntar onde fica a conveniência" onPress={() => askCivilian('conveniencia')} />
                <PBtn label="Perguntar onde fica a garagem" onPress={() => askCivilian('garagem')} />
                <PBtn label="Perguntar as horas e o dia" onPress={() => askCivilian('hora')} />
                <PBtn label="Perguntar onde você está" onPress={() => askCivilian('aqui')} />
                <PBtn alt label="Voltar para a rua" onPress={closePeople} />
              </ScrollView>
            </View>
          </Modal>

          {/* CELULAR */}
          <Modal visible={phoneOpen} animationType="slide" onRequestClose={() => { if (phoneScreen === 'home') closePhone(); else goPhone('home'); }}>
            <View style={styles.inRoot} accessibilityViewIsModal>
              <ScrollView contentContainerStyle={styles.inScroll}>
                <Text style={styles.inPlace}>Celular, bateria {Math.floor(batteryNow())} por cento</Text>
                <Text style={styles.inTitle} accessibilityRole="header">{PHONE_TITLES[phoneScreen]}</Text>
                <Text style={styles.inDesc}>{phoneDescription(phoneScreen)}</Text>
                {!!iMsg && <Text style={styles.inMsg} accessibilityLiveRegion={g.current.voiceMode === 'reader' ? 'polite' : 'none'}>{iMsg}</Text>}

                {phoneScreen === 'home' && (
                  <>
                    {[['mapa', 'Mapa', 'Guia por voz até lugares'], ['banco', 'Banco', 'Saldo, depósito e saque'], ['pix', 'Pix', 'Chave, enviar e extrato'], ['carros', 'Carros', 'Chamar um carro'],
                      ['encontros', 'Encontros', 'Conhecer alguém e namorar'], ['radio', 'Rádio', 'Estações do carro'], ['conquistas', 'Conquistas', 'Suas conquistas'],
                      ['stats', 'Estatísticas', 'Seus números'], ['relogio', 'Relógio', 'Hora e clima']].map(a => (
                      <PBtn key={a[0]} label={'Tocar no ícone ' + a[1]} hint={a[2]} onPress={() => goPhone(a[0])} />
                    ))}
                    <PBtn alt label={'Deslizar a tela para baixo: notificações, ' + s.notifs.length} onPress={() => goPhone('notif')} />
                    <PBtn alt label="Apertar o botão lateral: bloquear a tela e guardar o celular" onPress={closePhone} />
                  </>
                )}
                {phoneScreen === 'mapa' && (
                  <>
                    {GPS_KINDS.map(k => <PBtn key={k.k} label={'Guiar até: ' + k.label} hint="Fecha o celular e avisa a direção e a distância a cada poucos segundos" onPress={() => startGps(k.k, k.label)} />)}
                    {s.gps && <PBtn alt label="Desligar o guia" onPress={() => { s.gps = null; s.gpsPos = null; inform('Guia desligado.'); }} />}
                  </>
                )}
                {phoneScreen === 'banco' && (
                  <>
                    <PBtn label="Depositar tudo" onPress={() => deposit('all')} />
                    <PBtn label="Depositar 10 mil" onPress={() => deposit(10000)} />
                    <PBtn label="Sacar tudo" onPress={() => withdraw('all')} />
                    <PBtn label="Sacar 10 mil" onPress={() => withdraw(10000)} />
                    <PBtn label="Ver a fatura do cartão de crédito" hint="Fatura, limite e disponível" onPress={() => inform(billText())} />
                    <PBtn label="Pagar a fatura inteira com o saldo do banco" hint="Usa o saldo da conta para quitar o cartão de crédito" onPress={() => payBill()} />
                    <PBtn label="Pagar 1000 da fatura" onPress={() => payBill(1000)} />
                    <PBtn label="Pagar 5000 da fatura" onPress={() => payBill(5000)} />
                    {!s.pix.key && <PBtn label="Cadastrar minha chave Pix" hint="Necessária para receber Pix" onPress={registerPix} />}
                    <PBtn label="Fazer Pix de 100 para o pedestre mais próximo" hint="Precisa estar a poucos passos dele" onPress={() => pixSend(100)} />
                    <PBtn label="Fazer Pix de 500 para o pedestre mais próximo" onPress={() => pixSend(500)} />
                    <PBtn label="Ouvir o extrato do Pix" onPress={pixStatement} />
                  </>
                )}
                {phoneScreen === 'pix' && (
                  <>
                    {!s.pix.key && <PBtn label="Cadastrar minha chave Pix" hint="Necessária para receber Pix" onPress={registerPix} />}
                    <PBtn label="Fazer Pix de 100 para o pedestre mais próximo" hint="Precisa estar a poucos passos dele" onPress={() => pixSend(100)} />
                    <PBtn label="Fazer Pix de 500 para o pedestre mais próximo" onPress={() => pixSend(500)} />
                    <PBtn label="Fazer Pix de 2000 para o pedestre mais próximo" onPress={() => pixSend(2000)} />
                    <PBtn label="Ouvir o extrato do Pix" onPress={pixStatement} />
                  </>
                )}
                {phoneScreen === 'carros' && (
                  <>
                    <PBtn label="Chamar carro popular por 200" onPress={() => callCar('popular', 200)} />
                    <PBtn label="Chamar táxi por 150" onPress={() => callCar('taxi', 150)} />
                    <PBtn label="Chamar van por 600" onPress={() => callCar('van', 600)} />
                    <PBtn label="Chamar carro esportivo por 2500" onPress={() => callCar('esportivo', 2500)} />
                  </>
                )}
                {phoneScreen === 'encontros' && (
                  <>
                    {!s.love.who && <PBtn label="Conhecer Clara" hint="Conversar com Clara, de cabelo castanho ondulado" onPress={() => loveAct('f')} />}
                    {!s.love.who && <PBtn label="Conhecer Rafael" hint="Conversar com Rafael, alto e de barba curta" onPress={() => loveAct('m')} />}
                    {!!s.love.who && <PBtn label="Ouvir como está o relacionamento" onPress={() => inform(loveStatus(s.love))} />}
                    {!!s.love.who && <PBtn label="Mandar mensagem" hint="Aumenta o carinho um pouco" onPress={() => loveAct('msg')} />}
                    {!!s.love.who && <PBtn label="Enviar presente, 150" hint="Buquê e chocolates, paga com a forma atual" onPress={() => loveAct('gift')} />}
                    {!!s.love.who && <PBtn label={s.love.hand ? 'Soltar a mão de ' + PARTNERS[s.love.who].name : 'Dar a mão a ' + PARTNERS[s.love.who].name} hint="Precisa de carinho 15" onPress={holdHand} />}
                    {!!s.love.who && <PBtn label={'Levar ' + PARTNERS[s.love.who].name + ' até a sua casa'} hint="De mãos dadas, perto da sua casa. Precisa de carinho 25" onPress={leadHome} />}
                    {!!s.love.who && <PBtn label="Convidar para um encontro, 300" hint="Passeio pela praça e sorvete" onPress={() => loveAct('date')} />}
                    {!!s.love.who && !s.love.rel && <PBtn label="Pedir em namoro" hint="Precisa de carinho 50" onPress={() => loveAct('ask')} />}
                    {!!s.love.who && <PBtn alt label="Terminar o relacionamento" hint="Volta a não ter ninguém" onPress={() => loveAct('end')} />}
                  </>
                )}
                {phoneScreen === 'pessoas' && (
                  <>
                    <PBtn label="Perguntar onde fica a loja de roupas" onPress={() => askCivilian('roupas')} />
                    <PBtn label="Perguntar onde fica a loja de armas" onPress={() => askCivilian('armas')} />
                    <PBtn label="Perguntar onde fica a conveniência" onPress={() => askCivilian('conveniencia')} />
                    <PBtn label="Perguntar onde fica a garagem" onPress={() => askCivilian('garagem')} />
                    <PBtn label="Perguntar as horas e o dia" onPress={() => askCivilian('hora')} />
                    <PBtn label="Perguntar onde você está" onPress={() => askCivilian('aqui')} />
                  </>
                )}
                {phoneScreen === 'pessoas' && <PBtn label="Falar com o pedestre mais próximo" hint="Precisa estar a poucos passos dele" onPress={talkToCivilian} />}
                {phoneScreen === 'radio' && <PBtn label={'Trocar de estação. Agora: ' + RADIO_NAMES[s.radio]} onPress={cycleRadio} />}
                {phoneScreen === 'conquistas' && ACH.map(a => <Text key={a[0]} style={styles.inExtra}>{(s.ach[a[0]] ? 'Conquistada: ' : 'Bloqueada: ') + a[1] + '. ' + a[2]}</Text>)}
                {phoneScreen === 'notif' && (
                  <>
                    {s.notifs.slice().reverse().map((n, i) => <Text key={'n' + i} style={styles.inExtra}>{n}</Text>)}
                    {s.notifs.length > 0 && <PBtn label="Limpar notificações" onPress={() => { s.notifs = []; inform('Notificações limpas.'); }} />}
                  </>
                )}
                {phoneScreen !== 'home' && <PBtn alt label="Voltar para a tela inicial" onPress={() => goPhone('home')} />}
                {phoneScreen === 'home' ? null : <PBtn alt label="Bloquear a tela e guardar o celular" onPress={closePhone} />}
              </ScrollView>
            </View>
          </Modal>

          {/* MOCHILA */}
          <Modal visible={bagOpen} animationType="slide" onRequestClose={closeBag}>
            <View style={styles.inRoot} accessibilityViewIsModal>
              <ScrollView contentContainerStyle={styles.inScroll}>
                <Text style={styles.inTitle} accessibilityRole="header">Mochila</Text>
                <Text style={styles.inDesc}>{outfitText(s.outfit)}</Text>
                {!s.home.bag.zip.principal
                  ? <Text style={styles.inExtra}>A mochila está com o zíper principal fechado.</Text>
                  : <Text style={styles.inExtra}>{s.backpack.length ? 'Dentro da mochila: ' + namesOf(s.backpack) + '.' : 'Nenhuma roupa na mochila. Compre roupas numa Loja de Roupas.'}</Text>}
                {!s.home.bag.zip.principal && <PBtn label="Abrir o zíper da mochila" hint="Abre o compartimento principal, onde ficam as roupas" onPress={() => bagZip(true)} />}
                {!!iMsg && <Text style={styles.inMsg} accessibilityLiveRegion={g.current.voiceMode === 'reader' ? 'polite' : 'none'}>{iMsg}</Text>}
                {s.home.bag.zip.principal && s.backpack.map((id, i) => <PBtn key={'bk' + i} label={'Vestir ' + ITEM[id].name} hint={slotHint(id)} onPress={() => equipItem(id, true)} />)}
                {s.home.bag.zip.principal && ['coat', 'hat', 'glasses', 'neck', 'watch', 'socks', 'shoes'].filter(k => s.outfit[k]).map(k => <PBtn key={'to' + k} alt label={'Tirar ' + ITEM[s.outfit[k]].name + ' e guardar na mochila'} onPress={() => takeOff(k)} />)}
                <Text style={styles.inExtra}>{'A mochila tem quatro compartimentos: o principal, o bolso da frente e o bolso interno pequeno têm zíper, e o bolso lateral é de elástico. ' + handText(s.home) + ' ' + packText(s.home)}</Text>
                {bagItemActions(s.home, inform).map((a, i) => <PBtn key={'bi' + i} label={a.label} hint={a.hint} onPress={() => { a.onPress(); saveNow(false); }} />)}
                <Text style={styles.inExtra}>Na mochila também há um carregador portátil preto, com cabo, com {Math.floor(s.gear.pbank)} por cento de carga.</Text>
                <PBtn label={'Usar o carregador portátil no celular. Carga dele: ' + Math.floor(s.gear.pbank) + ' por cento'} hint="Carrega a bateria do celular, mesmo se ele estiver desligado" onPress={usePbank} />
                {s.home.bag.zip.principal && <PBtn label="Fechar o zíper da mochila" onPress={() => bagZip(false)} />}
                <PBtn alt label="Largar a mochila e voltar" hint="Fecha o zíper principal e volta ao jogo" onPress={closeBag} />
              </ScrollView>
            </View>
          </Modal>
        </>
      )}
    </View>
  );
}

// =========================================================
// SPRITES
// =========================================================
function houseThemeOf(shops, sh) { const hs = shops.filter(x => x.type === 'house'); return HOUSE_THEMES[Math.max(0, hs.indexOf(sh)) % HOUSE_THEMES.length]; }

function CarSprite({ car, screen, night, kids }) {
  const flash = Math.floor(Date.now() / 220) % 2 === 0;
  const dark = 'rgba(0,0,0,0.75)';
  return (
    <View style={{ position: 'absolute', left: screen.x - car.w, top: screen.y - car.w, width: car.w * 2, height: car.w * 2, alignItems: 'center', justifyContent: 'center' }}>
      <View style={{ transform: [{ rotate: car.angle + 'rad' }] }}>
        {night > 0.2 && <View style={{ position: 'absolute', left: car.w - 2, top: 1, width: 26, height: car.h - 2, backgroundColor: 'rgba(255,245,170,0.26)', borderTopRightRadius: 12, borderBottomRightRadius: 12 }} />}
        <View style={{ position: 'absolute', left: 4, top: -2, width: 9, height: 3, borderRadius: 1, backgroundColor: dark }} />
        <View style={{ position: 'absolute', left: 4, bottom: -2, width: 9, height: 3, borderRadius: 1, backgroundColor: dark }} />
        <View style={{ position: 'absolute', left: car.w - 14, top: -2, width: 9, height: 3, borderRadius: 1, backgroundColor: dark }} />
        <View style={{ position: 'absolute', left: car.w - 14, bottom: -2, width: 9, height: 3, borderRadius: 1, backgroundColor: dark }} />
        <View style={{ width: car.w, height: car.h, borderRadius: 5, backgroundColor: car.color, borderWidth: 1.5, borderColor: 'rgba(0,0,0,0.4)' }}>
          <View style={{ position: 'absolute', left: car.w * 0.3, top: 3, width: car.w * 0.26, height: car.h - 9, borderRadius: 3, backgroundColor: 'rgba(0,0,0,0.2)' }} />
          <View style={{ position: 'absolute', right: 8, top: 3, width: 8, height: car.h - 9, borderRadius: 2, backgroundColor: 'rgba(150,200,255,0.55)' }} />
          <View style={{ position: 'absolute', left: 4, top: 3, width: 3, height: car.h - 9, borderRadius: 1, backgroundColor: 'rgba(150,200,255,0.35)' }} />
          <View style={{ position: 'absolute', right: 0, top: 1, width: 3, height: 3, backgroundColor: '#fff59d' }} />
          <View style={{ position: 'absolute', right: 0, bottom: 1, width: 3, height: 3, backgroundColor: '#fff59d' }} />
          <View style={{ position: 'absolute', left: 0, top: 1, width: 2, height: 3, backgroundColor: '#d32f2f' }} />
          <View style={{ position: 'absolute', left: 0, bottom: 1, width: 2, height: 3, backgroundColor: '#d32f2f' }} />
          {(kids || []).slice(0, 3).map((k, j, arr) => (
            <View key={'ck' + j} style={{ position: 'absolute', left: car.w * 0.12, top: (car.h - 7) * ((j + 1) / (arr.length + 1)) - 0.5, width: 8, height: 8, borderRadius: 4, backgroundColor: k.skin, borderWidth: 2, borderColor: k.hair }} />
          ))}
          {car.type === 'taxi' && <View style={{ position: 'absolute', left: car.w / 2 - 6, top: car.h / 2 - 3, width: 10, height: 5, borderRadius: 1, backgroundColor: '#fff' }} />}
          {car.type === 'esportivo' && <View style={{ position: 'absolute', left: car.w * 0.45, top: car.h / 2 - 1, width: car.w * 0.4, height: 2, backgroundColor: 'rgba(255,255,255,0.7)' }} />}
          {car.isPolice && (
            <>
              <View style={{ position: 'absolute', left: car.w / 2 - 6, top: car.h / 2 - 5, width: 5, height: 10, backgroundColor: flash ? '#e53935' : '#5a1a1a' }} />
              <View style={{ position: 'absolute', left: car.w / 2 - 1, top: car.h / 2 - 5, width: 5, height: 10, backgroundColor: flash ? '#1a2a5a' : '#2979ff' }} />
            </>
          )}
        </View>
      </View>
    </View>
  );
}

function charSkin(c) { const x = c && SKIN_OPTIONS.find(k => k.id === c.skin); return x ? x.color : '#e0a37a'; }
function charHair(c) { const x = c && HAIR_OPTIONS.find(k => k.id === c.hair); return x ? x.color : '#2b1b10'; }
// Guarda-roupa inicial mais cheio: roupas, sapatos, roupas íntimas do gênero escolhido e roupões. Acontece uma vez por conta.
function seedWardrobe(st) {
  if (!st.char || !st.char.gender || !st.home || st.home.ws) return;
  const have = (id) => st.wardrobe.includes(id) || st.backpack.includes(id) || Object.values(st.outfit || {}).includes(id);
  const add = (ids) => ids.forEach(id => { if (ITEM[id] && forGender(ITEM[id], st.char.gender) && !have(id)) st.wardrobe.push(id); });
  add(ITEMS.filter(i => i.slot === 'under' && forGender(i, st.char.gender)).map(i => i.id));
  add(ITEMS.filter(i => i.slot === 'robe').map(i => i.id));
  add(['top_vermelha', 'top_preta', 'top_branca', 'top_verde', 'top_laranja', 'top_cinza', 'regata_branca', 'camisa_social', 'camiseta_listrada', 'casaco_moletom', 'casaco_jeans', 'blazer_preto', 'calca_jeans', 'calca_cinza', 'calca_bege', 'calca_social', 'short_jeans', 'short_preto', 'short_azul', 'meia_preta', 'meia_cinza', 'meia_listrada', 'tenis_preto', 'tenis_cinza', 'chinelo', 'chinelo_azul', 'sandalia_marrom', 'bota', 'bota_preta', 'sapato_social_preto', 'mocassim', 'bone_vermelho', 'bone_branco', 'chapeu_palha', 'gorro_preto']);
  st.home.ws = 1;
}
function outfitProps(o, hair) {
  const c = (k) => (o[k] && ITEM[o[k]] ? ITEM[o[k]].color : null);
  return {
    shirt: c('coat') || c('top') || '#d9b08c', cap: c('hat') || hair || '#2b1b10', pants: c('bottom') || '#2b3440',
    shorts: !!(o.bottom && ITEM[o.bottom] && ITEM[o.bottom].shorts), sock: c('socks'), shoe: c('shoes') || '#d9b08c',
  };
}

function DollSprite({ x, y, angle, legPhase, shirt, cap, skin, pants = '#2b3440', shorts = false, sock = '#dddddd', shoe = '#222222', scale = 1 }) {
  const swing = Math.sin(legPhase) * 5;
  const leg = (left, top) => (
    <View style={{ position: 'absolute', left, top, width: 4, height: 10 }}>
      <View style={{ height: shorts ? 3 : 5, backgroundColor: pants }} />
      <View style={{ height: shorts ? 2 : 0, backgroundColor: skin }} />
      <View style={{ height: 2, backgroundColor: sock || skin }} />
      <View style={{ height: 3, backgroundColor: shoe }} />
    </View>
  );
  return (
    <View style={{ position: 'absolute', left: x - 16, top: y - 20, width: 32, height: 40, alignItems: 'center', justifyContent: 'center', transform: scale !== 1 ? [{ scale }] : [] }}>
      <View style={{ width: 20, height: 4, borderRadius: 2, backgroundColor: 'rgba(0,0,0,0.35)', position: 'absolute', top: 26 }} />
      <View style={{ transform: [{ rotate: angle + 'rad' }] }}>
        <View style={{ width: 24, height: 24 }}>
          {leg(7, 12 + swing * 0.15)}
          {leg(13, 12 - swing * 0.15)}
          <View style={{ position: 'absolute', left: 4, top: 7 - swing * 0.1, width: 3, height: 8, backgroundColor: skin }} />
          <View style={{ position: 'absolute', left: 17, top: 7 + swing * 0.1, width: 3, height: 8, backgroundColor: skin }} />
          <View style={{ position: 'absolute', left: 6, top: 2, width: 12, height: 12, borderRadius: 3, backgroundColor: shirt }} />
          <View style={{ position: 'absolute', left: 6.5, top: -4, width: 11, height: 11, borderRadius: 5.5, backgroundColor: skin }} />
          <View style={{ position: 'absolute', left: 6, top: -6, width: 12, height: 6, borderTopLeftRadius: 6, borderTopRightRadius: 6, backgroundColor: cap }} />
        </View>
      </View>
    </View>
  );
}

function PBtn({ label, hint, onPress, alt }) {
  return (
    <Pressable style={[styles.inBtn, alt && styles.inBtnAlt]} accessibilityRole="button" accessibilityLabel={label} accessibilityHint={hint} onPress={onPress}>
      <Text style={styles.inBtnText} maxFontSizeMultiplier={1.4}>{label}</Text>
    </Pressable>
  );
}


// Desenho do beliche com as crianças deitadas, sentadas ou dormindo.
function BunkScene({ list, hex }) {
  const bed = (top) => {
    const kid = list.find(x => x.top === top);
    return (
      <View style={{ height: 62, marginVertical: 4, borderRadius: 8, backgroundColor: '#6b4a2b', padding: 6, justifyContent: 'center' }}>
        <View style={{ height: 42, borderRadius: 6, backgroundColor: '#90a4ae', flexDirection: 'row', alignItems: 'center', paddingLeft: 8, overflow: 'hidden' }}>
          <View style={{ width: 26, height: 30, borderRadius: 8, backgroundColor: '#fff', marginRight: 6 }} />
          {kid && (
            <View style={{ flexDirection: 'row', alignItems: 'center', flex: 1 }}>
              {kid.st === 'sentado'
                ? <View style={{ alignItems: 'center', marginRight: 4 }}><View style={{ width: 18, height: 18, borderRadius: 9, backgroundColor: '#f1c27d' }} /><View style={{ width: 20, height: 22, backgroundColor: kid.f ? '#e75480' : '#2e86de', borderRadius: 4 }} /></View>
                : <><View style={{ width: 20, height: 20, borderRadius: 10, backgroundColor: '#f1c27d', marginRight: 2 }} /><View style={{ flex: 1, height: 18, borderRadius: 9, backgroundColor: kid.covered || kid.st === 'dormindo' ? '#f7e6a1' : (kid.f ? '#e75480' : '#2e86de') }} /></>}
              <Text style={{ color: '#fff', fontSize: 12, marginLeft: 6 }}>{kid.st === 'dormindo' ? 'z z z' : ''}</Text>
            </View>
          )}
        </View>
      </View>
    );
  };
  return (
    <View importantForAccessibility="no-hide-descendants" accessibilityElementsHidden style={{ marginVertical: 10, padding: 8, borderRadius: 10, backgroundColor: '#3b2a18' }}>
      {bed(true)}
      {bed(false)}
    </View>
  );
}

function Minimap({ s }) {
  const W = 110;
  const scale = 0.036;
  const player = s.player;
  const items = [];
  for (const sh of s.shops) {
    const dx = (sh.x - player.x) * scale, dy = (sh.y - player.y) * scale;
    if (Math.hypot(dx, dy) > W / 2) continue;
    items.push({ key: 'sh' + sh.x + '_' + sh.y, x: W / 2 + dx, y: W / 2 + dy, color: sh.type === 'garage' ? '#4caf50' : sh.type === 'weapon' ? '#e53935' : sh.type === 'house' ? (sh.bought ? houseThemeOf(s.shops, sh).hex : '#42a5f5') : ({ restaurant: '#d84315', bakery: '#f9a825', school: '#1565c0', hospital: '#ef5350', moradia: '#8d6e63', bank: '#2e7d32', busstop: '#0097a7', church: '#ba68c8', pier: '#0288d1', shipyard: '#455a64', veraneio: '#ffb74d', workshop: '#6d4c41', firestation: '#c62828', electronics: '#5e35b1' })[sh.type] || '#999', size: 5 });
  }
  for (const pk of s.pickups) {
    const dx = (pk.x - player.x) * scale, dy = (pk.y - player.y) * scale;
    if (Math.hypot(dx, dy) > W / 2) continue;
    items.push({ key: 'pk' + Math.round(pk.x) + '_' + Math.round(pk.y), x: W / 2 + dx, y: W / 2 + dy, color: PICKUP_INFO[pk.type].color, size: 5 });
  }
  for (const c of s.cars) {
    if (!c.isPolice) continue;
    const dx = (c.x - player.x) * scale, dy = (c.y - player.y) * scale;
    if (Math.hypot(dx, dy) > W / 2) continue;
    items.push({ key: 'c' + c.x + '_' + c.y, x: W / 2 + dx, y: W / 2 + dy, color: '#ff3b3b', size: 6 });
  }
  let zoneMark = null;
  if (s.missionState && s.missionState.zone) {
    const z = s.missionState.zone;
    const dx = (z.x - player.x) * scale, dy = (z.y - player.y) * scale;
    if (Math.hypot(dx, dy) <= W / 2) zoneMark = { x: W / 2 + dx, y: W / 2 + dy, color: '#ffcc33' };
  }
  if (!zoneMark && s.taxiJob) {
    const z = s.taxiJob.drop;
    const dx = (z.x - player.x) * scale, dy = (z.y - player.y) * scale;
    if (Math.hypot(dx, dy) <= W / 2) zoneMark = { x: W / 2 + dx, y: W / 2 + dy, color: '#33ccff' };
  }
  if (!zoneMark && s.gpsPos) {
    const dx = (s.gpsPos.x - player.x) * scale, dy = (s.gpsPos.y - player.y) * scale;
    if (Math.hypot(dx, dy) <= W / 2) zoneMark = { x: W / 2 + dx, y: W / 2 + dy, color: '#00e5ff' };
  }
  const heading = (player.inCar ? player.inCar.angle : player.angle);
  return (
    <View style={styles.minimapWrap} accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
      <View style={{ width: W, height: W, borderRadius: W / 2, backgroundColor: '#0b0f0b', overflow: 'hidden', borderWidth: 2, borderColor: 'rgba(255,255,255,0.4)' }}>
        {items.map(it => (
          <View key={it.key} style={{ position: 'absolute', left: it.x - it.size / 2, top: it.y - it.size / 2, width: it.size, height: it.size, borderRadius: it.size / 2, backgroundColor: it.color }} />
        ))}
        {zoneMark && (
          <View style={{ position: 'absolute', left: zoneMark.x - 6, top: zoneMark.y - 6, width: 12, height: 12, borderRadius: 6, borderWidth: 2, borderColor: zoneMark.color }} />
        )}
        <View style={{ position: 'absolute', left: W / 2 - 6, top: W / 2 - 6, width: 12, height: 12, transform: [{ rotate: heading + 'rad' }] }}>
          <View style={{
            width: 0, height: 0, borderTopWidth: 6, borderBottomWidth: 6, borderLeftWidth: 10,
            borderTopColor: 'transparent', borderBottomColor: 'transparent', borderLeftColor: '#ffcc33',
          }} />
        </View>
      </View>
    </View>
  );
}

// =========================================================
// ESTILOS
// =========================================================
const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#0c0f0c' },
  hud: { ...StyleSheet.absoluteFillObject },
  panel: {
    position: 'absolute', backgroundColor: 'rgba(10,12,16,0.55)', borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.15)', borderRadius: 10, padding: 8,
  },
  topLeft: { top: Platform.OS === 'ios' ? 44 : 24, left: 10, minWidth: 130 },
  topRight: { top: Platform.OS === 'ios' ? 44 : 24, right: 10, alignItems: 'flex-end', minWidth: 100 },
  bottomLeft: { top: 178, left: 10 },
  minimapWrap: { position: 'absolute', top: 178, right: 10 },
  hudLabel: { color: '#fff', fontSize: 12 },
  money: { color: '#7f7', fontSize: 16, fontWeight: 'bold' },
  stars: { color: '#ffcc33', fontSize: 18, letterSpacing: 2 },
  bar: { height: 8, borderRadius: 4, backgroundColor: '#333', overflow: 'hidden', marginTop: 3, width: 110 },
  barFill: { height: '100%', borderRadius: 4 },
  msgBanner: {
    position: 'absolute', top: '30%', alignSelf: 'center', color: '#fff', fontSize: 19, fontWeight: '700',
    backgroundColor: 'rgba(0,0,0,0.4)', paddingHorizontal: 16, paddingVertical: 8, borderRadius: 8, textAlign: 'center', maxWidth: '86%',
  },
  subBanner: { position: 'absolute', top: '37%', alignSelf: 'center', color: '#ffd', fontSize: 13, textAlign: 'center', maxWidth: '80%' },
  promptBanner: {
    position: 'absolute', bottom: 250, alignSelf: 'center', color: '#fff', backgroundColor: 'rgba(0,0,0,0.55)',
    paddingHorizontal: 14, paddingVertical: 8, borderRadius: 20, fontSize: 13,
  },
  shopLabel: { color: '#fff', fontSize: 10, fontWeight: 'bold', marginBottom: 2, textShadowColor: '#000', textShadowRadius: 3 },
  leftZone: { position: 'absolute', left: 0, top: 0, bottom: 0, width: '50%' },
  rightZone: { position: 'absolute', right: 0, top: 0, bottom: 0, width: '75%' },
  joyBase: {
    position: 'absolute', width: 110, height: 110, borderRadius: 55, borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.5)', backgroundColor: 'rgba(255,255,255,0.08)',
  },
  joyStick: { position: 'absolute', width: 46, height: 46, borderRadius: 23, backgroundColor: 'rgba(255,255,255,0.55)' },
  btn: {
    position: 'absolute', borderRadius: 50, alignItems: 'center', justifyContent: 'center',
    backgroundColor: 'rgba(20,20,25,0.55)', borderWidth: 2, borderColor: 'rgba(255,255,255,0.35)',
  },
  btnEnter: { width: 66, height: 66, right: 80, bottom: 100 },
  btnPlace: { width: 66, height: 66, right: 152, bottom: 100, backgroundColor: 'rgba(20,90,60,0.6)' },
  btnJump: { width: 66, height: 66, right: 8, bottom: 176 },
  btnWalk: { width: 66, height: 66, right: 80, bottom: 176 },
  btnBack: { width: 66, height: 66, right: 80, bottom: 252 },
  btnFront: { width: 66, height: 66, right: 8, bottom: 252 },
  btnRun: { width: 66, height: 66, right: 80, bottom: 24 },
  btnPunch: { width: 66, height: 66, right: 8, bottom: 100 },
  btnSneak: { width: 66, height: 66, right: 8, bottom: 328 },
  btnSlow: { width: 66, height: 66, right: 80, bottom: 328 },
  btnShoot: { width: 66, height: 66, right: 8, bottom: 24, backgroundColor: 'rgba(140,20,20,0.55)' },
  btnText: { color: '#fff', fontSize: 11, fontWeight: '700', textAlign: 'center' },
  btnOn: { backgroundColor: 'rgba(255,204,51,0.55)', borderColor: '#ffcc33' },
  dpad: { position: 'absolute', left: 8, bottom: 24, width: 200, height: 200 },
  dirBtn: { width: 64, height: 64, borderRadius: 16, backgroundColor: 'rgba(20,20,25,0.7)' },
  dirTag: { color: '#ddd', fontSize: 9, fontWeight: '700', marginTop: -2 },
  dirGlyph: { color: '#fff', fontSize: 22, fontWeight: '800' },
  dpUL: { left: 0, top: 0 },
  dpUp: { left: 68, top: 0 },
  dpUR: { left: 136, top: 0 },
  dpLeft: { left: 0, top: 68 },
  dpStop: { left: 68, top: 68 },
  dpRight: { left: 136, top: 68 },
  dpDL: { left: 0, top: 136 },
  dpDown: { left: 68, top: 136 },
  dpDR: { left: 136, top: 136 },
  utilRow: { position: 'absolute', top: Platform.OS === 'ios' ? 130 : 110, alignSelf: 'center', flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', width: '98%' },
  utilBtn: {
    minWidth: 52, minHeight: 48, paddingHorizontal: 3, marginHorizontal: 1, borderRadius: 10, alignItems: 'center',
    justifyContent: 'center', backgroundColor: 'rgba(20,20,25,0.7)', borderWidth: 2, borderColor: 'rgba(255,255,255,0.35)',
  },
  utilText: { color: '#fff', fontSize: 10, fontWeight: '700', textAlign: 'center' },
  startOverlay: { flex: 1, backgroundColor: '#0a0d12', alignItems: 'center', justifyContent: 'center', padding: 24 },
  startTitle: { color: '#ffcc33', fontSize: 28, fontWeight: '800', marginBottom: 8 },
  startText: { color: '#bbb', fontSize: 13, maxWidth: 340, textAlign: 'center', lineHeight: 19 },
  startBtn: { marginTop: 20, paddingHorizontal: 30, paddingVertical: 14, borderRadius: 30, backgroundColor: '#ffcc33' },
  startBtnText: { color: '#111', fontSize: 16, fontWeight: '800' },
  menuOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.55)', alignItems: 'center', justifyContent: 'center' },
  menuBox: { backgroundColor: '#15181d', borderWidth: 1, borderColor: '#444', borderRadius: 12, padding: 16, minWidth: 260, maxWidth: '80%' },
  menuTitle: { color: '#ffcc33', fontSize: 16, fontWeight: '700', marginBottom: 10 },
  menuOpt: { backgroundColor: '#22262e', borderWidth: 1, borderColor: '#3a3f48', borderRadius: 8, paddingVertical: 10, paddingHorizontal: 12, marginBottom: 8 },
  menuOptText: { color: '#fff', fontSize: 14 },
  menuDesc: { color: '#ccc', fontSize: 13, lineHeight: 18, marginBottom: 10 },
  menuClose: { backgroundColor: '#3a1f1f' },
  inRoot: { flex: 1, backgroundColor: '#0f1217' },
  inScroll: { padding: 18, paddingTop: 40, paddingBottom: 50 },
  inPlace: { color: '#ffcc33', fontSize: 14, fontWeight: '700', marginBottom: 2 },
  inTitle: { color: '#fff', fontSize: 26, fontWeight: '800', marginBottom: 10 },
  inDesc: { color: '#e2e5ea', fontSize: 16, lineHeight: 24, marginBottom: 10 },
  inExtra: { color: '#b9d7ff', fontSize: 15, lineHeight: 22, marginBottom: 10 },
  inMsg: { color: '#ffd9a0', backgroundColor: '#2a2216', borderRadius: 10, padding: 12, fontSize: 15, lineHeight: 22, marginBottom: 10 },
  inH: { color: '#ffcc33', fontSize: 17, fontWeight: '700', marginTop: 14, marginBottom: 6 },
  inBtn: { minHeight: 52, borderRadius: 12, justifyContent: 'center', paddingHorizontal: 14, paddingVertical: 10, backgroundColor: '#1f4b2f', borderWidth: 1, borderColor: '#2f7a4b', marginBottom: 8 },
  inBtnAlt: { backgroundColor: '#22262e', borderColor: '#4a505c' },
  inBtnText: { color: '#fff', fontSize: 16, fontWeight: '600' },
});
