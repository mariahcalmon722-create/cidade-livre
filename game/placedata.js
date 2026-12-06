// Dados dos lugares novos: restaurante, padaria, escola, hospital e casas de moradores.
export const NEW_PLACES = {
  restaurant: {
    start: 'entrada', door: 'a porta de vidro do restaurante',
    rooms: {
      entrada: {
        name: 'Recepção do restaurante',
        desc: 'Você está na recepção do restaurante. O piso é xadrez, preto e branco, e o ar tem cheiro de alho, carne grelhada e pão quente. Há um balcão de madeira com a anfitriã, um cardápio emoldurado na parede e um cabideiro ao lado da porta. À frente, um arco leva ao salão das mesas.',
        exits: [{ to: 'salao', label: 'Ir para o salão das mesas' }, { to: '@out', label: 'Abrir a porta e sair para a rua', door: true }],
      },
      salao: {
        name: 'Salão do restaurante',
        desc: 'Você está no salão do restaurante. Há quatro mesas redondas com toalhas brancas, cada uma com duas cadeiras de madeira, um vasinho de flor, um porta-guardanapos e um cestinho de pão. As janelas grandes dão para a rua e uma música suave toca ao fundo. Garçons passam com bandejas.',
        exits: [{ to: 'entrada', label: 'Voltar para a recepção' }],
      },
    },
  },
  bakery: {
    start: 'balcao', door: 'a porta com sininho da padaria',
    rooms: {
      balcao: {
        name: 'Balcão da padaria',
        desc: 'Você está na padaria. O cheiro de pão quentinho e café coado enche o ar. Há uma vitrine de vidro comprida com pães, bolos e salgados, um balcão com a atendente e a máquina de café, e uma geladeira de bebidas na parede. Ao fundo ficam algumas mesinhas.',
        exits: [{ to: 'mesas', label: 'Ir para as mesinhas do fundo' }, { to: '@out', label: 'Abrir a porta e sair para a rua', door: true }],
      },
      mesas: {
        name: 'Mesinhas da padaria',
        desc: 'Você está no cantinho das mesinhas da padaria. Há três mesas pequenas de tampo xadrez, cada uma com duas banquetas, um porta-guardanapos e um pote de açúcar. Uma janela deixa entrar o sol da manhã.',
        exits: [{ to: 'balcao', label: 'Voltar para o balcão' }],
      },
    },
  },
  school: {
    start: 'patio', door: 'o portão da escola',
    rooms: {
      patio: {
        name: 'Pátio da escola',
        desc: 'Você está no pátio da escola. O chão é de cimento pintado, com uma quadra ao fundo, um bebedouro de aço numa coluna e uma bandeira no mastro. Há desenhos coloridos nas paredes e um porteiro sentado perto do portão. Portas levam à sala de aula, à cantina e à biblioteca.',
        exits: [
          { to: 'sala_aula', label: 'Entrar na sala de aula' }, { to: 'cantina', label: 'Ir para a cantina' }, { to: 'biblioteca_e', label: 'Entrar na biblioteca da escola' },
          { to: 'secretaria', label: 'Ir para a secretaria' }, { to: 'lab_e', label: 'Entrar no laboratório de ciências' }, { to: 'banheiro_e', label: 'Ir para o banheiro da escola' },
          { to: '@out', label: 'Sair pelo portão para a rua', door: true },
        ],
      },
      sala_aula: {
        name: 'Sala de aula',
        desc: 'Você está na sala de aula. Há um quadro negro grande na frente, uma mesa de professor com um globo, e fileiras de carteiras de madeira com cadeira. As paredes têm mapas, o alfabeto e cartazes de ciências. Uma janela deixa entrar a luz do dia.',
        exits: [{ to: 'patio', label: 'Voltar para o pátio' }],
      },
      cantina: {
        name: 'Cantina da escola',
        desc: 'Você está na cantina da escola. Um balcão baixo mostra lanches e sucos, e a cozinheira serve com um avental branco. Há mesas compridas com bancos e um cheiro de merenda quentinha.',
        exits: [{ to: 'patio', label: 'Voltar para o pátio' }],
      },
      secretaria: {
        name: 'Secretaria da escola',
        desc: 'Você está na secretaria da escola. Há um balcão com a secretária, armários de arquivo cinza, um computador e murais de avisos com datas de prova e festa junina.',
        exits: [{ to: 'patio', label: 'Voltar para o pátio' }],
      },
      lab_e: {
        name: 'Laboratório de ciências',
        desc: 'Você está no laboratório de ciências. Bancadas brancas têm microscópios, tubos de ensaio, um esqueleto de plástico num canto e um cartaz da tabela periódica.',
        exits: [{ to: 'patio', label: 'Voltar para o pátio' }],
      },
      banheiro_e: {
        name: 'Banheiro da escola',
        desc: 'Você está no banheiro da escola. Tem azulejos azuis, duas pias com espelho, um saboneteiro, um porta-papel de toalha e duas cabines com vaso sanitário.',
        exits: [{ to: 'patio', label: 'Voltar para o pátio' }],
      },
      biblioteca_e: {
        name: 'Biblioteca da escola',
        desc: 'Você está na biblioteca da escola. É silenciosa, com estantes baixas de livros infantis, enciclopédias e dicionários, tapete colorido e uma mesa grande de estudo com cadeiras.',
        exits: [{ to: 'patio', label: 'Voltar para o pátio' }],
      },
    },
  },
  hospital: {
    start: 'recepcao', door: 'as portas automáticas do hospital',
    rooms: {
      patio_h: {
        name: 'Pátio das ambulâncias do hospital',
        desc: 'Você está no pátio do hospital, ao ar livre, nos fundos. O chão é de concreto liso com faixas amarelas, e uma cobertura de metal protege a entrada da emergência. Duas ambulâncias brancas com listras vermelhas estão paradas, com as luzes de teto apagadas. Maqueiros de uniforme verde conversam perto de uma maca vazia.',
        exits: [{ to: 'recepcao', label: 'Voltar para a recepção' }],
      },
      recepcao: {
        name: 'Recepção do hospital',
        desc: 'Você está na recepção do hospital. O piso é branco e brilhante, o ar tem cheiro de álcool e desinfetante, e uma televisão sem som passa notícias. Há um balcão com a recepcionista, fileiras de cadeiras de espera presas umas às outras e um bebedouro. Portas levam ao consultório, à farmácia e à enfermaria.',
        exits: [
          { to: 'consultorio', label: 'Ir para o consultório' }, { to: 'emergencia', label: 'Ir para o pronto-socorro' }, { to: 'lab_h', label: 'Ir para o laboratório de exames' }, { to: 'banheiro_h', label: 'Ir para o banheiro do hospital' }, { to: 'farmacia', label: 'Ir para a farmácia' }, { to: 'enfermaria', label: 'Ir para a enfermaria' }, { to: 'patio_h', label: 'Ir para o pátio das ambulâncias' },
          { to: '@out', label: 'Atravessar as portas automáticas e sair para a rua', door: true },
        ],
      },
      consultorio: {
        name: 'Consultório',
        desc: 'Você está no consultório. É pequeno e muito limpo, com uma maca coberta de papel, uma mesa com computador, uma balança, um armário de vidro com remédios e um cartaz do corpo humano na parede.',
        exits: [{ to: 'recepcao', label: 'Voltar para a recepção' }],
      },
      emergencia: {
        name: 'Pronto-socorro',
        desc: 'Você está no pronto-socorro. Há macas com rodinhas, cortinas brancas, monitores que apitam baixinho, um carrinho de emergência vermelho e enfermeiros que andam depressa.',
        exits: [{ to: 'recepcao', label: 'Voltar para a recepção' }],
      },
      lab_h: {
        name: 'Laboratório de exames',
        desc: 'Você está no laboratório de exames. Há uma cadeira de coleta com apoio de braço, uma bancada com tubos de ensaio coloridos e, ao lado, a sala do raio-x com porta de chumbo.',
        exits: [{ to: 'recepcao', label: 'Voltar para a recepção' }],
      },
      banheiro_h: {
        name: 'Banheiro do hospital',
        desc: 'Você está no banheiro do hospital. É todo branco, com barras de apoio, uma pia com sabonete líquido e um vaso sanitário.',
        exits: [{ to: 'recepcao', label: 'Voltar para a recepção' }],
      },
      farmacia: {
        name: 'Farmácia do hospital',
        desc: 'Você está na farmácia do hospital. Prateleiras brancas com caixinhas de remédio, curativos, vitaminas e termômetros ficam atrás de um balcão. O farmacêutico usa jaleco e crachá.',
        exits: [{ to: 'recepcao', label: 'Voltar para a recepção' }],
      },
      enfermaria: {
        name: 'Enfermaria',
        desc: 'Você está na enfermaria, uma sala silenciosa com três leitos de lençol branco, cortinas azuis entre eles e suportes de soro. Uma enfermeira de touca verde anda devagar entre as camas.',
        exits: [{ to: 'recepcao', label: 'Voltar para a recepção' }],
      },
    },
  },
  moradia: {
    start: 'porta_m', door: 'o portãozinho do jardim',
    rooms: {
      porta_m: {
        name: 'Porta da casa',
        desc: 'Você está diante da porta da casa. Há um capacho, um vaso de samambaia e uma campainha ao lado. A porta está fechada e trancada. Você não tem a chave desta casa, então precisa bater e esperar o morador atender.',
        exits: [{ to: '@out', label: 'Voltar para a rua', door: true }],
      },
      sala_m: {
        name: 'Sala do morador',
        desc: 'Você está na sala da casa do morador. Há um sofá de tecido florido, uma televisão pequena, um tapete e retratos de família na estante. O morador está por perto.',
        exits: [{ to: 'cozinha_m', label: 'Ir para a cozinha' }, { to: '@out', label: 'Agradecer e sair para a rua', door: true }],
      },
      cozinha_m: {
        name: 'Cozinha do morador',
        desc: 'Você está na cozinha do morador, pequena e cheirosa, com uma mesa de quatro cadeiras, um fogão e uma garrafa de café sobre a bancada.',
        exits: [{ to: 'sala_m', label: 'Voltar para a sala' }],
      },
    },
  },
};
