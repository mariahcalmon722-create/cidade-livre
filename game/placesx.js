// Mais lugares da cidade: banco (com assalto), ponto de ônibus, igreja, píer, estaleiro, casa de veraneio,
// oficina, quartel dos bombeiros e loja de eletrônicos. Dados dos cômodos e objetos com ações e sons.
import { FOODS, giveItem, removeItem, holdingIds } from './home';
import { AudioEngine } from './audio';

const F = (name, extra) => Object.assign({ name }, extra || {});
Object.assign(FOODS, {
  peixe_frito: F('porção de peixe frito com limão', { eat: 30, ways: ['mao', 'garfo'] }),
  agua_coco: F('água de coco gelada, no coco com canudo', { drink: 12 }),
  pastel: F('pastel de queijo quentinho', { eat: 20, ways: ['mao'] }),
  vela: F('vela branca acesa'),
  capacete_obra: F('capacete amarelo de obra'),
  fone_gamer: F('headset gamer preto com microfone'),
  fone_bluetooth: F('fone de ouvido bluetooth branco'),
  fone_pc: F('fone de ouvido com fio para computador'),
  mouse_gamer: F('mouse gamer com luzes coloridas'),
  teclado_novo: F('teclado mecânico com luzes'),
  webcam: F('webcam em alta definição'),
  notebook: F('notebook prateado'),
  tablet: F('tablet de dez polegadas'),
  caixa_som: F('caixa de som bluetooth portátil'),
  carregador_usb: F('carregador rápido com cabo USB'),
  pendrive: F('pendrive de 64 gigas'),
  camera_foto: F('câmera fotográfica digital'),
  celular_novo: F('celular novo na caixa'),
  monitor: F('monitor de computador de vinte e quatro polegadas'),
});

const money = (n) => 'R$ ' + n;
const pick = (a) => a[Math.floor(Math.random() * a.length)];

import { PX_PLACES, PX_TYPES } from './placesxdata';
export { PX_PLACES, PX_TYPES };

const STOCK = {
  fones_e: [['fone_gamer', 'headset gamer', 280], ['fone_bluetooth', 'fone de ouvido bluetooth', 150], ['fone_pc', 'fone de ouvido com fio para computador', 60], ['caixa_som', 'caixa de som bluetooth', 200]],
  pcs_e: [['notebook', 'notebook', 2500], ['monitor', 'monitor de 24 polegadas', 700], ['teclado_novo', 'teclado mecânico', 220], ['mouse_gamer', 'mouse gamer', 120], ['webcam', 'webcam', 150], ['pendrive', 'pendrive de 64 gigas', 40]],
  cel_e: [['celular_novo', 'celular novo', 1500], ['tablet', 'tablet', 1200], ['camera_foto', 'câmera fotográfica', 1800], ['carregador_usb', 'carregador rápido com cabo', 80]],
};

