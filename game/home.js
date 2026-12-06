import { ITEMS } from "./interiors";
// Objetos da casa: cada um com descrição e ações (pegar, largar, comer, beber, abrir, fechar, ligar...).
// A lógica é pura: recebe o estado da casa (h) e um contexto (ctx) com funções do jogo.

export const FOODS = {
  agua: { name: 'copo de água gelada', drink: 5, leaves: 'copo_sujo' },
  suco: { name: 'copo de suco de laranja', drink: 8, leaves: 'copo_sujo' },
  leite: { name: 'copo de leite', drink: 6, leaves: 'copo_sujo' },
  copo: { name: 'copo vazio e limpo' },
  copo_sujo: { name: 'copo vazio e sujo', dirty: true },
  prato: { name: 'prato limpo' },
  prato_sujo: { name: 'prato sujo', dirty: true },
  maca: { name: 'maçã vermelha', eat: 6 },
  banana: { name: 'banana', eat: 6 },
  sanduiche: { name: 'sanduíche de queijo', eat: 20 },
  sand_queijo: { name: 'prato com sanduíche de queijo', eat: 25, leaves: 'prato_sujo' },
  sand_presunto: { name: 'prato com sanduíche de presunto', eat: 25, leaves: 'prato_sujo' },
  sand_misto: { name: 'prato com sanduíche de presunto e queijo', eat: 30, leaves: 'prato_sujo' },
  sand_pao: { name: 'prato com fatias de pão, sem recheio', eat: 8, leaves: 'prato_sujo' },
  ovos: { name: 'ovos crus numa frigideira', cook: { on: 'stove', ms: 12000, burnMs: 40000, to: 'ovos_prontos' } },
  ovos_prontos: { name: 'prato de ovos mexidos quentinhos', eat: 25, leaves: 'prato_sujo' },
  pizza: { name: 'pizza congelada numa assadeira', cook: { on: 'oven', ms: 20000, burnMs: 60000, to: 'pizza_pronta' } },
  pizza_pronta: { name: 'prato com pizza assada quentinha', eat: 35, leaves: 'prato_sujo' },
  massa: { name: 'massa de pão crua numa forma', cook: { on: 'oven', ms: 15000, burnMs: 50000, to: 'pao_pronto' } },
  pao_pronto: { name: 'prato com pão quentinho', eat: 20, leaves: 'prato_sujo' },
  ovo: { name: 'ovo cru' },
  queijo: { name: 'fatia de queijo', eat: 5 },
  presunto: { name: 'fatia de presunto', eat: 5 },
  iogurte: { name: 'pote de iogurte de morango', eat: 8 },
  tomate: { name: 'tomate maduro', eat: 4 },
  refrigerante: { name: 'lata de refrigerante gelada', drink: 6 },
  frango: { name: 'frango temperado cru numa forma', cook: { on: 'airfryer', ms: 15000, burnMs: 50000, to: 'frango_pronto' } },
  frango_pronto: { name: 'prato com frango dourado e crocante', eat: 35, leaves: 'prato_sujo' },
  batata_c: { name: 'batatas cruas cortadas em palitos', cook: { on: 'airfryer', ms: 12000, burnMs: 45000, to: 'batata_frita' } },
  batata_frita: { name: 'prato de batata frita sequinha', eat: 25, leaves: 'prato_sujo' },
  marmita: { name: 'marmita fria de arroz, feijão e bife', cook: { on: 'micro', ms: 8000, burnMs: 30000, to: 'marmita_quente' } },
  marmita_quente: { name: 'prato com marmita quentinha', eat: 35, leaves: 'prato_sujo' },
  sopa: { name: 'tigela de sopa fria de legumes', cook: { on: 'micro', ms: 8000, burnMs: 30000, to: 'sopa_quente' } },
  sopa_quente: { name: 'tigela de sopa fumegante', eat: 25, leaves: 'prato_sujo' },
  pipoca: { name: 'saquinho de pipoca de micro-ondas', cook: { on: 'micro', ms: 10000, burnMs: 35000, to: 'pipoca_pronta' } },
  pipoca_pronta: { name: 'saco de pipoca quentinha e estourada', eat: 12 },
  arroz: { name: 'xícara de arroz cru', cook: { on: 'arroz', ms: 15000, burnMs: 70000, to: 'arroz_pronto' } },
  arroz_pronto: { name: 'prato de arroz soltinho', eat: 25, leaves: 'prato_sujo' },
  feijao: { name: 'xícara de feijão carioca cru', cook: { on: 'pressao', ms: 15000, burnMs: 70000, to: 'feijao_pronto' } },
  feijao_pronto: { name: 'prato de feijão cozido com caldo', eat: 25, leaves: 'prato_sujo' },
  carne: { name: 'pedaço de carne crua temperada', cook: { on: 'pressao', ms: 18000, burnMs: 70000, to: 'carne_pronta' } },
  carne_pronta: { name: 'prato de carne macia desfiando', eat: 40, leaves: 'prato_sujo' },
  macarrao: { name: 'pacote de macarrão espaguete', cook: { on: 'stove', ms: 12000, burnMs: 45000, to: 'macarrao_pronto' } },
  macarrao_pronto: { name: 'prato de espaguete fumegante', eat: 30, leaves: 'prato_sujo' },
  farinha: { name: 'pacote de farinha de trigo' },
  acucar: { name: 'pacote de açúcar' },
  biscoito: { name: 'pacote de biscoito recheado', eat: 8 },
  cereal: { name: 'tigela de cereal com leite', eat: 12, leaves: 'prato_sujo' },
  atum: { name: 'lata de atum fechada, com argola' },
  pao: { name: 'fatia de pão de forma', eat: 6 },
  pao_manteiga: { name: 'fatia de pão de forma com manteiga', eat: 12 },
  manteiga: { name: 'pote de manteiga' },
  cafe_po: { name: 'pacote de café em pó' },
  caneca: { name: 'caneca limpa' },
  caneca_suja: { name: 'caneca vazia e suja', dirty: true },
  cafe: { name: 'caneca de café quentinho', drink: 10, leaves: 'caneca_suja' },
  cafe_doce: { name: 'caneca de café quentinho com açúcar', drink: 12, leaves: 'caneca_suja' },
  panela_aco: { name: 'panela grande de aço inox' },
  frigideira: { name: 'frigideira antiaderente preta' },
  assadeira: { name: 'assadeira retangular' },
  forma: { name: 'forma redonda de bolo' },
  concha: { name: 'concha de inox' },
  escumadeira: { name: 'escumadeira de inox' },
  tampa: { name: 'tampa de panela' },
  carteira: { name: 'carteira de couro marrom' },
  chaveiro: { name: 'chaveiro com as chaves' },
  fone_ouvido: { name: 'fone de ouvido branco com fio' },
  vassoura: { name: 'vassoura de piaçava' },
  pa: { name: 'pá de lixo' },
  pa_cheia: { name: 'pá de lixo com sujeira' },
  esfregao: { name: 'esfregão seco' },
  esfregao_molhado: { name: 'esfregão molhado e torcido' },
  balde: { name: 'balde vazio' },
  balde_agua: { name: 'balde com água e detergente' },
  massa_bolo: { name: 'forma com massa de bolo crua', cook: { on: 'oven', ms: 20000, burnMs: 60000, to: 'bolo_pronto' } },
  bolo_pronto: { name: 'prato com fatia de bolo quentinho', eat: 30, leaves: 'prato_sujo' },
  vit_banana: { name: 'copo de vitamina de banana', drink: 14, leaves: 'copo_sujo' },
  suco_maca: { name: 'copo de suco de maçã', drink: 10, leaves: 'copo_sujo' },
  vit_frutas: { name: 'copo de vitamina de frutas', drink: 12, leaves: 'copo_sujo' },
  livro_ficcao: { name: 'romance de ficção' },
  livro_ciencia: { name: 'livro de ciências' },
  livro_historia: { name: 'livro de história' },
  livro_infantil: { name: 'livro infantil ilustrado' },
  livro_poesia: { name: 'livro de poesia' },
  queimado: { name: 'comida queimada, preta e fumegante', burnt: true },
  roupa_suja: { name: 'roupa suja' },
  roupa_limpa: { name: 'roupa limpa e cheirosa' },
  controle: { name: 'controle remoto da televisão' },
  livro: { name: 'livro de contos' },
  almofada: { name: 'almofada amarela' },
  colher: { name: 'colher de aço' },
  garfo: { name: 'garfo de aço' },
};
// Alimentos que podem ser cortados com a faca
Object.assign(FOODS, {
  pizza_fatias: { name: 'prato com a pizza cortada em fatias', eat: 35, leaves: 'prato_sujo' },
  tomate_fatias: { name: 'tomate cortado em fatias', eat: 4 },
  maca_fatias: { name: 'maçã cortada em fatias', eat: 6 },
  banana_fatias: { name: 'banana cortada em rodelas', eat: 6 },
  frango_cortado: { name: 'prato com o frango cortado em pedaços', eat: 35, leaves: 'prato_sujo' },
  carne_cortada: { name: 'prato com a carne cortada em pedaços', eat: 40, leaves: 'prato_sujo' },
  pao_fatiado: { name: 'prato com o pão quentinho fatiado', eat: 20, leaves: 'prato_sujo' },
  sanduiche_metade: { name: 'sanduíche de queijo cortado ao meio', eat: 20 },
  refri_copo: { name: 'copo de refrigerante gelado', drink: 6, leaves: 'copo_sujo' },
});
export const CUTS = { pizza_pronta: 'pizza_fatias', tomate: 'tomate_fatias', maca: 'maca_fatias', banana: 'banana_fatias', frango_pronto: 'frango_cortado', carne_pronta: 'carne_cortada', pao_pronto: 'pao_fatiado', sanduiche: 'sanduiche_metade' };
export const TOW_COLORS = ['branca', 'azul', 'verde', 'rosa', 'amarela', 'vermelha', 'roxa', 'laranja', 'cinza', 'turquesa'];
export const HYG_IDS = ['escova_dentes', 'pasta_dente', 'shampoo', 'condicionador', 'sabonete', 'esponja', 'pente', 'desodorante', 'fio_dental', 'hidratante', 'papel_higienico'];
Object.assign(FOODS, {
  escova_dentes: { name: 'escova de dentes' }, escova_pasta: { name: 'escova de dentes com pasta' }, pasta_dente: { name: 'tubo de pasta de dente de menta' },
  shampoo: { name: 'frasco de shampoo' }, condicionador: { name: 'frasco de condicionador' }, sabonete: { name: 'sabonete em barra de lavanda' }, esponja: { name: 'esponja de banho' },
  pente: { name: 'pente preto' }, desodorante: { name: 'desodorante aerossol' }, fio_dental: { name: 'caixinha de fio dental' }, hidratante: { name: 'pote de creme hidratante' }, papel_higienico: { name: 'rolo de papel higiênico' },
  sardinha: { name: 'lata de sardinha fechada, com argola' },
  atum_aberta: { name: 'lata de atum aberta', eat: 15, leaves: 'lata_vazia' }, sardinha_aberta: { name: 'lata de sardinha aberta', eat: 15, leaves: 'lata_vazia' },
  lata_vazia: { name: 'lata vazia' },
  atum_conteudo: { name: 'atum em pedaços, tirado da lata', eat: 12 }, sardinha_conteudo: { name: 'sardinhas em óleo, tiradas da lata', eat: 12 },
  pao_atum: { name: 'pão com atum', eat: 24 }, pao_sardinha: { name: 'pão com sardinha', eat: 24 },
});
TOW_COLORS.forEach(c => { FOODS['toalha_banho_' + c] = { name: 'toalha de banho ' + c }; FOODS['toalha_rosto_' + c] = { name: 'toalha de rosto ' + c }; });
// Versões "quentinhas" de qualquer alimento, para o micro-ondas e outros aparelhos
Object.keys(FOODS).forEach(id => { const f = FOODS[id]; if ((f.eat || f.drink) && !f.cook && !f.dirty && !f.burnt) FOODS[id + '_q'] = Object.assign({}, f, { name: f.name + ', quentinho' }); });
export const heatable = (id) => { const f = FOODS[id]; return !!f && !f.dirty && !f.burnt && (!!f.eat || !!f.drink || !!f.cook); };
// Como cada alimento pode ser comido: mãos, colher ou garfo (com faca)
const WAYS_HAND = /^(maca|banana|sanduiche|sand_|pao|biscoito|queijo|presunto|tomate|pipoca_pronta|batata_frita|pizza_fatias|bolo_pronto|refri|pizza_pronta_x)/;
const WAYS_SPOON = /^(sopa_quente|cereal|iogurte|arroz_pronto|feijao_pronto|marmita_quente|bolo_pronto|atum|sardinha)/;
const WAYS_FORK = /^(macarrao_pronto|ovos_prontos|marmita_quente|carne_cortada|frango_cortado|pizza_fatias|bolo_pronto|batata_frita|atum|arroz_pronto|feijao_pronto|tomate_fatias|maca_fatias|banana_fatias|pao_fatiado|sand_|sardinha)/;
export function eatWays(id) {
  const b = String(id).replace(/_q$/, '');
  if (FOODS[b] && FOODS[b].ways) return FOODS[b].ways.slice();
  const w = [];
  if (WAYS_HAND.test(b)) w.push('mao');
  if (WAYS_SPOON.test(b)) w.push('colher');
  if (WAYS_FORK.test(b)) w.push('garfo');
  return w;
}

const UTENSILS = ['colher', 'garfo', 'faca'];
export const isIngredient = (id) => { const f = FOODS[id]; return !!f && !f.dirty && !f.burnt && !f.drink && f.leaves !== 'prato_sujo' && !/^(prato|copo|caneca|roupa|controle|livro|almofada|colher|garfo|faca|vassoura|pa$|pa_|esfregao|balde|cafe_po|carteira|chaveiro|fone_ouvido|panela_aco|frigideira|assadeira|forma|concha|escumadeira|tampa|remedio|escova|pasta_dente|shampoo|condicionador|sabonete|esponja|pente|desodorante|fio_dental|hidratante|papel_h|toalha|lata_|atum$|sardinha$|atum_aberta|sardinha_aberta)/.test(id); };
const holding = (h) => (h.hand ? [h.hand] : []).concat(h.carry || []);
function useUp(h, id) { if (h.hand === id) { h.hand = null; return true; } const i = (h.carry || []).indexOf(id); if (i >= 0) { h.carry.splice(i, 1); return true; } return false; }
const nm = (id) => (FOODS[id] ? FOODS[id].name : String(id));
export const itemName = nm;
export const POCKET_IDS = ['carteira', 'chaveiro', 'fone_ouvido'];
export const giveItem = (h, id) => take(h, id);
export const removeItem = (h, id) => useUp(h, id);
export const holdingIds = (h) => holding(h);

const CHANNELS = [
  ['jornal', 'O jornal fala de trânsito intenso no Centro e de chuva passageira na Orla.'],
  ['programa de auditório', 'Passa um programa de auditório. A plateia aplaude alto.'],
  ['filme de ação', 'Um filme de ação passa na TV. Há uma perseguição de carros.'],
  ['desenho animado', 'Passa um desenho animado colorido com um gato e um rato.'],
  ['jogo de futebol', 'Passa um jogo de futebol. A torcida canta.'],
];
const BOOKS = [
  'Você abre o livro numa página qualquer: "Era uma vez uma cidade tão livre que até as ruas podiam escolher para onde ir."',
  'Você lê um trecho: "O farol da Orla acendia todas as noites, mesmo quando ninguém olhava."',
  'Você lê: "Quem guarda a chave no bolso nunca fica do lado de fora por muito tempo."',
];

export const PC_APPS = { noticias: 'navegador de notícias', banco: 'banco pela internet', musica: 'player de música', diario: 'editor de texto', correio: 'correio eletrônico' };

const BEDROOMS = {
  hospedes: { bed: 'Cama de solteiro grande, com colcha xadrez e um travesseiro alto.', ward: 'Armário de duas portas, de madeira clara, vazio e cheirando a lavanda, para as visitas.', extra: ['poltrona', 'Poltrona de leitura verde, sob a janela, com uma manta dobrada no braço.', 'Sentar e ler um pouco', 'Você se senta na poltrona, cobre as pernas com a manta e lê algumas páginas.'], win: 'A janela dá para o quintal.' },
  infantil: { bed: 'Beliche de madeira com duas camas, escada lateral e lençóis com desenhos de foguetes.', ward: 'Uma cômoda baixa de gavetas coloridas, com roupinhas dobradas.', extra: ['brinquedos', 'Caixa de brinquedos grande, cheia de carrinhos, bonecos e blocos de montar.', 'Brincar com os carrinhos', 'Você pega os carrinhos e faz uma corrida pelo tapete. Vruum!'], win: 'A janela tem cortinas de nuvens.' },
  suite: { bed: 'Cama king com cabeceira estofada, edredom cinza e quatro travesseiros.', ward: 'Closet aberto, com cabides de madeira, sapateira e uma gaveta de acessórios.', extra: ['penteadeira', 'Penteadeira de madeira com espelho redondo, escovas, perfumes e uma caixinha de joias.', 'Sentar e se olhar no espelho', 'Você se olha no espelho redondo e ajeita o cabelo.'], win: 'A janela dá para o quintal, com a piscina ao fundo.' },
};

const ROOM_KEYS = ['heliponto','sala','biblioteca','jantar','cozinha','servico','corredor','quarto','hospedes','infantil','suite','banheiro','social','escritorio','garagem','varanda','piscina'];
export const ROOM_LABELS = { heliponto: 'heliponto', biblioteca: 'biblioteca', sala: 'sala de estar', jantar: 'sala de jantar', cozinha: 'cozinha', servico: 'área de serviço', corredor: 'corredor', quarto: 'quarto principal', hospedes: 'quarto de hóspedes', infantil: 'quarto das crianças', suite: 'suíte', banheiro: 'banheiro do quarto principal', social: 'banheiro social', escritorio: 'escritório', garagem: 'garagem', varanda: 'varanda', piscina: 'piscina' };
export function hasPower(h, room) { return !!h.power.main && !h.power.off[room]; }
// Ao cortar a energia de um cômodo, o que é elétrico desliga.
export function cutRoom(h, room) {
  h.lights[room] = false;
  if (room === 'sala') h.tv.on = false;
  if (room === 'escritorio') { h.pc.on = false; h.pc.app = null; h.pc.printer = false; }
  if (room === 'piscina') { h.pool.pump = false; h.showerP = false; }
  if (room === 'heliponto') { /* a luz de balizamento apaga; o helicóptero tem bateria própria */ }
  if (room === 'quarto') h.abajur = false;
  if (room === 'banheiro') h.shower = false;
  if (room === 'social') h.showerS = false;
  if (room === 'cozinha') { h.dish.on = false; Object.keys(h.appl).forEach(k => { h.appl[k].on = false; }); }
  if (room === 'servico') { h.washer.on = false; }
}

export const APPL_WHERE = { airfryer: 'na AirFryer', micro: 'no micro-ondas', pressao: 'na panela de pressão elétrica', arroz: 'na panela de arroz elétrica' };
export const APPL_NAMES = { airfryer: 'fritadeira elétrica AirFryer', micro: 'micro-ondas', pressao: 'panela de pressão elétrica', arroz: 'panela de arroz elétrica' };

function makeStk() {
  const tow = (n) => { const m = {}; TOW_COLORS.slice(0, n).forEach(c => { m['toalha_banho_' + c] = 1; m['toalha_rosto_' + c] = 1; }); return m; };
  return {
    hyg_banheiro: { shampoo: 2, condicionador: 2, sabonete: 4, esponja: 3, pasta_dente: 3, escova_dentes: 3, pente: 2, desodorante: 2, fio_dental: 2, hidratante: 1, papel_higienico: 4 },
    hyg_social: { shampoo: 1, sabonete: 2, esponja: 1, pasta_dente: 1, escova_dentes: 2, pente: 1, desodorante: 1, papel_higienico: 3 },
    tow_banheiro: tow(10), tow_social: tow(4),
    copo_banheiro: { escova_dentes: 2 }, copo_social: { escova_dentes: 1 },
  };
}
export function makeHome() {
  const now = Date.now();
  return {
    pm: {}, kids: [], kidsOut: [], kidsAt: {}, maid: { hired: false, until: 0, con: null, overtimeUntil: 0 }, ws: 0, hand: null, carry: [], bag: { zip: { principal: false, frontal: false, interno: false }, items: { principal: [], frontal: [], lateral: [], interno: [] } }, talher: ['colher', 'garfo', 'faca'], bath: { under: false, wet: false, body: 0, hair: 0, cond: 0, fresh: false }, coffee: { water: false, powder: false, on: false, readyAt: 0, cups: 0 }, clean: ROOM_KEYS.reduce((o, k) => { o[k] = 0; return o; }, {}), pot: { items: [], stirs: 0 }, build: { plate: false, layers: [] },
    fridge: { open: false, stock: { agua: 4, suco: 3, leite: 3, refrigerante: 4, iogurte: 4, queijo: 6, presunto: 6, tomate: 3, ovos: 6, ovo: 12, frango: 2, carne: 2, batata_c: 2, marmita: 3, sopa: 2, pizza: 2, massa: 1, maca: 3, banana: 3, sanduiche: 2, manteiga: 2 } },
    stk: makeStk(), lid: { banheiro: false, social: false }, toilet: { banheiro: { used: false, on: false }, social: { used: false, on: false } }, showerP: false, teeth: 0,
    cab: { sapateira: false, gaveta: false, gaveta_intima: false, hyg_banheiro: false, hyg_social: false, tow_banheiro: false, tow_social: false, despensa: false, armario_alto: false, armario_panelas: false, armario: false, armario_limpeza: false },
    potsCab: { panela_aco: 1, frigideira: 1, assadeira: 1, forma: 2, concha: 1, escumadeira: 1, tampa: 3 },
    pantry: { arroz: 8, feijao: 6, macarrao: 4, farinha: 4, acucar: 4, batata_c: 3 },
    cabinet: { cafe_po: 3, biscoito: 5, cereal: 3, atum: 3, sardinha: 3, pao: 8, pipoca: 4 },
    appl: {
      airfryer: { open: false, on: false, inside: [], last: now },
      micro: { open: false, on: false, inside: [], last: now },
      pressao: { open: false, on: false, inside: [], last: now },
      arroz: { open: false, on: false, inside: [], last: now },
    },
    safes: { quarto: { open: false, code: '1234', entry: '', cash: 0, items: [], fails: 0 }, escritorio: { open: false, code: '1234', entry: '', cash: 0, items: [], fails: 0 } },
    heli: { fuel: 100, door: false, inside: false, engine: false, flying: false, flights: 0 },
    lib: { shelf: { livro_ficcao: 10, livro_ciencia: 8, livro_historia: 8, livro_infantil: 8, livro_poesia: 6 }, seated: false, studying: false, read: 0, ladder: false },
    mixer: { inside: [] }, blender: { inside: [] },
    burners: [0, 1, 2, 3].map(() => ({ on: false, item: null, last: now })),
    oven: { open: false, on: false, inside: [], last: now },
    washer: { open: false, on: false, inside: [], doneAt: 0 },
    dish: { open: false, on: false, inside: [], doneAt: 0 },
    tap: { social: false, cozinha: false, servico: false, banheiro: false },
    shower: false, showerS: false, tv: { on: false, ch: 0 }, curtain: true, abajur: true,
    lights: { heliponto: false, biblioteca: false, jantar: false, social: false, corredor: true, hospedes: false, infantil: false, suite: false, garagem: true, varanda: false, piscina: false, escritorio: true, sala: true, cozinha: true, servico: false, quarto: true, banheiro: false },
    dirty: 3, varal: 0, cleanStored: 0,
    surfaces: { biblioteca: [], jantar: [], mesa: [], mesinha: ['controle'], criado: ['livro'] },
    shelf: ['livro', 'livro'], fruit: { maca: 2, banana: 2 },
    floor: { heliponto: [], biblioteca: [], jantar: [], social: [], corredor: [], hospedes: [], infantil: [], suite: [], garagem: [], varanda: [], piscina: [], escritorio: [], sala: [], cozinha: [], servico: [], quarto: [], banheiro: [] },
    seat: { n: 0, set: false },
    sitting: false, lying: false, covered: false, bedMade: false,
    power: { main: true, off: {} },
    fire: { on: false, wood: 8 }, beds: { hospedes: { lying: false, covered: false, made: true }, infantil: { lying: false, covered: false, made: false }, suite: { lying: false, covered: false, made: true } }, toys: 0,
    gar: { gate: false }, deck: { hammock: false, grill: false, watered: 0 }, pool: { in: false, pump: true, covered: false, wet: false },
    pc: { on: false, app: null, seated: false, paper: 20, printer: false }, notes: [],
  };
}

