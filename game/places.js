// Interações dos lugares novos: restaurante (garçom, cardápio, conta), padaria, escola, hospital e casas de moradores.
import { extraObjects, PX_TYPES } from './placesx';
import { AudioEngine } from './audio';
import { FOODS, giveItem, removeItem, holdingIds, itemName, eatWays } from './home';

const F = (name, extra) => Object.assign({ name }, extra || {});
Object.assign(FOODS, {
  rest_executivo: F('prato executivo de arroz, feijão, bife e salada', { eat: 50, leaves: 'prato_sujo', ways: ['garfo', 'colher'] }),
  rest_massa: F('prato de espaguete à bolonhesa', { eat: 45, leaves: 'prato_sujo', ways: ['garfo', 'colher'] }),
  rest_peixe: F('filé de peixe grelhado com legumes', { eat: 42, leaves: 'prato_sujo', ways: ['garfo'] }),
  rest_pizza: F('pizza margherita individual', { eat: 40, leaves: 'prato_sujo', ways: ['mao', 'garfo'] }),
  rest_hamb: F('hambúrguer artesanal com batata frita', { eat: 45, leaves: 'prato_sujo', ways: ['mao', 'garfo'] }),
  rest_salada: F('salada Caesar com frango', { eat: 25, leaves: 'prato_sujo', ways: ['garfo'] }),
  rest_pudim: F('pudim de leite com calda', { eat: 15, leaves: 'prato_sujo', ways: ['colher', 'garfo'] }),
  rest_infantil: F('prato infantil de arroz, feijão, frango e batata', { eat: 30, leaves: 'prato_sujo', ways: ['garfo', 'colher'] }),
  rest_agua: F('copo de água mineral', { drink: 5, leaves: 'copo_sujo' }),
  rest_suco: F('copo de suco de laranja', { drink: 10, leaves: 'copo_sujo' }),
  rest_refri: F('copo de refrigerante com gelo', { drink: 6, leaves: 'copo_sujo' }),
  rest_cafe: F('xícara de café', { drink: 4, leaves: 'copo_sujo' }),
  pao_frances: F('pão francês quentinho', { eat: 12, ways: ['mao'] }),
  pao_queijo: F('pão de queijo', { eat: 10, ways: ['mao'] }),
  coxinha: F('coxinha de frango', { eat: 18, ways: ['mao'] }),
  sonho: F('sonho de creme', { eat: 14, ways: ['mao'] }),
  bolo_cenoura: F('fatia de bolo de cenoura com chocolate', { eat: 16, ways: ['mao', 'garfo', 'colher'] }),
  cafe_leite_p: F('copo de café com leite', { drink: 8, leaves: 'copo_sujo' }),
  suco_caixinha: F('caixinha de suco de uva com canudo', { drink: 8 }),
  agua_garrafa: F('garrafinha de água mineral', { drink: 5 }),
  merenda: F('prato de merenda escolar de arroz, feijão e frango', { eat: 38, leaves: 'prato_sujo', ways: ['garfo', 'colher'] }),
  livro_didatico: F('livro didático'),
  livro_escola: F('livro de histórias ilustrado'),
  remedio_caixa: F('caixinha de analgésico pedida pela enfermaria'),
});

const money = (n) => 'R$ ' + n;
const hour = () => new Date().getHours();
const saudacao = () => (hour() < 12 ? 'Bom dia' : hour() < 18 ? 'Boa tarde' : 'Boa noite');
const hands = (h) => holdingIds(h);
const free = (h) => hands(h).length < 2;
const BOTH = 'Suas duas mãos estão ocupadas. Apoie algo na mesa ou no chão antes.';
export const PAY_METHODS = [['dinheiro', 'em dinheiro'], ['debito', 'no cartão de débito'], ['credito', 'no cartão de crédito'], ['pix', 'por Pix']];

export const RESTAURANT_MENU = [
  ['rest_executivo', 38], ['rest_massa', 42], ['rest_peixe', 55], ['rest_pizza', 45], ['rest_hamb', 40], ['rest_salada', 33], ['rest_pudim', 14],
  ['rest_agua', 6], ['rest_suco', 12], ['rest_refri', 9], ['rest_cafe', 7],
];
const priceOf = (id) => { const m = RESTAURANT_MENU.find(x => x[0] === id); return m ? m[1] : 0; };

function rsOf(h) {
  if (!h.rs) h.rs = { seat: null, tables: {} };
  return h.rs;
}
function tableOf(h, key) {
  const rs = rsOf(h);
  if (!rs.tables[key]) rs.tables[key] = { items: [], ordered: [], waiter: false, billed: false, pending: [] };
  return rs.tables[key];
}
// pedidos que já passaram do tempo viram pratos servidos na mesa
function serveReady(h, key) {
  const t = tableOf(h, key), now = Date.now(); const served = [];
  t.pending = t.pending.filter(p => { if (now >= p.at) { t.items.push(p.id); served.push(p.id); return false; } return true; });
  return served;
}
export function unpaidTotal(h) {
  if (!h || !h.rs) return 0;
  let n = 0; Object.keys(h.rs.tables).forEach(k => { const t = h.rs.tables[k]; n += t.ordered.reduce((a, o) => a + o.price, 0); });
  return n;
}
export function leaveBlock(sh, h) {
  if (sh.type === 'restaurant' && unpaidTotal(h) > 0) return 'O garçom se aproxima, educado: a conta de ' + money(Math.ceil(unpaidTotal(h) * 1.1)) + ' ainda não foi paga. Sente-se, peça a conta ao garçom e pague antes de sair.';
  return '';
}
export function leaveReset(h) {
  if (h && h.rs) h.rs.seat = null;
  if (h && h.seatP) h.seatP = null;
}

function makeAdder(O, gate) { return (key, name, desc, actions) => O.push({ key, name, desc, actions: () => gate(actions()) }); }