// Objetos e ações dos novos lugares. H traz ajudantes do placeObjects.
export function extraObjects(type, room, ctx, H) {
  const { h, inform } = ctx;
  const { add } = H;
  const s = ctx.s;
  const free = () => holdingIds(h).length < 2;
  const BOTH = 'Suas duas mãos estão ocupadas. Apoie algo antes.';
  const chat = (who, lines) => ({ label: 'Conversar com ' + who, onPress: () => inform(who + ' diz: ' + pick(lines)) });
  const hi = (who) => ({ label: 'Cumprimentar ' + who, onPress: () => inform(who + ' responde: tudo bem? Em que posso ajudar?') });

  // ---------------- CHAVEIRO ----------------
  if (type === 'locksmith' && room === 'porta') {
    add('porta_trancada', 'Porta trancada da sua casa', () => 'A porta de madeira da sua casa, fechada com chave. Sem a chave, você não entra.', () => [
      { label: 'Examinar os bolsos e a mochila atrás da chave', onPress: () => inform('Você revira bolso por bolso e a mochila inteira. A chave desta casa não está com você.') },
      { label: 'Chamar um chaveiro pelo celular, serviço de R$ 180', hint: 'Ele abre a porta e faz uma chave nova para você', onPress: () => ctx.spend(180, () => { ctx.makeKey(); }, 'Você liga e uma voz diz: chaveiro Valdir, chego em dez minutos. Você espera na calçada. Uma van branca para, o seu Valdir desce com uma maleta de ferramentas, confere o seu documento de identidade na carteira, abre a fechadura com ganzuas sem estragar nada e faz uma chave nova, cortando e limando o metal numa máquina portátil. Ele testa a chave na porta, entrega a você e vai embora. A chave nova já está no seu chaveiro.') },
      { label: 'Entrar na casa agora, com a chave nova', onPress: () => { if (!ctx.hasKey()) { inform('Você ainda não tem a chave desta casa. Chame o chaveiro primeiro.'); return; } ctx.enterHouse(); } },
    ]);
    add('chaveiro_tel', 'Celular com o contato do chaveiro', () => 'Na tela do celular está o contato: Chaveiro 24 horas, Valdir, avaliação cinco estrelas.', () => [{ label: 'Ler o contato do chaveiro', onPress: () => inform('Chaveiro 24 horas, Valdir. Abre portas, faz cópias e chaves novas. Serviço de R$ 180.') }]);
  }

  // ---------------- BANCO ----------------
  if (type === 'bank' && room === 'salao') {
    add('atm', 'Caixas eletrônicos', () => 'Uma fileira de caixas eletrônicos prateados, com tela, teclado numérico de metal e uma fenda para o cartão. ' + (s.atmAuth ? 'Você está logada com o cartão inserido.' : 'Estão aguardando o cartão.'), () => {
      const A = [];
      if (!s.atmAuth) A.push({ label: 'Inserir o cartão e digitar a senha', hint: 'Você digita a senha de quatro dígitos', onPress: () => { s.atmAuth = true; AudioEngine.atm(); inform('Você insere o cartão e digita a senha no teclado de metal. Os botões fazem bipes e a tela mostra o menu. Saldo disponível: ' + money(Math.floor(s.bank)) + '.'); } });
      else {
        A.push({ label: 'Ver o saldo da conta', onPress: () => inform('Saldo da conta: ' + money(Math.floor(s.bank)) + '. Dinheiro na carteira: ' + money(Math.floor(s.money)) + '.') });
        [100, 500, 1000, 5000].forEach(v => A.push({ label: 'Sacar ' + money(v), onPress: () => { if (s.bank < v) { inform('Saldo insuficiente para sacar ' + money(v) + '.'); return; } s.bank -= v; s.money += v; AudioEngine.payCash(); inform('As notas saem pela abertura, contadas pela máquina. Você sacou ' + money(v) + '. Saldo: ' + money(Math.floor(s.bank)) + '.'); } }));
        A.push({ label: 'Depositar todo o dinheiro da carteira', onPress: () => { const v = Math.floor(s.money); if (v <= 0) { inform('Você não tem dinheiro na carteira.'); return; } s.money -= v; s.bank += v; AudioEngine.payCash(); inform('Você coloca as notas no envelope e a máquina conta. Depositado: ' + money(v) + '. Saldo: ' + money(Math.floor(s.bank)) + '.'); } });
        A.push({ label: 'Imprimir o comprovante', hint: 'A impressora solta um papelzinho', onPress: () => { AudioEngine.receipt(); inform('A impressora zumbe e solta um comprovante com data, hora e saldo: ' + money(Math.floor(s.bank)) + '.'); } });
        A.push({ label: 'Retirar o cartão e encerrar', onPress: () => { s.atmAuth = false; inform('Você aperta cancelar, o cartão sai da fenda e você o guarda.'); } });
      }
      return A;
    });
    add('guiche', 'Guichê do caixa', () => 'Um guichê com vidro e uma abertura embaixo. A caixa, Renata, de camisa azul, sorri e espera.', () => [
      hi('a caixa Renata'),
      { label: 'Depositar todo o dinheiro da carteira no guichê', onPress: () => { const v = Math.floor(s.money); if (v <= 0) { inform('Você não tem dinheiro na carteira.'); return; } s.money -= v; s.bank += v; AudioEngine.payCash(); inform('Renata conta as notas na máquina e carimba o recibo. Depositado: ' + money(v) + '.'); } },
      { label: 'Sacar R$ 2000 no guichê', onPress: () => { if (s.bank < 2000) { inform('Saldo insuficiente.'); return; } s.bank -= 2000; s.money += 2000; AudioEngine.payCash(); inform('Renata conta e entrega R$ 2000 em notas.'); } },
      { label: 'Pedir um comprovante impresso do saldo', onPress: () => { AudioEngine.receipt(); inform('Renata imprime o extrato. Saldo: ' + money(Math.floor(s.bank)) + '.'); } },
    ]);
    add('seguranca', 'Segurança do banco', () => 'Um segurança alto, de uniforme preto, com rádio no ombro e arma na cintura. Ele observa o salão.', () => {
      const A = [hi('o segurança'), chat('o segurança', ['O banco é tranquilo, só uma ou outra fila grande.', 'Qualquer coisa estranha eu aviso pelo rádio.'])];
      return A;
    });
    add('porta_cofre', 'Porta de aço do cofre', () => 'Uma pesada porta de aço no fundo do salão, com um visor eletrônico e uma tranca. ' + (s.heist ? 'O gerente está tremendo ao lado dela, com as mãos para cima.' : 'Está trancada.'), () => {
      const A = [];
      if (s.heist) A.push({ label: 'Mandar o gerente abrir a porta do cofre e entrar', onPress: () => { ctx.goto('cofre_b'); } });
      else {
        A.push({ label: 'Examinar a porta do cofre', onPress: () => inform('A porta é de aço grosso e tem uma câmera apontada para você. Não há como abrir sem a chave do gerente.') });
        const armed = s.weapon && s.weapon !== 'fists';
        A.push({ label: 'Sacar a arma e anunciar o assalto ao banco', hint: 'Crime grave: alarme, polícia e estrelas de procurado', onPress: () => {
          if (!armed) { inform('Você está desarmada. Para assaltar o banco, equipe uma arma comprada na loja de armas.'); return; }
          if (Date.now() - (s.heistAt || 0) < 15 * 60000) { inform('O banco foi assaltado há pouco e o dinheiro foi recolhido para um carro-forte. O cofre está quase vazio.'); return; }
          s.heist = true; s.heistLoot = false;
          AudioEngine.heist('radio');
          setTimeout(() => AudioEngine.heist('sirene'), 2200);
          ctx.wanted(2);
          inform('Você saca a arma e grita: isso é um assalto, todo mundo no chão! Clientes gritam e se abaixam. O segurança aperta o rádio e uma voz chama a polícia. A sirene dispara, as portas de vidro se travam. O gerente levanta as mãos, tremendo, perto da porta do cofre.');
        } });
      }
      return A;
    });
  }
  if (type === 'bank' && room === 'cofre_b') {
    add('cofre_forte', 'Cofre do banco', () => 'A grande porta redonda está aberta. ' + (s.heistLoot ? 'Você já recolheu o dinheiro. Só sobram malotes vazios.' : 'Dentro há pilhas e pilhas de notas amarradas e malotes lacrados.'), () => {
      const A = [];
      if (!s.heistLoot) A.push({ label: 'Encher a mochila com o dinheiro do cofre', onPress: () => {
        const v = 18000 + Math.floor(Math.random() * 22000);
        s.heistLoot = true; s.heistAt = Date.now(); s.money += v;
        AudioEngine.heist('alarme');
        ctx.wanted(3);
        inform('Você enche a mochila de pilhas de notas amarradas enquanto o alarme do cofre soa muito alto e luzes vermelhas giram. Você pegou ' + money(v) + '. A polícia está a caminho. Fuja pela porta dos fundos.');
      } });
      A.push({ label: 'Fugir pela porta dos fundos', hint: 'Sai correndo do banco', onPress: () => { AudioEngine.heist('passos'); s.heist = false; s.atmAuth = false; ctx.goto('@out'); } });
      return A;
    });
  }

  // ---------------- ÔNIBUS ----------------
  if (type === 'busstop' && room === 'ponto') {
    add('placa_linhas', 'Placa de linhas e horários', () => 'Uma placa azul com linhas de ônibus, o preço da passagem, R$ 5, e os horários. Um painel digital mostra: próximo ônibus em ' + (s.busArrived ? 'um minuto, já parando' : 'poucos minutos') + '.', () => {
      const A = [];
      if (!s.busArrived) A.push({ label: 'Esperar o ônibus chegar', hint: 'Ele chega freando no ponto', onPress: () => { s.busArrived = true; AudioEngine.bus(); inform('Você espera uns minutos. Então o ônibus vermelho e branco chega, os freios rangem e as portas se abrem com um chiado. O motorista olha para você.'); } });
      else A.push({ label: 'Subir no ônibus e ir ao leitor de cartão', onPress: () => { s.busPaid = false; s.busTurn = false; ctx.goto('onibus'); } });
      return A;
    });
    add('banco_ponto', 'Banco do ponto', () => 'Um banco de concreto à sombra do abrigo. Tem um senhor sentado, lendo o jornal.', () => [{ label: 'Sentar no banco e descansar', onPress: () => { ctx.heal(5); inform('Você senta no banco, respira fundo e descansa. Passam carros, motos e uma bicicleta.'); } }, chat('o senhor do jornal', ['O ônibus anda atrasado hoje.', 'Tudo está mais caro, até a passagem.'])]);
  }
  if (type === 'busstop' && room === 'onibus') {
    add('leitor', 'Leitor de cartão da passagem', () => 'Um leitor de cartão de plástico preto, com uma luz que fica verde quando paga. ' + (s.busPaid ? 'Você já pagou a passagem.' : 'A luz está vermelha, aguardando o pagamento de R$ 5.'), () => {
      const A = [];
      if (!s.busPaid) A.push({ label: 'Passar o cartão de transporte no leitor, R$ 5', hint: 'Paga a passagem', onPress: () => ctx.spend(5, () => { s.busPaid = true; AudioEngine.cardReader(); }, 'Bipe! A luz fica verde: passagem paga.') });
      else A.push({ label: 'Passar o cartão de novo para outra pessoa', onPress: () => inform('Você já pagou a sua passagem. O cobrador acena que está tudo certo.') });
      return A;
    });
    add('catraca', 'Roleta, a catraca', () => 'Uma roleta de ferro com três braços, na altura da cintura. ' + (s.busTurn ? 'Você já passou por ela.' : s.busPaid ? 'Está liberada.' : 'Está travada.'), () => {
      const A = [];
      if (!s.busTurn) A.push({ label: 'Passar pela roleta', onPress: () => { if (!s.busPaid) { inform('A roleta está travada. Pague a passagem no leitor de cartão primeiro.'); return; } s.busTurn = true; AudioEngine.turnstile(); inform('Você empurra a barra e a roleta gira com um clique metálico, deixando você passar para os bancos do fundo.'); } });
      return A;
    });
    add('bancos_bus', 'Bancos e corrimãos', () => 'Fileiras de bancos azuis e corrimãos amarelos. ' + (s.busTurn ? 'Há lugares vagos.' : 'Passe pela roleta para chegar até eles.'), () => {
      const A = [];
      if (s.busTurn) {
        A.push({ label: 'Sentar no banco da janela', onPress: () => { ctx.heal(5); inform('Você senta junto à janela. O ônibus balança e a cidade passa lá fora.'); } });
        A.push({ label: 'Viajar até outro ponto de ônibus', hint: 'O ônibus leva você até o ponto mais próximo de outra região', onPress: () => { const r = ctx.busGo(); if (!r) inform('Não há outro ponto de ônibus conhecido para onde ir.'); } });
      }
      return A;
    });
    add('motorista', 'Motorista', () => 'Um motorista de camisa branca, mãos no volante grande, olhando pelo retrovisor.', () => [hi('o motorista'), chat('o motorista', ['Segura firme que a rua está esburacada.', 'Hoje o trânsito está pesado no centro.'])]);
  }

  // ---------------- IGREJA ----------------
  if (type === 'church' && room === 'nave') {
    add('bancos_igreja', 'Bancos de madeira', () => 'Fileiras de bancos escuros e gastos, com apoios para ajoelhar. ' + (h.seatP === 'igreja' ? 'Você está sentada num deles.' : ''), () => [h.seatP === 'igreja' ? { label: 'Levantar do banco', onPress: () => { h.seatP = null; inform('Você se levanta devagar.'); } } : { label: 'Sentar num banco', onPress: () => { h.seatP = 'igreja'; inform('Você senta num banco de madeira fria, em silêncio.'); } }, { label: 'Rezar em silêncio', onPress: () => { ctx.heal(10); inform('Você fecha os olhos e reza em silêncio. A paz toma o peito. Você recupera vida.'); } }]);
    add('altar', 'Altar e velas', () => 'Um altar de mármore branco com uma cruz alta e dezenas de velas pequenas acesas. Uma caixinha de doações fica ao lado.', () => [
      { label: 'Acender uma vela por R$ 2', onPress: () => ctx.spend(2, () => {}, 'Você acende uma vela e a coloca junto às outras. A chama balança.') },
      { label: 'Deixar uma doação de R$ 50 na caixinha', onPress: () => ctx.spend(50, () => {}, 'Você deixa a doação. O padre acena de longe agradecendo.') },
    ]);
    add('padre', 'Padre Antônio', () => 'Um padre de batina preta, cabelo branco e sorriso calmo, arrumando as flores.', () => [hi('o padre Antônio'), chat('o padre Antônio', ['Que Deus abençoe seus passos.', 'A casa de Deus está sempre aberta.', 'Rezar faz bem para o coração.'])]);
  }
  if (type === 'church' && room === 'sacristia') {
    add('sino', 'Sino de bronze', () => 'Um sino de bronze pendurado numa corda grossa.', () => [{ label: 'Puxar a corda e tocar o sino', onPress: () => inform('Você puxa a corda. O sino toca grave e forte, e o som ecoa por toda a igreja e pela vizinhança.') }]);
  }

  // ---------------- PÍER ----------------
  if (type === 'pier' && room === 'deck') {
    add('mar_pier', 'Mar e gaivotas', () => 'O mar bate nas estacas e as gaivotas gritam. O vento bagunça o cabelo.', () => [{ label: 'Olhar o mar no fim do píer', onPress: () => inform('Você caminha até o fim do píer. O mar é imenso e brilha com o sol. Um barco de pesca passa ao longe.') }, { label: 'Sentar num banco e ouvir as ondas', onPress: () => { ctx.heal(8); inform('Você senta e ouve as ondas, o vento e as gaivotas. Muito relaxante.'); } }]);
    add('pescador', 'Pescador Zé', () => 'Um pescador de chapéu de palha, sentado numa caixa, com uma vara de bambu e um balde de iscas.', () => [hi('o pescador Zé'), chat('o pescador Zé', ['Hoje o peixe está desconfiado.', 'Já fisguei três tainhas, mas soltei.', 'O mar ensina paciência.']), { label: 'Pedir a vara emprestada e pescar', onPress: () => { if (Math.random() < 0.55) inform('Você lança a linha e espera. De repente a vara dobra! Você puxa e solta um peixe prateado, mas devolve ao mar.'); else inform('Você espera, espera... nenhum peixe mordeu a isca.'); } }]);
    add('barraca_pastel', 'Barraquinha de pastel', () => 'Uma barraquinha de madeira com fritadeira e uma geladeira de água de coco. A vendedora, Dona Lúcia, sorri.', () => {
      const A = [hi('Dona Lúcia')];
      [['pastel', 'pastel de queijo', 8], ['peixe_frito', 'porção de peixe frito', 25], ['agua_coco', 'água de coco', 8]].forEach(([id, nm, v]) => A.push({ label: 'Pegar ' + nm + ' por ' + money(v), onPress: () => { if (!free()) { inform(BOTH); return; } ctx.spend(v, () => giveItem(h, id), 'Dona Lúcia entrega ' + nm + '.'); } }));
      return A;
    });
  }

  // ---------------- ESTALEIRO ----------------
  if (type === 'shipyard' && room === 'galpao') {
    add('barco', 'Casco de barco de pesca', () => 'Um casco de madeira de seis metros, com as costelas à mostra e o cheiro de madeira cortada. Um trabalhador lixa a lateral.', () => [{ label: 'Examinar o casco', onPress: () => inform('Você passa a mão na madeira lisa do casco. As tábuas estão firmes, encaixadas com parafusos de bronze.') }, { label: 'Ouvir o barulho da lixadeira', onPress: () => inform('A lixadeira zune e solta uma poeira dourada de serragem no ar.') }]);
    add('mestre_obras', 'Mestre Raimundo', () => 'Um homem forte de bigode grisalho, de capacete, com uma prancheta.', () => [hi('o mestre Raimundo'), chat('o mestre Raimundo', ['Um barco bem-feito dura a vida inteira.', 'Isso aqui vai ser um barco de pesca, pintado de azul e branco.']), { label: 'Pedir um capacete de obra', onPress: () => { if (!free()) { inform(BOTH); return; } giveItem(h, 'capacete_obra'); inform('O mestre entrega um capacete amarelo e diz: sem ele você não passa da linha amarela.'); } }]);
  }
  if (type === 'shipyard' && room === 'doca') {
    add('guindaste', 'Guindaste amarelo', () => 'Um guindaste de ferro amarelo que levanta barcos pequenos da água, com correntes e ganchos grossos.', () => [{ label: 'Olhar o guindaste em ação', onPress: () => inform('Um operador baixa os ganchos, prende um barquinho e o levanta pingando água. O motor do guindaste ronca.') }]);
    add('mar_doca', 'Água da doca', () => 'A água verde bate no cais de concreto, com barquinhos balançando amarrados. O vento traz cheiro de sal.', () => [{ label: 'Olhar os barcos amarrados', onPress: () => inform('Há uma lancha branca, dois barcos de pesca e um caiaque vermelho, balançando junto às cordas.') }]);
  }

  // ---------------- CASA DE VERANEIO ----------------
  if (type === 'veraneio' && room === 'varanda_v') {
    add('rede', 'Redes coloridas', () => 'Duas redes de algodão, uma azul e uma listrada, balançando com o vento.', () => [{ label: 'Deitar numa rede e descansar', hint: 'Recupera vida', onPress: () => { ctx.heal(20); inform('Você deita na rede e se balança devagar, ouvindo o mar. Que paz. Vida recuperada.'); } }]);
  }
  if (type === 'veraneio' && room === 'quarto_v') {
    add('cama_v', 'Cama de casal', () => 'Uma cama de casal com colcha de listras azuis e travesseiros fofos.', () => [{ label: 'Descansar na cama', onPress: () => { ctx.heal(30); inform('Você deita na cama macia e cochila ao som das ondas. Vida recuperada.'); } }]);
  }
  if (type === 'veraneio' && room === 'sala_v') {
    add('guarda_casa', 'Zeladora da casa', () => 'Dona Cida, a zeladora, uma senhora de chinelo e vestido de flores, varre a entrada.', () => [hi('Dona Cida'), chat('Dona Cida', ['Essa casa aluga por temporada, viu?', 'De noite o mar faz um barulhão, mas a gente se acostuma.']), { label: 'Alugar a casa por um dia, R$ 200', onPress: () => ctx.spend(200, () => { ctx.heal(100); }, 'Você paga o aluguel de um dia. Dona Cida entrega as chaves e deseja boa estadia. Vida cheia.') }]);
  }

  // ---------------- OFICINA ----------------
  if (type === 'workshop' && room === 'oficina') {
    add('mecanico', 'Mecânico Sérgio', () => 'Um mecânico forte, de macacão azul, com óleo nas mãos.', () => [hi('o mecânico Sérgio'), chat('o mecânico Sérgio', ['Motor bom é motor bem cuidado.', 'Barulho estranho? Traz que eu resolvo.']), { label: 'Pagar a revisão e o conserto dos carros estacionados perto, R$ 150', onPress: () => ctx.spend(150, () => { const n = ctx.repairCars(); H.lastRepair = n; }, 'Sérgio levanta o capô, troca o óleo, aperta parafusos e deixa os carros em ordem.') }]);
    add('elevador', 'Elevador hidráulico', () => 'Um elevador de aço que sobe os carros do chão, com um chiado.', () => [{ label: 'Ouvir o elevador subindo', onPress: () => inform('O elevador hidráulico chia e levanta devagar um carro azul, até a altura do peito.') }]);
    add('ferramentas', 'Parede de ferramentas', () => 'Chaves de boca, alicates e martelos pendurados em ordem, desenhados com contornos de tinta na parede.', () => [{ label: 'Examinar as ferramentas', onPress: () => inform('Cada ferramenta tem o contorno pintado atrás, para saber onde guardar. Tudo muito organizado.') }]);
  }

  // ---------------- QUARTEL ----------------
  if (type === 'firestation' && room === 'hall_q') {
    add('bombeiro', 'Sargento Menezes', () => 'Um bombeiro de uniforme vermelho e cinza, atrás do balcão, anotando numa prancheta.', () => [hi('o sargento Menezes'), chat('o sargento Menezes', ['Estamos sempre de prontidão.', 'Qualquer fumaça, ligue para o cento e noventa e três.']), { label: 'Avisar de um incêndio na cidade', hint: 'Dispara a sirene do quartel', onPress: () => { ctx.fire(); inform('Você relata o fogo. O sargento aperta o alarme: a sirene dispara, os bombeiros correm pelo mastro e os caminhões saem pela garagem.'); } }]);
    add('telefone_q', 'Telefone de emergência', () => 'Um telefone vermelho na parede, com um cartaz de números de emergência.', () => [{ label: 'Ler o cartaz de emergências', onPress: () => inform('Cento e noventa e dois, ambulância. Cento e noventa e três, bombeiros. Cento e noventa, polícia.') }]);
  }
  if (type === 'firestation' && room === 'garagem_q') {
    add('caminhao', 'Caminhão de bombeiros', () => 'Um caminhão vermelho com escada Magirus, mangueiras e faixas brancas, de capô aberto no estacionamento interno.', () => [{ label: 'Examinar o caminhão', onPress: () => inform('Você passa a mão na lataria vermelha, lisa e brilhante. Há mangueiras enroladas, uma escada de vinte metros e um tanque de água enorme.') }, { label: 'Ouvir a sirene do caminhão voltando para a garagem', onPress: () => { AudioEngine.fireGb(9000); inform('A sirene do caminhão vai ficando mais alta, ele chega à garagem e estaciona devagar, com as luzes ainda girando.'); } }]);
    add('mastro', 'Mastro de descida', () => 'Um mastro de metal polido que desce do andar de cima.', () => [{ label: 'Olhar o mastro', onPress: () => inform('O mastro brilha de tanto uso. Em segundos de alarme, os bombeiros descem por ele.') }]);
  }

  // ---------------- ELETRÔNICOS ----------------
  if (type === 'electronics') {
    if (room === 'salao_e') add('atendente_e', 'Atendente Diego', () => 'Um atendente jovem de colete azul, com crachá, ao lado do balcão.', () => [hi('o atendente Diego'), chat('o atendente Diego', ['Aqui temos tudo para o seu computador.', 'Os fones bluetooth são os que mais saem.']), { label: 'Perguntar sobre garantia', onPress: () => inform('O atendente diz: todos os produtos têm um ano de garantia, é só trazer a nota.') }]);
    if (STOCK[room]) {
      add('prateleira_' + room, 'Prateleira de produtos', () => 'Produtos expostos em caixas e vitrines, com etiquetas de preço.', () => {
        const A = [];
        STOCK[room].forEach(([id, nm, v]) => {
          A.push({ label: 'Examinar ' + nm, onPress: () => inform('Você examina ' + nm + '. O preço é ' + money(v) + '.') });
          A.push({ label: 'Comprar ' + nm + ' por ' + money(v), onPress: () => { if (!free()) { inform(BOTH); return; } ctx.spend(v, () => giveItem(h, id), 'O atendente embala ' + nm + ' e entrega a você.'); } });
        });
        return A;
      });
    }
  }
}