// Valida/mescla uma casa vinda de um jogo salvo.
export function sanitizeHome(d) {
  const base = makeHome();
  if (!d || typeof d !== 'object') return base;
  try {
    const ok = (id) => typeof id === 'string' && !!FOODS[id];
    const items = (arr) => (Array.isArray(arr) ? arr.filter(i => i && ok(i.id)).map(i => ({ id: i.id, heat: Number(i.heat) || 0, src: i.src && typeof i.src === 'object' ? i.src : undefined })) : []);
    const ids = (arr) => (Array.isArray(arr) ? arr.filter(ok).slice(0, 99) : []);
    const now = Date.now();
    if (ok(d.hand)) base.hand = d.hand;
    if (d.build && typeof d.build === 'object') base.build = { plate: !!d.build.plate, layers: Array.isArray(d.build.layers) ? d.build.layers.filter(isIngredient).slice(0, 20) : [] };
    if (Array.isArray(d.pack)) base.bag.items.principal = d.pack.filter(ok).slice(0, 99);
    if (d.bag && typeof d.bag === 'object') {
      Object.keys(base.bag.items).forEach(k => { if (d.bag.items && Array.isArray(d.bag.items[k])) base.bag.items[k] = d.bag.items[k].filter(ok).slice(0, 99); });
      Object.keys(base.bag.zip).forEach(k => { if (d.bag.zip && typeof d.bag.zip[k] === 'boolean') base.bag.zip[k] = d.bag.zip[k]; });
    }
    if (Array.isArray(d.talher)) {
      base.talher = d.talher.filter(x => UTENSILS.includes(x)).filter((x, i, a) => a.indexOf(x) === i);
      const mine = [d.hand].concat(Array.isArray(d.carry) ? d.carry : []);
      if (!base.talher.includes('faca') && !mine.includes('faca')) base.talher.push('faca');
    }
    if (d.bath && typeof d.bath === 'object') { const c3 = (v) => Math.max(0, Math.min(2, Math.floor(Number(v)) || 0)); base.bath = { under: !!d.bath.under, wet: !!d.bath.wet, body: c3(d.bath.body), hair: c3(d.bath.hair), cond: c3(d.bath.cond), fresh: !!d.bath.fresh }; }
    if (d.coffee && typeof d.coffee === 'object') base.coffee = { water: !!d.coffee.water, powder: !!d.coffee.powder, on: !!d.coffee.on, readyAt: Math.max(0, Number(d.coffee.readyAt) || 0), cups: Math.max(0, Math.min(6, Math.floor(Number(d.coffee.cups)) || 0)) };
    if (d.clean && typeof d.clean === 'object') ROOM_KEYS.forEach(k => { const n = Math.floor(Number(d.clean[k])); if (isFinite(n)) base.clean[k] = Math.max(0, Math.min(3, n)); });
    if (d.pot && typeof d.pot === 'object') base.pot = { items: Array.isArray(d.pot.items) ? d.pot.items.filter(isIngredient).slice(0, 20) : [], stirs: Math.max(0, Math.min(999, Math.floor(Number(d.pot.stirs) || 0))) };
    if (Array.isArray(d.carry)) base.carry = d.carry.filter(ok).slice(0, 99);
    if (d.fridge && d.fridge.stock) Object.keys(d.fridge.stock).filter(ok).forEach(k => { if (base.fridge.stock[k] === undefined) base.fridge.stock[k] = 0; const n = Number(d.fridge.stock[k]); if (isFinite(n)) base.fridge.stock[k] = Math.max(0, Math.min(99, Math.floor(n))); });
    if (Array.isArray(d.burners)) base.burners.forEach((b, i) => { const x = d.burners[i]; if (x) { b.on = !!x.on; b.item = x.item && ok(x.item.id) ? { id: x.item.id, heat: Number(x.item.heat) || 0, src: x.item.src } : null; b.last = now; } });
    ['pantry', 'cabinet', 'potsCab'].forEach(k => { if (d[k] && typeof d[k] === 'object') Object.keys(d[k]).filter(kk => ok(kk) && (base[k][kk] !== undefined || k !== 'potsCab')).forEach(kk => { if (base[k][kk] === undefined) base[k][kk] = 0; const n = Number(d[k][kk]); if (isFinite(n)) base[k][kk] = Math.max(0, Math.min(99, Math.floor(n))); }); });
    if (d.appl) Object.keys(base.appl).forEach(k => { const x = d.appl[k]; if (x) { base.appl[k].on = !!x.on; base.appl[k].inside = items(x.inside).slice(0, 3); base.appl[k].last = now; } });
    if (d.mixer) base.mixer.inside = items(d.mixer.inside).slice(0, 8);
    if (d.blender) base.blender.inside = items(d.blender.inside).slice(0, 6);
    if (d.oven) { base.oven.on = !!d.oven.on; base.oven.inside = items(d.oven.inside).slice(0, 2); base.oven.last = now; }
    if (d.washer) { base.washer.inside = items(d.washer.inside).slice(0, 6); base.washer.on = !!d.washer.on; base.washer.doneAt = Number(d.washer.doneAt) || 0; }
    if (d.dish) { base.dish.inside = items(d.dish.inside).slice(0, 12); base.dish.on = !!d.dish.on; base.dish.doneAt = Number(d.dish.doneAt) || 0; }
    ['dirty', 'varal', 'cleanStored'].forEach(k => { const n = Number(d[k]); if (isFinite(n)) base[k] = Math.max(0, Math.min(99, Math.floor(n))); });
    if (d.surfaces) Object.keys(base.surfaces).forEach(k => { if (Array.isArray(d.surfaces[k])) base.surfaces[k] = ids(d.surfaces[k]); });
    if (Array.isArray(d.shelf)) base.shelf = ids(d.shelf);
    if (d.floor) Object.keys(base.floor).forEach(k => { if (Array.isArray(d.floor[k])) base.floor[k] = ids(d.floor[k]); });
    if (d.fruit) ['maca', 'banana'].forEach(k => { const n = Number(d.fruit[k]); if (isFinite(n)) base.fruit[k] = Math.max(0, Math.min(99, Math.floor(n))); });
    if (d.lights) Object.keys(base.lights).forEach(k => { if (typeof d.lights[k] === 'boolean') base.lights[k] = d.lights[k]; });
    if (d.stk && typeof d.stk === 'object') Object.keys(base.stk).forEach(gk => { const src = d.stk[gk]; if (src && typeof src === 'object') { const m = {}; Object.keys(src).filter(ok).forEach(k => { const n = Math.floor(Number(src[k])); if (isFinite(n) && n > 0) m[k] = Math.min(99, n); }); base.stk[gk] = m; } });
    if (d.lid && typeof d.lid === 'object') Object.keys(base.lid).forEach(k => { if (typeof d.lid[k] === 'boolean') base.lid[k] = d.lid[k]; });
    if (d.pm && typeof d.pm === 'object') ['livro', 'tab', 'agua', 'remedio'].forEach(k => { const v = Math.floor(Number(d.pm[k])); if (v >= 1 && v <= 2) base.pm[k] = v; });
    if (Array.isArray(d.kids)) base.kids = d.kids.slice(0, 6).map(k => ({ name: String((k && k.name) || 'Criança').slice(0, 20), g: k && k.g === 'f' ? 'f' : 'm', age: Math.max(1, Math.min(15, Math.floor(Number(k && k.age)) || 4)), skin: String((k && k.skin) || 'morena_clara').slice(0, 20), hair: String((k && k.hair) || 'castanho').slice(0, 20), eyes: String((k && k.eyes) || 'castanhos').slice(0, 20), hairLen: String((k && k.hairLen) || 'curto').slice(0, 20), sleep: k && typeof k.sleep === 'boolean' ? k.sleep : undefined, covered: !!(k && k.covered), pose: k && (k.pose === 'sentado' || k.pose === 'deitado') ? k.pose : null, poseUntil: Number(k && k.poseUntil) || 0, wear: k && k.wear === null ? null : (k && KID_WEAR.some(w => w[0] === k.wear) ? k.wear : 'casual'), teeth: !!(k && k.teeth), clean: !(k && k.clean === false), meals: (k && k.meals && typeof k.meals === 'object') ? Object.keys(k.meals).filter(x => /^\d{4}-\d{1,2}-\d{1,2}:(cafe|almoco|lanche|jantar)$/.test(x) && k.meals[x]).slice(-12).reduce((r, x) => { r[x] = true; return r; }, {}) : {} }));
    if (d.maid && typeof d.maid === 'object') {
      const c = d.maid.con, nn = (v) => (isFinite(Number(v)) ? Number(v) : 0), mp = (o) => { const r = {}; if (o && typeof o === 'object') Object.keys(o).filter(k => /^\d{4}-\d{2}$/.test(k)).slice(0, 240).forEach(k => { if (o[k]) r[k] = true; }); return r; };
      const con = c && Number(c.start) > 0 ? { start: nn(c.start), salary: Math.max(MIN_WAGE, nn(c.salary) || MIN_WAGE), vt: c.vt !== false, paid: mp(c.paid), dae: mp(c.dae), d13a: !!c.d13a, d13b: !!c.d13b, paid13: Math.max(0, nn(c.paid13)), y13: Math.floor(nn(c.y13)) || new Date(nn(c.start)).getFullYear(), vacUntil: Math.max(0, nn(c.vacUntil)), vacStart: Math.max(0, nn(c.vacStart)), lastTick: nn(c.lastTick) || Date.now(), fgts: Math.max(0, nn(c.fgts)), fund: Math.max(0, nn(c.fund)) } : null;
      base.maid = { hired: !!con, until: 0, con, overtimeUntil: Math.max(0, nn(d.maid.overtimeUntil)) };
    }
    base.bedMade = !!d.bedMade; base.ws = d.ws ? 1 : 0;
    if (d.fire) { base.fire.on = !!d.fire.on; const w = Math.floor(Number(d.fire.wood)); if (isFinite(w)) base.fire.wood = Math.max(0, Math.min(99, w)); }
    if (d.beds) Object.keys(base.beds).forEach(k => { if (d.beds[k]) base.beds[k].made = !!d.beds[k].made; });
    if (d.power) { base.power.main = d.power.main !== false; if (d.power.off && typeof d.power.off === 'object') ROOM_KEYS.forEach(k => { if (d.power.off[k] === true) base.power.off[k] = true; }); }
    if (d.safes) Object.keys(base.safes).forEach(k => { const x = d.safes[k]; if (x) { if (typeof x.code === 'string' && /^\d{4}$/.test(x.code)) base.safes[k].code = x.code; const c = Math.floor(Number(x.cash)); if (isFinite(c)) base.safes[k].cash = Math.max(0, Math.min(1e12, c)); base.safes[k].items = ids(x.items).slice(0, 6); } });
    if (d.heli) { const f = Math.floor(Number(d.heli.fuel)); if (isFinite(f)) base.heli.fuel = Math.max(0, Math.min(100, f)); base.heli.flights = Math.max(0, Math.min(99999, Math.floor(Number(d.heli.flights)) || 0)); }
    if (d.lib) { Object.keys(base.lib.shelf).forEach(k => { const n = Number(d.lib.shelf && d.lib.shelf[k]); if (isFinite(n)) base.lib.shelf[k] = Math.max(0, Math.min(99, Math.floor(n))); }); base.lib.read = Math.max(0, Math.min(99999, Math.floor(Number(d.lib.read)) || 0)); }
    if (d.seat) base.seat.set = !!d.seat.set;
    if (d.gar) base.gar.gate = !!d.gar.gate;
    if (d.deck) { base.deck.grill = !!d.deck.grill; base.deck.watered = Math.max(0, Math.min(99, Math.floor(Number(d.deck.watered)) || 0)); }
    if (d.pool) { base.pool.pump = d.pool.pump !== false; base.pool.covered = !!d.pool.covered; }
    if (d.pc && typeof d.pc === 'object') { base.pc.on = !!d.pc.on; base.pc.paper = Math.max(0, Math.min(99, Math.floor(Number(d.pc.paper)) || 0)); }
    if (Array.isArray(d.notes)) base.notes = d.notes.filter(x => typeof x === 'string').map(x => x.slice(0, 200)).slice(-12);
  } catch (e) { return makeHome(); }
  return base;
}

// Avança o tempo dos aparelhos (cozinhar, lavar). Retorna avisos para narrar.
// ===================== DOMÉSTICA: regras da CLT (Lei Complementar 150/2015) =====================
export const MIN_WAGE = 1621; // salário mínimo 2026 (Decreto 12.797/2025)
const MONTHS_PT = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];
const ym = (d) => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0');
const monthName = (m) => { const [y, mo] = m.split('-'); return MONTHS_PT[Number(mo) - 1] + ' de ' + y; };
const r2 = (v) => Math.round(v * 100) / 100;
const moneyT = (v) => 'R$ ' + r2(v).toFixed(2).replace('.', ',');
function newContract(t) { return { start: t, salary: MIN_WAGE, vt: true, paid: {}, dae: {}, d13a: false, d13b: false, paid13: 0, y13: new Date(t).getFullYear(), vacUntil: 0, vacStart: 0, lastTick: t, fgts: 0, fund: 0 }; }
// INSS do empregado, progressivo (tabela 2026)
function inssOf(g) {
  const F = [[1621, 0.075], [2793.88, 0.09], [4190.83, 0.12], [8475.55, 0.14]];
  let prev = 0, tot = 0;
  for (const [lim, a] of F) { if (g > prev) tot += (Math.min(g, lim) - prev) * a; prev = lim; }
  return r2(tot);
}
function monthsList(c, t) {
  const out = [], s = new Date(c.start), n = new Date(t);
  let y = s.getFullYear(), m = s.getMonth();
  while (y < n.getFullYear() || (y === n.getFullYear() && m <= n.getMonth())) { out.push(y + '-' + String(m + 1).padStart(2, '0')); m++; if (m > 11) { m = 0; y++; } }
  return out;
}
function payroll(c, month) {
  const [y, mo] = month.split('-').map(Number);
  const s = new Date(c.start);
  let f = 1;
  if (s.getFullYear() === y && s.getMonth() + 1 === mo) f = Math.min(1, (30 - Math.min(s.getDate(), 30) + 1) / 30);
  const gross = r2(c.salary * f), inss = inssOf(gross);
  const vtCost = c.vt ? r2(26 * 9 * f) : 0, vtDesc = c.vt ? Math.min(r2(gross * 0.06), vtCost) : 0;
  const net = r2(gross - inss - vtDesc);
  const patr = r2(gross * 0.08), gilrat = r2(gross * 0.008), fgts = r2(gross * 0.08), fund = r2(gross * 0.032);
  return { f, gross, inss, vtCost, vtDesc, net, patr, gilrat, fgts, fund, dae: r2(inss + patr + gilrat + fgts + fund) };
}
function maidPendingMonths(h, t) { const c = h.maid && h.maid.con; return c ? monthsList(c, t).filter(m => !c.paid[m]) : []; }
function maidPendingDae(h, t) { const c = h.maid && h.maid.con; return c ? monthsList(c, t).filter(m => c.paid[m] && !c.dae[m]) : []; }
// Dia útil do 5º: usamos o dia 7 do mês seguinte como limite prático do salário atrasado
function dueDate(m, day) { const [y, mo] = m.split('-').map(Number); return new Date(y, mo, day, 23, 59, 59).getTime(); }
function maidSalaryLate(m, t) { return t > dueDate(m, 7); }
function daePenalty(m, t, v) { const due = dueDate(m, 7); if (t <= due) return 0; const days = Math.floor((t - due) / 86400000); return r2(v * Math.min(0.2, 0.0033 * days) + v * 0.01 * Math.floor(days / 30)); }
function monthsInYear(c, yr, t) {
  const n = new Date(t); const start = new Date(c.start);
  const from = start.getFullYear() === yr ? start : new Date(yr, 0, 1);
  let cnt = 0;
  for (let mo = from.getMonth(); mo <= (n.getFullYear() === yr ? n.getMonth() : 11); mo++) {
    const d1 = (mo === from.getMonth() && from.getFullYear() === yr && start.getFullYear() === yr) ? start.getDate() : 1;
    const endDay = (n.getFullYear() === yr && mo === n.getMonth()) ? n.getDate() : new Date(yr, mo + 1, 0).getDate();
    if (endDay - d1 + 1 >= 15) cnt++;
  }
  return Math.min(12, cnt);
}
// Jornada: segunda a sexta 8h-17h (1h de almoço), sábado 8h-12h, domingo folga
function maidWorking(h, t) {
  const c = h.maid && h.maid.con;
  if (!c) return { ok: false, why: 'Ela não está contratada.' };
  if (c.vacUntil > t) return { ok: false, why: 'Dona Neide está de férias.' };
  if ((h.maid.overtimeUntil || 0) > t) return { ok: true };
  const d = new Date(t), dow = d.getDay(), min = d.getHours() * 60 + d.getMinutes();
  if (dow === 0) return { ok: false, sunday: true, why: 'Hoje é domingo, dia de folga de Dona Neide.' };
  const endMin = dow === 6 ? 12 * 60 : 17 * 60;
  if (min < 8 * 60 || min >= endMin) return { ok: false, why: 'Dona Neide trabalha de segunda a sexta das 8 às 17 horas, e aos sábados das 8 ao meio-dia. Agora ela está fora do horário.' };
  if (dow !== 6 && min >= 12 * 60 && min < 13 * 60) return { ok: false, why: 'Dona Neide está no horário de almoço, de meio-dia às 13 horas.' };
  return { ok: true };
}
function extraCost(c, sunday) { const hr = c.salary / 220; return r2(hr * (sunday ? 2 : 1.5) * 2); }
function maidBlock(h, t) {
  const c = h.maid && h.maid.con; if (!c) return '';
  const late = monthsList(c, t).filter(m => !c.paid[m] && maidSalaryLate(m, t));
  if (late.length) return 'O salário de ' + monthName(late[0]) + ' está atrasado, chefe. Só volto a trabalhar depois de receber, como manda a lei.';
  return '';
}
function maidDesc(h) {
  const c = h.maid && h.maid.con, t = Date.now();
  if (!c) return 'Ela ainda não está contratada. Contratada pela lei, ganha ' + moneyT(MIN_WAGE) + ' por mês, com carteira assinada e todos os direitos.';
  const w = maidWorking(h, t), pm = maidPendingMonths(h, t).length, pd = maidPendingDae(h, t).length;
  return 'Ela trabalha para você com carteira assinada desde ' + new Date(c.start).toLocaleDateString('pt-BR') + ', salário de ' + moneyT(c.salary) + '. ' + (w.ok ? 'Está em horário de trabalho.' : w.why) + (pm ? ' Há ' + pm + (pm === 1 ? ' salário' : ' salários') + ' a pagar.' : ' Salários em dia.') + (pd ? ' Há ' + pd + (pd === 1 ? ' guia' : ' guias') + ' do eSocial a pagar.' : '');
}
function maidStatus(h) { return maidDesc(h); }
function maidPayslip(h, m) {
  const c = h.maid.con; const p = payroll(c, m);
  return 'Holerite de ' + monthName(m) + '. Salário bruto ' + moneyT(p.gross) + '. Descontos: INSS ' + moneyT(p.inss) + (p.vtDesc ? ' e vale-transporte, 6 por cento, ' + moneyT(p.vtDesc) : '') + '. Líquido a receber: ' + moneyT(p.net) + '. Vale-transporte pago por você: ' + moneyT(p.vtCost) + '. Encargos seus na guia do eSocial: INSS patronal 8 por cento ' + moneyT(p.patr) + ', seguro de acidente 0,8 por cento ' + moneyT(p.gilrat) + ', FGTS 8 por cento ' + moneyT(p.fgts) + ' e fundo da multa 3,2 por cento ' + moneyT(p.fund) + '. A guia total é ' + moneyT(p.dae) + '.';
}
function maidSeverance(c, t) {
  const years = Math.floor((t - c.start) / (365 * 86400000));
  const avDays = Math.min(90, 30 + 3 * years);
  const aviso = r2(c.salary / 30 * avDays);
  const d = new Date(t);
  const m = ym(d);
  const saldo = (c.paid[m]) ? 0 : r2(c.salary / 30 * d.getDate());
  const vf = c.vacStart || c.start;
  const mesesFer = Math.min(11, Math.floor((t - vf) / (30.4 * 86400000)));
  const ferias = r2(c.salary * mesesFer / 12 * 4 / 3);
  const yr = d.getFullYear(), g13 = c.salary * monthsInYear(c, yr, t) / 12;
  const dec = c.y13 === yr ? (c.paid13 || 0) : 0;
  const t13 = r2(Math.max(0, g13 - dec));
  const total = r2(aviso + saldo + ferias + t13);
  const text = 'aviso prévio indenizado de ' + avDays + ' dias ' + moneyT(aviso) + (saldo ? ', saldo de salário ' + moneyT(saldo) : '') + ', férias proporcionais com um terço ' + moneyT(ferias) + ' e 13º proporcional ' + moneyT(t13) + '. A multa de 40 por cento do FGTS já está coberta pelo fundo de 3,2 por cento das guias.';
  return { total, avDays, text };
}
function maidReport(h, t) {
  const c = h.maid.con; const d = new Date(t);
  const months = (t - c.start) / (30.4 * 86400000);
  const vf = c.vacStart || c.start, left = Math.max(0, Math.ceil((vf + 365 * 86400000 - t) / 86400000));
  return 'Contrato de trabalho doméstico com carteira assinada desde ' + new Date(c.start).toLocaleDateString('pt-BR') + ', ' + Math.floor(months) + ' meses. Salário ' + moneyT(c.salary) + ', o salário mínimo. Jornada de segunda a sexta das 8 às 17 horas e sábado até o meio-dia, domingo de folga. ' + (maidPendingMonths(h, t).length ? 'Salários a pagar: ' + maidPendingMonths(h, t).map(monthName).join(', ') + '. ' : 'Salários em dia. ') + (maidPendingDae(h, t).length ? 'Guias do eSocial a pagar: ' + maidPendingDae(h, t).map(monthName).join(', ') + '. ' : 'Guias do eSocial em dia. ') + 'FGTS depositado até agora: ' + moneyT(c.fgts || 0) + '. ' + (c.vacUntil > t ? 'Ela está de férias.' : left > 0 ? 'Faltam ' + left + ' dias para completar o período das férias.' : 'Ela já tem direito a férias de 30 dias.') + ' Hora extra paga com 50 por cento a mais; domingo e feriado, 100 por cento.';
}
// Refeições das crianças: café 8h30, almoço 11h30, lanche 15h30, jantar 16h30 (deixado pronto)
const MEAL_SLOTS = [['cafe', 'café da manhã', 510], ['almoco', 'almoço', 690], ['lanche', 'lanche da tarde', 930], ['jantar', 'jantar', 990]];
const MEAL_MENU = {
  cafe: ['pão com manteiga, leite com achocolatado e frutas', 'tapioca com queijo e suco de laranja', 'bolo caseiro, café com leite e mamão'],
  almoco: ['arroz, feijão, frango assado e salada', 'macarrão ao molho com carne moída e legumes', 'arroz, feijão, bife acebolado e purê', 'peixe assado com arroz e brócolis'],
  lanche: ['sanduíche natural e suco', 'biscoitos, banana e iogurte', 'pão de queijo e vitamina de frutas'],
  jantar: ['sopa de legumes com macarrão', 'omelete com arroz e salada', 'arroz, feijão e ovo mexido'],
};
const dayKey = (d) => d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate();
function slotNow(t) { const d = new Date(t), h = d.getHours(); return h >= 6 && h < 10 ? 'cafe' : h >= 10 && h < 14 ? 'almoco' : h >= 14 && h < 17 ? 'lanche' : h >= 17 && h < 22 ? 'jantar' : null; }
function menuFor(slot, d) { const a = MEAL_MENU[slot]; return a[(d.getDate() + d.getMonth()) % a.length]; }
function markFed(k, t) { const s = slotNow(t || Date.now()); if (!s) return; k.meals = k.meals || {}; k.meals[dayKey(new Date(t || Date.now())) + ':' + s] = true; const ks = Object.keys(k.meals); if (ks.length > 12) delete k.meals[ks[0]]; }
function awakeKids(h) { return (h.kids || []).map((k, i) => ({ k, i })).filter(x => !((h.kidsOut || []).includes(x.i) || (h.kidsAt || {})[x.i] || x.k.sleep === true)); }
function maidFeedNow(h, t) {
  const slot = slotNow(t), d = new Date(t);
  if (!slot) return 'Agora não é hora de refeição, chefe. As crianças dormem ou ainda é cedo.';
  const label = MEAL_SLOTS.find(s => s[0] === slot)[1], key = dayKey(d) + ':' + slot;
  const hungry = awakeKids(h).filter(x => !(x.k.meals && x.k.meals[key]));
  if (!hungry.length) return 'As crianças que estão em casa já comeram o ' + label + ', chefe.';
  hungry.forEach(x => markFed(x.k, t));
  const nms = hungry.map(x => x.k.name).join(' e ');
  return 'Fiz o ' + label + ': ' + menuFor(slot, d) + '. Servi na mesa, cortei a comida e dei para ' + nms + ' comerem. Eles comeram tudo.';
}
function kidsMealsTalk(h, t) {
  const d = new Date(t), dk = dayKey(d);
  if (!(h.kids || []).length) return 'Não há crianças em casa.';
  return h.kids.map(k => {
    const done = MEAL_SLOTS.filter(s => k.meals && k.meals[dk + ':' + s[0]]).map(s => s[1]);
    return k.name + (done.length ? ' já comeu ' + done.join(', ') : ' ainda não comeu hoje');
  }).join('. ') + '.';
}
function mealsTxt(k, t) { const dk = dayKey(new Date(t)); const done = MEAL_SLOTS.filter(s => k.meals && k.meals[dk + ':' + s[0]]).map(s => s[1]); return done.length ? ' Hoje já comeu: ' + done.join(', ') + '.' : ' Ainda não comeu hoje.'; }
// Simula, a partir do último registro, o trabalho dela: refeições das crianças mesmo sem você em casa
function maidTick(h, now, ev) {
  const M = h.maid, c = M && M.con; if (!c || !(h.kids || []).length) { if (c) c.lastTick = now; return; }
  let from = Math.max(c.lastTick || now, now - 72 * 3600000, c.start);
  c.lastTick = now;
  if (maidBlock(h, now)) return;
  const day0 = new Date(from); day0.setHours(0, 0, 0, 0);
  for (let t0 = day0.getTime(); t0 <= now; t0 += 86400000) {
    const d = new Date(t0), dow = d.getDay(), dk = dayKey(d);
    if (dow === 0) continue;
    if (c.vacUntil > t0 + 43200000) continue;
    MEAL_SLOTS.forEach(([id, label, at]) => {
      if (dow === 6 && at > 690) return;
      const ts = t0 + at * 60000;
      if (ts <= from || ts > now) return;
      const key = dk + ':' + id;
      const hungry = awakeKids(h).filter(x => !(x.k.meals && x.k.meals[key]));
      if (!hungry.length) return;
      hungry.forEach(x => { x.k.meals = x.k.meals || {}; x.k.meals[key] = true; const ks = Object.keys(x.k.meals); if (ks.length > 12) delete x.k.meals[ks[0]]; });
      ev.push('Dona Neide preparou o ' + label + ' (' + menuFor(id, d) + ') e deu para ' + hungry.map(x => x.k.name).join(' e ') + (id === 'jantar' ? ', deixando o jantar pronto' : '') + '.');
    });
  }
}

export function settleHome(h, now) {
  const ev = [];
  const cap = (d) => Math.max(0, Math.min(d, 120000));
  const heat = (it, kind, dt, where) => {
    const def = it.src || (FOODS[it.id] && FOODS[it.id].cook);
    if (!def || def.on !== kind) {
      if (!heatable(it.id) || it.id === 'queimado') return;
      it.heat = (it.heat || 0) + dt;
      if (it.heat >= 45000) { ev.push('Atenção! A comida queimou ' + where + '.'); it.id = 'queimado'; it.src = undefined; }
      else if (it.heat >= 8000 && FOODS[it.id + '_q']) { const o = it.id; it.id = o + '_q'; ev.push('Esquentou ' + where + ': ' + nm(it.id) + '.'); }
      return;
    }
    it.heat = (it.heat || 0) + dt;
    if (it.heat >= def.burnMs) {
      if (it.id !== 'queimado') { ev.push('Atenção! A comida queimou ' + where + '.'); it.id = 'queimado'; it.src = undefined; }
    } else if (it.heat >= def.ms && it.id !== def.to) {
      it.id = def.to; it.src = def; ev.push('Ficou pronto ' + where + ': ' + nm(def.to) + '.');
    }
  };
  h.burners.forEach((b, i) => { if (b.on && b.item) heat(b.item, 'stove', cap(now - (b.last || now)), 'na boca ' + (i + 1) + ' do fogão'); b.last = now; });
  if (h.oven.on) h.oven.inside.forEach(it => heat(it, 'oven', cap(now - (h.oven.last || now)), 'no forno'));
  h.oven.last = now;
  Object.keys(h.appl).forEach(k => { const a = h.appl[k]; if (a.on) a.inside.forEach(it => heat(it, k, cap(now - (a.last || now)), APPL_WHERE[k])); a.last = now; });
  if (h.washer.on && now >= h.washer.doneAt) {
    h.washer.on = false;
    h.washer.inside.forEach(it => { if (it.id === 'roupa_suja') it.id = 'roupa_limpa'; });
    ev.push('A máquina de lavar roupa terminou o ciclo. A roupa está limpa.');
  }
  if (h.dish.on && now >= h.dish.doneAt) {
    h.dish.on = false;
    h.dish.inside.forEach(it => { if (it.id === 'prato_sujo') it.id = 'prato'; else if (it.id === 'copo_sujo') it.id = 'copo'; else if (it.id === 'caneca_suja') it.id = 'caneca'; });
    ev.push('A lava-louça terminou o ciclo. A louça está limpa.');
  }
  try { maidTick(h, now, ev); } catch (e) {}
  return ev;
}

// O que está ligado/aberto em cada cômodo.
export function houseStatus(h, room) {
  const p = [];
  if (room === 'sala') {
    if (h.tv.on) p.push('a televisão está ligada no ' + CHANNELS[h.tv.ch][0]);
    if (!h.curtain) p.push('a cortina está fechada');
    p.push('a lareira está ' + (h.fire.on ? 'acesa, estalando' : 'apagada'));
  }
  if (room === 'cozinha') {
    h.burners.forEach((b, i) => { if (b.on) p.push('a boca ' + (i + 1) + ' do fogão está ligada' + (b.item ? ' com ' + nm(b.item.id) : ' sem nada em cima')); else if (b.item) p.push('há ' + nm(b.item.id) + ' na boca ' + (i + 1) + ' desligada'); });
    if (h.oven.on) p.push('o forno está ligado' + (h.oven.inside.length ? ' com ' + h.oven.inside.map(i => nm(i.id)).join(' e ') + ' dentro' : ' vazio'));
    else if (h.oven.inside.length) p.push('o forno desligado tem ' + h.oven.inside.map(i => nm(i.id)).join(' e ') + ' dentro');
    if (h.fridge.open) p.push('a porta da geladeira está aberta');
    if (h.dish.on) p.push('a lava-louça está lavando'); else if (h.dish.open) p.push('a porta da lava-louça está aberta');
    Object.keys(h.appl).forEach(k => { const a = h.appl[k]; if (a.on) p.push((k === 'micro' ? 'o ' : 'a ') + APPL_NAMES[k] + ' está ligad' + (k === 'micro' ? 'o' : 'a') + (a.inside.length ? ' com ' + a.inside.map(i => nm(i.id)).join(' e ') : ' vazia')); });
    if (h.tap.cozinha) p.push('a torneira da pia está aberta');
  }
  if (room === 'servico') {
    if (h.washer.on) p.push('a máquina de lavar está lavando'); else if (h.washer.open) p.push('a porta da máquina de lavar está aberta');
    if (h.tap.servico) p.push('a torneira do tanque está aberta');
  }
  if (BEDROOMS[room] && h.beds[room].lying) p.push('você está deitada na cama');
  if (room === 'garagem' && h.gar.gate) p.push('o portão da garagem está aberto');
  if (room === 'varanda') { if (h.deck.grill) p.push('a churrasqueira está acesa'); if (h.deck.hammock) p.push('você está deitada na rede'); }
  if (room === 'piscina') { p.push(h.pool.covered ? 'a piscina está coberta com a lona' : 'a piscina está descoberta'); if (h.pool.in) p.push('você está dentro da água'); if (h.showerP) p.push('o chuveirão está ligado'); p.push('a bomba está ' + (h.pool.pump ? 'ligada' : 'desligada')); }
  if (room === 'escritorio') {
    if (h.pc.on) p.push('o computador está ligado' + (h.pc.app ? ' no programa ' + PC_APPS[h.pc.app] : ' na área de trabalho'));
    if (h.pc.printer) p.push('a impressora está ligada');
    if (h.pc.seated) p.push('você está sentada na cadeira');
  }
  if (room === 'quarto') { if (h.lying) p.push('você está deitada na cama'); if (h.abajur) p.push('o abajur está aceso'); }
  if (room === 'banheiro') { if (h.shower) p.push('o chuveiro está ligado'); if (h.tap.banheiro) p.push('a torneira da pia está aberta'); }
  if (room === 'social') { if (h.showerS) p.push('o chuveiro está ligado'); if (h.tap.social) p.push('a torneira da pia está aberta'); }
  if (room === 'heliponto') { const H = h.heli; p.push('o helicóptero está ' + (H.flying ? 'voando' : H.engine ? 'com o motor ligado' : 'desligado') + ', com ' + H.fuel + ' por cento de combustível'); if (H.inside) p.push('você está sentada na cabine'); }
  if (room === 'biblioteca') { if (h.lib.seated) p.push('você está sentada na poltrona'); if (h.lib.studying) p.push('você está sentada à mesa de estudos'); if (h.lib.ladder) p.push('você está em cima da escada'); }
  if (h.safes[room] && h.safes[room].open) p.push('o cofre está aberto');
  if (room === 'jantar') { if (h.seat.n) p.push('você está sentada na cadeira ' + h.seat.n); p.push(h.seat.set ? 'a mesa está posta' : 'a mesa está livre'); }
  if (room === 'sala' && h.sitting) p.push('você está sentada no sofá');
  if (!hasPower(h, room)) p.push('está sem energia elétrica');
  if (h.lights[room] !== undefined) p.push('a luz está ' + (h.lights[room] ? 'acesa' : 'apagada'));
  if (h.floor[room] && h.floor[room].length) p.push('no chão há ' + h.floor[room].map(nm).join(', '));
  return p.length ? 'Agora, neste cômodo: ' + p.join('; ') + '.' : '';
}