export function placeObjects(type, room, ctx) {
  const { h, inform } = ctx;
  const O = [];
  const gate = (A) => A.map(a => (/^Pegar /.test(a.label) ? Object.assign({}, a, { onPress: () => { if (!free(h)) { inform(BOTH + ' Agora: ' + hands(h).map(itemName).join(' e ') + '.'); return; } a.onPress(); } }) : a));
  const add = makeAdder(O, gate);
  h.tbl = h.tbl || {};
  h.seatP = h.seatP || null; // onde você está sentado (mesa, carteira, cadeira)
  const spend = (cost, ok, msg) => ctx.spend(cost, ok, msg);
  const payChoices = (cost, ok, msg) => PAY_METHODS.map(([m, t]) => ({ label: 'Pagar ' + money(cost) + ' ' + t, onPress: () => ctx.payWith(m, cost, ok, msg) }));

  // Mesa genérica: sentar, levantar, apoiar, pegar, comer e beber direto da mesa
  const surf = (k) => (h.tbl[k] = h.tbl[k] || []);
  const eatActs = (list, A, where) => {
    Array.from(new Set(list)).forEach(id => {
      const f = FOODS[id]; if (!f) return;
      const name = f.name;
      if (f.drink) A.push({ label: 'Beber ' + name + ' ' + where, hint: 'Recupera ' + f.drink + ' de vida', onPress: () => { const i = list.indexOf(id); list.splice(i, 1); ctx.heal(f.drink); if (f.leaves) list.push(f.leaves); inform('Você bebe ' + name + ' devagar. ' + (f.leaves ? 'O copo vazio fica na mesa.' : '')); } });
      else if (f.eat) {
        const ways = eatWays(id);
        const w = ways.length ? ways : ['mao'];
        w.forEach(way => {
          const need = way === 'garfo' ? 'garfo' : way === 'colher' ? 'colher' : null;
          const txt = way === 'mao' ? 'com as mãos' : way === 'garfo' ? 'com o garfo' : 'com a colher';
          A.push({ label: 'Comer ' + name + ' ' + where + ' ' + txt, hint: need ? 'Precisa estar com ' + (need === 'garfo' ? 'um garfo' : 'uma colher') + ' na mão' : 'Recupera ' + f.eat + ' de vida', onPress: () => {
            if (need && !hands(h).includes(need)) { inform('Pegue ' + (need === 'garfo' ? 'um garfo' : 'uma colher') + ' primeiro. Você está sem talher na mão.'); return; }
            const i = list.indexOf(id); list.splice(i, 1); ctx.heal(f.eat); if (f.leaves) list.push(f.leaves);
            inform('Você come ' + name + ' ' + txt + '. Delicioso! ' + (f.leaves ? 'O prato sujo fica na mesa.' : ''));
          } });
        });
      }
    });
  };
  const putHeld = (list, A, where) => hands(h).forEach(id => A.push({ label: 'Apoiar ' + itemName(id) + ' ' + where, onPress: () => { removeItem(h, id); list.push(id); inform('Você apoia ' + itemName(id) + ' ' + where + '.'); } }));
  const takeFrom = (list, A, where) => list.forEach((id, i) => { if (FOODS[id] && FOODS[id].dirty) A.push({ label: 'Pegar ' + itemName(id) + ' ' + where + ' para levar à pia', onPress: () => { list.splice(i, 1); giveItem(h, id); inform('Você pega ' + itemName(id) + '.'); } }); else A.push({ label: 'Pegar ' + itemName(id) + ' ' + where, onPress: () => { list.splice(i, 1); giveItem(h, id); inform('Você pega ' + itemName(id) + '. ' + ctx.handText()); } }); });
  const tableObj = (key, name, desc, where, opts) => add(key, name, () => desc + ' ' + (surf(key).length ? 'Em cima: ' + surf(key).map(itemName).join(', ') + '.' : 'Não há nada em cima.') + (h.seatP === key ? ' Você está sentado aqui.' : ''), () => {
    const A = [];
    if (h.seatP !== key) A.push({ label: 'Sentar ' + (opts && opts.seat ? opts.seat : 'na cadeira desta mesa'), onPress: () => { h.seatP = key; inform('Você puxa a cadeira, senta e ajeita o corpo junto da mesa.'); } });
    else A.push({ label: 'Levantar da cadeira', onPress: () => { h.seatP = null; inform('Você empurra a cadeira para trás e se levanta.'); } });
    if (opts && opts.cutlery) ['garfo', 'faca', 'colher'].forEach(c => A.push({ label: 'Pegar ' + c + ' da mesa', onPress: () => { giveItem(h, c); inform('Você pega ' + c + ' do conjunto de talheres da mesa.'); } }));
    hands(h).filter(id => ['garfo', 'faca', 'colher'].includes(id)).forEach(id => A.push({ label: 'Devolver ' + itemName(id) + ' à mesa', onPress: () => { removeItem(h, id); inform('Você coloca ' + itemName(id) + ' de volta ao lado do prato.'); } }));
    putHeld(surf(key), A, where); takeFrom(surf(key), A, where); eatActs(surf(key), A, where);
    if (opts && opts.extra) opts.extra(A);
    return A;
  });

  // ===================== RESTAURANTE =====================
  if (type === 'restaurant') {
    const rs = rsOf(h);
    if (room === 'entrada') {
      add('anfitria', 'Anfitriã', () => 'Uma moça de camisa branca e avental preto, atrás do balcão de madeira, com um tablet de reservas.', () => [
        { label: 'Cumprimentar a anfitriã', onPress: () => inform('A anfitriã sorri: ' + saudacao() + ', seja bem-vindo! Fique à vontade, pode escolher qualquer mesa livre no salão. O garçom virá atender.') },
        { label: 'Perguntar se há mesa livre', onPress: () => inform('Ela confere o tablet: temos quatro mesas e todas estão livres. Pode ir ao salão e escolher.') },
        { label: 'Perguntar onde pode pagar', onPress: () => inform('Aqui se paga na própria mesa: peça a conta ao garçom e escolha a forma de pagamento. Aceitamos dinheiro, débito, crédito e Pix.') },
      ]);
      add('cardapio_parede', 'Cardápio na parede', () => 'Um cardápio emoldurado na parede, com letras bonitas, pratos e bebidas com preços.', () => [{ label: 'Ler o cardápio na parede', onPress: () => inform('Pratos: ' + RESTAURANT_MENU.filter(m => !FOODS[m[0]].drink).map(m => itemName(m[0]) + ', ' + money(m[1])).join('; ') + '. Bebidas: ' + RESTAURANT_MENU.filter(m => FOODS[m[0]].drink).map(m => itemName(m[0]) + ', ' + money(m[1])).join('; ') + '.') }]);
    }
    if (room === 'salao') {
      [['mesa_1', 'Mesa 1, junto da janela'], ['mesa_2', 'Mesa 2, no centro'], ['mesa_3', 'Mesa 3, perto do arco'], ['mesa_4', 'Mesa 4, no canto']].forEach(([key, name]) => {
        const T = () => tableOf(h, key);
        add(key, name, () => {
          serveReady(h, key);
          const t = T();
          return name + ': mesa redonda com toalha branca, duas cadeiras, vasinho de flor, cestinho de pão e porta-guardanapos. ' + (rs.seat === key ? 'Você está sentado a esta mesa. ' : 'Está livre. ') + (t.waiter ? 'O cardápio está sobre a mesa. ' : '') + (t.pending.length ? 'O pedido está sendo preparado na cozinha. ' : '') + (t.items.length ? 'Na mesa há: ' + t.items.map(itemName).join(', ') + '. ' : '') + (t.ordered.length ? 'Consumo até agora: ' + money(t.ordered.reduce((a, o) => a + o.price, 0)) + '.' : '');
        }, () => {
          serveReady(h, key);
          const A = [], t = T(), here = rs.seat === key;
          if (!here) { A.push({ label: 'Sentar na cadeira desta mesa', hint: 'Você pode sentar e chamar o garçom', onPress: () => { rs.seat = key; inform('Você puxa a cadeira, senta e ajeita o guardanapo no colo. A mesa está arrumada.'); } }); return A; }
          A.push({ label: 'Levantar da cadeira', onPress: () => { rs.seat = null; inform('Você empurra a cadeira para trás e se levanta.'); } });
          A.push({ label: 'Chamar o garçom', onPress: () => { t.waiter = true; inform('Você levanta a mão e chama. Rafael, o garçom, vem sorrindo: ' + saudacao() + ', seja bem-vindo! Aqui está o cardápio. Quando decidir, é só me chamar.' + ' Ele deixa o cardápio sobre a mesa.'); } });
          if (t.waiter) {
            A.push({ label: 'Ler o cardápio', onPress: () => inform('Cardápio. Pratos: ' + RESTAURANT_MENU.filter(m => !FOODS[m[0]].drink).map(m => itemName(m[0]) + ', ' + money(m[1])).join('; ') + '. Bebidas: ' + RESTAURANT_MENU.filter(m => FOODS[m[0]].drink).map(m => itemName(m[0]) + ', ' + money(m[1])).join('; ') + '. Serviço de dez por cento na conta.') });
            A.push({ label: 'Perguntar ao garçom o prato do dia', onPress: () => inform('O garçom sugere: o filé de peixe grelhado, fresquinho de hoje, ou o prato executivo, que é o mais pedido.') });
            RESTAURANT_MENU.forEach(([id, price]) => A.push({ label: 'Pedir ao garçom: ' + itemName(id) + ', ' + money(price), onPress: () => { t.ordered.push({ id, price }); t.pending.push({ id, at: Date.now() + (FOODS[id].drink ? 3000 : 7000) }); inform('O garçom anota no bloquinho: ' + itemName(id) + '. Mais alguma coisa? Já está indo para a cozinha.'); } }));
            A.push({ label: 'Perguntar ao garçom pelo pedido', onPress: () => { serveReady(h, key); inform(t.pending.length ? 'O garçom diz: está quase pronto, só mais um minutinho.' : t.items.length ? 'O garçom diz: seu pedido já está na mesa. Bom apetite!' : 'Você ainda não pediu nada.'); } });
            if (t.ordered.length) A.push({ label: 'Pedir a conta ao garçom', onPress: () => { t.billed = true; const sub = t.ordered.reduce((a, o) => a + o.price, 0), tot = Math.ceil(sub * 1.1); inform('O garçom traz a conta numa pastinha de couro. Consumo ' + money(sub) + ', mais dez por cento de serviço, total ' + money(tot) + '. Escolha a forma de pagamento.'); } });
            if (t.billed && t.ordered.length) {
              const tot = Math.ceil(t.ordered.reduce((a, o) => a + o.price, 0) * 1.1);
              payChoices(tot, () => { t.ordered = []; t.billed = false; t.waiter = false; }, 'O garçom agradece, recolhe a pastinha e diz: volte sempre!').forEach(a => A.push(a));
            }
          }
          ['garfo', 'faca', 'colher'].forEach(c => A.push({ label: 'Pegar ' + c + ' da mesa', onPress: () => { giveItem(h, c); inform('Você pega ' + c + ' do conjunto de talheres ao lado do prato.'); } }));
          hands(h).filter(id => ['garfo', 'faca', 'colher'].includes(id)).forEach(id => A.push({ label: 'Devolver ' + itemName(id) + ' à mesa', onPress: () => { removeItem(h, id); inform('Você coloca ' + itemName(id) + ' de volta ao lado do prato.'); } }));
          A.push({ label: 'Pegar um pão do cestinho', onPress: () => { giveItem(h, 'pao_frances'); inform('Você pega um pãozinho quentinho do cestinho.'); } });
          eatActs(t.items, A, 'da mesa');
          t.items.forEach((id, i) => A.push({ label: 'Pegar ' + itemName(id) + ' da mesa', onPress: () => { t.items.splice(i, 1); giveItem(h, id); inform('Você pega ' + itemName(id) + ' da mesa.'); } }));
          hands(h).filter(id => !['garfo', 'faca', 'colher'].includes(id)).forEach(id => A.push({ label: 'Apoiar ' + itemName(id) + ' na mesa', onPress: () => { removeItem(h, id); t.items.push(id); inform('Você apoia ' + itemName(id) + ' na mesa.'); } }));
          return A;
        });
      });
    }
  }

  // ===================== PADARIA =====================
  if (type === 'bakery') {
    if (room === 'balcao') {
      const vit = [['pao_frances', 2], ['pao_queijo', 3], ['coxinha', 6], ['sonho', 5], ['bolo_cenoura', 8], ['cafe_leite_p', 6], ['suco_caixinha', 5], ['agua_garrafa', 4]];
      const buy = (A) => vit.forEach(([id, p]) => A.push({ label: 'Comprar ' + itemName(id) + ', ' + money(p), hint: 'Vai para a sua mão', onPress: () => { if (!free(h)) { inform(BOTH); return; } spend(p, () => giveItem(h, id), 'A atendente embrulha num papel e entrega ' + itemName(id) + '.'); } }));
      add('atendente_p', 'Atendente da padaria', () => 'Uma senhora simpática de avental branco e touca, atrás do balcão.', () => [
        { label: 'Cumprimentar a atendente', onPress: () => inform(saudacao() + ', seja bem-vindo! O que vai ser hoje? O pão francês acabou de sair do forno.') },
        { label: 'Perguntar o que tem de quentinho', onPress: () => inform('Ela responde: pão francês, pão de queijo e a coxinha acabaram de sair. O bolo de cenoura também está fresquinho.') },
      ]);
      add('vitrine_p', 'Vitrine de pães e doces', () => 'Vitrine de vidro comprida e iluminada, com pães, pão de queijo, coxinhas, sonhos de creme e fatias de bolo de cenoura. Os preços estão em plaquinhas.', () => { const A = []; buy(A); return A; });
      add('geladeira_p', 'Geladeira de bebidas', () => 'Geladeira de vidro com caixinhas de suco de uva, garrafinhas de água mineral e refrigerantes.', () => { const A = []; vit.filter(v => /suco|agua/.test(v[0])).forEach(([id, p]) => A.push({ label: 'Comprar ' + itemName(id) + ', ' + money(p), onPress: () => { if (!free(h)) { inform(BOTH); return; } spend(p, () => giveItem(h, id), 'Você pega gelada e paga no balcão.'); } })); return A; });
      add('cafeteira_p', 'Máquina de café', () => 'Uma máquina de café expresso brilhante, com jarra de leite quente ao lado.', () => [{ label: 'Pedir um copo de café com leite, R$ 6', onPress: () => { if (!free(h)) { inform(BOTH); return; } spend(6, () => giveItem(h, 'cafe_leite_p'), 'A atendente enche um copo de café com leite e entrega.'); } }]);
    }
    if (room === 'mesas') {
      [['mesa_p1', 'Mesinha 1'], ['mesa_p2', 'Mesinha 2'], ['mesa_p3', 'Mesinha 3']].forEach(([k, n]) => tableObj(k, n, n + ': mesa pequena de tampo xadrez, duas banquetas, porta-guardanapos e pote de açúcar.', 'na ' + n.toLowerCase(), { seat: 'na banqueta', cutlery: true }));
    }
  }

  // ===================== ESCOLA =====================
  if (type === 'school') {
    if (room === 'patio') {
      add('porteiro', 'Porteiro', () => 'Um senhor de boné e colete, sentado num banquinho perto do portão, com um rádio baixinho.', () => [{ label: 'Cumprimentar o porteiro', onPress: () => inform('O porteiro sorri: ' + saudacao() + ', seja bem-vindo à Escola Cidade Livre! A sala de aula é a primeira porta, a cantina fica ao lado e a biblioteca no fundo.') }]);
      add('bebedouro_e', 'Bebedouro', () => 'Bebedouro de aço inox numa coluna, com dois botões e um jato de água gelada.', () => { const A = [{ label: 'Beber água direto do bebedouro', onPress: () => { ctx.heal(2); inform('Você se inclina, aperta o botão e bebe a água gelada do jato.'); } }]; if (hands(h).includes('copo')) A.push({ label: 'Encher o copo no bebedouro', onPress: () => { removeItem(h, 'copo'); giveItem(h, 'agua'); inform('Você enche o copo com água gelada. Agora segura um copo de água.'); } }); return A; });
      add('quadra', 'Quadra de esportes', () => 'Uma quadra de cimento pintada de verde e azul, com duas traves e uma cesta de basquete. Uma bola de futebol descansa num canto.', () => [
        { label: 'Chutar a bola para o gol', onPress: () => { ctx.heal(3); inform('Você corre, chuta forte e a bola passa raspando a trave. O pátio todo vibra.'); } },
        { label: 'Quicar a bola e arremessar na cesta', onPress: () => inform(Math.random() < 0.5 ? 'A bola bate no aro, gira e cai dentro da cesta. Cesta!' : 'A bola bate na tabela e sai pela lateral. Quase.') },
      ]);
      add('bandeira', 'Bandeira e murais', () => 'A bandeira do país tremula no mastro. Os murais têm desenhos das crianças com giz de cera, em tons vivos.', () => [{ label: 'Olhar os desenhos do mural', onPress: () => inform('Há um sol enorme, uma casa com chaminé, um cachorro amarelo e, no canto, um foguete com o nome Pedro escrito embaixo.') }]);
    }
    if (room === 'sala_aula') {
      const seated = () => h.seatP === 'carteira';
      add('carteira', 'Carteira escolar', () => 'Carteira de madeira com cadeira acoplada, com o tampo riscado a lápis. ' + (seated() ? 'Você está sentado nela.' : 'Está livre.'), () => {
        const A = [];
        A.push(seated() ? { label: 'Levantar da carteira', onPress: () => { h.seatP = null; inform('Você se levanta da carteira.'); } } : { label: 'Sentar na carteira', onPress: () => { h.seatP = 'carteira'; inform('Você senta na carteira. A madeira é dura, mas dá para apoiar o caderno.'); } });
        if (seated()) ['Matemática', 'Português', 'Ciências', 'História'].forEach(m => A.push({ label: 'Assistir à aula de ' + m, onPress: () => {
          const T = { 'Matemática': 'A professora escreve no quadro: dois mais dois são quatro, e explica a tabuada do três. Você copia no caderno.', 'Português': 'O professor lê em voz alta um poema curto e pede que você destaque os substantivos. Você sublinha cada um.', 'Ciências': 'A professora mostra como as plantas fazem fotossíntese: sol, água e gás carbônico viram alimento e oxigênio.', 'História': 'O professor conta como as primeiras cidades surgiram perto dos rios e como as pessoas começaram a plantar.' };
          ctx.heal(2); inform('A aula de ' + m + ' começa. ' + T[m] + ' O sinal toca e a aula termina.');
        } }));
        return A;
      });
      add('quadro', 'Quadro negro', () => 'Um quadro negro grande, com giz branco e colorido na canaleta e um apagador. Hoje está escrito: bom dia, turma.', () => [
        { label: 'Ler o que está escrito no quadro', onPress: () => inform('No quadro está escrito, com letra redonda: bom dia, turma. Hoje: tabuada do três e leitura de poesia.') },
        { label: 'Escrever seu nome no quadro com o giz', onPress: () => inform('Você pega o giz e escreve seu nome grande no canto do quadro. O pó branco suja o seu dedo.') },
        { label: 'Apagar o quadro com o apagador', onPress: () => inform('Você passa o apagador de um lado ao outro e uma nuvem de pó de giz sobe.') },
      ]);
      add('mesa_prof', 'Mesa da professora', () => 'Mesa grande com um globo terrestre, uma pilha de cadernos corrigidos e um vaso de lápis. Sobre ela há livros didáticos.', () => [{ label: 'Pegar um livro didático', onPress: () => { giveItem(h, 'livro_didatico'); inform('Você pega um livro didático pesado, de capa colorida.'); } }, { label: 'Girar o globo terrestre', onPress: () => inform('Você gira o globo. Os oceanos azuis passam, depois os continentes verdes e marrons.') }]);
    }
    if (room === 'cantina') {
      const mm = [['merenda', 0], ['pao_queijo', 3], ['suco_caixinha', 4], ['agua_garrafa', 3], ['coxinha', 5]];
      add('balcao_cantina', 'Balcão da cantina', () => 'Balcão baixo com a merenda do dia, pães de queijo, coxinhas e sucos. A cozinheira atende de avental branco.', () => { const A = []; mm.forEach(([id, p]) => A.push({ label: (p ? 'Comprar ' : 'Pegar a merenda grátis: ') + itemName(id) + (p ? ', ' + money(p) : ''), onPress: () => { if (!free(h)) { inform(BOTH); return; } if (!p) { giveItem(h, id); inform('A cozinheira serve uma concha de feijão e um pedaço de frango no prato e entrega.'); } else spend(p, () => giveItem(h, id), 'A cozinheira entrega ' + itemName(id) + '.'); } })); return A; });
      tableObj('mesa_cantina', 'Mesa comprida da cantina', 'Uma mesa comprida de madeira, com bancos dos dois lados.', 'na mesa da cantina', { seat: 'no banco', cutlery: true });
    }
    if (room === 'biblioteca_e') {
      add('estante_e', 'Estante de livros infantis', () => 'Estantes baixas, com livros ilustrados, enciclopédias e dicionários.', () => [{ label: 'Pegar um livro de histórias ilustrado', onPress: () => { giveItem(h, 'livro_escola'); inform('Você escolhe um livro de capa azul com um dragão sorridente.'); } }, { label: 'Folhear uma enciclopédia', onPress: () => inform('Você folheia a enciclopédia e para na página dos planetas, com Saturno e seus anéis.') }]);
      tableObj('mesa_estudo', 'Mesa de estudo', 'Uma mesa grande de estudo, com quatro cadeiras e uma luminária.', 'na mesa de estudo', { seat: 'na cadeira', extra: (A) => { if (hands(h).includes('livro_escola') || hands(h).includes('livro_didatico')) A.push({ label: 'Ler o livro com calma', onPress: () => { ctx.heal(3); inform('Você abre o livro na mesa e lê página por página, com a luminária acesa. O tempo passa e você aprende alguma coisa nova.'); } }); } });
    }
  }

  // ===== extras: escola =====
  if (type === 'school') {
    h.esc = h.esc || { aulas: 0, notas: [], tarefa: false };
    const E = h.esc;
    const wash = (A) => A.push({ label: 'Lavar as mãos na pia', onPress: () => inform('Você ensaboa as mãos, enxágua e seca no papel-toalha.') });
    if (room === 'sala_aula') {
      add('prova', 'Prova e lição de casa', () => 'Folhas de prova numa pasta, ao lado da mesa da professora. Você assistiu a ' + E.aulas + (E.aulas === 1 ? ' aula' : ' aulas') + '.', () => [
        { label: 'Fazer a prova', hint: 'A nota depende de quantas aulas você assistiu', onPress: () => { if (h.seatP !== 'carteira') { inform('Sente numa carteira antes.'); return; } const n = Math.min(10, 4 + E.aulas + Math.floor(Math.random() * 3)); E.notas.push(n); E.notas = E.notas.slice(-6); inform('Você respira fundo e responde as questões com calma. A professora recolhe e, no fim, diz que sua nota foi ' + n + '.' + (n >= 7 ? ' Parabéns, você foi aprovado!' : ' Dá para melhorar, assista a mais aulas.')); } },
        { label: 'Fazer a lição de casa', onPress: () => { E.tarefa = true; E.aulas++; inform('Você copia o enunciado e resolve as contas e as frases no caderno. Lição de casa feita.'); } },
      ]);
    }
    if (room === 'secretaria') {
      add('secretaria_b', 'Secretária', () => 'Uma mulher de óculos, atrás do balcão, com pilhas de pastas e um carimbo na mão.', () => [
        { label: 'Cumprimentar a secretária', onPress: () => inform(saudacao() + ', seja bem-vindo à secretaria! Em que posso ajudar?') },
        { label: 'Pedir o boletim', onPress: () => inform(E.notas.length ? 'A secretária imprime o boletim. Suas notas: ' + E.notas.join(', ') + '. Média ' + (E.notas.reduce((a, b) => a + b, 0) / E.notas.length).toFixed(1) + '.' : 'A secretária diz que ainda não há notas lançadas. Faça uma prova na sala de aula.') },
        { label: 'Pedir uma declaração de matrícula', onPress: () => inform('Ela digita, imprime, carimba e entrega uma declaração de matrícula assinada.') },
        { label: 'Ver o mural de avisos', onPress: () => inform('No mural: prova de matemática na sexta, festa junina no sábado e reunião de pais na próxima semana.') },
      ]);
    }
    if (room === 'lab_e') {
      add('microscopio', 'Microscópio', () => 'Um microscópio preto sobre a bancada, com lâminas de vidro ao lado.', () => [{ label: 'Olhar uma lâmina no microscópio', onPress: () => { E.aulas++; inform('Você ajusta o foco e vê células de cebola, como pequenos tijolinhos transparentes.'); } }]);
      add('esqueleto', 'Esqueleto de plástico', () => 'Um esqueleto humano de plástico pendurado num suporte, com um chapéu de brincadeira.', () => [{ label: 'Apertar a mão do esqueleto', onPress: () => inform('Você aperta a mão fria de plástico e os ossos balançam, fazendo toc-toc.') }]);
      add('tubos', 'Tubos de ensaio', () => 'Tubos de ensaio com líquidos coloridos, num suporte de madeira.', () => [{ label: 'Misturar dois líquidos coloridos', onPress: () => inform('Você mistura o líquido azul com o amarelo e ele fica verde. A professora explica que não é perigoso.') }]);
    }
    if (room === 'banheiro_e') {
      add('pia_e', 'Pias com espelho', () => 'Duas pias de louça branca, saboneteiro de parede e porta-papel de toalha.', () => { const A = [{ label: 'Olhar-se no espelho', onPress: () => inform('Você se olha no espelho e arruma o cabelo e a roupa.') }]; wash(A); return A; });
      add('vaso_e', 'Cabine com vaso', () => 'Uma cabine de porta de madeira, com vaso sanitário, papel higiênico e descarga.', () => [{ label: 'Usar o banheiro e dar descarga', onPress: () => inform('Você entra na cabine, tranca a porta, usa o vaso, se limpa e dá descarga. Depois lava as mãos.') }]);
    }
  }

  // ===== extras: hospital =====
  if (type === 'hospital') {
    if (room === 'emergencia') {
      add('plantonista', 'Médico plantonista', () => 'Um médico de touca azul, atento aos monitores.', () => [
        { label: 'Pedir atendimento de emergência', hint: 'Recupera 60 de vida, grátis', onPress: () => { ctx.heal(60); inform('O plantonista examina rápido, aplica uma medicação e manda monitorar. Você respira melhor e a vida volta.'); } },
        { label: 'Perguntar se há algo grave', onPress: () => inform('Ele confere os sinais vitais e diz: nada grave, mas é bom descansar e se hidratar.') },
      ]);
      add('maca_e', 'Maca com rodinhas', () => 'Maca de rodinhas, com lençol branco e grades laterais.', () => [h.seatP === 'maca_e' ? { label: 'Levantar da maca', onPress: () => { h.seatP = null; inform('Você desce da maca.'); } } : { label: 'Deitar na maca', onPress: () => { h.seatP = 'maca_e'; inform('Você se deita na maca. O teto passa e as luzes brilham.'); } }]);
      add('carrinho_e', 'Carrinho de emergência', () => 'Carrinho vermelho com gavetas lacradas de material de emergência.', () => [{ label: 'Olhar o carrinho', onPress: () => inform('As gavetas têm etiquetas: adrenalina, soro, seringas e o desfibrilador no topo. Só a equipe pode abrir.') }]);
    }
    if (room === 'lab_h') {
      add('coleta', 'Cadeira de coleta', () => 'Cadeira com apoio de braço e uma bandeja com agulhas, algodão e tubos.', () => [{ label: 'Fazer exame de sangue, R$ 40', onPress: () => spend(40, () => {}, 'A técnica amarra o garrote, espeta com cuidado e enche dois tubos. O resultado sai em instantes: tudo normal.') }]);
      add('raiox', 'Sala de raio-x', () => 'Sala com porta de chumbo, aparelho grande e avental pesado de proteção.', () => [{ label: 'Fazer um raio-x, R$ 70', onPress: () => spend(70, () => {}, 'Você veste o avental, fica imóvel em frente ao aparelho e ouve um zumbido. O médico diz que os ossos estão perfeitos.') }]);
    }
    if (room === 'banheiro_h') {
      add('vaso_hosp', 'Vaso sanitário', () => 'Vaso branco com barras de apoio dos lados.', () => [{ label: 'Usar o banheiro e dar descarga', onPress: () => inform('Você usa o vaso, se limpa e dá descarga.') }]);
      add('pia_hosp', 'Pia', () => 'Pia de aço com sabonete líquido e papel-toalha.', () => [{ label: 'Lavar as mãos com sabonete líquido', onPress: () => inform('Você lava bem as mãos, entre os dedos e as unhas, e seca no papel.') }]);
    }
  }

  // ===================== HOSPITAL =====================
  if (type === 'hospital') {
    h.hosp = h.hosp || { ticket: 0, called: false, seen: false };
    const H = h.hosp;
    if (room === 'recepcao') {
      add('balcao_h', 'Balcão da recepção', () => 'Um balcão alto e branco, com a recepcionista de crachá e um totem de senhas. ' + (H.ticket ? 'Você tem a senha ' + H.ticket + '.' : 'Você ainda não retirou senha.'), () => [
        { label: 'Cumprimentar a recepcionista', onPress: () => inform(saudacao() + ', seja bem-vindo ao hospital. Em que posso ajudar? Retire uma senha no totem para ser atendido.') },
        { label: 'Retirar uma senha no totem', onPress: () => { if (H.ticket) { inform('Você já tem a senha ' + H.ticket + '.'); return; } H.ticket = 20 + Math.floor(Math.random() * 60); H.called = false; H.seen = false; inform('Você aperta o botão e o totem imprime a senha ' + H.ticket + '. Sente nas cadeiras e aguarde ser chamado.'); } },
        { label: 'Dizer à recepcionista o que está sentindo', onPress: () => inform('Você explica o que sente. Ela anota no computador e diz: o médico vai ver você assim que chamarem a sua senha.') },
      ]);
      add('cadeiras_h', 'Cadeiras de espera', () => 'Fileiras de cadeiras azuis presas umas às outras, de frente para a televisão. ' + (h.seatP === 'espera' ? 'Você está sentado numa delas.' : ''), () => {
        const A = [];
        A.push(h.seatP === 'espera' ? { label: 'Levantar da cadeira', onPress: () => { h.seatP = null; inform('Você se levanta da cadeira de espera.'); } } : { label: 'Sentar numa cadeira de espera', onPress: () => { h.seatP = 'espera'; inform('Você senta numa cadeira azul de plástico duro, de frente para a televisão.'); } });
        if (h.seatP === 'espera') A.push({ label: 'Esperar a senha ser chamada', onPress: () => { if (!H.ticket) { inform('Você ainda não retirou uma senha no balcão.'); return; } H.called = true; inform('Depois de uns minutos, uma voz anuncia no alto-falante: senha ' + H.ticket + ', consultório um. É a sua vez! Levante-se e vá ao consultório.'); } });
        return A;
      });
      add('bebedouro_h', 'Bebedouro', () => 'Um bebedouro com copinhos descartáveis ao lado.', () => [{ label: 'Beber um copinho de água', onPress: () => { ctx.heal(1); inform('Você enche um copinho e bebe a água gelada.'); } }]);
    }
    if (room === 'consultorio') {
      add('medico', 'Médico', () => 'Um médico de jaleco branco e estetoscópio no pescoço, sentado à mesa. ' + (H.called ? 'Ele está pronto para atender a sua senha.' : 'Ele espera a próxima senha.'), () => {
        const A = [];
        A.push({ label: 'Cumprimentar o médico', onPress: () => inform('O médico levanta os olhos e diz: ' + saudacao() + ', seja bem-vindo. Sente-se, por favor. O que o traz aqui?') });
        A.push({ label: 'Ser examinado: consulta e orientações', hint: 'Recupera 40 de vida. Precisa da senha chamada', onPress: () => { if (!H.called) { inform('Você precisa retirar a senha e esperar ser chamado na recepção.'); return; } H.seen = true; H.ticket = 0; H.called = false; ctx.heal(40); inform('O médico ausculta o seu peito, mede a pressão, olha a garganta e faz perguntas. Diz que você está bem, recomenda descanso, água e boa alimentação. Você se sente melhor.'); } });
        A.push({ label: 'Pedir um tratamento completo, R$ 150', hint: 'Recupera toda a vida', onPress: () => spend(150, () => { ctx.heal(100); }, 'O médico aplica um tratamento completo, com medicação e repouso. Você se sente novo em folha.') });
        A.push({ label: 'Pedir um atestado médico', onPress: () => inform('O médico digita no computador e a impressora solta um atestado de um dia de descanso, com carimbo e assinatura.') });
        return A;
      });
      add('maca_c', 'Maca', () => 'Uma maca alta coberta com papel branco descartável.', () => [h.seatP === 'maca' ? { label: 'Levantar da maca', onPress: () => { h.seatP = null; inform('Você desce da maca com cuidado.'); } } : { label: 'Sentar na maca', onPress: () => { h.seatP = 'maca'; inform('Você sobe na maca e o papel faz um barulho de papel amassado.'); } }]);
      add('balanca', 'Balança', () => 'Uma balança de farmácia, com régua de altura.', () => [{ label: 'Subir na balança', onPress: () => inform('Você sobe na balança. O ponteiro balança e para num número saudável, mas só você e o médico sabem.') }]);
    }
    if (room === 'farmacia') {
      const P = [['Curativo adesivo, R$ 15, recupera 15 de vida', 15, 15, 'Você limpa o ferimento e cola um curativo grande.'], ['Analgésico, R$ 12, recupera 10 de vida', 12, 10, 'Você toma um comprimido com água e a dor diminui.'], ['Vitamina C efervescente, R$ 10, recupera 8 de vida', 10, 8, 'Você dissolve o comprimido no copo e bebe o líquido de laranja.'], ['Kit de primeiros socorros, R$ 60, recupera 35 de vida', 60, 35, 'Você usa gaze, antisséptico e atadura, e se sente bem melhor.']];
      add('balcao_f', 'Balcão da farmácia', () => 'Balcão com prateleiras brancas de remédios, curativos, vitaminas e termômetros. O farmacêutico usa jaleco e crachá.', () => [{ label: 'Cumprimentar o farmacêutico', onPress: () => inform(saudacao() + ', seja bem-vindo! Em que posso ajudar? Tenho curativos, analgésicos, vitaminas e kits de primeiros socorros.') }].concat(P.map(([t, c, hp, msg]) => ({ label: 'Comprar e usar: ' + t, onPress: () => spend(c, () => ctx.heal(hp), msg) }))));
    }
    if (room === 'enfermaria') {
      add('leito', 'Leito', () => 'Um leito de lençol branco, com travesseiro, cortina azul ao lado e suporte de soro. ' + (h.seatP === 'leito' ? 'Você está deitado nele.' : ''), () => {
        const A = [];
        A.push(h.seatP === 'leito' ? { label: 'Levantar do leito', onPress: () => { h.seatP = null; inform('Você se senta na beira do leito e se levanta devagar.'); } } : { label: 'Deitar no leito', onPress: () => { h.seatP = 'leito'; inform('Você se deita no leito de lençol branco. O colchão é macio e a luz é baixa.'); } });
        if (h.seatP === 'leito') { A.push({ label: 'Descansar um pouco', onPress: () => { ctx.heal(10); inform('Você fecha os olhos e descansa ouvindo o bipe distante de um aparelho. Você se sente melhor.'); } }); A.push({ label: 'Pedir soro, R$ 40', hint: 'Recupera 30 de vida', onPress: () => spend(40, () => ctx.heal(30), 'A enfermeira espeta o cateter com cuidado e pendura o soro. As gotas caem devagar e você sente a energia voltando.') }); }
        return A;
      });
      add('enfermeira', 'Enfermeira', () => 'Uma enfermeira de touca verde, que confere uma prancheta.', () => [{ label: 'Conversar com a enfermeira', onPress: () => inform('A enfermeira sorri: aqui a gente cuida de todo mundo com carinho. Precisando de algo, é só chamar.') }]);
    }
  }

  // ===================== CASA DE MORADOR =====================
  if (type === 'moradia') {
    const sh = ctx.shop; const K = () => (sh.knock = sh.knock || { stage: 0, who: ctx.ownerName ? ctx.ownerName(sh) : 'o morador' });
    if (room === 'porta_m') {
      add('porta', 'Porta e campainha', () => { const k = K(); return 'A porta de madeira da casa, com um olho mágico e uma campainha. ' + (k.stage === 0 ? 'Ninguém atendeu ainda.' : k.stage === 1 ? 'Alguém está do outro lado, perguntando quem é.' : k.stage === 2 ? 'O morador abriu a porta e convidou você a entrar.' : 'O morador disse que não pode receber agora.'); }, () => {
        const k = K(), A = [];
        if (k.stage === 0 || k.stage === 3) A.push({ label: 'Bater na porta', onPress: () => { k.stage = 1; inform('Toc, toc, toc. Você bate na porta três vezes. Passos se aproximam e uma voz pergunta lá de dentro: quem é?'); } });
        if (k.stage === 0 || k.stage === 3) A.push({ label: 'Tocar a campainha', onPress: () => { k.stage = 1; inform('Você aperta a campainha e ouve o ding-dong dentro da casa. Passos se aproximam e uma voz pergunta: quem é?'); } });
        if (k.stage === 1) { A.push({ label: 'Dizer seu nome e pedir para entrar', onPress: () => { const ok = ctx.knockOk ? ctx.knockOk(sh) : true; if (ok) { k.stage = 2; inform('O morador, ' + k.who + ', abre a porta com um sorriso: ' + saudacao() + ', seja bem-vindo! Entre, fique à vontade. Você pode entrar na casa.'); } else { k.stage = 3; inform(k.who + ' abre uma fresta e diz: agora não posso receber ninguém, volte outro dia. Obrigado pela visita.'); } } }); A.push({ label: 'Desistir e ir embora', onPress: () => { k.stage = 0; inform('Você diz que se enganou de casa, pede desculpas e se afasta da porta.'); } }); }
        if (k.stage === 2) A.push({ label: 'Entrar na casa', onPress: () => ctx.goto('sala_m') });
        return A;
      });
    }
    if (room === 'sala_m' || room === 'cozinha_m') {
      const k = K();
      add('dono', k.who, () => k.who + ' está por perto, simpático e sorridente.', () => [
        { label: 'Conversar com o morador', onPress: () => inform(['Ele conta que mora ali há vinte anos e que o bairro era mais quieto antigamente.', 'Ele comenta que o tempo tem estado maluco e pergunta se você quer algo para beber.', 'Ele fala do jardim, das samambaias e do cachorro que fugiu semana passada.'][Math.floor(Math.random() * 3)]) }]);
    }
    if (room === 'sala_m') {
      add('sofa_m', 'Sofá florido', () => 'Sofá de tecido florido, com almofadas bordadas. ' + (h.seatP === 'sofa_m' ? 'Você está sentado nele.' : ''), () => [h.seatP === 'sofa_m' ? { label: 'Levantar do sofá', onPress: () => { h.seatP = null; inform('Você se levanta do sofá.'); } } : { label: 'Sentar no sofá', onPress: () => { h.seatP = 'sofa_m'; inform('Você senta no sofá macio. A almofada cheira a lavanda.'); } }]);
      add('tv_m', 'Televisão e retratos', () => 'Uma televisão pequena ligada sem som e, na estante, retratos de família em molduras douradas.', () => [{ label: 'Olhar os retratos', onPress: () => inform('Há fotos de casamento, de crianças na praia e de um cachorro de orelhas grandes.') }]);
    }
    if (room === 'cozinha_m') {
      tableObj('mesa_m', 'Mesa da cozinha', 'Mesa de quatro cadeiras, com toalha de plástico quadriculada e uma garrafa térmica de café.', 'na mesa da cozinha', { seat: 'na cadeira', cutlery: true });
      add('oferta', 'Café e bolo do morador', () => 'Na bancada há uma garrafa de café coado e um bolo de cenoura com cobertura de chocolate, feito pelo morador.', () => [
        { label: 'Aceitar uma fatia de bolo', onPress: () => { if (!free(h)) { inform(BOTH); return; } giveItem(h, 'bolo_cenoura'); inform('O morador corta uma fatia grossa de bolo e entrega: prove, é receita da minha avó!'); } },
        { label: 'Aceitar um copo de café com leite', onPress: () => { if (!free(h)) { inform(BOTH); return; } giveItem(h, 'cafe_leite_p'); inform('O morador serve um copo de café com leite quentinho e entrega.'); } },
      ]);
    }
  }

  // ===== filhos que estão com você ou que ficaram na escola =====
  if (Array.isArray(h.kids) && h.kids.length) {
    h.kidsOut = h.kidsOut || []; h.kidsAt = h.kidsAt || {};
    const o = (k, a, b) => (k.g === 'f' ? a : b);
    const placeLines = { restaurant: ['Que cheiro bom! Posso comer batata frita?', 'Eu quero suco de laranja!'], bakery: ['Eu quero pão de queijo!', 'Posso pegar um sonho de creme?'], school: ['Eu gosto da minha escola!', 'Vai ter recreio hoje?'], hospital: ['Eu tenho um pouquinho de medo, fica comigo?', 'Esse cheiro é de remédio.'], moradia: ['A casa do morador é bonita!', 'Posso fazer carinho no cachorro?'] };
    h.kids.forEach((k, i) => {
      const nome = k.name, ele = o(k, 'ela', 'ele');
      if (h.kidsOut.includes(i)) {
        add('filho_' + i, nome + ', ao seu lado', () => nome + ', ' + k.age + ' anos, está ao seu lado, segurando a sua mão, ' + (type === 'restaurant' && rsOf(h).seat ? 'sentad' + o(k, 'a', 'o') + ' na cadeira ao lado da sua.' : 'olhando tudo com curiosidade.'), () => {
          const A = [{ label: 'Conversar com ' + nome, onPress: () => { const L = (placeLines[type] || ['Papai, eu te amo!']); inform(nome + ' diz: ' + L[Math.floor(Math.random() * L.length)]); } }, { label: 'Abraçar ' + nome, onPress: () => { ctx.heal(2); inform('Você abaixa e abraça ' + nome + ' forte. ' + o(k, 'Ela', 'Ele') + ' sorri.'); } }];
          hands(h).forEach(id => { const f = FOODS[id]; if (f && (f.eat || f.drink)) A.push({ label: 'Dar ' + itemName(id) + ' para ' + nome + (f.drink ? ' beber' : ' comer'), onPress: () => { removeItem(h, id); if (f.leaves) giveItem(h, f.leaves); inform(nome + ' ' + (f.drink ? 'bebe' : 'come') + ' com vontade e agradece.'); } }); });
          if (type === 'restaurant' && rsOf(h).seat) A.push({ label: 'Pedir o prato infantil para ' + nome + ', R$ 25', onPress: () => { const t = tableOf(h, rsOf(h).seat); if (!t.waiter) { inform('Chame o garçom primeiro.'); return; } t.ordered.push({ id: 'rest_infantil', price: 25 }); inform('O garçom anota o prato infantil e traz depressa: arroz, feijão, frango desfiado e batata. ' + nome + ' come tudo, animad' + o(k, 'a', 'o') + '.'); } });
          if (type === 'school' && room === 'patio') A.push({ label: 'Deixar ' + nome + ' na escola', hint: 'A criança fica na escola. Você busca depois no pátio', onPress: () => { h.kidsOut = h.kidsOut.filter(x => x !== i); h.kidsAt[i] = 'school'; inform('Você leva ' + nome + ' até a sala, dá um beijo e entrega à professora Clara. ' + nome + ' acena e entra animad' + o(k, 'a', 'o') + '. Você pode buscar depois, aqui na escola.'); } });
          return A;
        });
      } else if (h.kidsAt[i] === 'school' && type === 'school' && (room === 'patio' || room === 'sala_aula' || room === 'cantina')) {
        const ROOMS = ['sala_aula', 'patio', 'cantina'], here = ROOMS[(Math.floor(Date.now() / 60000) + i) % 3];
        if (here !== room) return;
        const act = room === 'sala_aula' ? 'sentad' + o(k, 'a', 'o') + ' na carteira, prestando atenção na aula' : room === 'patio' ? 'brincando no pátio com os colegas' : 'comendo a merenda na cantina';
        add('filho_esc_' + i, nome + ', na escola', () => nome + ', ' + k.age + ' anos, está ' + act + '.', () => [
          { label: 'Cumprimentar ' + nome, onPress: () => inform(nome + ' acena: oi, papai! Estou me divertindo!') },
          { label: 'Buscar ' + nome + ' e ir embora de mãos dadas', onPress: () => { delete h.kidsAt[i]; if (!h.kidsOut.includes(i)) h.kidsOut.push(i); inform('Você pega a mochila de ' + nome + ' e ' + o(k, 'ela', 'ele') + ' corre para segurar a sua mão. Vocês estão prontos para sair juntos.'); } },
        ]);
      }
    });
  }

  // ===== frequentadores andando pelos lugares e missões =====
  {
    h.pm = h.pm || {};
    const PM = h.pm;
    const slot = Math.floor(Date.now() / 45000);
    const pickN = (arr, n, salt) => { const a = arr.slice(), out = []; let x = (slot * 31 + salt * 17) % 9973; while (out.length < n && a.length) { x = (x * 131 + 7) % 9973; out.push(a.splice(x % a.length, 1)[0]); } return out; };
    const reward = (v, msg) => { ctx.s.money = (ctx.s.money || 0) + v; inform(msg + ' Você ganhou ' + money(v) + '.'); };
    const chat = (who, lines) => ({ label: 'Conversar com ' + who, onPress: () => inform(who + ' diz: ' + lines[Math.floor(Math.random() * lines.length)]) });
    const hi = (who) => ({ label: 'Cumprimentar ' + who, onPress: () => inform(who + ' responde: ' + saudacao() + '! Tudo bem com você?') });
    const walker = (key, who, desc, lines, extra) => add('npc_' + key, who, () => desc, () => { const A = [hi(who), chat(who, lines)]; if (extra) extra(A); return A; });
    const POOLS = {
      'restaurant/entrada': [['Sr. Roberto', 'Um senhor de chapéu esperando a mesa, olhando o relógio.', ['Vim comemorar o aniversário da minha esposa.', 'Dizem que o filé de peixe daqui é o melhor da cidade.']], ['Letícia', 'Uma moça de vestido verde, esperando uma amiga.', ['Marquei de almoçar com minha amiga, mas ela está atrasada.', 'Adoro o pudim daqui.']]],
      'restaurant/salao': [['Sr. Antônio', 'Um senhor de bigode comendo espaguete, na mesa ao lado.', ['Venho aqui toda quinta há dez anos.', 'A massa é boa, mas o molho já foi melhor.']], ['Camila', 'Uma jovem de fone no pescoço, mexendo no celular, tomando suco.', ['Estou esperando meu irmão, ele sempre atrasa.', 'Hoje o dia está corrido.']], ['Família Souza', 'Pai, mãe e duas crianças dividindo uma pizza, numa mesa grande.', ['As crianças adoram a pizza daqui.', 'Hoje é dia de comemorar a nota do Pedrinho.']], ['Dona Helena', 'Uma senhora elegante tomando café e lendo o jornal.', ['Eu tomo meu cafezinho aqui toda tarde.', 'Cuidado com o pudim: vicia.']], ['Marcos', 'Um homem de terno almoçando depressa, com o celular ao lado.', ['Tenho reunião em meia hora, preciso comer rápido.', 'O executivo é rápido e farto.']], ['Juliana e Pedro', 'Um casal dividindo uma sobremesa, de mãos dadas por cima da mesa.', ['Estamos comemorando um ano de namoro.', 'O pudim está uma delícia, quer provar?']]],
      'school/patio': [['Lucas', 'Um aluno de mochila nas costas, correndo atrás da bola.', ['Hoje o time da minha sala vai ganhar!', 'A prova de matemática é difícil.']], ['Bia', 'Uma aluna de trança, pulando corda perto do bebedouro.', ['Quer brincar de pular corda?', 'Eu adoro o recreio.']], ['Diretora Sônia', 'Uma mulher de blazer, andando e conferindo as salas.', ['Estamos orgulhosos dos nossos alunos.', 'Silêncio nos corredores, por favor.']], ['Faxineira Rita', 'Uma senhora de uniforme azul, passando pano com um balde.', ['Cuidado, o chão está molhado.', 'Cuidamos da escola com carinho.']]],
      'school/sala_aula': [['Marina', 'Uma aluna sentada na primeira carteira, copiando a lição.', ['A professora Clara explica muito bem.', 'Me empresta um lápis?']], ['Gabriel', 'Um aluno que rabisca no caderno e finge prestar atenção.', ['Não conta pra professora que eu estava desenhando.', 'Será que a aula já vai acabar?']]],
      'school/cantina': [['Joana', 'Uma aluna na fila da merenda, com a bandeja.', ['Hoje tem frango, o meu preferido.', 'Guarda um lugar pra mim na mesa?']], ['Davi', 'Um aluno bebendo suco de caixinha com canudo.', ['A coxinha daqui é a melhor.', 'Eu esqueci o dinheiro do lanche.']]],
      'school/biblioteca_e': [['Dona Célia', 'A bibliotecária de óculos, organizando livros na estante.', ['Fale baixinho, por favor.', 'Leitura é uma viagem sem sair do lugar.']], ['Sofia', 'Uma aluna lendo um livro de aventura na mesa de estudo.', ['Este livro de piratas é muito bom.', 'Shhh, estou no melhor capítulo.']]],
      'school/secretaria': [['Diretora Sônia', 'A diretora, conferindo documentos com a secretária.', ['Seja bem-vindo à nossa escola.', 'Precisando de algo, a secretaria resolve.']]],
      'hospital/recepcao': [['Seu Joaquim', 'Um senhor com o braço na tipoia, esperando ser chamado.', ['Caí da escada e acho que quebrei o braço.', 'Já estou aqui há uma hora.']], ['Rafaela', 'Uma moça grávida, com a mão na barriga, folheando uma revista.', ['O bebê nasce mês que vem, estou ansiosa.', 'Vim só para a consulta de rotina.']], ['Dra. Paula', 'Uma médica de jaleco, passando depressa com uma prancheta.', ['Com licença, estou atrasada para um paciente.', 'Beba bastante água e descanse.']], ['Enfermeiro Tiago', 'Um enfermeiro empurrando uma cadeira de rodas vazia.', ['Precisando de ajuda, é só chamar.', 'Hoje o plantão está tranquilo.']]],
      'hospital/emergencia': [['Socorrista Bruno', 'Um socorrista de uniforme laranja, conferindo a maca.', ['Acabamos de chegar de uma ocorrência.', 'Tudo sob controle por aqui.']], ['Enfermeira Dani', 'Uma enfermeira trocando o soro de um paciente.', ['Fique tranquilo, vai ficar tudo bem.', 'O médico já vem.']]],
      'hospital/consultorio': [['Enfermeira Dani', 'Uma enfermeira ao lado da maca, arrumando o papel descartável.', ['O doutor já vai atender.', 'Pode ficar à vontade.']]],
      'hospital/farmacia': [['Dona Marlene', 'Uma senhora na fila do balcão, com a receita na mão.', ['Preciso desses remédios para a pressão.', 'A fila está andando devagar hoje.']]],
    };
    const pool = POOLS[type + '/' + room];
    if (pool) pickN(pool, type === 'restaurant' ? 3 : 2, room.length).forEach((n, i) => walker(room + i, n[0], n[1], n[2]));
    // --- missões da escola
    if (type === 'school' && room === 'patio') {
      add('npc_pedro', 'Pedro, o aluno', () => 'Um menino de mochila vermelha, com cara de preocupado' + (PM.livro === 1 ? ', esperando você trazer o livro.' : '.'), () => {
        const A = [hi('Pedro')];
        if (!PM.livro) A.push({ label: 'Perguntar o que houve com o Pedro', onPress: () => { PM.livro = 1; inform('Pedro conta: esqueci meu livro didático na mesa da professora Clara, na sala de aula, e ela vai pedir. Você pode pegar e entregar a ela? Eu pago quarenta reais.'); } });
        if (PM.livro === 2) A.push({ label: 'Falar com o Pedro', onPress: () => inform('Pedro sorri: obrigado pela ajuda, você salvou meu dia!') });
        return A;
      });
      const a = 2 + (slot % 5), b = 3 + ((slot * 3) % 6);
      add('npc_ana', 'Ana, a aluna', () => 'Uma menina de óculos segurando o caderno, com a testa franzida' + (PM.tab === 2 ? '. Ela agradece pela ajuda com a tabuada.' : '.'), () => {
        const A = [hi('Ana')];
        if (PM.tab !== 2) {
          A.push({ label: 'Ajudar a Ana com a tabuada, qual é ' + a + ' vezes ' + b + '?', onPress: () => inform('Ana pergunta: quanto é ' + a + ' vezes ' + b + '? Escolha uma resposta.') });
          [a * b, a * b + a, a * b - b].sort((x, y) => (x * 7) % 5 - (y * 7) % 5).forEach(v => A.push({ label: 'Responder ' + v, onPress: () => { if (v === a * b) { PM.tab = 2; reward(30, 'Ana comemora: certo, ' + a + ' vezes ' + b + ' é ' + v + '!'); } else inform('Ana confere no caderno: não é ' + v + '. Tente de novo.'); } }));
        }
        return A;
      });
    }
    if (type === 'school' && room === 'sala_aula') {
      add('npc_clara', 'Professora Clara', () => 'Uma professora de cabelo preso e jaleco, ao lado do quadro.', () => {
        const A = [hi('professora Clara'), chat('a professora Clara', ['Estudar um pouquinho todo dia faz toda a diferença.', 'Gosto de ensinar, ver os olhos brilharem quando entendem.'])];
        if (PM.livro === 1 && hands(h).includes('livro_didatico')) A.push({ label: 'Entregar o livro didático à professora', onPress: () => { removeItem(h, 'livro_didatico'); PM.livro = 2; reward(40, 'A professora Clara agradece e diz que o Pedro tem sorte de ter um amigo como você.'); } });
        else if (PM.livro === 1) A.push({ label: 'Perguntar sobre o livro do Pedro', onPress: () => inform('A professora diz: o livro do Pedro deve estar na minha mesa, ao lado do globo. Pode pegar e trazer.') });
        return A;
      });
    }
    if (type === 'hospital' && room === 'patio_h') {
      add('ambulancia', 'Ambulância', () => 'Uma ambulância branca com listras vermelhas, de portas traseiras abertas, com maca e cilindros de oxigênio por dentro. O motorista confere o painel.', () => [
        { label: 'Examinar a ambulância', onPress: () => inform('Dentro há uma maca fixa, armários de material de primeiros socorros, cilindros de oxigênio e um desfibrilador. O cheiro é de álcool.') },
        { label: 'Pedir ao motorista para ligar a sirene', hint: 'Toca o som da sirene da ambulância', onPress: () => { AudioEngine.ambulance(9000); inform('O motorista liga a sirene. O som alto sobe e desce enquanto as luzes vermelhas giram, e as pessoas olham.'); } },
        { label: 'Ver a ambulância sair em atendimento', onPress: () => { AudioEngine.ambulance(11000); inform('Uma chamada chega pelo rádio. A ambulância acelera, liga a sirene e as luzes e sai do pátio pela rua, com o som se afastando.'); } },
      ]);
      add('maqueiro', 'Maqueiros', () => 'Dois maqueiros de uniforme verde conversam, de braços cruzados, ao lado de uma maca vazia.', () => [hi('os maqueiros'), chat('os maqueiros', ['A noite passada foi corrida, chegaram oito ocorrências.', 'Cada segundo conta na hora do atendimento.'])]);
    }
    // --- missões do hospital
    if (type === 'hospital' && room === 'recepcao') {
      add('npc_ivone', 'Dona Ivone', () => 'Uma senhora com a testa suada, sentada com a bolsa no colo' + (PM.agua === 1 ? ', esperando o copo de água.' : '.'), () => {
        const A = [hi('Dona Ivone')];
        if (!PM.agua) A.push({ label: 'Perguntar se ela precisa de algo', onPress: () => { PM.agua = 1; inform('Dona Ivone suspira: estou com a boca seca e a pressão baixa. Pode me trazer um copo de água do bebedouro? Eu te dou trinta reais.'); } });
        if (PM.agua === 1 && hands(h).includes('agua')) A.push({ label: 'Entregar o copo de água à Dona Ivone', onPress: () => { removeItem(h, 'agua'); PM.agua = 2; reward(30, 'Dona Ivone bebe devagar e sorri: que Deus lhe pague!'); } });
        return A;
      });
    }
    if (type === 'hospital' && room === 'recepcao') {
      add('bebedouro_m', 'Copos do bebedouro', () => 'Copinhos descartáveis ao lado do bebedouro.', () => (PM.agua === 1 ? [{ label: 'Pegar um copo de água para a Dona Ivone', onPress: () => { if (!free(h)) { inform(BOTH); return; } giveItem(h, 'agua'); inform('Você enche um copo com água gelada e fica com ele na mão.'); } }] : []));
    }
    if (type === 'hospital' && room === 'enfermaria') {
      add('npc_lucia', 'Enfermeira Lúcia', () => 'Uma enfermeira conferindo a prancheta, ao lado do leito do paciente.', () => {
        const A = [hi('Enfermeira Lúcia')];
        if (!PM.remedio) A.push({ label: 'Perguntar se ela precisa de ajuda', onPress: () => { PM.remedio = 1; inform('A enfermeira Lúcia diz: o Seu Osvaldo precisa do analgésico da farmácia e estou sem tempo. Peça ao farmacêutico a caixinha da enfermaria e traga para ele. Eu pago sessenta reais.'); } });
        return A;
      });
      add('npc_osvaldo', 'Seu Osvaldo', () => 'Um senhor deitado num leito, de óculos, com um soro no braço' + (PM.remedio === 2 ? '. Ele já tomou o remédio e parece melhor.' : '.'), () => {
        const A = [hi('Seu Osvaldo'), chat('Seu Osvaldo', ['Estou aqui há dois dias, mas já me sinto melhor.', 'Os enfermeiros são uns anjos.'])];
        if (PM.remedio === 1 && hands(h).includes('remedio_caixa')) A.push({ label: 'Entregar o analgésico ao Seu Osvaldo', onPress: () => { removeItem(h, 'remedio_caixa'); PM.remedio = 2; reward(60, 'Seu Osvaldo toma o remédio com água e agradece de coração.'); } });
        return A;
      });
    }
    if (type === 'hospital' && room === 'farmacia' && PM.remedio === 1) {
      add('encomenda', 'Encomenda da enfermaria', () => 'O farmacêutico separou uma caixinha de analgésico para a enfermaria.', () => [{ label: 'Pegar a caixinha de analgésico da enfermaria', onPress: () => { if (!free(h)) { inform(BOTH); return; } giveItem(h, 'remedio_caixa'); inform('O farmacêutico entrega a caixinha: é para o Seu Osvaldo, na enfermaria.'); } }]);
    }
  }
  try { extraObjects(type, room, ctx, { add }); } catch (e) {}
  return O;
}

export const PLACE_TYPES = ['restaurant', 'bakery', 'school', 'hospital', 'moradia'].concat(PX_TYPES);