// Desliga/fecha tudo que dá no cômodo.
export function offAll(h, room) {
  const done = [];
  if (room === 'sala') { if (h.tv.on) { h.tv.on = false; done.push('televisão'); } if (h.fire.on) { h.fire.on = false; done.push('lareira'); } }
  if (room === 'cozinha') {
    h.burners.forEach((b, i) => { if (b.on) { b.on = false; done.push('boca ' + (i + 1) + ' do fogão'); } });
    if (h.oven.on) { h.oven.on = false; done.push('forno'); }
    if (h.tap.cozinha) { h.tap.cozinha = false; done.push('torneira da pia'); }
    if (h.fridge.open) { h.fridge.open = false; done.push('porta da geladeira (fechada)'); }
    if (h.dish.on) { h.dish.on = false; done.push('lava-louça'); }
    Object.keys(h.appl).forEach(k => { if (h.appl[k].on) { h.appl[k].on = false; done.push(APPL_NAMES[k]); } });
  }
  if (room === 'servico') { if (h.washer.on) { h.washer.on = false; done.push('máquina de lavar'); } if (h.tap.servico) { h.tap.servico = false; done.push('torneira do tanque'); } }
  if (room === 'garagem') { if (h.gar.gate) { h.gar.gate = false; done.push('portão (fechado)'); } }
  if (room === 'varanda') { if (h.deck.grill) { h.deck.grill = false; done.push('churrasqueira'); } }
  if (room === 'piscina') { if (h.pool.pump) { h.pool.pump = false; done.push('bomba da piscina'); } if (h.showerP) { h.showerP = false; done.push('chuveirão'); } }
  if (room === 'heliponto') { if (h.heli.engine && !h.heli.flying) { h.heli.engine = false; done.push('motor do helicóptero'); } }
  if (room === 'escritorio') { if (h.pc.on) { h.pc.on = false; h.pc.app = null; done.push('computador'); } if (h.pc.printer) { h.pc.printer = false; done.push('impressora'); } }
  if (room === 'quarto') { if (h.abajur) { h.abajur = false; done.push('abajur'); } }
  if (room === 'social') { if (h.showerS) { h.showerS = false; done.push('chuveiro'); } if (h.tap.social) { h.tap.social = false; done.push('torneira'); } }
  if (room === 'banheiro') { if (h.shower) { h.shower = false; done.push('chuveiro'); } if (h.tap.banheiro) { h.tap.banheiro = false; done.push('torneira'); } }
  if (h.safes[room] && h.safes[room].open) { h.safes[room].open = false; h.safes[room].entry = ''; done.push('cofre (trancado)'); }
  if (h.lights[room]) { h.lights[room] = false; done.push('luz'); }
  return done;
}

// Resumo da casa inteira: o que está ligado/aberto em cada cômodo (sem alterar nada).
export function houseSummary(h) {
  const parts = [];
  ROOM_KEYS.forEach(k => {
    const clone = JSON.parse(JSON.stringify(h));
    const on = offAll(clone, k).filter(x => x !== 'luz');
    const light = h.lights[k] ? 'luz acesa' : '';
    const all = [...on, light].filter(Boolean);
    if (all.length) parts.push(ROOM_LABELS[k] + ': ' + all.join(', '));
  });
  const pw = [];
  if (!h.power.main) pw.push('o disjuntor geral está desligado, a casa está sem energia');
  else { const offs = ROOM_KEYS.filter(k => h.power.off[k]).map(k => ROOM_LABELS[k]); if (offs.length) pw.push('sem energia em: ' + offs.join(', ')); }
  return (parts.length ? 'O que está ligado ou aberto na casa. ' + parts.join('. ') + '.' : 'A casa está toda desligada e apagada.') + (pw.length ? ' Energia: ' + pw.join('. ') + '.' : '');
}
// Desliga tudo na casa inteira.
export function offAllHouse(h) {
  const done = [];
  ROOM_KEYS.forEach(k => { offAll(h, k).forEach(x => done.push(x)); });
  return done;
}

// ----- ações da mão -----
function take(h, id) {
  if (!id) return;
  if (h.hand) { h.carry = h.carry || []; h.carry.push(h.hand); if (h.carry.length > 99) h.carry.shift(); }
  h.hand = id;
}

// Mochila com compartimentos: principal, bolso da frente e bolso interno têm zíper; o lateral é de elástico.
export const BAG_PARTS = {
  principal: { name: 'compartimento principal', zip: true, desc: 'o compartimento grande, com zíper de duas pontas' },
  frontal: { name: 'bolso da frente', zip: true, desc: 'o bolso da frente, com zíper' },
  lateral: { name: 'bolso lateral de elástico', zip: false, desc: 'o bolso lateral, de elástico, sem zíper' },
  interno: { name: 'bolso interno pequeno', zip: true, desc: 'o bolso interno pequeno, com zíper, para coisas de valor' },
};
function bagFix(h) {
  if (!h.bag || typeof h.bag !== 'object') h.bag = { zip: {}, items: {} };
  h.bag.zip = h.bag.zip || {}; h.bag.items = h.bag.items || {};
  Object.keys(BAG_PARTS).forEach(k => { if (!Array.isArray(h.bag.items[k])) h.bag.items[k] = []; if (BAG_PARTS[k].zip && typeof h.bag.zip[k] !== 'boolean') h.bag.zip[k] = false; });
  if (Array.isArray(h.pack) && h.pack.length) { h.bag.items.principal = h.bag.items.principal.concat(h.pack); h.pack = []; }
  return h.bag;
}
const isOpenPart = (b, k) => !BAG_PARTS[k].zip || b.zip[k];
export function bagStore(h, id, part) {
  const b = bagFix(h); part = part || 'principal';
  b.items[part].push(id);
}
export function bagItemActions(h, inform) {
  const A = [];
  const b = bagFix(h); h.carry = h.carry || [];
  Object.keys(BAG_PARTS).forEach(k => {
    const P = BAG_PARTS[k];
    if (P.zip) {
      if (!b.zip[k]) A.push({ label: 'Abrir o zíper do ' + P.name, hint: 'Abre o zíper para guardar ou pegar objetos', onPress: () => { b.zip[k] = true; inform('Você puxa o zíper do ' + P.name + ' e abre. ' + (b.items[k].length ? 'Dentro: ' + b.items[k].map(nm).join(', ') + '.' : 'Está vazio.')); } });
      else A.push({ label: 'Fechar o zíper do ' + P.name, hint: 'Fecha o zíper para nada cair', onPress: () => { b.zip[k] = false; inform('Você puxa o zíper e fecha o ' + P.name + '.'); } });
    }
    if (!isOpenPart(b, k)) return;
    holding(h).forEach(id => A.push({ label: 'Guardar ' + nm(id) + ' no ' + P.name, hint: 'Tira das mãos e põe dentro da mochila', onPress: () => { useUp(h, id); b.items[k].push(id); inform('Você guarda ' + nm(id) + ' no ' + P.name + '.'); } }));
    b.items[k].forEach((id, i) => A.push({ label: 'Pegar ' + nm(id) + ' do ' + P.name, hint: 'Tira da mochila e segura', onPress: () => { if (holding(h).length >= 2) { inform(BOTH_FULL()); return; } b.items[k].splice(i, 1); take(h, id); inform('Você pega ' + nm(id) + ' do ' + P.name + '.'); } }));
  });
  return A;
}
export function packText(h) {
  const b = bagFix(h);
  return Object.keys(BAG_PARTS).map(k => {
    const P = BAG_PARTS[k];
    if (!isOpenPart(b, k)) return 'O ' + P.name + ' está fechado.';
    return 'O ' + P.name + ' está ' + (P.zip ? 'aberto' : 'à mostra') + (b.items[k].length ? ' e contém: ' + b.items[k].map(nm).join(', ') + '.' : ' e está vazio.');
  }).join(' ');
}
export function handText(h) {
  const c = h.carry || [];
  if (!h.hand && !c.length) return 'Suas duas mãos estão vazias.';
  const L = [];
  L.push(h.hand ? 'Mão direita: ' + nm(h.hand) + '.' : 'Mão direita vazia.');
  if (c.length) L.push('Mão esquerda: ' + nm(c[0]) + '.' + (c.length > 1 ? ' Também com você: ' + c.slice(1).map(nm).join(', ') + '.' : '')); else L.push('Mão esquerda vazia.');
  return L.join(' ');
}
const BOTH_FULL = () => 'Suas duas mãos estão ocupadas. Apoie ou guarde algo antes de pegar mais.';

export function handActions(ctx) {
  const { h, inform, heal } = ctx;
  const A = [];
  h.carry = h.carry || [];
  if (h.hand && h.carry.length) A.push({ label: 'Trocar o que está em cada mão', hint: 'Passa o objeto da mão direita para a esquerda e o da esquerda para a direita', onPress: () => { const o = h.hand; h.hand = h.carry.shift(); h.carry.unshift(o); inform('Você troca os objetos de mão. Direita: ' + nm(h.hand) + '. Esquerda: ' + nm(h.carry[0]) + '.'); } });
  { // higiene e latas, com o que está nas mãos
    const HH = holding(h), room = ctx.room, bath = room === 'banheiro' || room === 'social', tapOn = !!(h.tap && h.tap[room]);
    if (HH.includes('escova_dentes') && HH.includes('pasta_dente')) A.push({ label: 'Pôr pasta de dente na escova', onPress: () => { useUp(h, 'escova_dentes'); take(h, 'escova_pasta'); inform('Você aperta o tubo e põe uma fileirinha de pasta de dente de menta nas cerdas da escova.'); } });
    if (HH.includes('escova_pasta')) {
      A.push({ label: 'Escovar os dentes', onPress: () => { if (!bath) { inform('Vá até a pia de um banheiro para escovar os dentes.'); return; } h.teeth = 1; inform('Você escova os dentes de cima, os de baixo, os de trás e a língua, em círculos, por dois minutos. A boca fica cheia de espuma de menta. Agora cuspa na pia e enxágue a boca com a torneira.'); } });
      A.push({ label: 'Cuspir e enxaguar a boca e a escova na torneira', onPress: () => { if (!bath) { inform('Vá até a pia de um banheiro.'); return; } if (!tapOn) { inform('A torneira da pia está fechada. Abra a torneira primeiro, na pia.'); return; } useUp(h, 'escova_pasta'); take(h, 'escova_dentes'); const was = h.teeth; h.teeth = 2; inform(was === 1 ? 'Você cospe a espuma, enxágua a boca com a água da torneira e lava a escova. Dentes limpos e hálito fresquinho de menta.' : 'Você lava a escova sob a água, sem ter escovado. Escove antes de enxaguar.'); } });
    }
    if (HH.includes('desodorante')) A.push({ label: 'Passar desodorante nas axilas', onPress: () => inform('Você levanta um braço de cada vez e borrifa o desodorante. Cheiro leve e fresco.') });
    if (HH.includes('pente')) A.push({ label: 'Pentear o cabelo com o pente', onPress: () => inform('Você penteia o cabelo da raiz até as pontas, desfazendo os nós. O cabelo fica arrumado.') });
    if (HH.includes('fio_dental')) A.push({ label: 'Passar o fio dental', onPress: () => inform('Você puxa um pedaço de fio dental e limpa entre os dentes, um espaço de cada vez.') });
    if (HH.includes('hidratante')) A.push({ label: 'Passar creme hidratante nas mãos e no rosto', onPress: () => inform('Você abre o pote, pega um pouco de creme e espalha nas mãos e no rosto. A pele fica macia e cheirosa.') });
    if (HH.includes('sabonete')) A.push({ label: 'Lavar as mãos com o sabonete', onPress: () => { if (!bath && room !== 'cozinha' && room !== 'servico') { inform('Procure uma pia com torneira para lavar as mãos.'); return; } if (!tapOn) { inform('Abra a torneira da pia antes de lavar as mãos.'); return; } inform('Você ensaboa as mãos, esfrega entre os dedos e as unhas e enxágua na água corrente. Mãos limpas e cheirosas.'); } });
    if (HH.includes('papel_higienico')) A.push({ label: 'Destacar um pedaço do papel higiênico', onPress: () => inform('Você puxa e destaca alguns quadradinhos de papel higiênico.') });
    ['atum', 'sardinha'].forEach(k => { if (HH.includes(k)) A.push({ label: 'Abrir a lata de ' + k + ' puxando a argola', hint: 'Abre a lata para tirar o que tem dentro', onPress: () => { useUp(h, k); take(h, k + '_aberta'); inform('Você puxa a argola e a tampa de metal se levanta com um estalo. Cheiro forte de ' + k + '. Agora você pode tirar o conteúdo da lata, usar o garfo ou colocar no pão.'); } }); });
    ['atum', 'sardinha'].forEach(k => {
      if (HH.includes(k + '_aberta')) {
        A.push({ label: 'Tirar ' + (k === 'atum' ? 'o atum' : 'as sardinhas') + ' da lata', hint: 'Fica na sua mão, para colocar no prato, no pão ou onde quiser. Precisa de uma mão livre', onPress: () => { if (holding(h).length >= 2) { inform('Libere uma mão primeiro: você vai segurar o conteúdo e a lata vazia.'); return; } useUp(h, k + '_aberta'); take(h, 'lata_vazia'); take(h, k + '_conteudo'); inform('Você tira ' + (k === 'atum' ? 'o atum' : 'as sardinhas') + ' da lata com o garfo, escorrendo o óleo. Numa mão está o conteúdo e na outra a lata vazia.'); } });
        if (HH.includes('pao')) A.push({ label: 'Pôr ' + (k === 'atum' ? 'o atum' : 'as sardinhas') + ' da lata no pão', onPress: () => { useUp(h, 'pao'); useUp(h, k + '_aberta'); take(h, 'lata_vazia'); take(h, 'pao_' + k); inform('Você abre o pão, coloca o recheio da lata e fecha. Pão com ' + k + ' pronto, e a lata vazia fica na outra mão.'); } });
      }
      if (HH.includes(k + '_conteudo') && HH.includes('pao')) A.push({ label: 'Pôr ' + (k === 'atum' ? 'o atum' : 'as sardinhas') + ' no pão', onPress: () => { useUp(h, 'pao'); useUp(h, k + '_conteudo'); take(h, 'pao_' + k); inform('Você coloca o recheio no pão e fecha. Pão com ' + k + ' pronto.'); } });
    });
    if (HH.includes('lata_vazia')) A.push({ label: 'Jogar a lata vazia no lixo', onPress: () => { useUp(h, 'lata_vazia'); inform('Você enxágua a lata e joga na lixeira.'); } });
  }
  if (h.carry.length || h.hand) A.push({ label: 'Largar tudo que você carrega no chão', hint: 'Deixa tudo no chão deste cômodo', onPress: () => {
    const all = (h.hand ? [h.hand] : []).concat(h.carry); h.hand = null; h.carry = [];
    h.floor[ctx.room] = (h.floor[ctx.room] || []).concat(all);
    inform('Você largou no chão: ' + all.map(nm).join(', ') + '.');
  } });
  holding(h).filter(id => POCKET_IDS.includes(id)).forEach(id => A.push({ label: 'Guardar ' + nm(id) + ' no bolso', hint: 'Põe de volta no bolso da roupa que você está vestindo', onPress: () => { if (ctx.pocketPut) ctx.pocketPut(id); } }));
  if (!h.hand) return A;
  A.push({ label: 'Guardar ' + nm(h.hand) + ' na mochila', onPress: () => { const id = h.hand; h.hand = null; const b = bagFix(h); const open = !b.zip.principal; b.zip.principal = true; b.items.principal.push(id); inform((open ? 'Você abre o zíper do compartimento principal, ' : 'Você ') + 'guarda ' + nm(id) + ' na mochila' + (open ? ' e deixa o zíper aberto.' : '.')); } });
  const f = FOODS[h.hand] || {};
  const room = ctx.room;
  const HH = holding(h);
  if (CUTS[h.hand]) {
    if (HH.includes('faca')) A.push({ label: 'Cortar ' + f.name + ' com a faca', hint: 'Usa a faca para cortar em pedaços', onPress: () => { const to = CUTS[h.hand]; h.hand = to; inform('Você apoia a comida na tábua e corta com a faca, pressionando e serrando devagar. Agora você segura ' + nm(to) + '.'); } });
    else A.push({ label: 'Cortar ' + f.name, hint: 'Precisa de uma faca', onPress: () => inform('Você precisa de uma faca para cortar. Pegue na gaveta de talheres.') });
  }
  if (f.eat) {
    const ways = eatWays(h.hand);
    const done = (how) => { heal(f.eat); const left = f.leaves || null; h.hand = left; inform('Você come ' + f.name + how + '. Delicioso! ' + (left ? 'Sobrou ' + nm(left) + ' na sua mão.' : 'Sua mão ficou vazia.')); };
    if (ways.includes('mao')) A.push({ label: 'Comer ' + f.name + ' com as mãos', hint: 'Recupera ' + f.eat + ' de vida', onPress: () => done(' com as mãos') });
    if (ways.includes('colher') && HH.includes('colher')) A.push({ label: 'Comer ' + f.name + ' com a colher', hint: 'Recupera ' + f.eat + ' de vida', onPress: () => done(' com a colher') });
    if (ways.includes('garfo') && HH.includes('garfo')) A.push({ label: 'Comer ' + f.name + ' com o garfo' + (HH.includes('faca') ? ' e a faca' : ''), hint: 'Recupera ' + f.eat + ' de vida', onPress: () => done(' com o garfo' + (HH.includes('faca') ? ' e a faca' : '')) });
    const missing = (ways.includes('colher') && !HH.includes('colher')) || (ways.includes('garfo') && !HH.includes('garfo'));
    if (!ways.length || (missing && !ways.includes('mao'))) A.push({ label: 'Comer ' + f.name, hint: 'Precisa do talher certo', onPress: () => inform(!ways.length ? 'Isso é grande demais para comer assim. Corte com a faca antes e use garfo.' : 'Para comer isso você precisa de ' + ways.filter(w => w !== 'mao').map(w => w === 'colher' ? 'uma colher' : 'um garfo').join(' ou ') + '. Pegue na gaveta de talheres e segure junto.') });
  }
  if (f.drink) A.push({ label: 'Beber ' + f.name, hint: 'Recupera ' + f.drink + ' de vida', onPress: () => {
    heal(f.drink);
    h.hand = f.leaves || null;
    inform('Você bebe tudo. Sobrou ' + nm(h.hand) + ' na sua mão.');
  } });
  if (f.burnt) A.push({ label: 'Comer a comida queimada', onPress: () => inform('Está queimada e amarga demais. Você cospe e desiste. Jogue na lixeira da cozinha.') });
  A.push({ label: 'Largar ' + f.name + ' no chão', hint: 'Deixa no chão deste cômodo', onPress: () => {
    h.floor[room].push(h.hand);
    const n = nm(h.hand); h.hand = null;
    inform('Você largou ' + n + ' no chão. Sua mão ficou vazia.');
  } });
  return A;
}

function surfaceActions(ctx, list, place) {
  const { h, inform } = ctx;
  const A = [];
  if (h.hand) A.push({ label: 'Colocar ' + nm(h.hand) + ' ' + place, onPress: () => { list.push(h.hand); const n = nm(h.hand); h.hand = null; inform('Você colocou ' + n + ' ' + place + '.'); } });
  if (true) list.forEach((id, i) => A.push({ label: 'Pegar ' + nm(id), onPress: () => { take(h, list.splice(i, 1)[0]); inform('Você pegou ' + nm(h.hand) + '.'); } }));
  return A;
}
function listText(list, empty) { return list.length ? 'Em cima: ' + list.map(nm).join(', ') + '.' : empty; }

function applianceActions(ctx, a, cfg) {
  const { h, inform } = ctx;
  const A = [];
  const inside = () => (a.inside.length ? 'Dentro: ' + a.inside.map(i => nm(i.id)).join(', ') + '.' : 'Está vazio por dentro.');
  const running = a.on && cfg.cycle;
  if (!a.open) {
    if (running) A.push({ label: 'Aguardar: ' + cfg.name + ' está funcionando', onPress: () => inform('A ' + cfg.name + ' está funcionando. Espere terminar ou desligue.') });
    else A.push({ label: 'Abrir ' + cfg.door, onPress: () => { a.open = true; inform('Você abriu ' + cfg.door + '. ' + inside() + (cfg.hot && a.on ? ' Sai um ar quente de dentro.' : '')); } });
  } else {
    A.push({ label: 'Fechar ' + cfg.door, onPress: () => { a.open = false; inform('Você fechou ' + cfg.door + '.'); } });
    if (a.inside.length < cfg.cap) Array.from(new Set(holding(h))).filter(id => cfg.accept(id)).forEach(id => A.push({ label: 'Colocar ' + nm(id) + ' dentro', onPress: () => { if (a.inside.length >= cfg.cap) { inform('Não cabe mais nada aí dentro.'); return; } useUp(h, id); a.inside.push({ id, heat: 0 }); if (cfg.hot) a.last = Date.now(); inform('Você colocou ' + nm(id) + ' dentro. ' + inside()); } }));
    if (true) a.inside.forEach((it, i) => A.push({ label: 'Tirar ' + nm(it.id), onPress: () => { take(h, it.id); a.inside.splice(i, 1); inform('Você tirou ' + nm(it.id) + ' e segurou na mão.'); } }));
  }
  if (!a.on) {
    if (!a.open) A.push({ label: cfg.startLabel, onPress: () => {
      a.on = true; if (cfg.cycle) a.doneAt = Date.now() + cfg.cycle; a.last = Date.now();
      inform(cfg.startText);
    } });
  } else A.push({ label: cfg.stopLabel, onPress: () => { a.on = false; inform(cfg.stopText); } });
  return A;
}

function statusLine(a, cfg) {
  const parts = [a.open ? 'Está aberta.' : 'Está fechada.'];
  if (a.on) parts.push(cfg.cycle ? 'Funcionando, termina em cerca de ' + Math.max(0, Math.ceil((a.doneAt - Date.now()) / 1000)) + ' segundos.' : 'Está ligada.');
  parts.push(a.inside.length ? 'Dentro: ' + a.inside.map(i => nm(i.id)).join(', ') + '.' : 'Vazia por dentro.');
  return parts.join(' ');
}


// Cada roupa lavada e guardada vira uma peça diferente das que você já tem no guarda-roupa.
function washedGarment(st) {
  const have = new Set([].concat(st.wardrobe || [], st.backpack || [], Object.keys(st.outfit || {}).map(k => st.outfit[k]).filter(Boolean)));
  const g = st.char && st.char.gender;
  const pool = ITEMS.filter(i => ['top', 'bottom', 'socks', 'coat'].includes(i.slot) && (!i.g || !g || i.g === g) && !have.has(i.id));
  if (!pool.length) return null;
  const it = pool[Math.floor(Math.random() * pool.length)];
  st.wardrobe.push(it.id);
  return it;
}
export function houseObjects(room, ctx) {
  const { h, inform } = ctx;
  const nm2 = (id) => (ctx.itemLabel ? ctx.itemLabel(id) : id);
  const O = [];
  const gateHands = (A) => (Array.isArray(A) ? A : []).map(a => (/^Pegar /.test(a.label) && !/coberta/.test(a.label)) ? Object.assign({}, a, { onPress: () => { if (holding(h).length >= 2) { inform(BOTH_FULL() + ' Agora: ' + holding(h).map(nm).join(' e ') + '.'); return; } a.onPress(); } }) : a);
  const add = (key, name, desc, actions) => O.push({ key, name, desc, actions: () => gateHands(actions()) });
  const lightObj = () => add('luz', 'Interruptor de luz', () => 'Um interruptor branco na parede, ao lado da porta. A luz do cômodo está ' + (h.lights[room] ? 'acesa' : 'apagada') + '.' + (hasPower(h, room) ? '' : ' Este cômodo está sem energia.'), () => [
    { label: h.lights[room] ? 'Apagar a luz' : 'Acender a luz', onPress: () => { if (!h.lights[room] && !hasPower(h, room)) { inform('Você aperta o interruptor, mas nada acontece. Este cômodo está sem energia. Confira o quadro de energia na garagem.'); return; } h.lights[room] = !h.lights[room]; inform('Você ' + (h.lights[room] ? 'acendeu' : 'apagou') + ' a luz.'); } },
  ]);
  const CLEAN_TXT = ['O piso está sujo, com poeira e migalhas.', 'Há um monte de poeira e migalhas juntado num canto, esperando a pá.', 'O piso está varrido, mas ainda sem pano.', 'O piso está limpo e brilhando, com cheiro de desinfetante.'];
  const floorObj = () => add('chao', 'Chão', () => 'O piso deste cômodo. ' + CLEAN_TXT[(h.clean && h.clean[room]) || 0] + ' ' + (h.floor[room].length ? 'No chão há: ' + h.floor[room].map(nm).join(', ') + '.' : 'Não há nada no chão.'), () => {
    const A = [];
    h.clean = h.clean || {};
    const c = h.clean[room] || 0, H = holding(h);
    if (true) h.floor[room].forEach((id, i) => A.push({ label: 'Pegar ' + nm(id) + ' do chão', onPress: () => { take(h, h.floor[room].splice(i, 1)[0]); inform('Você pegou ' + nm(h.hand) + ' do chão.'); } }));
    if (H.includes('vassoura')) A.push({ label: 'Varrer o chão com a vassoura', onPress: () => {
      if (c >= 1) { inform(c === 1 ? 'Você já varreu aqui. Falta recolher o monte com a pá.' : 'O chão já está varrido.'); return; }
      h.clean[room] = 1; inform('Você varre o piso do canto para o meio, em movimentos longos. A vassoura faz um chiado. Forma-se um monte de poeira e migalhas. Pegue a pá de lixo para recolher.');
    } });
    if (H.includes('pa')) A.push({ label: 'Recolher o monte de sujeira com a pá', onPress: () => {
      if (c !== 1) { inform(c === 0 ? 'Ainda não há monte. Varra o chão primeiro.' : 'Não há mais sujeira para recolher.'); return; }
      useUp(h, 'pa'); take(h, 'pa_cheia'); h.clean[room] = 2; inform('Você se agacha, encosta a pá no chão e empurra o monte com a vassoura. A pá fica cheia. Despeje na lixeira da cozinha.');
    } });
    if (H.includes('esfregao') && H.includes('balde_agua')) A.push({ label: 'Molhar o esfregão no balde e torcer', onPress: () => { useUp(h, 'esfregao'); take(h, 'esfregao_molhado'); inform('Você mergulha o esfregão na água com detergente e torce bem. Ele está molhado, sem pingar.'); } });
    if (H.includes('esfregao_molhado')) A.push({ label: 'Passar o esfregão no chão', onPress: () => {
      if (c < 2) { inform('O chão ainda tem poeira. Varra e recolha a sujeira antes de passar o pano.'); return; }
      if (c >= 3) { inform('O chão já está limpo e brilhando.'); return; }
      useUp(h, 'esfregao_molhado'); take(h, 'esfregao'); h.clean[room] = 3;
      inform('Você passa o esfregão molhado no piso, de trás para a frente, em ondas. Um cheiro fresco de desinfetante sobe. O chão fica limpo e brilhando. O esfregão está seco de novo e precisa ser molhado outra vez.');
    } });
    return A;
  });
  // Banho completo: tirar a roupa, ligar o chuveiro, entrar na água, sabonete, shampoo, condicionador, enxaguar, secar e vestir.
  const bathObjs = (sfx, flag, boxDesc, towelName) => {
    const B = () => (h.bath = h.bath || { under: false, wet: false, body: 0, hair: 0, cond: 0, fresh: false });
    const naked = () => ctx.outfitList().length === 0;
    const stat = () => { const b = B(); const t = []; t.push(b.wet ? 'molhado' : 'seco'); if (b.body === 1) t.push('com sabonete no corpo'); if (b.body === 2) t.push('com o corpo já ensaboado e enxaguado'); if (b.hair === 1) t.push('com shampoo no cabelo'); if (b.hair === 2) t.push('com o cabelo lavado'); if (b.cond === 1) t.push('com condicionador agindo'); if (b.cond === 2) t.push('com o cabelo hidratado'); return t.join(', '); };
    add('chuveiro' + sfx, 'Chuveiro', () => boxDesc + ' O chuveiro está ' + (h[flag] ? 'ligado, soltando vapor' : 'desligado') + '. ' + (B().under ? 'Você está debaixo da água, ' + stat() + '.' : 'Você está fora do box.'), () => {
      const b = B(), A = [];
      A.push({ label: h[flag] ? 'Desligar o chuveiro' : 'Ligar o chuveiro', onPress: () => { h[flag] = !h[flag]; inform(h[flag] ? 'Você gira o registro e liga o chuveiro. A água esquenta e o vapor sobe no box.' : 'Você fecha o registro e o chuveiro desliga.' + (b.under ? ' Você continua dentro do box, sem água.' : '')); } });
      if (!b.under) A.push({ label: 'Entrar debaixo da água do chuveiro', onPress: () => {
        if (!h[flag]) { inform('O chuveiro está desligado. Ligue primeiro.'); return; }
        if (!naked()) { inform('Você ainda está vestido' + (ctx.outfitList().length ? ': ' + ctx.outfitList().map(x => x.name).join(', ') : '') + '. Tire toda a roupa antes de entrar debaixo da água. Use o cabide na parede.'); return; }
        b.under = true; b.wet = true; inform('Você abre a porta do box e entra. A água quente cai sobre a cabeça e escorre pelos ombros. Você está todo molhado.');
      } });
      else {
        A.push({ label: 'Molhar o cabelo e o corpo de novo', onPress: () => { if (!h[flag]) { inform('O chuveiro está desligado.'); return; } b.wet = true; inform('Você vira o rosto para cima e deixa a água molhar o cabelo e o corpo.'); } });
        A.push({ label: 'Enxaguar o corpo e o cabelo', onPress: () => {
          if (!h[flag]) { inform('O chuveiro está desligado. Ligue para enxaguar.'); return; }
          const parts = []; b.wet = true;
          if (b.body === 1) { b.body = 2; parts.push('a espuma do corpo'); }
          if (b.hair === 1) { b.hair = 2; parts.push('o shampoo do cabelo'); }
          if (b.cond === 1) { b.cond = 2; parts.push('o condicionador'); }
          inform(parts.length ? 'Você enxágua ' + parts.join(' e ') + '. A espuma desce pelo ralo e a água volta a ficar clara.' : 'Você deixa a água correr um pouco. Não há mais nada para enxaguar.');
        } });
        A.push({ label: 'Sair de debaixo da água', onPress: () => {
          b.under = false;
          let extra = '';
          if (b.body === 2 && b.hair === 2 && !b.fresh) { b.fresh = true; ctx.heal(10); h.dirty += 2; extra = ' Você está limpo e relaxado.'; }
          else if (b.body === 1 || b.hair === 1 || b.cond === 1) extra = ' Ainda há espuma em você, falta enxaguar.';
          inform('Você sai da água e fica no box, pingando.' + extra + ' Pegue a toalha para se secar.');
        } });
      }
      return A;
    });
    add('prateleira' + sfx, 'Prateleira do box', () => 'Prateleira de vidro no box, com sabonete em barra de lavanda, um frasco de shampoo, um frasco de condicionador e uma bucha.', () => {
      const b = B();
      const need = () => { if (!b.under) return 'Entre debaixo da água primeiro.'; if (!h[flag]) return 'O chuveiro está desligado, ligue a água.'; if (!b.wet) return 'Molhe o corpo antes.'; return ''; };
      return [
        { label: 'Passar o sabonete no corpo com a bucha', onPress: () => { const m = need(); if (m) { inform(m); return; } if (b.body === 1) { inform('Você já está ensaboado. Enxágue.'); return; } b.body = 1; b.fresh = false; inform('Você esfrega o sabonete na bucha e passa nos braços, pescoço, tronco e pernas. Espuma cheirosa de lavanda.'); } },
        { label: 'Passar o shampoo no cabelo', onPress: () => { const m = need(); if (m) { inform(m); return; } if (b.hair === 1) { inform('O shampoo já está no cabelo. Enxágue.'); return; } b.hair = 1; b.cond = 0; b.fresh = false; inform('Você coloca shampoo na palma da mão e massageia o couro cabeludo com as pontas dos dedos. Faz bastante espuma.'); } },
        { label: 'Passar o condicionador no cabelo', onPress: () => { const m = need(); if (m) { inform(m); return; } if (b.hair !== 2) { inform(b.hair === 1 ? 'Enxágue o shampoo antes de passar o condicionador.' : 'Passe o shampoo e enxágue antes do condicionador.'); return; } if (b.cond === 1) { inform('O condicionador já está agindo. Enxágue.'); return; } b.cond = 1; inform('Você espalha o condicionador do meio do cabelo até as pontas e deixa agir um minuto.'); } },
      ];
    });
    add('toalha' + sfx, 'Toalha e cabide', () => 'Uma ' + towelName + ', macia e limpa, num gancho perto do box, e um cabide na parede para pendurar roupas. ' + (ctx.pileList().length ? 'No cabide estão: ' + ctx.pileList().map(x => x.name).join(', ') + '.' : 'O cabide está vazio.') + ' Você está ' + (naked() ? 'sem roupa' : 'vestido') + ', ' + stat() + '.', () => {
      const b = B(), A = [];
      holding(h).filter(id => /^toalha_(banho|rosto)_/.test(id)).forEach(id => A.push({ label: 'Enxugar o corpo com ' + nm(id) + ' que está na mão', onPress: () => {
        if (b.under) { inform('Saia de debaixo da água antes de se secar.'); return; }
        if (!b.wet) { inform('Você já está seco. Pode pendurar a toalha ou jogar no cesto.'); return; }
        if (b.body === 1 || b.hair === 1 || b.cond === 1) { inform('Ainda há espuma em você. Volte ao chuveiro e enxágue antes de se secar.'); return; }
        const clean = b.body === 2 && b.hair === 2;
        h.bath = { under: false, wet: false, body: 0, hair: 0, cond: 0, fresh: false };
        useUp(h, id); take(h, 'roupa_suja');
        inform('Você se seca com ' + nm(id) + ', do cabelo aos pés. ' + (clean ? 'Você está seco, limpo e cheiroso.' : 'Você está seco.') + ' A toalha ficou úmida e virou roupa suja na sua mão. Leve até a lavanderia e jogue no cesto de roupa suja ou na máquina de lavar. Agora pode se vestir.');
      } }));
      ctx.pileList().forEach(x => A.push({ label: 'Pegar ' + x.name + ' do cabide para lavar', hint: 'Fica na sua mão como roupa suja. Saia do banheiro e leve até a lavanderia, para o cesto de roupa suja ou para a máquina de lavar', onPress: () => { ctx.takePile(x.slot); take(h, 'roupa_suja'); inform('Você pega ' + x.name + ' do cabide. Agora é roupa suja na sua mão.'); } }));
      A.push({ label: 'Enxugar o corpo e o cabelo com a toalha', onPress: () => {
        if (b.under) { inform('Saia de debaixo da água antes de se secar.'); return; }
        if (!b.wet) { inform('Você já está seco.'); return; }
        if (b.body === 1 || b.hair === 1 || b.cond === 1) { inform('Ainda há espuma em você. Volte ao chuveiro e enxágue antes de se secar.'); return; }
        const clean = b.body === 2 && b.hair === 2;
        h.bath = { under: false, wet: false, body: 0, hair: 0, cond: 0, fresh: false };
        inform('Você pega a ' + towelName + ' e seca o cabelo, o rosto, os braços, as costas e as pernas. ' + (clean ? 'Você está seco, limpo e cheiroso.' : 'Você está seco, mas nem chegou a se lavar direito.') + ' Agora pode se vestir.');
      } });
      A.push({ label: 'Enxugar só o rosto na toalha', onPress: () => inform('Você enxuga o rosto na toalha macia.') });
      ctx.outfitList().forEach(x => A.push({ label: 'Tirar ' + x.name + ' e pendurar no cabide', onPress: () => {
        { const bl = ctx.stripBlock(x.slot); if (bl) { inform(bl); return; } }
        ctx.strip(x.slot); inform(ctx.stripText(x.slot, x.name));
      } }));
      if (ctx.outfitList().length > 1) A.push({ label: 'Tirar toda a roupa e pendurar no cabide', onPress: () => { const L = ctx.outfitList().slice(); L.forEach(x => ctx.strip(x.slot)); inform('Você tira tudo, peça por peça: ' + L.map(x => x.name).join(', ') + '. Pendura no cabide e dobra o resto. A carteira, o celular e as chaves ficam no bolso da calça pendurada. Você está sem roupa.'); } });
      ctx.pileList().forEach(x => A.push({ label: 'Vestir ' + x.name, onPress: () => {
        if (x.slot === 'coat' && !ctx.outfitList().some(y => y.slot === 'top')) { inform('O casaco vai por cima da blusa. Vista a blusa antes.'); return; }
        { const bl = ctx.dressBlock(x.slot, x.id); if (bl) { inform(bl); return; } }
        if (b.wet && (x.slot === 'top' || x.slot === 'coat' || x.slot === 'bottom' || x.slot === 'under' || x.slot === 'robe')) { inform('Você ainda está molhado. Se seque com a toalha antes de vestir a roupa.'); return; }
        ctx.dress(x.slot); inform('Você veste ' + x.name + '.' + (ctx.pileList().length ? '' : ' Pronto, você está vestido.'));
      } }));
      if (ctx.pileList().length > 1) A.push({ label: 'Vestir tudo o que está no cabide', onPress: () => {
        if (b.wet) { inform('Você ainda está molhado. Se seque com a toalha primeiro.'); return; }
        const L = ctx.pileList().slice().sort((a, c) => ['robe', 'top', 'coat', 'under', 'bottom'].indexOf(a.slot) - ['robe', 'top', 'coat', 'under', 'bottom'].indexOf(c.slot));
        if (L.some(x => x.slot === 'robe') && L.length > 1) { inform('O roupão não se usa junto com blusa e calça. Vista só o roupão ou só as roupas.'); return; }
        const did = []; for (const x of L) { const bl = ctx.dressBlock(x.slot, x.id); if (bl) { inform((did.length ? 'Você vestiu ' + did.join(', ') + ', mas parou: ' : '') + bl); return; } ctx.dress(x.slot); did.push(x.name); } inform('Você veste tudo: ' + did.join(', ') + '. Pronto.');
      } });
      return A;
    });
  };

  // ---- Banheiros: armário de higiene, armário de toalhas, copo de escovas, vaso, cesto ----
  const stockCab = (key, name, art, closedDesc, map, accept) => cabGate(key, name, art, closedDesc, () => closedDesc + ' Aberto. Dentro: ' + (Object.keys(map).filter(k => map[k] > 0).map(k => map[k] + ' ' + nm(k)).join('; ') || 'nada') + '.', () => {
    const A = [];
    Object.keys(map).filter(k => map[k] > 0).forEach(k => A.push({ label: 'Pegar ' + nm(k) + (map[k] > 1 ? ', restam ' + map[k] : ''), onPress: () => { map[k]--; take(h, k); inform('Você pegou ' + nm(k) + '. ' + handText(h)); } }));
    Array.from(new Set(holding(h))).filter(accept).forEach(id => A.push({ label: 'Guardar ' + nm(id) + ' ' + (art === 'a' ? 'na' : 'no') + ' ' + name.toLowerCase(), onPress: () => { useUp(h, id); map[id] = (map[id] || 0) + 1; inform('Você guardou ' + nm(id) + '.'); } }));
    return A;
  });
  const bathStuff = (r) => {
    const tag = r === 'banheiro' ? 'banheiro' : 'social';
    stockCab('hyg_' + tag, 'Armário de higiene', 'o', 'Armário de espelho pendurado na parede, com prateleiras de vidro, para shampoo, condicionador, sabonetes, esponjas, pasta e escovas de dente, pente, desodorante e papel higiênico.', h.stk['hyg_' + tag], (id) => HYG_IDS.includes(id));
    stockCab('tow_' + tag, 'Armário de toalhas', 'o', 'Armário baixo e largo, com portas de madeira, com pilhas de toalhas coloridas dobradas: toalhas de banho de um lado e toalhas de rosto do outro.', h.stk['tow_' + tag], (id) => /^toalha_/.test(id));
    const cup = h.stk['copo_' + tag];
    add('copo_' + tag, 'Copo de escovas de dentes', () => 'Um copo de vidro ao lado da pia, com ' + ((cup.escova_dentes || 0) ? cup.escova_dentes + (cup.escova_dentes === 1 ? ' escova de dentes' : ' escovas de dentes') : 'nenhuma escova') + '.', () => {
      const A = [];
      if ((cup.escova_dentes || 0) > 0) A.push({ label: 'Pegar uma escova de dentes do copo', onPress: () => { cup.escova_dentes--; take(h, 'escova_dentes'); inform('Você pega uma escova de dentes do copo. ' + handText(h)); } });
      holding(h).filter(id => id === 'escova_dentes').slice(0, 1).forEach(id => A.push({ label: 'Pôr a escova de dentes no copo', onPress: () => { useUp(h, id); cup.escova_dentes = (cup.escova_dentes || 0) + 1; inform('Você põe a escova no copo, com as cerdas para cima.'); } }));
      return A;
    });
    const T = () => (h.toilet = h.toilet || { banheiro: { used: false, on: false }, social: { used: false, on: false } })[tag];
    add('vaso_' + tag, 'Vaso sanitário', () => 'Vaso sanitário branco com tampa, caixa de descarga acoplada e um cestinho de papel ao lado. A tampa está ' + (h.lid[tag] ? 'aberta' : 'fechada') + '. ' + (T().on ? 'Você está sentado no vaso. ' : '') + (T().used ? 'A água do vaso está suja, falta dar a descarga.' : 'A água do vaso está limpa.'), () => {
      const A = [], t = T(), g = ctx.gender && ctx.gender(), out = ctx.outfitList().map(x => x.slot);
      if (!t.on) {
        A.push({ label: h.lid[tag] ? 'Fechar a tampa do vaso' : 'Abrir a tampa do vaso', onPress: () => { h.lid[tag] = !h.lid[tag]; inform(h.lid[tag] ? 'Você levanta a tampa do vaso e ela encosta na caixa de descarga com um toque.' : 'Você abaixa a tampa do vaso com cuidado, sem fazer barulho.'); } });
        if (g !== 'f') A.push({ label: 'Fazer xixi em pé', hint: 'Precisa estar com a tampa aberta', onPress: () => { if (!h.lid[tag]) { inform('Abra a tampa do vaso primeiro.'); return; } t.used = true; inform('Você abre o zíper, faz xixi em pé no vaso e fecha o zíper. A água fica amarelada. Lembre de dar a descarga.'); } });
        A.push({ label: h.lid[tag] ? 'Sentar no vaso' : 'Sentar na tampa fechada do vaso', onPress: () => { t.on = true; inform(h.lid[tag] ? 'Você se senta no assento do vaso.' : 'Você se senta na tampa fechada do vaso. Para usar, abra a tampa e sente no assento.'); } });
      } else {
        A.push({ label: 'Fazer xixi e as necessidades sentado', onPress: () => { if (!h.lid[tag]) { inform('A tampa está fechada. Levante-se, abra a tampa e sente de novo.'); return; } if (out.includes('bottom') || out.includes('under')) { inform('Você precisa tirar a calça ou o short e a roupa íntima antes. Use o cabide, perto do box.'); return; } t.used = true; inform('Você faz suas necessidades com calma. Use o papel higiênico e dê a descarga depois.'); } });
        A.push({ label: 'Usar o papel higiênico', onPress: () => inform('Você puxa o papel higiênico, se limpa e joga o papel no vaso.') });
        A.push({ label: 'Levantar do vaso', onPress: () => { t.on = false; inform('Você se levanta do vaso. ' + (t.used ? 'Não esqueça de dar a descarga e vestir a roupa.' : '')); } });
      }
      A.push({ label: 'Puxar a descarga', onPress: () => { if (t.on) { inform('Levante-se do vaso antes de dar a descarga.'); return; } t.used = false; inform(t.used ? '' : 'Você aperta o botão. A água gira com força, faz um barulho de cachoeira e o vaso fica limpo.'); } });
      return A;
    });
  };
  const cabGate = (key, name, art, closedDesc, openDesc, openActions) => add(key, name, () => (h.cab[key] ? openDesc() : closedDesc + ' Está fechado.'), () => {
    const A = [];
    if (!h.cab[key]) { A.push({ label: 'Abrir ' + art + ' ' + name.toLowerCase(), hint: 'Abre para ver, pegar ou guardar coisas', onPress: () => { h.cab[key] = true; inform('Você abre ' + art + ' ' + name.toLowerCase() + '. ' + openDesc()); } }); return A; }
    openActions().forEach(a => A.push(a));
    A.push({ label: 'Fechar ' + art + ' ' + name.toLowerCase(), onPress: () => { h.cab[key] = false; inform('Você fecha ' + art + ' ' + name.toLowerCase() + '.'); } });
    return A;
  });
  const sinkObj = (key, name, tapKey, desc) => add(key, name, () => desc + ' A torneira está ' + (h.tap[tapKey] ? 'aberta, com água correndo.' : 'fechada.'), () => {
    const A = [{ label: h.tap[tapKey] ? 'Fechar a torneira' : 'Abrir a torneira', onPress: () => { h.tap[tapKey] = !h.tap[tapKey]; inform(h.tap[tapKey] ? 'Você abriu a torneira. A água corre.' : 'Você fechou a torneira.'); } }];
    if (h.tap[tapKey]) {
      A.push({ label: 'Lavar as mãos', onPress: () => inform('Você lava as mãos com sabonete. Cheirinho de lavanda.') });
      if (holding(h).includes('copo')) A.push({ label: 'Encher o copo com água da torneira', onPress: () => { useUp(h, 'copo'); take(h, 'agua'); inform('Você enche o copo com água fresca. Agora você segura um copo de água.'); } });
      if (h.hand === 'prato_sujo') A.push({ label: 'Lavar o prato sujo à mão', onPress: () => { h.hand = 'prato'; inform('Você lava o prato com esponja e detergente. Agora ele está limpo.'); } });
      if (h.hand === 'copo_sujo') A.push({ label: 'Lavar o copo sujo à mão', onPress: () => { h.hand = 'copo'; inform('Você lava o copo. Agora ele está limpo.'); } });
      if (h.hand === 'caneca_suja') A.push({ label: 'Lavar a caneca suja à mão', onPress: () => { h.hand = 'caneca'; inform('Você lava a caneca com esponja e detergente. Agora ela está limpa.'); } });
      if (holding(h).includes('balde')) A.push({ label: 'Encher o balde com água e detergente', onPress: () => { useUp(h, 'balde'); take(h, 'balde_agua'); inform('Você põe o balde debaixo da torneira, pinga detergente e deixa encher até a metade. A água faz espuma. Ele está pesado.'); } });
      if (holding(h).includes('balde_agua')) A.push({ label: 'Esvaziar o balde de água', onPress: () => { useUp(h, 'balde_agua'); take(h, 'balde'); inform('Você despeja a água suja no ralo. O balde está vazio.'); } });
    }
    return A;
  });

  if (room === 'sala') {
    add('noite', 'Noite romântica', () => 'Velas, música baixa e almofadas. Aqui você convida a pessoa com quem namora para uma noite em casa. ' + ctx.loveStatus(), () => [{ label: 'Convidar para uma noite em casa', hint: 'Precisa estar namorando e carinho 70. Uma vez por dia. A cena escurece e a pessoa volta para a própria casa de manhã', onPress: () => ctx.loveNight() }]);
    add('sofa', 'Sofá', () => 'Sofá cinza de três lugares, de tecido macio, com duas almofadas amarelas. ' + (h.sitting ? 'Você está sentada nele.' : 'Está livre.'), () => {
      const A = [];
      if (!h.sitting) A.push({ label: 'Sentar no sofá', onPress: () => { h.sitting = true; inform('Você se senta no sofá. É bem macio.'); } });
      else {
        A.push({ label: 'Descansar um pouco', hint: 'Recupera 10 de vida', onPress: () => { ctx.heal(10); inform('Você relaxa no sofá e descansa um pouco.'); } });
        A.push({ label: 'Levantar do sofá', onPress: () => { h.sitting = false; inform('Você se levanta do sofá.'); } });
      }
      if (true) A.push({ label: 'Pegar uma almofada', onPress: () => { take(h, 'almofada'); inform('Você pegou uma almofada amarela.'); } });
      if (h.hand === 'almofada') A.push({ label: 'Devolver a almofada ao sofá', onPress: () => { h.hand = null; inform('Você pôs a almofada de volta no sofá.'); } });
      return A;
    });
    add('tv', 'Televisão', () => 'Televisão de tela plana, presa na parede à frente do sofá. ' + (h.tv.on ? 'Está ligada no ' + CHANNELS[h.tv.ch][0] + '. ' + CHANNELS[h.tv.ch][1] : 'Está desligada, com a tela preta.'), () => {
      const A = [{ label: h.tv.on ? 'Desligar a televisão' : 'Ligar a televisão', onPress: () => { if (!h.tv.on && !hasPower(h, room)) { inform('Você aperta o botão, mas a televisão não liga. Sem energia.'); return; } h.tv.on = !h.tv.on; inform(h.tv.on ? 'Você ligou a televisão. ' + CHANNELS[h.tv.ch][1] : 'Você desligou a televisão.'); } }];
      if (h.tv.on) A.push({ label: 'Trocar de canal', onPress: () => { h.tv.ch = (h.tv.ch + 1) % CHANNELS.length; inform('Canal: ' + CHANNELS[h.tv.ch][0] + '. ' + CHANNELS[h.tv.ch][1]); } });
      return A;
    });
    add('mesinha', 'Mesinha de centro', () => 'Mesinha baixa de madeira, com um vaso de flores amarelas ao centro. ' + listText(h.surfaces.mesinha, 'Não há mais nada em cima.'), () => [
      ...surfaceActions(ctx, h.surfaces.mesinha, 'na mesinha'),
      { label: 'Cheirar as flores', onPress: () => inform('Você cheira as flores. Têm um perfume doce e suave.') },
    ]);
    add('janela', 'Janela e cortina', () => 'Janela grande, com cortina branca. A cortina está ' + (h.curtain ? 'aberta' : 'fechada') + '.', () => [
      { label: h.curtain ? 'Fechar a cortina' : 'Abrir a cortina', onPress: () => { h.curtain = !h.curtain; inform(h.curtain ? 'Você abriu a cortina. A luz do dia entra.' : 'Você fechou a cortina. A sala fica mais escura.'); } },
      { label: 'Olhar pela janela', onPress: () => inform(h.curtain ? ctx.outside() : 'A cortina está fechada. Abra para olhar para fora.') },
    ]);
    add('estante', 'Estante de livros', () => 'Estante de madeira escura com cinco prateleiras de livros, porta-retratos e um relógio de parede. Há ' + h.shelf.length + (h.shelf.length === 1 ? ' livro de contos' : ' livros de contos') + ' à mão.', () => {
      const A = [];
      if (h.shelf.length) A.push({ label: 'Pegar um livro de contos', onPress: () => { h.shelf.pop(); take(h, 'livro'); inform('Você pegou um livro de contos.'); } });
      if (h.hand === 'livro') {
        A.push({ label: 'Ler o livro', onPress: () => inform(BOOKS[Math.floor(Math.random() * BOOKS.length)]) });
        A.push({ label: 'Guardar o livro na estante', onPress: () => { h.shelf.push('livro'); h.hand = null; inform('Você guardou o livro na estante.'); } });
      }
      return A;
    });
    add('lareira', 'Lareira', () => 'Lareira de pedra, com moldura de madeira e uma grade de ferro. Ao lado há um cesto com ' + h.fire.wood + ' toras de lenha e um atiçador. ' + (h.fire.on ? 'Está acesa, com labaredas laranja, estalando e aquecendo a sala.' : 'Está apagada, com cinzas frias.'), () => {
      const A = [];
      if (!h.fire.on) A.push({ label: 'Acender a lareira', hint: 'Usa 2 toras de lenha', onPress: () => { if (h.fire.wood < 2) { inform('Não há lenha suficiente. Busque mais lenha no depósito.'); return; } h.fire.wood -= 2; h.fire.on = true; inform('Você empilha duas toras, acende o papel e sopra. O fogo pega e a sala fica quentinha.'); } });
      else {
        A.push({ label: 'Atiçar o fogo com o atiçador', onPress: () => inform('Você mexe nas brasas. Faíscas sobem e o fogo reanima.') });
        A.push({ label: 'Sentar perto do fogo para se aquecer', hint: 'Recupera 5 de vida', onPress: () => { ctx.heal(5); inform('Você se senta no tapete diante do fogo. O calor relaxa os músculos.'); } });
        A.push({ label: 'Apagar a lareira', onPress: () => { h.fire.on = false; inform('Você espalha as cinzas e o fogo apaga, deixando um cheirinho de fumaça.'); } });
      }
      A.push({ label: 'Buscar mais lenha no depósito do quintal, 4 toras', hint: 'Reabastece o cesto', onPress: () => { h.fire.wood = Math.min(99, h.fire.wood + 4); inform('Você traz mais quatro toras de lenha do depósito do quintal. Agora há ' + h.fire.wood + ' toras no cesto.'); } });
      return A;
    });
    add('tomada', 'Tomada e carregador', () => 'Uma tomada na parede, ao lado do sofá, com um carregador de celular. ' + (ctx.charging() ? 'O seu celular está carregando. Bateria em ' + ctx.battery() + ' por cento.' : 'Bateria do celular: ' + ctx.battery() + ' por cento.'), () => [
      ctx.charging()
        ? { label: 'Tirar o celular da tomada', onPress: () => { ctx.unplug(); inform('Você desconectou o celular. Bateria em ' + ctx.battery() + ' por cento.'); } }
        : { label: 'Plugar o celular para carregar', onPress: () => { ctx.plug(); inform('Você plugou o celular no carregador. Ele começa a carregar.'); } },
    ]);
    lightObj(); floorObj();
  }

  if (room === 'cozinha') {
    const fr = h.fridge;
    add('geladeira', 'Geladeira', () => 'Geladeira branca, alta, com duas portas: o refrigerador em cima e o congelador embaixo. ' + (fr.open ? 'A porta está aberta e a luz de dentro está acesa. Dentro há: ' + Object.keys(fr.stock).filter(k => fr.stock[k] > 0).map(k => fr.stock[k] + ' ' + nm(k)).join('; ') + '.' : 'A porta está fechada.'), () => {
      const A = [];
      if (!fr.open) A.push({ label: 'Abrir a geladeira', onPress: () => { fr.open = true; inform('Você abriu a geladeira. Sente o ar frio. Dentro há: ' + Object.keys(fr.stock).filter(k => fr.stock[k] > 0).map(k => fr.stock[k] + ' ' + nm(k)).join('; ') + '.'); } });
      else {
        A.push({ label: 'Fechar a geladeira', onPress: () => { fr.open = false; inform('Você fechou a porta da geladeira.'); } });
        if (true) Object.keys(fr.stock).filter(k => fr.stock[k] > 0).forEach(k => A.push({ label: 'Pegar ' + nm(k) + ', restam ' + fr.stock[k], onPress: () => { fr.stock[k]--; take(h, k); inform('Você pegou ' + nm(k) + '.'); } }));
        if (holding(h).includes('copo')) {
          [['suco', 'Servir suco de laranja da jarra no copo', 'Você tira a jarra, inclina e enche o copo de suco de laranja gelado.'], ['agua', 'Servir água gelada da jarra no copo', 'Você enche o copo com água gelada da jarra.'], ['leite', 'Servir leite da caixa no copo', 'Você abre a caixa e enche o copo de leite.']].forEach(([id, lab, txt]) => A.push({ label: lab, onPress: () => { useUp(h, 'copo'); take(h, id); inform(txt + ' Agora você segura ' + nm(id) + '.'); } }));
          if (fr.stock.refrigerante > 0) A.push({ label: 'Servir refrigerante da lata no copo', onPress: () => { fr.stock.refrigerante--; useUp(h, 'copo'); take(h, 'refri_copo'); inform('Você abre a lata, com um chiado, e enche o copo. Faz espuma. Agora você segura ' + nm('refri_copo') + '.'); } });
        }
        if (h.hand && fr.stock[h.hand] !== undefined) A.push({ label: 'Guardar ' + nm(h.hand) + ' na geladeira', onPress: () => { fr.stock[h.hand]++; const n = nm(h.hand); h.hand = null; inform('Você guardou ' + n + ' na geladeira.'); } });
      }
      return A;
    });
    add('fogao', 'Fogão, bocas', () => 'Fogão branco de quatro bocas, com acendedor automático. ' + h.burners.map((b, i) => 'Boca ' + (i + 1) + ': ' + (b.on ? 'ligada' : 'desligada') + (b.item ? ', com ' + nm(b.item.id) : ', vazia') + '.').join(' '), () => {
      const A = [];
      h.burners.forEach((b, i) => {
        A.push({ label: (b.on ? 'Desligar' : 'Ligar') + ' a boca ' + (i + 1), onPress: () => { b.on = !b.on; b.last = Date.now(); inform(b.on ? 'Você ligou a boca ' + (i + 1) + '. A chama azul aparece.' : 'Você desligou a boca ' + (i + 1) + '.'); } });
        if (!b.item) Array.from(new Set(holding(h))).filter(heatable).forEach(id => A.push({ label: 'Colocar ' + nm(id) + ' na boca ' + (i + 1), onPress: () => { useUp(h, id); b.item = { id, heat: 0 }; b.last = Date.now(); const n = nm(id); inform('Você colocou ' + n + ' na boca ' + (i + 1) + '.' + (b.on ? ' Está esquentando.' : ' Ela está desligada. Ligue a boca.')); } }));
        if (b.item) A.push({ label: 'Tirar ' + nm(b.item.id) + ' da boca ' + (i + 1), onPress: () => { take(h, b.item.id); b.item = null; inform('Você tirou ' + nm(h.hand) + ' da boca ' + (i + 1) + '.'); } });
      });
      if (h.burners.some(b => b.on)) A.push({ label: 'Desligar todas as bocas', onPress: () => { h.burners.forEach(b => { b.on = false; }); inform('Você desligou todas as bocas do fogão.'); } });
      return A;
    });
    add('forno', 'Forno do fogão', () => 'Forno embutido embaixo do fogão, com porta de vidro que abre para baixo e um botão de temperatura. ' + statusLine(h.oven, { cycle: 0 }), () => applianceActions(ctx, h.oven, {
      name: 'forno', door: 'a porta do forno', cap: 2, hot: true, cycle: 0,
      accept: heatable,
      startLabel: 'Ligar o forno', stopLabel: 'Desligar o forno',
      startText: 'Você ligou o forno. Ele começa a esquentar.', stopText: 'Você desligou o forno.',
    }));
    add('lavalouca', 'Lava-louça', () => 'Máquina de lavar a louça de inox, embutida embaixo da bancada. Tem uma porta que abre para baixo, duas cestas de arame por dentro e um painel com o botão de ligar. Cabem pratos, copos, canecas, talheres e panelas, sujos ou limpos. ' + statusLine(h.dish, { cycle: 30000 }), () => applianceActions(ctx, h.dish, {
      name: 'lava-louça', door: 'a porta da lava-louça', cap: 12, hot: false, cycle: 30000,
      accept: (id) => ['prato_sujo', 'copo_sujo', 'caneca_suja', 'prato', 'copo', 'caneca', 'colher', 'garfo', 'faca', 'panela_aco', 'frigideira', 'assadeira', 'forma', 'concha', 'escumadeira', 'tampa'].includes(id),
      startLabel: 'Ligar a lava-louça', stopLabel: 'Cancelar o ciclo da lava-louça',
      startText: 'Você fechou e ligou a lava-louça. O ciclo dura cerca de 30 segundos.', stopText: 'Você cancelou o ciclo.',
    }));
    sinkObj('pia', 'Pia e torneira', 'cozinha', 'Pia de inox com duas cubas, torneira de bico alto, esponja e detergente ao lado.');
    const noPow = () => { inform('Você tenta ligar, mas nada acontece. A cozinha está sem energia.'); };
    const mk = (key, name, desc, cfg) => add(key, name, () => desc + ' ' + statusLine(h.appl[key], { cycle: 0 }), () => {
      const A = applianceActions(ctx, h.appl[key], { ...cfg, hot: true, cycle: 0, accept: heatable });
      return A.map(a => (a.label === cfg.startLabel ? { ...a, onPress: () => { if (!hasPower(h, room)) { noPow(); return; } a.onPress(); } } : a));
    });
    mk('airfryer', 'Fritadeira AirFryer', 'Fritadeira elétrica AirFryer preta, redonda, com cesto removível que desliza como uma gaveta e painel com botões de temperatura e tempo. Fica sobre a bancada.', {
      name: 'AirFryer', door: 'o cesto da AirFryer', cap: 2, startLabel: 'Ligar a AirFryer', stopLabel: 'Desligar a AirFryer',
      startText: 'Você fecha o cesto e liga a AirFryer. O ventilador zumbe e o ar quente começa a circular.', stopText: 'Você desliga a AirFryer. O ventilador diminui até parar.' });
    mk('micro', 'Micro-ondas', 'Micro-ondas branco, com porta de vidro escuro, prato giratório e painel com botões de tempo e potência. Fica sobre a bancada, ao lado da geladeira.', {
      name: 'micro-ondas', door: 'a porta do micro-ondas', cap: 2, startLabel: 'Ligar o micro-ondas', stopLabel: 'Desligar o micro-ondas',
      startText: 'Você fecha a porta e liga o micro-ondas. A luz acende, o prato gira e ele zumbe.', stopText: 'Você abre ou cancela. O micro-ondas apita e para.' });
    mk('pressao', 'Panela de pressão elétrica', 'Panela de pressão elétrica prata, com tampa de rosca, válvula de segurança e painel digital com programas de feijão, carne e arroz.', {
      name: 'panela de pressão elétrica', door: 'a tampa da panela de pressão elétrica', cap: 2, startLabel: 'Ligar a panela de pressão elétrica', stopLabel: 'Desligar a panela de pressão elétrica',
      startText: 'Você tranca a tampa e liga. A panela chia e a válvula começa a soltar vapor.', stopText: 'Você desliga a panela. O chiado diminui e o vapor sai devagar.' });
    mk('arroz', 'Panela de arroz elétrica', 'Panela de arroz elétrica branca, com tampa de vidro, uma panela interna antiaderente e uma alavanca de cozinhar e manter aquecido.', {
      name: 'panela de arroz elétrica', door: 'a tampa da panela de arroz', cap: 2, startLabel: 'Ligar a panela de arroz', stopLabel: 'Desligar a panela de arroz',
      startText: 'Você abaixa a alavanca. A luz vermelha de cozinhando acende e a água começa a esquentar.', stopText: 'Você levanta a alavanca. A luz apaga.' });
    const mixLike = (key, name, desc, mixer, cfg) => add(key, name, () => desc + ' ' + (mixer.inside.length ? 'Dentro há: ' + mixer.inside.map(i => nm(i.id)).join(', ') + '.' : 'Está vazia.'), () => {
      const A = [];
      if (h.hand && cfg.accept.includes(h.hand) && mixer.inside.length < cfg.cap) A.push({ label: 'Colocar ' + nm(h.hand) + ' ' + cfg.where, onPress: () => { const id = h.hand; mixer.inside.push({ id, heat: 0 }); const left = FOODS[id].leaves; h.hand = (id === 'leite' || id === 'agua') ? 'copo_sujo' : null; inform('Você colocou ' + nm(id) + ' ' + cfg.where + '.' + (h.hand ? ' Sobrou ' + nm(h.hand) + ' na sua mão.' : '')); } });
      if (true) mixer.inside.forEach((it, i) => A.push({ label: 'Tirar ' + nm(it.id) + ' ' + cfg.from, onPress: () => { take(h, it.id); mixer.inside.splice(i, 1); inform('Você tirou ' + nm(it.id) + '.'); } }));
      if (!mixer.on) A.push({ label: cfg.go, onPress: () => { if (!hasPower(h, room)) { noPow(); return; } mixer.on = true; inform(cfg.run(mixer) + ' Ele continua ligado até você desligar.'); } });
      else A.push({ label: key === 'batedeira' ? 'Desligar a batedeira' : 'Desligar o liquidificador', onPress: () => { mixer.on = false; inform('Você desliga ' + (key === 'batedeira' ? 'a batedeira' : 'o liquidificador') + '. O motor para devagar e o silêncio volta.'); } });
      return A;
    });
    mixLike('batedeira', 'Batedeira', 'Batedeira planetária vermelha, com tigela de inox, batedor em espiral e botão de velocidades.', h.mixer, {
      accept: ['farinha', 'acucar', 'ovo'], cap: 8, where: 'na tigela da batedeira', from: 'da tigela', go: 'Ligar a batedeira e bater por dez segundos',
      run: (m) => {
        const n = (id) => m.inside.filter(i => i.id === id).length;
        if (n('farinha') && n('ovo') && n('acucar')) {
          ['farinha', 'ovo', 'acucar'].forEach(id => m.inside.splice(m.inside.findIndex(i => i.id === id), 1));
          m.inside.push({ id: 'massa_bolo', heat: 0 });
          return 'Você liga a batedeira. O batedor gira, a massa fica lisa e cremosa. Pronto: você fez massa de bolo. Tire a forma da tigela e leve ao forno.';
        }
        return m.inside.length ? 'Você liga a batedeira, mas os ingredientes não formam uma massa. Para um bolo, ponha farinha, açúcar e um ovo cru.' : 'A batedeira gira vazia, fazendo barulho. Coloque ingredientes primeiro.';
      } });
    mixLike('liquidificador', 'Liquidificador', 'Liquidificador preto com jarra de vidro, tampa de borracha e três botões de velocidade.', h.blender, {
      accept: ['maca', 'banana', 'leite', 'agua', 'iogurte'], cap: 6, where: 'no liquidificador', from: 'do liquidificador', go: 'Ligar o liquidificador e bater',
      run: (m) => {
        const has = (id) => m.inside.some(i => i.id === id);
        if (!m.inside.length) return 'O liquidificador gira vazio, fazendo barulho. Coloque frutas e leite.';
        let out = null;
        if (has('banana') && (has('leite') || has('iogurte'))) out = 'vit_banana';
        else if (has('maca')) out = 'suco_maca';
        else if (has('banana')) out = 'vit_frutas';
        if (!out) return 'Você liga o liquidificador, mas só há líquido. Acrescente uma fruta.';
        m.inside.length = 0; m.inside.push({ id: out, heat: 0 });
        return 'Você liga o liquidificador. O motor ruge, a mistura rodopia e fica lisa. Pronto: ' + nm(out) + '. Tire da jarra para segurar.';
      } });
    const storable = (map, id) => !!FOODS[id] && !FOODS[id].dirty && (map[id] !== undefined || !!(FOODS[id].eat || FOODS[id].drink || FOODS[id].cook || ['acucar', 'cafe_po', 'manteiga', 'sal'].includes(id)));
    const stockObj = (key, name, desc, map, what, art, allowAny) => cabGate(key, name, art || 'o', desc.replace(/ Dentro há:$/, ''), () => desc.replace(/ Dentro há:$/, '') + ' Dentro há: ' + (Object.keys(map).filter(k => map[k] > 0).map(k => map[k] + ' ' + nm(k)).join('; ') || 'nada') + '.', () => {
      const A = [];
      Object.keys(map).filter(k => map[k] > 0).forEach(k => A.push({ label: 'Pegar ' + nm(k) + ', restam ' + map[k], onPress: () => { map[k]--; take(h, k); inform('Você pegou ' + nm(k) + '.'); } }));
      Array.from(new Set(holding(h))).filter(id => allowAny ? storable(map, id) : map[id] !== undefined).forEach(id => A.push({ label: 'Guardar ' + nm(id) + ' ' + what, onPress: () => { useUp(h, id); map[id] = (map[id] || 0) + 1; inform('Você guardou ' + nm(id) + ' ' + what + '.'); } }));
      return A;
    });
    stockObj('despensa', 'Despensa', 'Uma despensa pequena, de portas de correr, ao lado da geladeira. Tem quatro prateleiras de madeira com arroz, feijão, macarrão, farinha, açúcar e batatas. Dentro há:', h.pantry, 'na despensa', 'a', true);
    stockObj('armario_alto', 'Armário de mantimentos', 'Armário de cima, na parede, com portas brancas, cheio de comida seca. Dentro há:', h.cabinet, 'no armário de mantimentos', 'o', true);
    stockObj('armario_panelas', 'Armário de panelas', 'Armário embaixo da bancada, com porta dupla de madeira, que guarda panelas, frigideira, assadeira, formas, concha, escumadeira e tampas. Dentro há:', h.potsCab, 'no armário de panelas', 'o', false);
    add('montagem', 'Bancada de preparo', () => 'Um trecho livre da bancada, com tábua de corte. ' + (h.build.plate ? 'Há um prato limpo em cima. ' + (h.build.layers.length ? 'No prato, de baixo para cima: ' + h.build.layers.map(nm).join(', ') + '.' : 'O prato está vazio.') : 'Ainda não há prato aqui. Coloque um prato limpo para montar o seu prato ou um sanduíche.'), () => {
      const A = [], B = h.build, HH = holding(h);
      const spreadOk = HH.includes('faca') && HH.includes('manteiga');
      if (HH.includes('pao')) A.push({ label: 'Passar manteiga na fatia de pão com a faca', hint: 'Precisa estar com a faca e o pote de manteiga', onPress: () => {
        if (!HH.includes('faca')) { inform('Você precisa de uma faca. Pegue na gaveta de talheres.'); return; }
        if (!HH.includes('manteiga')) { inform('Você precisa do pote de manteiga. Está na geladeira.'); return; }
        useUp(h, 'pao'); take(h, 'pao_manteiga'); inform('Você abre o pote, pega um pouco de manteiga com a ponta da faca e espalha por toda a fatia de pão, até as bordas. Agora você segura uma fatia de pão com manteiga.');
      } });
      if (!B.plate) { if (holding(h).includes('prato')) A.push({ label: 'Colocar o prato limpo na bancada', onPress: () => { useUp(h, 'prato'); B.plate = true; inform('Você apoia o prato limpo na bancada. Agora coloque nele qualquer ingrediente, na ordem que quiser.'); } }); return A; }
      Array.from(new Set(holding(h).filter(isIngredient))).forEach(id => A.push({ label: 'Colocar ' + nm(id) + ' no prato', hint: 'Fica em cima do que já está no prato', onPress: () => { useUp(h, id); B.layers.push(id); inform('Você coloca ' + nm(id) + ' no prato. Agora, de baixo para cima: ' + B.layers.map(nm).join(', ') + '.'); } }));
      B.layers.forEach((id, i) => {
        if (id === 'pao' && spreadOk) A.push({ label: 'Passar manteiga no pão do prato com a faca', onPress: () => { B.layers[i] = 'pao_manteiga'; inform('Você espalha manteiga na fatia de pão que está no prato.'); } });
        A.push({ label: 'Tirar ' + nm(id) + ' do prato', onPress: () => { B.layers.splice(i, 1); take(h, id); inform('Você tira ' + nm(id) + ' do prato.' + (B.layers.length ? ' No prato: ' + B.layers.map(nm).join(', ') + '.' : ' O prato ficou vazio.')); } });
        const f = FOODS[id]; if (f && f.eat) A.push({ label: 'Comer ' + nm(id) + ' do prato', hint: 'Recupera ' + f.eat + ' de vida', onPress: () => { B.layers.splice(i, 1); ctx.heal(f.eat); inform('Você come ' + nm(id) + ' do prato' + (holding(h).includes('garfo') ? ' com o garfo' : '') + '.'); } });
      });
      const hasP = B.layers.includes('pao'), q = B.layers.includes('queijo'), pr = B.layers.includes('presunto');
      if (hasP && (q || pr)) A.push({ label: 'Montar o sanduíche', hint: 'Junta pão e recheio do prato num sanduíche pronto para comer', onPress: () => {
        const id = q && pr ? 'sand_misto' : q ? 'sand_queijo' : 'sand_presunto';
        const pn = B.layers.filter(x => x === 'pao').length;
        const rest = B.layers.filter(x => !['pao', 'queijo', 'presunto'].includes(x));
        const txt = 'Você monta o sanduíche com ' + (pn >= 2 ? 'o recheio entre as fatias de pão' : 'o recheio sobre o pão, aberto') + '. Fica ' + nm(id) + '.';
        B.layers = rest; B.plate = rest.length > 0; take(h, id); inform(txt + ' Ele está na sua mão.' + (rest.length ? ' O resto ficou no prato: ' + rest.map(nm).join(', ') + '.' : ''));
      } });
      if (!B.layers.length) A.push({ label: 'Pegar o prato vazio de volta', onPress: () => { B.plate = false; take(h, 'prato'); inform('Você pega o prato limpo de volta.'); } });
      return A;
    });
    add('cafeteira', 'Cafeteira elétrica', () => {
      const C = h.coffee, now = Date.now();
      if (C.on && now >= C.readyAt) { C.on = false; C.cups = 4; C.water = false; C.powder = false; }
      return 'Cafeteira elétrica preta, com jarra de vidro, reservatório de água na parte de trás e filtro de papel. ' + (C.cups > 0 ? 'A jarra está cheia de café quente, dá para servir ' + C.cups + (C.cups === 1 ? ' caneca.' : ' canecas.') : C.on ? 'Está ligada, pingando café na jarra. O cheiro é ótimo.' : 'A jarra está vazia. Reservatório com ' + (C.water ? 'água' : 'nada') + ' e filtro ' + (C.powder ? 'com pó de café.' : 'sem pó.'));
    }, () => {
      const C = h.coffee, A = [], now = Date.now();
      if (C.on && now >= C.readyAt) { C.on = false; C.cups = 4; C.water = false; C.powder = false; }
      if (!C.on && C.cups === 0) {
        if (!C.water) A.push({ label: 'Colocar água no reservatório da cafeteira', onPress: () => { C.water = true; inform('Você levanta a tampa do reservatório, enche de água na torneira e fecha a tampa.'); } });
        if (!C.powder) A.push({ label: 'Colocar o pó de café no filtro', hint: 'Precisa estar segurando o pacote de café em pó', onPress: () => {
          if (!holding(h).includes('cafe_po')) { inform('Você precisa do pacote de café em pó. Fica no armário de mantimentos.'); return; }
          useUp(h, 'cafe_po'); C.powder = true; inform('Você abre o pacote, coloca três colheres de pó no filtro de papel e fecha a tampa. O cheiro de café é forte.');
        } });
        A.push({ label: 'Ligar a cafeteira', onPress: () => {
          if (!C.water) { inform('A cafeteira está sem água. Coloque água no reservatório.'); return; }
          if (!C.powder) { inform('O filtro está sem pó de café.'); return; }
          C.on = true; C.readyAt = Date.now() + 10000; inform('Você aperta o botão. A luz vermelha acende e a água começa a esquentar. O café fica pronto em cerca de dez segundos.');
        } });
      }
      if (C.on) A.push({ label: 'Desligar a cafeteira', onPress: () => { C.on = false; inform('Você desliga a cafeteira. O café pingado até agora fica na jarra.'); C.cups = 1; } });
      if (C.cups > 0) {
        A.push({ label: 'Servir café na caneca', hint: 'Precisa estar segurando uma caneca limpa', onPress: () => {
          if (!holding(h).includes('caneca')) { inform('Você precisa de uma caneca limpa. Pegue no armário de louça.'); return; }
          useUp(h, 'caneca'); take(h, 'cafe'); C.cups--; inform('Você enche a caneca com café quente. O vapor sobe. Restam ' + C.cups + (C.cups === 1 ? ' caneca' : ' canecas') + ' na jarra. Você segura uma caneca de café.');
        } });
        A.push({ label: 'Jogar fora o café da jarra', onPress: () => { C.cups = 0; inform('Você despeja o café da jarra na pia. A cafeteira está vazia.'); } });
      }
      if (holding(h).includes('cafe') && holding(h).includes('acucar')) A.push({ label: 'Pôr açúcar no café', onPress: () => { useUp(h, 'cafe'); take(h, 'cafe_doce'); inform('Você põe uma colher de açúcar, mexe com a colher e prova. Está docinho.'); } });
      return A;
    });
    cabGate('gaveta', 'Gaveta de talheres', 'a', 'Gaveta larga com divisórias de plástico, para colheres, garfos e facas.', () => 'Gaveta larga aberta, com divisórias de plástico. ' + (h.talher.length ? 'Dentro dela: ' + h.talher.map(nm).join(' e ') + '.' : 'Está vazia de talheres.'), () => {
      const A = [];
      h.talher.forEach((id, i) => A.push({ label: 'Pegar ' + nm(id), onPress: () => { h.talher.splice(i, 1); take(h, id); inform('Você pega ' + nm(id) + ' da gaveta.'); } }));
      holding(h).filter(id => UTENSILS.includes(id)).forEach(id => A.push({ label: 'Guardar ' + nm(id) + ' na gaveta', onPress: () => { useUp(h, id); h.talher.push(id); inform('Você guarda ' + nm(id) + ' na gaveta.'); } }));
      return A;
    });
    add('panela', 'Panela grande de aço', () => 'Panela alta de aço inoxidável com duas alças, sobre o fogão. ' + (h.pot.items.length ? 'Dentro dela: ' + h.pot.items.map(nm).join(', ') + (h.pot.stirs > 0 ? ', já mexidos' : '') + '. ' : 'Está vazia. ') + (h.burners.some(b => b.on) ? 'Há uma boca ligada embaixo, a panela esquenta.' : 'O fogo está apagado.'), () => {
      const A = [], P = h.pot;
      Array.from(new Set(holding(h).filter(isIngredient))).forEach(id => A.push({ label: 'Colocar ' + nm(id) + ' na panela', onPress: () => { useUp(h, id); P.items.push(id); P.stirs = 0; inform('Você coloca ' + nm(id) + ' na panela. Dentro dela: ' + P.items.map(nm).join(', ') + '.'); } }));
      P.items.forEach((id, i) => {
        A.push({ label: 'Tirar ' + nm(id) + ' da panela', onPress: () => { P.items.splice(i, 1); take(h, id); inform('Você tira ' + nm(id) + ' da panela.'); } });
        const f = FOODS[id]; if (f && f.eat && holding(h).includes('colher')) A.push({ label: 'Comer ' + nm(id) + ' da panela com a colher', hint: 'Recupera ' + f.eat + ' de vida', onPress: () => { P.items.splice(i, 1); ctx.heal(f.eat); inform('Você come ' + nm(id) + ' da panela com a colher.'); } });
      });
      if (P.items.length) {
        if (holding(h).includes('colher')) A.push({ label: 'Mexer a comida com a colher', onPress: () => { P.stirs++; const on = h.burners.some(b => b.on); inform('Você mexe devagar com a colher. ' + P.items.map(nm).join(', ') + ' se misturam' + (on ? ' e começam a chiar de leve no calor.' : '.') + (P.stirs > 3 ? ' Está bem misturado.' : '')); } });
        else A.push({ label: 'Ouvir como está a panela', hint: 'Para mexer, pegue a colher na gaveta de talheres', onPress: () => inform('Na panela: ' + P.items.map(nm).join(', ') + '. Para mexer, pegue a colher na gaveta de talheres.') });
        A.push({ label: 'Esvaziar a panela na pia', onPress: () => { P.items = []; P.stirs = 0; inform('Você esvazia a panela na pia.'); } });
      }
      return A;
    });
    add('mesa', 'Mesa de jantar', () => 'Mesa redonda de madeira, com duas cadeiras. ' + listText(h.surfaces.mesa, 'Está vazia.'), () => surfaceActions(ctx, h.surfaces.mesa, 'na mesa'));
    add('fruteira', 'Fruteira', () => 'Fruteira de vime sobre a bancada. Há ' + h.fruit.maca + ' maçãs e ' + h.fruit.banana + ' bananas.', () => {
      const A = [];
      if (true) ['maca', 'banana'].forEach(k => { if (h.fruit[k] > 0) A.push({ label: 'Pegar ' + nm(k), onPress: () => { h.fruit[k]--; take(h, k); inform('Você pegou ' + nm(k) + '.'); } }); });
      if (h.hand === 'maca' || h.hand === 'banana') A.push({ label: 'Devolver ' + nm(h.hand) + ' à fruteira', onPress: () => { h.fruit[h.hand]++; h.hand = null; inform('Você devolveu a fruta.'); } });
      return A;
    });
    cabGate('armario', 'Armário de louça', 'o', 'Armário branco de duas portas, pendurado na parede, com pilhas de pratos, copos de vidro e canecas penduradas em ganchos.', () => 'Armário branco de duas portas, aberto: pilhas de pratos, copos de vidro e canecas penduradas em ganchos.', () => {
      const A = [];
      if (true) { A.push({ label: 'Pegar um prato limpo', onPress: () => { take(h, 'prato'); inform('Você pegou um prato limpo.'); } }); A.push({ label: 'Pegar um copo limpo', onPress: () => { take(h, 'copo'); inform('Você pegou um copo limpo.'); } }); A.push({ label: 'Pegar uma caneca limpa', onPress: () => { take(h, 'caneca'); inform('Você pegou uma caneca branca, limpa, do gancho do armário.'); } }); }
      if (h.hand === 'prato' || h.hand === 'copo' || h.hand === 'caneca') A.push({ label: 'Guardar ' + nm(h.hand) + ' no armário', onPress: () => { const n = nm(h.hand); h.hand = null; inform('Você guardou ' + n + ' no armário.'); } });
      return A;
    });
    add('lixeira', 'Lixeira', () => 'Lixeira de pedal, de aço, ao lado da pia.', () => {
      const A = [];
      if (holding(h).includes('pa_cheia')) A.push({ label: 'Despejar a sujeira da pá na lixeira', onPress: () => { useUp(h, 'pa_cheia'); take(h, 'pa'); inform('Você pisa no pedal, a tampa abre e você despeja a poeira e as migalhas. A pá está limpa de novo.'); } });
      if (h.hand && !['vassoura', 'pa', 'pa_cheia', 'esfregao', 'esfregao_molhado', 'balde', 'balde_agua', 'faca', 'colher', 'garfo', 'carteira', 'chaveiro', 'fone_ouvido', 'panela_aco', 'frigideira', 'assadeira', 'forma', 'concha', 'escumadeira', 'tampa'].includes(h.hand)) A.push({ label: 'Jogar fora ' + nm(h.hand), onPress: () => { const n = nm(h.hand); h.hand = null; inform('Você jogou ' + n + ' na lixeira.'); } });
      return A;
    });
    lightObj(); floorObj();
  }

  if (room === 'servico') {
    cabGate('armario_limpeza', 'Armário de limpeza', 'o', 'Armário alto e estreito, no canto da área de serviço.', () => 'Armário alto e estreito, aberto: vassoura, pá de lixo, esfregão, balde, detergente e desinfetante.', () => {
      const A = [], H = holding(h);
      [['vassoura', 'a vassoura de piaçava'], ['pa', 'a pá de lixo'], ['esfregao', 'o esfregão'], ['balde', 'o balde']].forEach(([id, txt]) => {
        if (!H.includes(id) && !(id === 'pa' && H.includes('pa_cheia')) && !(id === 'esfregao' && H.includes('esfregao_molhado')) && !(id === 'balde' && H.includes('balde_agua')))
          A.push({ label: 'Pegar ' + nm(id), onPress: () => { take(h, id); inform('Você pega ' + txt + ' do armário de limpeza.'); } });
      });
      ['vassoura', 'pa', 'esfregao', 'balde'].forEach(id => { if (H.includes(id)) A.push({ label: 'Guardar ' + nm(id) + ' no armário de limpeza', onPress: () => { useUp(h, id); inform('Você guarda ' + nm(id) + ' no armário de limpeza.'); } }); });
      return A;
    });
    add('maquina', 'Máquina de lavar roupa', () => 'Máquina de lavar roupa branca, de abertura frontal, com porta redonda de vidro, gaveta de sabão e painel com botão de ligar. ' + statusLine(h.washer, { cycle: 40000 }), () => applianceActions(ctx, h.washer, {
      name: 'máquina de lavar', door: 'a porta da máquina de lavar', cap: 6, hot: false, cycle: 40000,
      accept: (id) => id === 'roupa_suja',
      startLabel: 'Ligar a máquina e lavar a roupa', stopLabel: 'Cancelar a lavagem',
      startText: 'Você fechou a porta e ligou a máquina. O ciclo de lavagem dura cerca de 40 segundos. Você ouve a água entrando.', stopText: 'Você cancelou a lavagem.',
    }));
    add('cesto', 'Cesto de roupa suja', () => 'Cesto de vime com tampa, ao lado da máquina. Há ' + h.dirty + (h.dirty === 1 ? ' peça de roupa suja' : ' peças de roupa suja') + ' dentro.', () => {
      const A = [];
      if (h.dirty > 0) A.push({ label: 'Pegar uma roupa suja do cesto', onPress: () => { h.dirty--; take(h, 'roupa_suja'); inform('Você pegou uma roupa suja. Restam ' + h.dirty + ' no cesto.'); } });
      holding(h).filter(id => id === 'roupa_suja').forEach((id, i) => A.push({ label: 'Jogar a roupa suja da mão no cesto' + (i ? ' (outra peça)' : ''), onPress: () => { useUp(h, 'roupa_suja'); h.dirty++; inform('Você jogou a roupa suja no cesto. Agora há ' + h.dirty + ' no cesto.'); } }));
      return A;
    });
    add('varal', 'Varal', () => 'Varal de aço com cordas esticadas e pregadores. Há ' + h.varal + (h.varal === 1 ? ' peça pendurada' : ' peças penduradas') + '.', () => {
      const A = [];
      if (h.hand === 'roupa_limpa') A.push({ label: 'Pendurar a roupa limpa no varal', onPress: () => { h.varal++; h.hand = null; inform('Você pendurou a roupa no varal. O sol seca rapidinho.'); } });
      if (h.varal > 0) A.push({ label: 'Tirar uma roupa seca do varal', onPress: () => { h.varal--; take(h, 'roupa_limpa'); inform('Você tirou uma roupa seca e cheirosa do varal.'); } });
      return A;
    });
    sinkObj('tanque', 'Tanque e torneira', 'servico', 'Tanque de lavar roupa de cimento, com torneira na parede e uma tábua de esfregar.');
    lightObj(); floorObj();
  }

  if (BEDROOMS[room]) {
    const B = BEDROOMS[room], bd = h.beds[room];
    add('cama', room === 'infantil' ? 'Beliche' : 'Cama', () => B.bed + ' A cama está ' + (bd.made ? 'arrumada' : 'desarrumada') + '. Há uma coberta dobrada aos pés dela.' + (bd.lying ? ' Você está deitada nela' + (bd.covered ? ', coberta.' : ', sem coberta.') : '') + (room === 'infantil' ? kidsBedText(h) : ''), () => {
      const A = [];
      if (!bd.lying) A.push({ label: room === 'infantil' ? 'Deitar na cama de baixo do beliche' : 'Deitar na cama', onPress: () => { bd.lying = true; inform('Você se deita. É confortável.'); } });
      else {
        A.push(bd.covered
          ? { label: ctx.partnerInBed && ctx.partnerInBed() ? 'Tirar a coberta de cima de vocês dois' : 'Tirar a coberta de cima de você', onPress: () => { bd.covered = false; inform(ctx.partnerInBed && ctx.partnerInBed() ? 'Você afasta a coberta de cima de vocês dois.' : 'Você afasta a coberta e a deixa dobrada ao lado.'); } }
          : { label: ctx.partnerInBed && ctx.partnerInBed() ? 'Pegar a coberta e cobrir vocês dois' : 'Pegar a coberta e se cobrir', onPress: () => { bd.covered = true; inform(ctx.partnerInBed && ctx.partnerInBed() ? 'Você puxa a coberta e cobre você e ' + ctx.partnerInBed() + '. Vocês ficam quentinhos.' : 'Você puxa a coberta dos pés da cama e se cobre até o pescoço. Fica quentinho.'); } });
        A.push({ label: 'Dormir e descansar', hint: 'Recupera toda a vida e salva o jogo', onPress: () => { bd.lying = false; bd.covered = false; ctx.sleep(); } });
        A.push({ label: 'Levantar da cama', onPress: () => { bd.lying = false; const was = bd.covered; bd.covered = false; inform((was ? 'Você afasta a coberta e ' : 'Você ') + 'se levanta.'); } });
      }
      A.push({ label: bd.made ? 'Desfazer a cama' : 'Arrumar a cama', onPress: () => { bd.made = !bd.made; inform(bd.made ? 'Você arruma a cama, esticando o lençol.' : 'Você bagunça a cama.'); } });
      return A;
    });
    add('armario', room === 'suite' ? 'Closet' : room === 'infantil' ? 'Cômoda' : 'Armário', () => B.ward, () => [{ label: 'Abrir e olhar dentro', onPress: () => inform(B.ward + ' Nada a pegar por enquanto. Suas roupas ficam no guarda-roupa do quarto principal.') }]);
    add(B.extra[0], B.extra[0].charAt(0).toUpperCase() + B.extra[0].slice(1), () => B.extra[1], () => [{ label: B.extra[2], onPress: () => inform(B.extra[3]) }]);
    add('janela_q', 'Janela', () => B.win + ' A cortina está aberta.', () => [{ label: 'Olhar pela janela', onPress: () => inform(ctx.outside().replace('Pela janela você vê a rua.', B.win)) }]);
    lightObj(); floorObj();
  }

  if (room === 'heliponto') {
    const H = h.heli;
    const dirs = ['da frente', 'da frente e da direita', 'da direita', 'de trás e da direita', 'de trás', 'de trás e da esquerda', 'da esquerda', 'da frente e da esquerda'];
    const wind = () => dirs[new Date().getHours() % 8];
    add('helicoptero', 'Helicóptero', () => 'Helicóptero vermelho e preto, de seis lugares, com hélice de duas pás no alto, cauda fina com rotor traseiro e esquis de pouso. ' + (H.flying ? 'Está voando, com você a bordo.' : H.engine ? 'O motor está ligado e as pás giram.' : 'Está parado e desligado.') + ' Combustível: ' + H.fuel + ' por cento. Porta: ' + (H.door ? 'aberta' : 'fechada') + '. ' + (H.inside ? 'Você está sentada no banco do piloto.' : ''), () => {
      const A = [{ label: 'Dar a volta no helicóptero e examinar', onPress: () => inform('Você dá a volta no helicóptero. Pás sem rachaduras, esquis firmes, cauda reta e a pintura bem conservada. Tudo certo para voar.') }];
      if (H.flying) {
        A.push({ label: 'Passeio panorâmico sobre a cidade', onPress: () => inform('Você sobrevoa a cidade. Lá embaixo os prédios ficam pequenos, as ruas formam um tabuleiro, as avenidas brilham com os carros, o rio corta o centro e a orla se estende, com o mar azul ao fundo. O vento sopra vindo ' + wind() + '.') });
        A.push({ label: 'Pousar no heliponto', onPress: () => { H.flying = false; H.fuel = Math.max(0, H.fuel - 15); H.flights++; inform('Você reduz a potência e desce devagar até o H. As esquis tocam o concreto com um pequeno baque. Pouso perfeito! Combustível: ' + H.fuel + ' por cento. Voos feitos: ' + H.flights + '.'); } });
        return A;
      }
      if (!H.inside) {
        A.push({ label: H.door ? 'Fechar a porta do helicóptero' : 'Abrir a porta do helicóptero', onPress: () => { H.door = !H.door; inform(H.door ? 'Você abre a porta. Por dentro há seis bancos de couro preto, um painel cheio de mostradores e dois manches.' : 'Você fecha a porta com firmeza.'); } });
        if (H.door) A.push({ label: 'Entrar no helicóptero e sentar no banco do piloto', onPress: () => { H.inside = true; inform('Você sobe e se senta no banco do piloto. À frente há o painel com altímetro, indicador de combustível, interruptores e o manche entre as suas pernas. Você coloca o cinto e o fone de piloto.'); } });
      } else {
        A.push({ label: 'Verificar o painel e o combustível', onPress: () => inform('Painel: altímetro em zero, combustível em ' + H.fuel + ' por cento, motor ' + (H.engine ? 'ligado' : 'desligado') + ', temperatura normal. Vento vindo ' + wind() + '.') });
        if (!H.engine) A.push({ label: 'Ligar o motor', onPress: () => { if (H.fuel < 20) { inform('Combustível insuficiente para voar. Abasteça no tanque do heliponto.'); return; } H.engine = true; inform('Você gira a chave. A turbina assobia, o rotor começa a girar devagar e depois acelera num rugido grave. O motor está ligado.'); } });
        else {
          A.push({ label: 'Decolar', hint: 'Gasta 15 por cento de combustível ao pousar', onPress: () => { if (H.fuel < 20) { inform('Combustível insuficiente. Desligue o motor e abasteça.'); return; } H.flying = true; inform('Você puxa o coletivo. O helicóptero se ergue, ganha altura e o telhado da casa fica para trás. Você está voando.'); } });
          A.push({ label: 'Desligar o motor', onPress: () => { H.engine = false; inform('Você corta o motor. O rotor diminui e as pás param devagar.'); } });
        }
        if (!H.engine) A.push({ label: 'Sair do helicóptero', onPress: () => { H.inside = false; inform('Você tira o cinto e desce do helicóptero.'); } });
      }
      return A;
    });
    add('plataforma', 'Plataforma e H pintado', () => 'Plataforma de concreto de uns doze metros de lado, com um H branco dentro de um círculo amarelo no centro, e luzes de balizamento nas bordas. ' + (h.lights.heliponto ? 'As luzes verdes estão acesas.' : 'As luzes estão apagadas.'), () => [
      { label: 'Examinar o H pintado', onPress: () => inform('O H é branco, enorme, com bordas bem definidas, dentro de um círculo amarelo desbotado pelo sol.') },
    ]);
    add('biruta', 'Biruta', () => 'Biruta laranja e branca, num mastro de aço. Hoje o vento sopra vindo ' + wind() + '.', () => [{ label: 'Observar a biruta', onPress: () => inform('A biruta está esticada e aponta no sentido oposto ao vento, que vem ' + wind() + '. O vento é moderado.') }]);
    add('combustivel', 'Tanque de combustível', () => 'Tanque de aço vermelho, com bomba e mangueira de abastecimento, e um medidor de nível. O helicóptero está com ' + H.fuel + ' por cento de combustível.', () => [
      { label: 'Abastecer o helicóptero até o máximo', onPress: () => { if (H.flying) { inform('Pouse primeiro.'); return; } if (H.engine) { inform('Desligue o motor antes de abastecer.'); return; } if (H.fuel >= 100) { inform('O tanque do helicóptero já está cheio.'); return; } H.fuel = 100; inform('Você conecta a mangueira e abastece. A bomba trabalha por um minuto até o medidor chegar a cem por cento.'); } },
    ]);
    add('extintor', 'Extintor de incêndio', () => 'Extintor vermelho de pó químico, preso à parede do abrigo, com lacre e uma placa de validade.', () => [{ label: 'Verificar o lacre', onPress: () => inform('O lacre está intacto e a validade é de um ano.') }]);
    add('radio_h', 'Rádio de comunicação', () => 'Rádio de comunicação instalado no abrigo, com microfone e antena longa.', () => [
      { label: 'Chamar a torre', onPress: () => inform('Você chama: "Torre, aqui heliponto da casa, solicitando condições." A resposta chega chiada: "Heliponto, vento vindo ' + wind() + ', visibilidade boa, autorizado."') },
    ]);
    lightObj(); floorObj();
  }


  if (room === 'biblioteca') {
    const L = h.lib;
    const GEN = {
      livro_ficcao: ['Ficção', 'Estante de romances e contos, de capas coloridas, em ordem alfabética.', [
        'Você lê: "A chuva caía sobre a cidade havia três dias, e ninguém sabia dizer quem tinha pedido para ela parar de vez em quando."',
        'Você lê: "O mapa estava errado em todas as ruas, menos naquela que levava até a casa azul."',
        'Você lê: "Quando o relógio da praça bateu treze vezes, todos pararam e olharam para o céu."'] ],
      livro_ciencia: ['Ciências', 'Estante de livros de ciências, com lombadas grossas sobre astronomia, biologia e física.', [
        'Você lê: "A luz do Sol leva pouco mais de oito minutos para chegar à Terra. Cada raio que toca o seu rosto saiu de lá antes de você tomar o café."',
        'Você lê: "Um polvo tem três corações e sangue azul. Dois corações levam sangue às brânquias e um ao resto do corpo."',
        'Você lê: "Em uma colher de chá de solo saudável vivem mais organismos do que pessoas no planeta."'] ],
      livro_historia: ['História', 'Estante de história, com volumes sobre civilizações antigas, navegações e a vida nas cidades.', [
        'Você lê: "Os primeiros mapas das cidades eram desenhados à mão, e cada cartógrafo guardava segredos sobre os atalhos que só ele conhecia."',
        'Você lê: "Nas antigas cidades portuárias, o farol era o prédio mais importante, mais até que o mercado."',
        'Você lê: "Os carros a motor só se tornaram comuns nas ruas depois que as estradas foram pavimentadas."'] ],
      livro_infantil: ['Infantis', 'Prateleira baixa de livros infantis ilustrados, de capa dura, com bichos e foguetes na lombada.', [
        'Você lê: "Era uma vez um gatinho que tinha medo do escuro, até descobrir que as estrelas só aparecem quando está escuro."',
        'Você lê: "O pequeno foguete amarelo queria ir até a Lua, mas primeiro precisou aprender a esperar."',
        'Você lê: "A tartaruga Dulce ganhou a corrida porque parou para ajudar um amigo a atravessar o rio."'] ],
      livro_poesia: ['Poesia', 'Uma prateleira estreita de poesia, com livros finos de capas simples.', [
        'Você lê: "Há dias em que a casa inteira respira devagar, e a gente aprende a ouvir o silêncio."',
        'Você lê: "O vento carrega a tarde pelas mãos, e a rua, descalça, vai atrás."',
        'Você lê: "Guardo cada manhã como se fosse um pão quente: com as duas mãos e sem pressa."'] ],
    };
    Object.keys(GEN).forEach(id => {
      const [nome, desc, excerpts] = GEN[id];
      add('estante_' + id.slice(6), 'Estante de ' + nome.toLowerCase(), () => desc + ' Há ' + L.shelf[id] + ' livros nela.', () => {
        const A = [];
        if (L.shelf[id] > 0) A.push({ label: 'Pegar um livro de ' + nome.toLowerCase(), onPress: () => { L.shelf[id]--; take(h, id); inform('Você tira um livro da estante: ' + nm(id) + '.'); } });
        if (h.hand === id) {
          A.push({ label: 'Ler o livro', onPress: () => { L.read++; inform(excerpts[Math.floor(Math.random() * excerpts.length)] + ' Você já leu ' + L.read + (L.read === 1 ? ' trecho.' : ' trechos.')); } });
          A.push({ label: 'Devolver o livro à estante de ' + nome.toLowerCase(), onPress: () => { L.shelf[id]++; h.hand = null; inform('Você coloca o livro de volta no lugar certo.'); } });
        } else if (h.hand && GEN[h.hand]) A.push({ label: 'Aviso: este livro é de outra seção', onPress: () => inform('Este livro ' + nm(h.hand) + ' pertence a outra estante.') });
        return A;
      });
    });
    add('poltrona', 'Poltrona de leitura', () => 'Poltrona grande de couro marrom, muito macia, com apoio para os pés, ao lado de um abajur de pé e uma mesinha. ' + (L.seated ? 'Você está sentada nela.' : 'Está livre.'), () => {
      const A = [];
      if (!L.seated) A.push({ label: 'Sentar na poltrona', onPress: () => { L.seated = true; L.studying = false; inform('Você se afunda na poltrona. O couro estala de leve e o abajur ilumina o canto.'); } });
      else {
        A.push({ label: 'Descansar lendo em silêncio', hint: 'Recupera 10 de vida', onPress: () => { ctx.heal(10); inform('Você relaxa na poltrona, respirando devagar, com um livro aberto no colo.'); } });
        A.push({ label: 'Levantar da poltrona', onPress: () => { L.seated = false; inform('Você se levanta da poltrona.'); } });
      }
      return A;
    });
    add('escada', 'Escada da biblioteca', () => 'Escada de madeira com rodinhas, que corre sobre um trilho de latão ao longo das estantes altas. ' + (L.ladder ? 'Você está em cima dela.' : ''), () => [
      L.ladder
        ? { label: 'Descer da escada', onPress: () => { L.ladder = false; inform('Você desce a escada degrau por degrau.'); } }
        : { label: 'Subir na escada', onPress: () => { L.ladder = true; inform('Você sobe a escada. Lá de cima, as lombadas mais altas ficam ao alcance. Cuidado com o equilíbrio.'); } },
      { label: 'Deslizar a escada pelo trilho', onPress: () => inform('Você empurra a escada, que desliza com um ruído suave de rodinhas ao longo da parede de livros.') },
    ]);
    add('mesa_estudos', 'Mesa de estudos', () => 'Mesa de madeira sob a janela, com uma luminária verde de abajur de vidro, um bloco de anotações, canetas e um apoio de livros. ' + (L.studying ? 'Você está sentada diante dela.' : '') + ' ' + listText(h.surfaces.biblioteca, 'Não há nada em cima.'), () => [
      ...surfaceActions(ctx, h.surfaces.biblioteca, 'na mesa de estudos'),
      L.studying
        ? { label: 'Levantar da mesa de estudos', onPress: () => { L.studying = false; inform('Você se levanta da mesa de estudos.'); } }
        : { label: 'Sentar para estudar', onPress: () => { L.studying = true; L.seated = false; inform('Você se senta e abre o bloco de anotações. A luminária verde ilumina a página.'); } },
      { label: 'Escrever uma anotação no bloco', onPress: () => { if (!L.studying) { inform('Sente-se à mesa de estudos primeiro.'); return; } inform('Você anota algumas ideias com a caneta. O papel é macio e a letra sai firme.'); } },
    ]);
    add('globo', 'Globo terrestre', () => 'Globo terrestre antigo, num suporte de madeira, com mares azul-acinzentados e continentes cor de creme.', () => [
      { label: 'Girar o globo', onPress: () => inform('Você gira o globo. Os oceanos e continentes passam sob os seus dedos, e você para num ponto qualquer. Será que existe uma cidade livre ali?') },
    ]);
    add('janela_b', 'Janela', () => 'Janela alta e estreita, com cortina de linho, sobre a mesa de estudos. Dá para o quintal.', () => [{ label: 'Olhar pela janela', onPress: () => inform(ctx.outside().replace('Pela janela você vê a rua.', 'Pela janela você vê o quintal.')) }]);
    lightObj(); floorObj();
  }


  if (room === 'jantar') {
    const pos = (n) => n === 1 ? 'na cabeceira esquerda' : n === 2 ? 'na cabeceira direita' : n <= 5 ? 'do lado esquerdo' : 'do lado direito';
    add('mesa_j', 'Mesa de jantar', () => 'Mesa retangular de madeira maciça, com um caminho de mesa branco e um vaso de flores no centro. Cabem oito pessoas, uma em cada cabeceira e três de cada lado. ' + (h.seat.set ? 'Está posta, com oito pratos, oito copos, talheres e guardanapos dobrados. ' : 'Está livre, sem pratos. ') + listText(h.surfaces.jantar, 'Não há mais nada em cima.'), () => [
      ...surfaceActions(ctx, h.surfaces.jantar, 'na mesa de jantar'),
      { label: h.seat.set ? 'Tirar a mesa' : 'Pôr a mesa para oito pessoas', onPress: () => { h.seat.set = !h.seat.set; inform(h.seat.set ? 'Você põe oito pratos, oito copos, talheres e guardanapos dobrados. A mesa fica linda.' : 'Você recolhe pratos, copos e talheres e leva tudo para a cozinha.'); } },
      { label: 'Cheirar as flores do vaso', onPress: () => inform('As flores têm um perfume suave de lírios.') },
    ]);
    add('cadeiras', 'Oito cadeiras', () => 'Oito cadeiras estofadas em veludo bordô, com encosto alto e pés de madeira: a 1 e a 2 nas cabeceiras, a 3, 4 e 5 do lado esquerdo e a 6, 7 e 8 do lado direito. ' + (h.seat.n ? 'Você está sentada na cadeira ' + h.seat.n + '.' : 'Todas estão vazias.'), () => {
      const A = [];
      if (h.seat.n) {
        A.push({ label: 'Levantar da cadeira ' + h.seat.n, onPress: () => { h.seat.n = 0; inform('Você se levanta e empurra a cadeira de volta para a mesa.'); } });
        A.push({ label: 'Conversar à mesa', onPress: () => inform('Você imagina uma conversa animada com a família à mesa, com risadas e pratos tilintando.') });
      }
      for (let n = 1; n <= 8; n++) if (h.seat.n !== n) A.push({ label: (h.seat.n ? 'Trocar para a cadeira ' : 'Sentar na cadeira ') + n + ', ' + pos(n), onPress: () => { h.seat.n = n; inform('Você se senta na cadeira ' + n + ', ' + pos(n) + '. A mesa fica à sua frente.'); } });
      return A;
    });
    add('aparador', 'Aparador de louças', () => 'Aparador baixo de madeira escura, com duas portas, taças de cristal, uma sopeira de porcelana e gavetas de talheres e guardanapos.', () => {
      const A = [];
      if (true) { A.push({ label: 'Pegar um prato limpo', onPress: () => { take(h, 'prato'); inform('Você pegou um prato limpo.'); } }); A.push({ label: 'Pegar um copo limpo', onPress: () => { take(h, 'copo'); inform('Você pegou um copo limpo.'); } }); }
      if (h.hand === 'prato' || h.hand === 'copo') A.push({ label: 'Guardar ' + nm(h.hand) + ' no aparador', onPress: () => { const n = nm(h.hand); h.hand = null; inform('Você guardou ' + n + ' no aparador.'); } });
      A.push({ label: 'Examinar as taças de cristal', onPress: () => inform('Taças finas de cristal que tilintam quando você as toca.') });
      return A;
    });
    add('jantar_amor', 'Convite para jantar', () => 'Um lugar à mesa para receber a pessoa especial. ' + ctx.loveStatus(), () => [{ label: 'Convidar o par para jantar', hint: 'Precisa de carinho 30. A pessoa volta para a própria casa depois', onPress: () => ctx.loveDinner() }]);
    add('lustre', 'Lustre de cristal', () => 'Um lustre de cristal pende sobre a mesa, com seis braços e pingentes que brilham. ' + (h.lights.jantar ? 'Está aceso, espalhando reflexos dourados.' : 'Está apagado.'), () => [{ label: 'Admirar o lustre', onPress: () => inform('Os pingentes de cristal refletem a luz em pontinhos que dançam nas paredes.') }]);
    add('janela_j', 'Janela com cortinas', () => 'Janela alta com cortinas douradas, que dá para o quintal.', () => [{ label: 'Olhar pela janela', onPress: () => inform(ctx.outside().replace('Pela janela você vê a rua.', 'Pela janela alta você vê o quintal.')) }]);
    lightObj(); floorObj();
  }

  if (room === 'corredor') {
    add('quadros', 'Quadros', () => 'Três quadros de paisagem na parede: uma praia ao entardecer, uma montanha com neve e um campo de girassóis.', () => [{ label: 'Olhar os quadros', onPress: () => inform('Você admira os quadros. O dos girassóis é o seu preferido.') }]);
    lightObj(); floorObj();
  }

  if (room === 'garagem') {
    add('portao', 'Portão da garagem', () => 'Portão basculante de metal cinza, com controle remoto e botão na parede. Está ' + (h.gar.gate ? 'aberto, e a rua aparece lá fora.' : 'fechado.'), () => [
      { label: h.gar.gate ? 'Fechar o portão' : 'Abrir o portão', onPress: () => { h.gar.gate = !h.gar.gate; inform(h.gar.gate ? 'Você aperta o botão. O motor ronca e o portão sobe devagar.' : 'Você aperta o botão. O portão desce com um rangido e se fecha.'); } },
    ]);
    add('quadro', 'Quadro de energia elétrica', () => {
      const off = ROOM_KEYS.filter(k => !h.power.off[k]).length;
      return 'Caixa de metal cinza na parede, ao lado do portão, com tampa. Dentro há um disjuntor geral, grande, e ' + ROOM_KEYS.length + ' disjuntores pequenos, um para cada cômodo, com etiquetas. O disjuntor geral está ' + (h.power.main ? 'ligado' : 'desligado, e a casa inteira está sem energia') + '. ' + (h.power.main ? off + ' de ' + ROOM_KEYS.length + ' cômodos têm energia.' : '');
    }, () => {
      const A = [{ label: h.power.main ? 'Desligar o disjuntor geral' : 'Ligar o disjuntor geral', hint: 'Corta ou devolve a energia de toda a casa', onPress: () => {
        h.power.main = !h.power.main;
        if (!h.power.main) { ROOM_KEYS.forEach(k => cutRoom(h, k)); inform('Você abaixa a alavanca grande. Clac! A casa inteira fica sem energia. Luzes, televisão, computador e bomba desligam.'); }
        else inform('Você levanta a alavanca grande. Clac! A energia volta. As luzes continuam apagadas até você acender.');
      } }];
      ROOM_KEYS.forEach(k => A.push({ label: (h.power.off[k] ? 'Ligar' : 'Desligar') + ' o disjuntor: ' + ROOM_LABELS[k], onPress: () => {
        if (h.power.off[k]) { delete h.power.off[k]; inform('Disjuntor ' + ROOM_LABELS[k] + ' ligado. ' + (h.power.main ? 'O cômodo tem energia.' : 'Mas o disjuntor geral está desligado.')); }
        else { h.power.off[k] = true; cutRoom(h, k); inform('Disjuntor ' + ROOM_LABELS[k] + ' desligado. Esse cômodo fica sem energia.'); }
      } }));
      A.push({ label: 'Ligar todos os disjuntores', onPress: () => { h.power.main = true; h.power.off = {}; inform('Você liga o disjuntor geral e todos os dos cômodos. A casa inteira tem energia.'); } });
      return A;
    });
    add('vaga', 'Vaga do carro', () => 'Espaço para um carro no meio da garagem, com uma mancha de óleo no chão. Se você chamar um carro pelo celular, ele estaciona na rua em frente ao portão.', () => [
      { label: 'Examinar a mancha de óleo', onPress: () => inform('Uma mancha escura e seca, de um carro que já esteve aqui.') },
    ]);
    add('bancada', 'Bancada de ferramentas', () => 'Bancada de madeira com uma morsa, um painel de ganchos e ferramentas penduradas: martelo, chaves de fenda, alicate e uma serra.', () => [
      { label: 'Pegar o martelo e dar uma martelada', onPress: () => inform('Você dá uma martelada num prego de teste. Toc! Depois devolve o martelo ao gancho.') },
      { label: 'Examinar as ferramentas', onPress: () => inform('Ferramentas bem cuidadas, com cabos de borracha amarela.') },
    ]);
    add('prateleira', 'Prateleira de caixas', () => 'Prateleira alta de aço, com caixas de papelão etiquetadas: Natal, Documentos, Fotos e Ferramentas.', () => [
      { label: 'Ler as etiquetas', onPress: () => inform('Natal, Documentos, Fotos e Ferramentas. Tudo bem organizado.') },
    ]);
    add('bicicleta', 'Bicicleta', () => 'Bicicleta azul de aro 26, com cesta na frente e campainha prateada, pendurada num gancho.', () => [
      { label: 'Tocar a campainha', onPress: () => inform('Trim-trim! A campainha ecoa pela garagem.') },
      { label: 'Examinar os pneus', onPress: () => inform('Os pneus estão cheios e limpos.') },
    ]);
    lightObj(); floorObj();
  }

  if (room === 'varanda') {
    add('rede', 'Rede', () => 'Rede de algodão listrada de azul e branco, presa a dois ganchos na parede. ' + (h.deck.hammock ? 'Você está deitada nela, balançando.' : 'Está livre.'), () => {
      const A = [];
      if (!h.deck.hammock) A.push({ label: 'Deitar na rede', onPress: () => { h.deck.hammock = true; inform('Você se deita na rede. Ela balança devagar e você ouve os pássaros.'); } });
      else {
        A.push({ label: 'Descansar na rede', hint: 'Recupera 10 de vida', onPress: () => { ctx.heal(10); inform('Você relaxa balançando na rede e se sente melhor.'); } });
        A.push({ label: 'Levantar da rede', onPress: () => { h.deck.hammock = false; inform('Você se levanta da rede.'); } });
      }
      return A;
    });
    add('mesa_v', 'Mesa e cadeiras', () => 'Mesa de jantar de madeira, com quatro cadeiras de vime e uma toalha xadrez. ' + (h.surfaces.mesa.length ? 'Em cima da mesa há ' + h.surfaces.mesa.map(nm).join(', ') + '.' : 'Não há nada em cima.'), () => [
      ...surfaceActions(ctx, h.surfaces.mesa, 'na mesa da varanda'),
      { label: 'Sentar numa cadeira', onPress: () => inform('Você se senta numa cadeira de vime e aprecia a vista do quintal.') },
    ]);
    add('churrasqueira', 'Churrasqueira', () => 'Churrasqueira de tijolos, com grelha de aço, espetos pendurados e uma bancada ao lado. ' + (h.deck.grill ? 'Está acesa, com brasas vermelhas e cheiro de fumaça.' : 'Está apagada, com carvão novo.'), () => [
      { label: h.deck.grill ? 'Apagar a churrasqueira' : 'Acender a churrasqueira', onPress: () => { h.deck.grill = !h.deck.grill; inform(h.deck.grill ? 'Você coloca o carvão e acende. As brasas ficam vermelhas e esquentam o ar.' : 'Você apaga as brasas com cuidado. A fumaça some aos poucos.'); } },
    ]);
    add('plantas', 'Vasos de plantas', () => 'Vasos de samambaia, hortelã e uma pequena palmeira ao longo do guarda-corpo. ' + (h.deck.watered > 0 ? 'Foram regados há pouco.' : 'A terra está um pouco seca.'), () => [
      { label: 'Regar as plantas', onPress: () => { h.deck.watered++; inform('Você rega os vasos com um regador verde. A terra escurece e as folhas brilham.'); } },
      { label: 'Cheirar a hortelã', onPress: () => inform('Você esfrega uma folha de hortelã. Um cheiro fresco sobe.') },
    ]);
    add('vista', 'Vista do quintal', () => 'Do guarda-corpo, você vê o quintal murado, com grama baixa, uma árvore de mangueira e a piscina logo abaixo.', () => [
      { label: 'Olhar a vista', onPress: () => inform(ctx.outside().replace('Pela janela você vê a rua.', 'Do alto da varanda você vê o quintal e, ao longe, a rua.')) },
    ]);
    lightObj(); floorObj();
  }

  if (room === 'piscina') {
    add('agua', 'Água da piscina', () => 'Piscina retangular de azulejos azul-claros, oito metros de comprimento, de um metro e vinte a dois metros de profundidade. ' + (h.pool.covered ? 'Está coberta com uma lona azul.' : 'Está descoberta, com a água limpa e cristalina.') + (h.pool.in ? ' Você está dentro da água.' : ''), () => {
      const A = [];
      if (h.pool.covered) { A.push({ label: 'Tirar a lona da piscina', onPress: () => { h.pool.covered = false; inform('Você puxa a lona e a dobra. A água azul aparece, cintilando.'); } }); return A; }
      if (!h.pool.in) {
        A.push({ label: 'Entrar na piscina pela escada', onPress: () => { h.pool.in = true; inform('Você desce a escada e entra na água. Está fresquinha e deliciosa.'); } });
        A.push({ label: 'Mergulhar de cabeça', onPress: () => { h.pool.in = true; inform('Você pula na água de cabeça. Splash! A água se fecha sobre você e você volta à superfície.'); } });
        A.push({ label: 'Pôr a mão na água', onPress: () => inform('A água está morna, uns vinte e oito graus.') });
        A.push({ label: 'Cobrir a piscina com a lona', onPress: () => { h.pool.covered = true; inform('Você estica a lona sobre a piscina e prende nas bordas.'); } });
      } else {
        A.push({ label: 'Nadar alguns metros', hint: 'Recupera 10 de vida', onPress: () => { ctx.heal(10); inform('Você nada de uma ponta à outra, com braçadas firmes. Cansa, mas faz bem.'); } });
        A.push({ label: 'Boiar de barriga para cima', hint: 'Recupera 10 de vida', onPress: () => { ctx.heal(10); inform('Você boia olhando o céu. O sol aquece o rosto e o silêncio é total.'); } });
        A.push({ label: 'Sair da piscina pela escada', onPress: () => { h.pool.in = false; inform('Você sobe a escada, pingando água. Há uma toalha na espreguiçadeira.'); } });
      }
      return A;
    });
    add('espreguicadeira', 'Espreguiçadeiras', () => 'Duas espreguiçadeiras brancas lado a lado, com uma mesinha entre elas. Uma toalha azul está dobrada numa delas.', () => [
      { label: 'Deitar numa espreguiçadeira e tomar sol', hint: 'Recupera 10 de vida', onPress: () => { if (h.pool.in) { inform('Saia da piscina primeiro.'); return; } ctx.heal(10); inform('Você se deita e toma sol. O calor é gostoso e a pele esquenta.'); } },
      { label: 'Enxugar-se com a toalha', onPress: () => inform('Você se enxuga com a toalha azul, macia e limpa.') },
      ...surfaceActions(ctx, h.surfaces.mesinha, 'na mesinha da piscina'),
    ]);
    add('chuveirao', 'Chuveirão', () => 'Um chuveirão simples na parede, para tirar o cloro antes de sair. ' + (h.showerP ? 'Está ligado, jorrando água fria.' : 'Está desligado.'), () => [
      { label: h.showerP ? 'Desligar o chuveirão' : 'Ligar o chuveirão', onPress: () => { h.showerP = !h.showerP; inform(h.showerP ? 'Você gira o registro e o chuveirão jorra água fria com força.' : 'Você fecha o registro e o chuveirão para de pingar.'); } },
      { label: 'Ficar debaixo do chuveirão e tirar o cloro', onPress: () => { if (!h.showerP) { inform('O chuveirão está desligado. Ligue primeiro.'); return; } inform('Você fica debaixo da água fria e esfrega os braços e o cabelo. O cheiro de cloro vai embora.'); } },
    ]);
    add('boia', 'Boia de rosca', () => 'Uma boia grande em formato de rosca cor-de-rosa, flutuando num canto da piscina.', () => [
      { label: 'Subir na boia', onPress: () => { if (!h.pool.in) { inform('Entre na piscina primeiro.'); return; } ctx.heal(5); inform('Você sobe na boia e flutua devagar, de braços abertos.'); } },
    ]);
    add('bomba', 'Casa de máquinas', () => 'Um cubículo com a bomba e o filtro da piscina, de plástico azul. A bomba está ' + (h.pool.pump ? 'ligada, com um zumbido constante e a água circulando.' : 'desligada.'), () => [
      { label: h.pool.pump ? 'Desligar a bomba' : 'Ligar a bomba', onPress: () => { if (!h.pool.pump && !hasPower(h, room)) { inform('A bomba não liga. Sem energia.'); return; } h.pool.pump = !h.pool.pump; inform(h.pool.pump ? 'Você liga a bomba. O zumbido volta e a água começa a circular.' : 'Você desliga a bomba. O silêncio toma conta do quintal.'); } },
      { label: 'Examinar o filtro', onPress: () => inform('O filtro está limpo e o manômetro marca pressão normal.') },
    ]);
    lightObj(); floorObj();
  }

  if (room === 'escritorio') {
    add('cadeira', 'Cadeira giratória', () => 'Cadeira de couro preto, com rodinhas, braços e regulagem de altura. ' + (h.pc.seated ? 'Você está sentada nela, de frente para a mesa.' : 'Está vazia.'), () => [
      h.pc.seated
        ? { label: 'Levantar da cadeira', onPress: () => { h.pc.seated = false; inform('Você se levanta da cadeira.'); } }
        : { label: 'Sentar na cadeira', onPress: () => { h.pc.seated = true; inform('Você se senta na cadeira giratória, de frente para o computador.'); } },
    ]);
    add('mesa_pc', 'Mesa do computador', () => 'Mesa grande de madeira sob a janela. Sobre ela estão o monitor, o teclado, o mouse com mousepad, as duas caixas de som e uma luminária. O gabinete preto fica no chão, ao lado. ' + (h.pc.on ? 'O monitor está aceso.' : 'O monitor está apagado.'), () => [
      { label: 'Examinar o monitor', onPress: () => inform('Monitor preto de 24 polegadas, fino, com bordas pequenas. ' + (h.pc.on ? 'A tela está acesa.' : 'A tela está apagada.')) },
      { label: 'Examinar o teclado', onPress: () => inform('Teclado preto, completo, com teclado numérico à direita e teclas macias.') },
      { label: 'Examinar o mouse', onPress: () => inform('Mouse preto sem fio com dois botões e uma rodinha, sobre um mousepad cinza.') },
      { label: 'Examinar as caixas de som', onPress: () => inform('Duas caixas de som pretas, uma de cada lado do monitor. ' + (ctx.fone() ? 'Mudas, porque o fone de ouvido está no seu ouvido.' : 'Tocam o som do computador.')) },
      { label: 'Examinar o gabinete', onPress: () => inform('Gabinete preto no chão, com um botão de ligar redondo na frente, entradas USB e uma entrada de fone de ouvido. Faz um zumbido suave quando está ligado.') },
    ]);
    add('computador', 'Computador de mesa', () => {
      if (!h.pc.on) return 'Computador de mesa completo: monitor, gabinete, teclado, mouse e caixas de som. Está desligado.';
      const app = h.pc.app;
      if (!app) return 'Computador ligado. Na área de trabalho há cinco ícones: Notícias, Banco, Música, Diário e Correio. Barra de tarefas embaixo com a hora ' + ctx.clock() + '.';
      if (app === 'noticias') return 'Navegador de notícias aberto. ' + ctx.news();
      if (app === 'banco') return 'Banco pela internet aberto. ' + ctx.bankText();
      if (app === 'musica') return 'Player de música aberto. Estação atual: ' + ctx.radioName() + '. ' + (ctx.fone() ? 'O som sai pelo fone de ouvido.' : 'O som sai pelas caixas de som.');
      if (app === 'diario') return 'Editor de texto aberto, com o título Diário. ' + (h.notes.length ? 'Você tem ' + h.notes.length + ' anotações.' : 'Ainda não há anotações.');
      if (app === 'correio') return 'Correio eletrônico aberto. ' + ctx.mailText();
      return '';
    }, () => {
      const A = [];
      if (!h.pc.seated) { A.push({ label: 'Sentar na cadeira para usar o computador', onPress: () => { h.pc.seated = true; inform('Você se senta na cadeira, de frente para o computador.'); } }); return A; }
      if (!h.pc.on) { A.push({ label: 'Apertar o botão de ligar do gabinete', onPress: () => { if (!hasPower(h, room)) { inform('Você aperta o botão do gabinete, mas nada acontece. Sem energia.'); return; } h.pc.on = true; h.pc.app = null; inform('Você aperta o botão. As ventoinhas giram, o monitor acende e a área de trabalho aparece.'); } }); return A; }
      if (!h.pc.app) {
        Object.keys(PC_APPS).forEach(k => A.push({ label: 'Clicar no ícone ' + PC_APPS[k], onPress: () => { h.pc.app = k; inform('Abriu: ' + PC_APPS[k] + '. ' + (k === 'noticias' ? ctx.news() : k === 'banco' ? ctx.bankText() : k === 'musica' ? 'Estação atual: ' + ctx.radioName() + '.' : k === 'correio' ? ctx.mailText() : 'Editor de texto vazio.')); } }));
        A.push({ label: 'Desligar o computador', onPress: () => { h.pc.on = false; h.pc.app = null; inform('Você desliga o computador pelo menu. A tela apaga e o gabinete silencia.'); } });
        return A;
      }
      if (h.pc.app === 'noticias') A.push({ label: 'Atualizar as notícias', onPress: () => inform('Você atualiza a página. ' + ctx.news()) });
      if (h.pc.app === 'banco') { A.push({ label: 'Ouvir o extrato do Pix', onPress: () => ctx.pixLog() }); A.push({ label: 'Atualizar o saldo', onPress: () => inform(ctx.bankText()) }); }
      if (h.pc.app === 'musica') A.push({ label: 'Trocar de estação', onPress: () => { ctx.nextRadio(); } });
      if (h.pc.app === 'diario') {
        A.push({ label: 'Escrever no diário sobre o dia de hoje', onPress: () => { const t = ctx.clock() + ': ' + ctx.diaryLine(); h.notes.push(t); h.notes = h.notes.slice(-12); inform('Você digita no teclado e salva: ' + t); } });
        if (h.notes.length) A.push({ label: 'Ler a última anotação', onPress: () => inform('Última anotação, ' + h.notes[h.notes.length - 1]) });
        if (h.notes.length > 1) A.push({ label: 'Ler todas as anotações', onPress: () => inform(h.notes.map((n, i) => (i + 1) + ': ' + n).join('. ')) });
        if (h.notes.length) A.push({ label: 'Imprimir a última anotação', onPress: () => {
          if (h.pc.paper <= 0) { inform('A impressora está sem papel.'); return; }
          if (!h.pc.printer) { inform('Ligue a impressora antes de imprimir.'); return; }
          h.pc.paper--; inform('A impressora zumbe e solta uma folha com a anotação. Restam ' + h.pc.paper + ' folhas.');
        } });
        if (h.notes.length) A.push({ label: 'Apagar todas as anotações', onPress: () => { h.notes = []; inform('Você apagou todas as anotações.'); } });
      }
      A.push({ label: 'Fechar o programa e voltar à área de trabalho', onPress: () => { h.pc.app = null; inform('Você fecha o programa. Área de trabalho.'); } });
      A.push({ label: 'Desligar o computador', onPress: () => { h.pc.on = false; h.pc.app = null; inform('Você desliga o computador. A tela apaga.'); } });
      return A;
    });
    add('impressora', 'Impressora', () => 'Impressora multifuncional branca, sobre um armário baixo. ' + (h.pc.printer ? 'Está ligada, com a luz verde acesa.' : 'Está desligada.') + ' Bandeja com ' + h.pc.paper + ' folhas de papel.', () => [
      { label: h.pc.printer ? 'Desligar a impressora' : 'Ligar a impressora', onPress: () => { if (!h.pc.printer && !hasPower(h, room)) { inform('A impressora não liga. Sem energia.'); return; } h.pc.printer = !h.pc.printer; inform(h.pc.printer ? 'Você liga a impressora. Ela faz um barulho de início e fica pronta.' : 'Você desliga a impressora.'); } },
      { label: 'Colocar mais papel na bandeja', onPress: () => { h.pc.paper = Math.min(99, h.pc.paper + 20); inform('Você põe um bloco de papel na bandeja. Agora há ' + h.pc.paper + ' folhas.'); } },
    ]);
    add('tomada_e', 'Tomada e carregador', () => 'Uma tomada na parede do escritório, com um carregador de parede para celular conectado e uma entrada livre para o carregador portátil da mochila. ' + (ctx.charging() ? 'O celular está carregando: ' + ctx.battery() + ' por cento.' : 'Bateria do celular: ' + ctx.battery() + ' por cento.') + ' Carga do carregador portátil: ' + ctx.pbank() + ' por cento.', () => [
      ctx.charging()
        ? { label: 'Tirar o celular da tomada', onPress: () => { ctx.unplug(); inform('Você desconectou o celular. Bateria em ' + ctx.battery() + ' por cento.'); } }
        : { label: 'Plugar o celular para carregar', onPress: () => { ctx.plug(); inform('Você plugou o celular. Ele começa a carregar.'); } },
      { label: 'Recarregar o carregador portátil na tomada', onPress: () => { ctx.chargePbank(); } },
    ]);
    lightObj(); floorObj();
  }

  if (room === 'quarto') {
    add('cama', 'Cama', () => 'Cama de casal com lençol azul-marinho e dois travesseiros. A cama está ' + (h.bedMade ? 'arrumada' : 'desarrumada') + '. Uma coberta grossa cinza está dobrada aos pés da cama. ' + (h.lying ? (ctx.partnerInBed && ctx.partnerInBed() ? 'Você e ' + ctx.partnerInBed() + ' estão deitados nela' : 'Você está deitada nela') + (h.covered ? ', cobertos.' : ', sem coberta.') : ''), () => {
      const A = [];
      if (!h.lying) A.push({ label: 'Deitar na cama', onPress: () => { h.lying = true; inform('Você se deita na cama. O colchão é firme e confortável.'); } });
      else {
        A.push(h.covered
          ? { label: ctx.partnerInBed && ctx.partnerInBed() ? 'Tirar a coberta de cima de vocês dois' : 'Tirar a coberta de cima de você', onPress: () => { h.covered = false; inform(ctx.partnerInBed && ctx.partnerInBed() ? 'Você afasta a coberta de cima de vocês dois e a deixa dobrada ao lado de ' + ctx.partnerInBed() + '.' : 'Você afasta a coberta e a deixa dobrada ao lado. Você está deitada sem coberta.'); } }
          : { label: ctx.partnerInBed && ctx.partnerInBed() ? 'Pegar a coberta e cobrir vocês dois' : 'Pegar a coberta e se cobrir', onPress: () => { h.covered = true; inform(ctx.partnerInBed && ctx.partnerInBed() ? 'Você puxa a coberta dos pés da cama e cobre você e ' + ctx.partnerInBed() + ' até os ombros. Vocês ficam quentinhos, juntinhos e aconchegados.' : 'Você puxa a coberta dos pés da cama, estica por cima do corpo e se cobre até o pescoço. Fica quentinho e aconchegante.'); } });
        A.push({ label: 'Dormir e descansar', hint: 'Recupera toda a vida e salva o jogo', onPress: () => { h.lying = false; h.covered = false; ctx.sleep(); } });
        A.push({ label: 'Levantar da cama', onPress: () => { h.lying = false; const was = h.covered; h.covered = false; inform((was ? 'Você afasta a coberta e ' : 'Você ') + 'se levanta da cama.'); } });
      }
      A.push({ label: h.bedMade ? 'Desfazer a cama' : 'Arrumar a cama', onPress: () => { h.bedMade = !h.bedMade; inform(h.bedMade ? 'Você arrumou a cama, esticando o lençol e ajeitando os travesseiros.' : 'Você bagunçou a cama.'); } });
      return A;
    });
    add('guardaroupa', 'Guarda-roupa', () => 'Guarda-roupa grande de madeira escura, com duas portas e uma gaveta embaixo. ' + (ctx.wardrobeOpen() ? 'Está aberto.' : 'Está fechado.') + ' Há ' + h.cleanStored + ' peças de roupa limpa guardadas, além das roupas de vestir.', () => {
      const A = ctx.wardrobeActions();
      if (ctx.wardrobeOpen()) {
        const keepClean = (from) => { const it = washedGarment(ctx.s); if (!it) { h.cleanStored++; inform('Você dobrou e guardou a roupa limpa na gaveta.'); } else inform('Você dobra a roupa limpa e guarda no guarda-roupa. É uma peça diferente das que você já tinha: ' + it.name + '.'); };
        if (h.hand === 'roupa_limpa') A.push({ label: 'Guardar a roupa limpa da mão no guarda-roupa', hint: 'Vira uma peça nova, diferente das que você já tem', onPress: () => { h.hand = null; keepClean(); } });
        try { const b = bagFix(h); Object.keys(b.items || {}).forEach(k => { if (b.items[k].includes('roupa_limpa') && isOpenPart(b, k)) A.push({ label: 'Pegar a roupa limpa da mochila e guardar no guarda-roupa', hint: 'Vira uma peça nova, diferente das que você já tem', onPress: () => { b.items[k].splice(b.items[k].indexOf('roupa_limpa'), 1); keepClean(); } }); }); } catch (e) {}
        if (h.cleanStored > 0) A.push({ label: 'Pegar uma roupa limpa guardada', onPress: () => { h.cleanStored--; take(h, 'roupa_limpa'); inform('Você pegou uma roupa limpa e dobrada.'); } });
      }
      return A;
    });
    cabGate('gaveta_intima', 'Gaveta de roupas íntimas', 'a', 'A gaveta funda de baixo do guarda-roupa, para ' + (ctx.gender() === 'f' ? 'calcinhas' : 'cuecas') + ' dobradinhas.', () => 'Gaveta aberta, com divisórias. ' + (ctx.wardrobeUnder().length ? 'Dentro: ' + ctx.wardrobeUnder().map(nm2).join(', ') + '.' : 'Está vazia.') + (ctx.underWorn() ? ' Você está usando ' + ctx.underWorn().name + '.' : ' Você está sem roupa íntima.'), () => {
      const A = [];
      ctx.wardrobeUnder().forEach(id => A.push({ label: 'Vestir ' + nm2(id), hint: 'Veste por baixo da calça ou do short', onPress: () => ctx.wearUnder(id) }));
      return A;
    });
    add('sapateira', 'Sapateira', () => 'Uma sapateira alta de madeira clara, ao lado do guarda-roupa, com quatro prateleiras: tênis, chinelos e sandálias, botas, e sapatos sociais e outros. ' + (h.cab.sapateira ? [['tenis', 'Tênis'], ['chinelos', 'Chinelos e sandálias'], ['botas', 'Botas'], ['outros', 'Sapatos sociais e outros']].map(([k, t]) => t + ': ' + (ctx.shoeList(k).length ? ctx.shoeList(k).map(x => x.name).join(', ') : 'vazia') + '.').join(' ') : 'As portinholas estão fechadas, não dá para ver os sapatos.'), () => {
      if (!h.cab.sapateira) return [{ label: 'Abrir a sapateira', hint: 'Abre as portinholas e mostra todos os sapatos', onPress: () => { h.cab.sapateira = true; inform('Você abre as portinholas da sapateira. Agora dá para ver todas as prateleiras.'); } }];
      const A = [];
      [['tenis', 'prateleira de tênis'], ['chinelos', 'prateleira de chinelos'], ['botas', 'prateleira de botas'], ['outros', 'prateleira de sapatos sociais']].forEach(([kind, title]) => {
        ctx.shoeList(kind).forEach(x => A.push({ label: 'Calçar ' + x.name, hint: 'Pega da ' + title + ' e calça. O que você usava volta para a prateleira certa', onPress: () => ctx.wearShoe(x.id, false) }));
        ctx.bagShoes().filter(x => x.kind === kind).forEach(x => A.push({ label: 'Guardar ' + x.name + ' da mochila na ' + title, onPress: () => ctx.stowShoe(x.id) }));
        const w = ctx.wearingShoe();
        if (w && w.kind === kind) A.push({ label: 'Tirar ' + w.name + ' e guardar na ' + title, onPress: () => ctx.shoeOff() });
      });
      A.push({ label: 'Fechar a sapateira', onPress: () => { h.cab.sapateira = false; inform('Você fecha as portinholas da sapateira.'); } });
      return A;
    });
    add('espelho', 'Espelho de corpo inteiro', () => 'Espelho grande, ao lado do guarda-roupa. ' + ctx.outfit(), () => [{ label: 'Olhar no espelho', onPress: () => inform('Você se olha no espelho. ' + ctx.outfit()) }]);
    add('criado', 'Criado-mudo e abajur', () => 'Criado-mudo de madeira ao lado da cama, com um abajur ' + (h.abajur ? 'aceso' : 'apagado') + ' e uma tomada ao lado, com um carregador de parede para celular. Carga do carregador portátil da mochila: ' + ctx.pbank() + ' por cento. ' + listText(h.surfaces.criado, 'Não há mais nada em cima.') + (ctx.charging() ? ' O celular está carregando: ' + ctx.battery() + ' por cento.' : ''), () => [
      { label: h.abajur ? 'Apagar o abajur' : 'Acender o abajur', onPress: () => { h.abajur = !h.abajur; inform(h.abajur ? 'Você acendeu o abajur. Luz amarela e suave.' : 'Você apagou o abajur.'); } },
      ctx.charging()
        ? { label: 'Tirar o celular do carregador', onPress: () => { ctx.unplug(); inform('Você desconectou o celular. Bateria em ' + ctx.battery() + ' por cento.'); } }
        : { label: 'Plugar o celular no carregador', onPress: () => { ctx.plug(); inform('Você plugou o celular no carregador de parede do criado-mudo.'); } },
      { label: 'Recarregar o carregador portátil da mochila na tomada', onPress: () => { ctx.chargePbank(); } },
      ...surfaceActions(ctx, h.surfaces.criado, 'no criado-mudo'),
    ]);
    lightObj(); floorObj();
  }

  if (room === 'social') {
    bathObjs('_s', 'showerS', 'Box com cortina transparente e chuveiro elétrico simples.', 'toalha de rosto verde');
    sinkObj('pia_s', 'Pia e espelho', 'social', 'Pia de bancada de louça branca com gabinete embaixo, saboneteira de vidro e um espelho com moldura de madeira.');
    bathStuff('social');
    lightObj(); floorObj();
  }

  if (room === 'banheiro') {
    bathObjs('', 'shower', 'Box com porta de vidro e chuveiro elétrico com ducha larga.', 'toalha azul');
    sinkObj('pia_b', 'Pia e espelho', 'banheiro', 'Pia de louça branca com um espelho acima, saboneteira e um copo com escova de dentes.');
    bathStuff('banheiro');
    lightObj(); floorObj();
  }

  if (ctx.companyText && ctx.companyText(room)) add('companhia', ctx.companyName(), () => ctx.companyText(room), () => ctx.companyActions(room));
  if (h.safes[room]) {
    const S = h.safes[room];
    const where = room === 'quarto' ? 'embutido no fundo do guarda-roupa, atrás de uma tábua de madeira' : 'de aço, escondido atrás de um quadro na parede do escritório';
    const money = (n) => Math.floor(n).toLocaleString('pt-BR');
    const visor = () => S.entry.split('').join(' ') + (S.entry.length < 4 ? (S.entry.length ? ' ' : '') + Array(4 - S.entry.length).fill('_').join(' ') : '');
    add('cofre', 'Cofre', () => 'Cofre ' + where + '. Tem uma porta de aço grossa, um teclado numérico com dígitos de zero a nove e um visor pequeno. ' + (S.open ? 'Está aberto. Dentro há ' + money(S.cash) + ' em dinheiro' + (S.items.length ? ' e ' + S.items.map(nm).join(', ') : ' e mais nada') + '.' : 'Está trancado. Visor: ' + visor() + '.'), () => {
      const A = [];
      if (!S.open) {
        for (let d = 0; d <= 9; d++) A.push({ label: 'Apertar o dígito ' + d, onPress: () => { if (S.entry.length >= 4) { inform('O visor já tem quatro dígitos. Confirme ou apague.'); return; } S.entry += d; inform('Dígito ' + d + '. Visor: ' + visor() + '.'); } });
        A.push({ label: 'Apagar o último dígito', onPress: () => { S.entry = S.entry.slice(0, -1); inform('Visor: ' + visor() + '.'); } });
        A.push({ label: 'Apertar confirmar', hint: 'Tenta abrir com o código digitado', onPress: () => {
          if (S.entry === S.code) { S.open = true; S.entry = ''; S.fails = 0; inform('Bipe! A luz verde acende e a tranca solta. Você abre a porta do cofre. Dentro há ' + money(S.cash) + ' em dinheiro' + (S.items.length ? ' e ' + S.items.map(nm).join(', ') : ' e mais nada') + '.'); }
          else { S.entry = ''; S.fails++; inform('Bipe longo! Luz vermelha. Código errado.' + (S.fails >= 3 ? ' Dica: o código de fábrica é um, dois, três, quatro, se você nunca o trocou.' : '')); }
        } });
        return A;
      }
      A.push({ label: 'Fechar a porta do cofre e trancar', onPress: () => { S.open = false; S.entry = ''; inform('Você fecha a porta pesada. A tranca estala e o visor apaga.'); } });
      const st = ctx.s;
      [10000, 100000].forEach(n => A.push({ label: 'Guardar ' + money(n) + ' da carteira no cofre', onPress: () => { const v = Math.min(n, Math.floor(st.money)); if (v <= 0) { inform('Você não tem dinheiro na carteira.'); return; } st.money -= v; S.cash += v; inform('Você guarda ' + money(v) + ' no cofre. Cofre: ' + money(S.cash) + '. Carteira: ' + money(st.money) + '.'); } }));
      A.push({ label: 'Guardar todo o dinheiro da carteira no cofre', onPress: () => { const v = Math.floor(st.money); if (v <= 0) { inform('Você não tem dinheiro na carteira.'); return; } st.money -= v; S.cash += v; inform('Você guarda ' + money(v) + ' no cofre. Cofre: ' + money(S.cash) + '. Carteira: 0.'); } });
      [10000, 100000].forEach(n => A.push({ label: 'Retirar ' + money(n) + ' do cofre', onPress: () => { const v = Math.min(n, S.cash); if (v <= 0) { inform('O cofre está sem dinheiro.'); return; } S.cash -= v; st.money += v; inform('Você retira ' + money(v) + '. Cofre: ' + money(S.cash) + '. Carteira: ' + money(st.money) + '.'); } }));
      A.push({ label: 'Retirar todo o dinheiro do cofre', onPress: () => { const v = S.cash; if (v <= 0) { inform('O cofre está sem dinheiro.'); return; } S.cash = 0; st.money += v; inform('Você retira ' + money(v) + '. Cofre vazio de dinheiro. Carteira: ' + money(st.money) + '.'); } });
      if (h.hand && S.items.length < 6) A.push({ label: 'Guardar ' + nm(h.hand) + ' no cofre', onPress: () => { S.items.push(h.hand); const n = nm(h.hand); h.hand = null; inform('Você guarda ' + n + ' no cofre.'); } });
      if (true) S.items.forEach((id, i) => A.push({ label: 'Pegar ' + nm(id) + ' do cofre', onPress: () => { take(h, S.items.splice(i, 1)[0]); inform('Você pega ' + nm(h.hand) + '.'); } }));
      for (let d = 0; d <= 9; d++) A.push({ label: 'Digitar o dígito ' + d + ' para novo código', onPress: () => { if (S.entry.length >= 4) { inform('Já há quatro dígitos. Grave o novo código ou apague.'); return; } S.entry += d; inform('Novo código: ' + visor() + '.'); } });
      A.push({ label: 'Apagar o último dígito do novo código', onPress: () => { S.entry = S.entry.slice(0, -1); inform('Novo código: ' + visor() + '.'); } });
      A.push({ label: 'Gravar o novo código de quatro dígitos', onPress: () => { if (S.entry.length !== 4) { inform('Digite exatamente quatro dígitos.'); return; } S.code = S.entry; S.entry = ''; inform('Novo código gravado: ' + S.code.split('').join(' ') + '. Memorize bem.'); } });
      return A;
    });
  }
  // ===================== DOMÉSTICA (CLT, LC 150/2015) =====================
  if (room === 'sala') {
    const M = h.maid || (h.maid = { hired: false, until: 0, con: null, overtimeUntil: 0 });
    const C = () => M.con;
    const say = (t) => inform('Dona Neide responde: ' + t);
    const now = () => Date.now();
    const money = (v) => 'R$ ' + (Math.round(v * 100) / 100).toFixed(2).replace('.', ',');
    const status = maidStatus(h);
    add('faxineira', 'Dona Neide, a empregada doméstica', () => 'Dona Neide, uma senhora de avental azul e lenço na cabeça. ' + maidDesc(h), () => {
      const A = [{ label: 'Cumprimentar a Dona Neide', onPress: () => say(C() ? 'Bom dia, chefe! A casa está uma beleza, pode deixar comigo.' : 'Bom dia! Se precisar de uma empregada doméstica, estou à disposição, com carteira assinada, direitinho.') }];
      if (!C()) {
        A.push({ label: 'Perguntar quanto ela cobra e quais são os direitos', onPress: () => say('Pela lei, o salário é no mínimo ' + money(MIN_WAGE) + ' por mês, com carteira assinada. Tenho direito a 13º salário, férias de 30 dias com um terço a mais, FGTS, INSS, vale-transporte, folga aos domingos e jornada de 8 horas por dia e 44 por semana. Os impostos o senhor paga numa guia mensal do eSocial.') });
        A.push({ label: 'Assinar a carteira de trabalho e registrar no eSocial, salário mínimo ' + money(MIN_WAGE), hint: 'Contrato oficial com todos os direitos. Os pagamentos são feitos por você todo mês', onPress: () => { M.con = newContract(now()); M.hired = true; M.until = 0; say('Combinado, chefe! Assinou a minha carteira hoje, ' + new Date().toLocaleDateString('pt-BR') + '. Trabalho de segunda a sexta, das 8 às 17 horas, com uma hora de almoço, e aos sábados das 8 às 12. Domingo é folga. O salário é ' + money(MIN_WAGE) + ' por mês, mais o vale-transporte. Já cuido da casa' + ((h.kids || []).length ? ' e das crianças' : '') + '.'); } });
        return A;
      }
      const c = C();
      A.push({ label: 'Perguntar se está tudo certo na casa', onPress: () => say(maidWorking(h, now()).ok ? 'Está tudo em ordem, só fiquei de olho na poeira da sala e nos pratos da cozinha.' : 'Agora estou fora do meu horário, chefe. Mas a casa está bem.') });
      A.push({ label: 'Perguntar como ela está', onPress: () => say(['Estou bem, graças a Deus, só os joelhos que reclamam.', 'Cansada, mas feliz com o trabalho.', 'Tudo bem. Hoje o dia está calmo.'][Math.floor(Math.random() * 3)]) });
      A.push({ label: 'Agradecer o trabalho dela', onPress: () => say('Que bom ouvir isso, chefe! Faço tudo com carinho.') });
      A.push({ label: 'Ouvir a situação do contrato, do salário e dos direitos', onPress: () => inform(maidReport(h, now())) });
      A.push({ label: 'Ver o holerite do mês atual', onPress: () => inform(maidPayslip(h, ym(new Date(now())))) });
      // folha e guias
      const pend = maidPendingMonths(h, now());
      pend.slice(0, 3).forEach(m => {
        const p = payroll(c, m), late = maidSalaryLate(m, now());
        A.push({ label: 'Pagar o salário de ' + monthName(m) + ': líquido ' + money(p.net) + ' mais vale-transporte ' + money(p.vtCost) + (late ? ', ATRASADO' : ''), hint: 'Salário menos INSS e 6 por cento do vale-transporte, até o 5º dia útil do mês seguinte', onPress: () => ctx.spend(Math.round((p.net + p.vtCost) * 100) / 100, () => { c.paid[m] = true; }, 'Você entrega o envelope com o pagamento de ' + monthName(m) + ' e o vale-transporte. Dona Neide confere o holerite e assina o recibo. Agora feche a folha pagando a guia do eSocial.') });
      });
      maidPendingDae(h, now()).slice(0, 3).forEach(m => {
        const p = payroll(c, m), pen = daePenalty(m, now(), p.dae);
        A.push({ label: 'Pagar a guia DAE do eSocial de ' + monthName(m) + ': ' + money(p.dae + pen) + (pen > 0 ? ' com multa e juros' : '') + ' (INSS, FGTS, seguro e fundo da multa)', hint: 'Vence no dia 7 do mês seguinte', onPress: () => ctx.spend(Math.round((p.dae + pen) * 100) / 100, () => { c.dae[m] = true; c.fgts = (c.fgts || 0) + p.fgts; c.fund = (c.fund || 0) + p.fund; }, 'Você paga a guia única do eSocial de ' + monthName(m) + '. Está tudo em dia com o INSS e o FGTS dela.') });
      });
      // 13º
      const yr = new Date(now()).getFullYear(), m13 = new Date(now()).getMonth();
      if (monthsInYear(c, yr, now()) > 0) {
        const full = c.salary * monthsInYear(c, yr, now()) / 12;
        if (c.y13 !== yr) { c.y13 = yr; c.d13a = false; c.d13b = false; c.paid13 = 0; }
        if (!c.d13a) A.push({ label: (m13 <= 10 ? 'Pagar a 1ª parcela do 13º salário (metade, até 30 de novembro): ' : 'Pagar o 13º salário integral (até 20 de dezembro): ') + money(m13 <= 10 ? full / 2 : full - inssOf(full)), onPress: () => { const v = m13 <= 10 ? full / 2 : full - inssOf(full); ctx.spend(Math.round(v * 100) / 100, () => { c.d13a = true; if (m13 > 10) c.d13b = true; c.paid13 = (c.paid13 || 0) + v; }, 'Você paga o 13º salário. Dona Neide agradece muito: esse dinheiro ajuda no fim de ano.'); } });
        else if (!c.d13b) A.push({ label: 'Pagar a 2ª parcela do 13º salário (restante, com desconto do INSS, até 20 de dezembro): ' + money(full / 2 - inssOf(full)), onPress: () => { const v = full / 2 - inssOf(full); ctx.spend(Math.round(v * 100) / 100, () => { c.d13b = true; c.paid13 = (c.paid13 || 0) + v; }, 'Você paga a segunda parcela do 13º. Está tudo acertado neste ano.'); } });
      }
      // férias
      const vacFrom = c.vacStart || c.start;
      if (!(c.vacUntil > now()) && now() - vacFrom >= 365 * 86400000) {
        const v = c.salary * 4 / 3;
        A.push({ label: 'Conceder 30 dias de férias com um terço a mais, ' + money(v), hint: 'Direito depois de 12 meses de trabalho. Pago até 2 dias antes', onPress: () => ctx.spend(Math.round(v * 100) / 100, () => { c.vacStart = now(); c.vacUntil = now() + 30 * 86400000; }, 'Você paga as férias com o terço constitucional. Dona Neide viaja para visitar a família e volta em 30 dias.') });
      }
      // serviços
      const w = maidWorking(h, now());
      const lock = maidBlock(h, now());
      const gate = (fn) => () => { if (lock) { say(lock); return; } if (!w.ok) { say(w.why + ' Se precisar mesmo, combine horas extras comigo.'); return; } fn(); };
      if (!w.ok && !lock && !(c.vacUntil > now()))
        A.push({ label: 'Combinar 2 horas extras com a Dona Neide, ' + money(extraCost(c, w.sunday)), hint: w.sunday ? 'Domingo, folga dela: adicional de 100 por cento' : 'Fora do horário: adicional de 50 por cento', onPress: () => ctx.spend(Math.round(extraCost(c, w.sunday) * 100) / 100, () => { M.overtimeUntil = now() + 2 * 3600000; }, 'Dona Neide aceita ficar mais duas horas e você paga o adicional de hora extra.') });
      A.push({ label: 'Pedir para limpar a casa toda', onPress: gate(() => { h.clean = h.clean || {}; ROOM_KEYS.forEach(k => { h.clean[k] = 3; if (h.floor[k]) h.floor[k] = h.floor[k].filter(id => !(FOODS[id] && FOODS[id].dirty)); }); say('Pode deixar! Varro, passo pano e recolho a sujeira, cômodo por cômodo. Pronto, a casa está brilhando.'); }) });
      A.push({ label: 'Pedir para arrumar todas as camas', onPress: gate(() => { h.bedMade = true; Object.keys(h.beds).forEach(k => { h.beds[k].made = true; }); say('Estico os lençóis, dobro as cobertas e ajeito os travesseiros. Camas arrumadas!'); }) });
      A.push({ label: 'Pedir para lavar e guardar as roupas sujas', onPress: gate(() => { if (h.dirty <= 0) { say('Não há roupa suja no cesto, chefe.'); return; } const n = h.dirty; h.dirty = 0; const novas = []; for (let i = 0; i < n; i++) { const it = washedGarment(ctx.s); if (it) novas.push(it.name); else h.cleanStored++; } say('Lavei, sequei e dobrei ' + n + (n === 1 ? ' peça' : ' peças') + ' e guardei no guarda-roupa' + (novas.length ? ': ' + novas.join(', ') : '') + '.'); }) });
      if (Array.isArray(h.kids) && h.kids.length) {
        A.push({ label: 'Pedir para fazer comida para as crianças e dar a elas agora', hint: 'Ela cozinha a refeição da hora e serve a todas as crianças que estão em casa', onPress: gate(() => { const r = maidFeedNow(h, now()); say(r); }) });
        A.push({ label: 'Pedir para dar banho nas crianças, escovar os dentes e trocar a roupa', onPress: gate(() => { const nms = []; h.kids.forEach((k, i) => { if ((h.kidsOut || []).includes(i) || (h.kidsAt || {})[i] || k.sleep === true) return; k.clean = true; k.wet = false; k.teeth = true; k.wear = 'casual'; nms.push(k.name); }); say(nms.length ? 'Dei banho em ' + nms.join(' e ') + ', escovei os dentes, enxuguei bem e vesti com roupa limpa.' : 'Não há criança acordada em casa agora.'); }) });
        A.push({ label: 'Perguntar o que as crianças comeram hoje', onPress: () => say(kidsMealsTalk(h, now())) });
      }
      A.push({ label: 'Dar um bônus de R$ 50 para ela', onPress: () => ctx.spend(50, () => {}, 'Você entrega o dinheiro extra. Dona Neide se emociona: nossa, que Deus abençoe o senhor! Vou caprichar ainda mais.') });
      const sev = maidSeverance(c, now());
      A.push({ label: 'Dispensar sem justa causa e pagar o acerto: ' + money(sev.total), hint: 'Aviso prévio de ' + sev.avDays + ' dias, férias e 13º proporcionais, saldo de salário', onPress: () => ctx.spend(Math.round(sev.total * 100) / 100, () => { M.con = null; M.hired = false; M.overtimeUntil = 0; }, 'Você paga o acerto: ' + sev.text + ' Dona Neide recebe o termo de rescisão, a liberação do FGTS e o seguro-desemprego. Ela agradece pelo tempo de trabalho.') });
      return A;
    });
  }

  // ===================== FILHOS =====================
  if (Array.isArray(h.kids) && h.kids.length) {
    const SK = { clara: 'pele clara', morena_clara: 'pele morena clara', morena: 'pele morena', negra: 'pele negra' };
    const EY = { castanhos: 'olhos castanhos', pretos: 'olhos pretos', azuis: 'olhos azuis', verdes: 'olhos verdes', mel: 'olhos cor de mel', cinzentos: 'olhos cinzentos' };
    const HL = { curto: 'curto', medio: 'na altura dos ombros', longo: 'longo' };
    const hr = new Date().getHours(), night = hr >= 21 || hr < 6, kslot = Math.floor(Date.now() / 90000);
    const ROAM = ['sala', 'cozinha', 'infantil', 'jantar', 'corredor', 'quarto'];
    const o = (k, a, b) => (k.g === 'f' ? a : b);
    const sleeping = (k) => k.sleep === true || (night && k.sleep !== false);
    const where = (k, i) => ((h.kidsOut || []).includes(i) || (h.kidsAt || {})[i] ? '__fora' : (sleeping(k) || (k.pose && k.poseUntil > Date.now())) ? 'infantil' : (k.stayUntil > Date.now() && k.stayRoom) ? k.stayRoom : ROAM[(kslot * 7 + i * 3 + k.name.length) % ROAM.length]);
    const sorted = h.kids.map((k, i) => ({ k, i })).sort((a, b) => a.k.age - b.k.age || a.i - b.i);
    const bunk = (k) => (sorted[0].k === k ? 'de baixo' : 'de cima');
    const talk = (k) => (k.age <= 4 ? ['Papai, olha meu desenho!', 'Eu quero colo, eu quero colo!', 'Cadê o cachorrinho? Eu vi um cachorrinho!', 'Eu tô com fome, tem bolacha?'] : k.age <= 8 ? ['Hoje na escola eu aprendi uma música nova!', 'Posso brincar mais um pouquinho antes de dormir?', 'Meu amigo disse que sabe contar até mil.', 'Você me ajuda com a lição?'] : ['A professora disse que eu fui muito bem na prova.', 'Posso ir na casa de um amigo no sábado?', 'Estou lendo um livro de aventura, é muito bom.']);
    const playsTxt = (k) => (k.age <= 5 ? [['Brincar de carrinhos no tapete', 'Vocês empurram os carrinhos pelo tapete fazendo vrum vrum, e ' + k.name + ' ri alto.'], ['Brincar de esconde-esconde', k.name + ' tapa os olhos e conta até dez, depois corre feliz para procurar você.'], ['Fazer cócegas', k.name + ' cai na gargalhada e pede mais.']] : [['Jogar bola', 'Vocês chutam a bola de um lado para o outro. ' + k.name + ' comemora cada gol.'], ['Jogar um jogo de tabuleiro', 'Vocês jogam dados e movem peões pelo tabuleiro. ' + k.name + ' joga muito bem.'], ['Desenhar juntos', 'Vocês desenham uma casa, um sol e a família de mãos dadas.'], ['Ajudar na lição de casa', 'Você explica as contas e ' + k.name + ' resolve todas sozinh' + o(k, 'a', 'o') + ' no fim.']]);
    h.kids.forEach((k, i) => {
      if (where(k, i) !== room) return;
      const nome = k.name, ele = o(k, 'ela', 'ele'), look = nome + ', ' + k.age + ' anos, ' + o(k, 'menina', 'menino') + ', ' + (SK[k.skin] || 'pele morena') + ', cabelo ' + k.hair + ' ' + (HL[k.hairLen] || 'curto') + ', ' + (EY[k.eyes] || 'olhos castanhos') + '.' + mealsTxt(k, Date.now());
      add('filho_' + i, nome + ', ' + (k.age < 7 ? o(k, 'sua filhinha', 'seu filhinho') : o(k, 'sua filha', 'seu filho')), () => look + ' ' + (sleeping(k) ? (o(k, 'Ela', 'Ele')) + ' dorme na cama ' + bunk(k) + ' do beliche' + (k.covered ? ', coberto' + o(k, 'a', 'o') + ' até o queixo.' : ', sem coberta.') : (k.pose && k.poseUntil > Date.now() ? 'Está ' + (k.pose === 'sentado' ? o(k, 'sentada', 'sentado') : o(k, 'deitada', 'deitado')) + ' na cama ' + bunk(k) + ' do beliche, acordad' + o(k, 'a', 'o') + '.' : 'Está acordad' + o(k, 'a', 'o') + ' e animad' + o(k, 'a', 'o') + '.')) + ' Veste: ' + kidWearName(k) + '. ' + (k.clean === false ? 'Está suj' + o(k, 'a', 'o') + ' e precisa de banho. ' : 'Está limpinh' + o(k, 'a', 'o') + '. ') + (k.teeth ? 'Os dentes estão escovados.' : 'Ainda não escovou os dentes.'), () => {
        const A = [];
        if (sleeping(k)) {
          A.push({ label: k.covered ? 'Tirar a coberta de ' + nome : 'Cobrir ' + nome + ' com a coberta', onPress: () => { k.covered = !k.covered; inform(k.covered ? 'Você puxa a coberta até o queixo de ' + nome + ' e ajeita o travesseiro.' : 'Você afasta a coberta de ' + nome + '.'); } });
          A.push({ label: 'Dar um beijo de boa noite em ' + nome, onPress: () => inform('Você dá um beijo na testa de ' + nome + ', que sorri de olhos fechados e murmura: boa noite.') });
          A.push({ label: 'Acordar ' + nome + ' com carinho', onPress: () => { k.sleep = false; k.covered = false; k.stayRoom = room; k.stayUntil = Date.now() + 300000; inform('Você faz um carinho no cabelo de ' + nome + ' e fala baixinho. ' + o(k, 'Ela', 'Ele') + ' abre os olhos, boceja e se levanta.'); } });
          return A;
        }
        A.push({ label: 'Conversar com ' + nome, onPress: () => inform(nome + ' diz: ' + talk(k)[Math.floor(Math.random() * talk(k).length)]) });
        A.push({ label: 'Dar um abraço em ' + nome, onPress: () => { ctx.heal(2); inform('Você abraça ' + nome + ' forte. ' + o(k, 'Ela', 'Ele') + ' retribui e diz que te ama.'); } });
        playsTxt(k).forEach(([lab, txt]) => A.push({ label: lab + ' com ' + nome, onPress: () => { ctx.heal(3); k.stayRoom = room; k.stayUntil = Date.now() + 300000; inform(txt); } }));
        holding(h).forEach(id => { const f = FOODS[id]; if (f && (f.eat || f.drink)) A.push({ label: 'Dar ' + nm(id) + ' para ' + nome + (f.drink ? ' beber' : ' comer'), onPress: () => { useUp(h, id); if (f.leaves) take(h, f.leaves); markFed(k, Date.now()); inform(nome + ' ' + (f.drink ? 'bebe tudo' : 'come com vontade') + ' e diz: obrigad' + o(k, 'a', 'o') + '! Estava com fome.'); } }); });
        if (room === 'infantil') A.push({ label: 'Colocar ' + nome + ' para dormir na cama ' + bunk(k) + ' do beliche', onPress: () => { k.sleep = true; k.covered = false; k.pose = null; inform((k.teeth ? '' : 'Os dentes de ' + nome + ' ainda não foram escovados, mas ') + (k.teeth ? '' : 'por hoje está tarde. ') + 'Você ajuda ' + nome + ' a subir no beliche, na cama ' + bunk(k) + ', e deita ' + o(k, 'ela', 'ele') + ' com o travesseiro. ' + nome + ' fecha os olhos.'); } });
        else A.push({ label: 'Levar ' + nome + ' para o quarto das crianças dormir', hint: 'Só dorme no quarto das crianças, no beliche', onPress: () => { k.stayRoom = 'infantil'; k.stayUntil = Date.now() + 300000; inform('Você leva ' + nome + ' pela mão até o quarto das crianças. Lá você pode colocar para dormir no beliche.'); } });
        const dressed = ctx.outfitList().some(x => x.slot === 'top') && ctx.outfitList().some(x => x.slot === 'bottom');
        A.push({ label: 'Sair para a rua andando com ' + nome, hint: 'A criança aparece no mapa, caminhando atrás de você. Pelo menu você leva as crianças de volta', onPress: () => { if (!dressed) { inform('Vista pelo menos blusa e calça antes de sair com ' + nome + '.'); return; } ctx.walkKids([i]); } });
        if (h.kids.length > 1) A.push({ label: 'Sair para a rua andando com todos os filhos', onPress: () => { if (!dressed) { inform('Vista pelo menos blusa e calça antes de sair com as crianças.'); return; } ctx.walkKids(h.kids.map((x, j) => j)); } });
        [['Levar ' + nome + ' para passear no parque', 0, 'Vocês caminham de mãos dadas até o parque. ' + nome + ' corre no gramado, anda no balanço e ri sem parar. Vocês voltam para casa cansados e felizes.'], ['Levar ' + nome + ' para tomar sorvete, R$ 15', 15, 'Vocês vão à sorveteria. ' + nome + ' escolhe sorvete de morango e se lambuza todo. Depois voltam para casa de mãos dadas.'], ['Levar ' + nome + ' para a escola', 0, 'Você leva ' + nome + ' até o portão da escola, dá um beijo e vê ' + ele + ' entrar com a mochila nas costas, acenando. Mais tarde, você busca ' + ele + ' de volta.']].forEach(([lab, cost, txt]) => A.push({ label: lab, hint: 'Você sai de casa e volta com a criança', onPress: () => { if (!dressed) { inform('Vista pelo menos blusa e calça antes de sair com ' + nome + '.'); return; } if (cost) ctx.spend(cost, () => { ctx.heal(5); }, txt); else { ctx.heal(5); inform(txt); } } }));
        // cama: sentar, deitar, levantar (só no quarto das crianças)
        const onB = k.pose && k.poseUntil > Date.now();
        if (room === 'infantil') {
          if (onB && k.pose === 'deitado') A.push({ label: 'Sentar ' + nome + ' na cama ' + bunk(k), onPress: () => { k.pose = 'sentado'; k.poseUntil = Date.now() + 600000; inform('Você ajuda ' + nome + ' a se sentar na cama ' + bunk(k) + ' do beliche, com as perninhas penduradas. ' + o(k, 'Ela', 'Ele') + ' balança os pés.'); } });
          if (!onB || k.pose === 'sentado') A.push({ label: (onB ? 'Deitar ' : 'Deitar ') + nome + ' na cama ' + bunk(k) + ' (acordad' + o(k, 'a', 'o') + ')', onPress: () => { k.pose = 'deitado'; k.poseUntil = Date.now() + 600000; k.stayRoom = 'infantil'; k.stayUntil = Date.now() + 600000; inform('Você deita ' + nome + ' na cama ' + bunk(k) + ' do beliche, acordad' + o(k, 'a', 'o') + ', com a cabeça no travesseiro. ' + o(k, 'Ela', 'Ele') + ' olha as estrelas coladas no teto.'); } });
          if (!onB) A.push({ label: 'Sentar ' + nome + ' na cama ' + bunk(k), onPress: () => { k.pose = 'sentado'; k.poseUntil = Date.now() + 600000; k.stayRoom = 'infantil'; k.stayUntil = Date.now() + 600000; inform('Você ajuda ' + nome + ' a subir e se sentar na cama ' + bunk(k) + ' do beliche. ' + o(k, 'Ela', 'Ele') + ' se ajeita e sorri.'); } });
          if (onB) A.push({ label: 'Levantar ' + nome + ' da cama', onPress: () => { k.pose = null; inform('Você dá a mão para ' + nome + ' e ' + o(k, 'ela', 'ele') + ' desce da cama pela escadinha.'); } });
        }
        // higiene e roupa
        if (room === 'banheiro' || room === 'social') {
          const wearOff = k.wear === null;
          if (!wearOff) A.push({ label: 'Tirar a roupa de ' + nome + ' para o banho', onPress: () => { k.wear = null; inform('Você ajuda ' + nome + ' a tirar a roupa e dobra tudo num canto.'); } });
          A.push({ label: 'Dar banho em ' + nome, hint: 'Primeiro tire a roupa da criança', onPress: () => { if (!wearOff) { inform('Tire a roupa de ' + nome + ' antes do banho.'); return; } k.clean = true; k.wet = true; inform('Você liga o chuveiro, testa a temperatura, e dá banho em ' + nome + ' com sabonete e shampoo infantil, sem arder os olhos. ' + o(k, 'Ela', 'Ele') + ' brinca com a espuma. Você enxágua tudo e desliga o chuveiro. Falta enxugar com a toalha.'); } });
          A.push({ label: 'Enxugar ' + nome + ' com a toalha', onPress: () => { if (!k.wet) { inform(nome + ' já está seco' + o(k, 'a', '') + '.'); return; } k.wet = false; inform('Você envolve ' + nome + ' numa toalha macia e enxuga bem, do cabelo aos pezinhos.'); } });
          A.push({ label: 'Escovar os dentes de ' + nome, hint: 'Põe pasta infantil na escova e escova', onPress: () => { k.teeth = true; inform('Você põe um pouquinho de pasta infantil na escova, e ' + nome + ' abre a boca. Você escova os dentes de cima, os de baixo e a língua. ' + nome + ' cospe, enxágua e mostra um sorrisão de dentes limpinhos.'); } });
        } else {
          A.push({ label: 'Levar ' + nome + ' ao banheiro para o banho ou escovar os dentes', hint: 'Lá você tira a roupa, dá banho, enxuga e escova os dentes', onPress: () => { k.stayRoom = 'banheiro'; k.stayUntil = Date.now() + 600000; k.pose = null; inform('Você leva ' + nome + ' pela mão até o banheiro. Lá você pode dar banho, enxugar e escovar os dentes.'); } });
        }
        KID_WEAR.forEach(([id]) => {
          const cur = (k.wear || 'casual') === id && k.wear !== null; if (cur) return;
          const tmp = Object.assign({}, k, { wear: id });
          A.push({ label: 'Vestir ' + nome + ' com ' + kidWearName(tmp), hint: 'Pega a roupa na cômoda do quarto das crianças', onPress: () => { if (k.wet) { inform('Enxugue ' + nome + ' antes de vestir a roupa.'); return; } k.wear = id; inform('Você pega a roupa na cômoda e ajuda ' + nome + ' a se vestir: ' + kidWearName(k) + '. ' + o(k, 'Ela', 'Ele') + ' se olha ' + o(k, 'toda orgulhosa', 'todo orgulhoso') + '.'); } });
        });
        A.forEach(a => {
          const go = /^(Sair para a rua andando com|Levar .* para (passear|tomar sorvete|a escola))/.test(a.label);
          const mv = /^(Levar .* para|Sair|Brincar|Jogar|Desenhar|Ajudar|Fazer)/.test(a.label);
          const f = a.onPress;
          a.onPress = () => {
            if (go && (k.wear === null || k.wear === 'pijama')) { inform(nome + ' ' + (k.wear === null ? 'está sem roupa' : 'está de pijama') + '. Vista ' + o(k, 'ela', 'ele') + ' antes de sair.'); return; }
            if (mv && !/ao banheiro/.test(a.label)) k.pose = null;
            if (/^(Brincar|Jogar|Desenhar|Fazer|Ajudar)/.test(a.label)) k.clean = false;
            f();
          };
        });
        return A;
      });
    });
  }
  return O;
}

// Estado de cada filho na cama: 'dormindo' | 'deitado' | 'sentado' | null
function kidBedState(k) {
  const hr = new Date().getHours(), night = hr >= 21 || hr < 6;
  if (k.sleep === true || (night && k.sleep !== false)) return 'dormindo';
  if (k.pose && k.poseUntil > Date.now()) return k.pose;
  return null;
}
export function kidsBedList(h) {
  try {
    if (!Array.isArray(h.kids) || !h.kids.length) return [];
    const sorted = h.kids.map((k, i) => ({ k, i })).sort((a, b) => a.k.age - b.k.age || a.i - b.i);
    const out = [];
    sorted.forEach(({ k, i }, idx) => {
      if ((h.kidsOut || []).includes(i) || (h.kidsAt || {})[i]) return;
      const st = kidBedState(k); if (!st) return;
      out.push({ name: k.name, st, top: idx !== 0, covered: !!k.covered, f: k.g === 'f' });
    });
    return out;
  } catch (e) { return []; }
}
function kidsBedText(h) {
  try {
    if (!Array.isArray(h.kids) || !h.kids.length) return '';
    const sorted = h.kids.map((k, i) => ({ k, i })).sort((a, b) => a.k.age - b.k.age || a.i - b.i);
    const out = [];
    sorted.forEach(({ k, i }, idx) => {
      if ((h.kidsOut || []).includes(i) || (h.kidsAt || {})[i]) return;
      const st = kidBedState(k); if (!st) return;
      const f = k.g === 'f', cama = idx === 0 ? 'de baixo' : 'de cima';
      out.push(k.name + ' está ' + (st === 'dormindo' ? (f ? 'dormindo' : 'dormindo') + ' na cama ' + cama + (k.covered ? ', coberta até o queixo' : ', sem coberta').replace('coberta', f ? 'coberta' : 'coberto') : (st === 'sentado' ? (f ? 'sentada' : 'sentado') : (f ? 'deitada' : 'deitado')) + ' na cama ' + cama + ', acordad' + (f ? 'a' : 'o')) + '.');
    });
    return out.length ? ' ' + out.join(' ') : '';
  } catch (e) { return ''; }
}
export const KID_WEAR = [
  ['pijama', 'pijama de estrelinhas'], ['casual', 'camiseta, short e tênis'], ['passeio', null], ['escola', 'uniforme da escola e mochila'], ['frio', 'moletom, calça e botinha'], ['heroi', 'fantasia de super-herói'],
];

// Quem está no cômodo quando você entra: as crianças e a empregada, com aparência e o que estão fazendo.
export function presenceText(h, room) {
  try {
    const SK = { clara: 'pele clara', morena_clara: 'pele morena clara', morena: 'pele morena', negra: 'pele negra' };
    const EY = { castanhos: 'olhos castanhos', pretos: 'olhos pretos', azuis: 'olhos azuis', verdes: 'olhos verdes', mel: 'olhos cor de mel', cinzentos: 'olhos cinzentos' };
    const HL = { curto: 'curto', medio: 'na altura dos ombros', longo: 'longo' };
    const out = [];
    const now = Date.now();
    const M = h.maid && h.maid.con;
    if (room === 'sala' && (!M || maidWorking(h, now).ok)) out.push('Dona Neide, a empregada doméstica, uma senhora de pele morena, cabelo preto com fios grisalhos preso num coque, avental azul, ' + (M ? 'está trabalhando aqui, ajeitando a sala.' : 'espera de pé perto do sofá, procurando emprego.'));
    (h.kids || []).forEach((k, i) => {
      if (kidRoomNow(h, k, i) !== room) return;
      const f = k.g === 'f', st = kidBedState(k);
      const what = st === 'dormindo' ? (f ? 'está dormindo' : 'está dormindo') : st === 'deitado' ? (f ? 'está deitada' : 'está deitado') + ' na cama' : st === 'sentado' ? (f ? 'está sentada' : 'está sentado') + ' na cama' : 'está brincando por aqui';
      out.push(k.name + ', ' + k.age + ' anos, ' + (f ? 'menina' : 'menino') + ', ' + (SK[k.skin] || 'pele morena') + ', cabelo ' + k.hair + ' ' + (HL[k.hairLen] || 'curto') + ', ' + (EY[k.eyes] || 'olhos castanhos') + ', vestindo ' + kidWearName(k) + ', ' + what + '.');
    });
    return out.length ? ' Aqui está: ' + out.join(' ') : '';
  } catch (e) { return ''; }
}
export function kidWearName(k) {
  if (k.wear === null) return 'sem roupa';
  const w = KID_WEAR.find(x => x[0] === (k.wear || 'casual')) || KID_WEAR[1];
  return w[1] || (k.g === 'f' ? 'vestidinho florido e sandália' : 'camisa polo, bermuda e tênis');
}

// Cômodo em que um filho está agora (mesma regra usada dentro de houseObjects), para salvar onde cada um ficou.
export function kidRoomNow(h, k, i) {
  try {
    if ((h.kidsOut || []).includes(i) || (h.kidsAt || {})[i]) return null;
    const hr = new Date().getHours(), night = hr >= 21 || hr < 6, kslot = Math.floor(Date.now() / 90000);
    const ROAM = ['sala', 'cozinha', 'infantil', 'jantar', 'corredor', 'quarto'];
    const sleeping = k.sleep === true || (night && k.sleep !== false);
    return (sleeping || (k.pose && k.poseUntil > Date.now())) ? 'infantil' : (k.stayUntil > Date.now() && k.stayRoom) ? k.stayRoom : ROAM[(kslot * 7 + i * 3 + String(k.name || '').length) % ROAM.length];
  } catch (e) { return null; }
}
