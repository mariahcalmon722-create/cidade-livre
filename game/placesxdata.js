// Dados dos cômodos dos novos lugares (sem imports, para não criar ciclos).
export const PX_PLACES = {
  bank: {
    start: 'salao', door: 'a porta giratória de vidro do banco',
    rooms: {
      salao: {
        name: 'Salão da agência bancária',
        desc: 'Você está no salão do banco. O piso é de granito polido e o ar-condicionado está gelado. Há uma fila organizada por cordas, três guichês de vidro com caixas de camisa azul, uma fileira de caixas eletrônicos prateados na parede e um segurança de uniforme preto, parado ao lado da porta de aço do cofre, no fundo.',
        exits: [{ to: '@out', label: 'Passar pela porta giratória e sair para a rua', door: true }],
      },
      cofre_b: {
        name: 'Sala do cofre do banco',
        desc: 'Você está dentro da sala do cofre. É um espaço pequeno, frio e iluminado por lâmpadas brancas, com paredes de aço. Ao fundo há uma enorme porta circular de cofre, aberta, e prateleiras com pilhas de notas amarradas e malotes lacrados.',
        exits: [{ to: 'salao', label: 'Voltar para o salão do banco' }],
      },
    },
  },
  busstop: {
    start: 'ponto', door: 'o abrigo do ponto de ônibus',
    rooms: {
      ponto: {
        name: 'Ponto de ônibus',
        desc: 'Você está no ponto de ônibus. Há um abrigo com teto de acrílico, um banco de concreto, uma placa azul com as linhas e os horários, e uma lixeira. A rua passa logo ao lado, com carros e motos.',
        exits: [{ to: '@out', label: 'Sair do ponto e voltar para a calçada', door: true }],
      },
      onibus: {
        name: 'Dentro do ônibus',
        desc: 'Você está dentro do ônibus. O piso é de borracha preta e o ar cheira a ferro e perfume. Logo na entrada há o leitor de cartão do cobrador, e a roleta de ferro, a catraca, logo depois. Atrás ficam fileiras de bancos azuis, com corrimões amarelos no teto, e algumas pessoas sentadas, olhando o celular.',
        exits: [{ to: 'ponto', label: 'Descer do ônibus no ponto' }],
      },
    },
  },
  church: {
    start: 'nave', door: 'a porta de madeira da igreja',
    rooms: {
      nave: {
        name: 'Nave da igreja',
        desc: 'Você está na nave da igreja. O silêncio é grande e o cheiro é de cera e incenso. O piso é de pedra clara, há duas fileiras de bancos de madeira escura, vitrais coloridos nas janelas e, no fundo, um altar de mármore branco com uma cruz alta e velas acesas.',
        exits: [{ to: 'sacristia', label: 'Ir para a sacristia' }, { to: '@out', label: 'Abrir a porta e sair para a rua', door: true }],
      },
      sacristia: {
        name: 'Sacristia',
        desc: 'Você está na sacristia. É uma salinha com um armário de madeira com as vestes do padre, um lavabo de pedra, um crucifixo na parede e um sino de bronze pendurado numa corda.',
        exits: [{ to: 'nave', label: 'Voltar para a nave' }],
      },
    },
  },
  pier: {
    start: 'deck', door: 'a entrada do píer',
    rooms: {
      deck: {
        name: 'Píer de madeira',
        desc: 'Você está no píer. As tábuas de madeira rangem e são úmidas de maresia. O mar azul-esverdeado se estende dos dois lados, com ondas batendo nas estacas. O vento é forte, gaivotas voam em círculos, e há bancos de madeira, uma barraquinha de pastel e um pescador com a vara na ponta.',
        exits: [{ to: '@out', label: 'Voltar pelo píer até a areia', door: false }],
      },
    },
  },
  shipyard: {
    start: 'galpao', door: 'o portão do estaleiro',
    rooms: {
      galpao: {
        name: 'Galpão do estaleiro',
        desc: 'Você está no galpão do estaleiro. É enorme, com teto de zinco e cheiro de madeira, tinta e solda. Um casco de barco de pesca, ainda sem pintura, repousa sobre suportes de ferro. Há bancadas com serras e martelos, e trabalhadores de capacete.',
        exits: [{ to: 'doca', label: 'Ir para a doca' }, { to: '@out', label: 'Sair pelo portão para a rua', door: true }],
      },
      doca: {
        name: 'Doca do estaleiro',
        desc: 'Você está na doca. O piso de concreto desce em rampa até a água. Há barcos pequenos amarrados, um guindaste amarelo, cordas enroladas e o barulho da água batendo no cais.',
        exits: [{ to: 'galpao', label: 'Voltar para o galpão' }],
      },
    },
  },
  veraneio: {
    start: 'sala_v', door: 'a porta de madeira da casa de veraneio',
    rooms: {
      sala_v: {
        name: 'Sala da casa de veraneio',
        desc: 'Você está na sala da casa de veraneio. É simples e arejada, com piso de cerâmica, paredes brancas, janelas abertas para o mar, um sofá de palha, uma mesinha com conchas e um ventilador de teto girando devagar.',
        exits: [{ to: 'varanda_v', label: 'Ir para a varanda da frente' }, { to: 'quarto_v', label: 'Ir para o quarto' }, { to: '@out', label: 'Abrir a porta e sair para a rua', door: true }],
      },
      varanda_v: {
        name: 'Varanda da casa de veraneio',
        desc: 'Você está na varanda. O piso é de madeira, há duas redes coloridas penduradas, uma mesa com cadeiras e, de frente, a areia e o mar, com o som das ondas e do vento.',
        exits: [{ to: 'sala_v', label: 'Voltar para a sala' }],
      },
      quarto_v: {
        name: 'Quarto da casa de veraneio',
        desc: 'Você está no quarto. Há uma cama de casal com colcha de listras azuis, um armário de madeira clara e uma janela com cortina de renda.',
        exits: [{ to: 'sala_v', label: 'Voltar para a sala' }],
      },
    },
  },
  workshop: {
    start: 'oficina', door: 'o portão de enrolar da oficina',
    rooms: {
      oficina: {
        name: 'Oficina mecânica',
        desc: 'Você está na oficina. O chão é de cimento manchado de óleo, há um elevador hidráulico, ferramentas penduradas na parede, pilhas de pneus e o cheiro de graxa e gasolina. O mecânico, de macacão azul, limpa as mãos num pano.',
        exits: [{ to: '@out', label: 'Sair pelo portão para a rua', door: true }],
      },
    },
  },
  firestation: {
    start: 'hall_q', door: 'a porta vermelha do quartel dos bombeiros',
    rooms: {
      hall_q: {
        name: 'Recepção do quartel',
        desc: 'Você está na recepção do quartel dos bombeiros. As paredes são brancas com faixas vermelhas, há um quadro com fotos de bombeiros, um mapa da cidade na parede, um telefone vermelho de emergência e um bombeiro de uniforme atrás do balcão.',
        exits: [{ to: 'garagem_q', label: 'Ir para a garagem dos caminhões' }, { to: '@out', label: 'Abrir a porta e sair para a rua', door: true }],
      },
      garagem_q: {
        name: 'Garagem do quartel',
        desc: 'Você está na garagem do quartel. É um galpão alto com dois caminhões vermelhos de bombeiros, escadas compridas, mangueiras enroladas, capacetes e botas alinhados e um mastro de metal para descer rápido do andar de cima.',
        exits: [{ to: 'hall_q', label: 'Voltar para a recepção' }],
      },
    },
  },
  electronics: {
    start: 'salao_e', door: 'a porta de vidro da loja de eletrônicos',
    rooms: {
      salao_e: {
        name: 'Salão da loja de eletrônicos',
        desc: 'Você está na loja de eletrônicos. As luzes são fortes e há televisões ligadas passando um jogo de futebol. O balcão fica no centro, com um atendente de colete azul. Corredores levam aos fones de ouvido, aos computadores e aos celulares e câmeras.',
        exits: [{ to: 'fones_e', label: 'Ir para o corredor de fones de ouvido e áudio' }, { to: 'pcs_e', label: 'Ir para o setor de computadores' }, { to: 'cel_e', label: 'Ir para o setor de celulares e câmeras' }, { to: '@out', label: 'Abrir a porta e sair para a rua', door: true }],
      },
      fones_e: {
        name: 'Corredor de fones de ouvido',
        desc: 'Você está no corredor de áudio. Paredes cheias de fones pendurados: headsets gamers pretos, fones bluetooth brancos, fones de computador com fio e caixas de som portáteis, tudo em caixinhas com etiquetas de preço.',
        exits: [{ to: 'salao_e', label: 'Voltar para o salão' }],
      },
      pcs_e: {
        name: 'Setor de computadores',
        desc: 'Você está no setor de computadores. Bancadas expõem notebooks abertos, monitores, teclados mecânicos com luzes, mouses gamers, webcams e pendrives.',
        exits: [{ to: 'salao_e', label: 'Voltar para o salão' }],
      },
      cel_e: {
        name: 'Setor de celulares e câmeras',
        desc: 'Você está no setor de celulares. Uma vitrine de vidro mostra celulares novos, tablets, câmeras fotográficas e carregadores rápidos.',
        exits: [{ to: 'salao_e', label: 'Voltar para o salão' }],
      },
    },
  },
};

PX_PLACES.locksmith = {
  start: 'porta', door: '',
  rooms: {
    porta: {
      name: 'Diante da porta trancada',
      desc: 'Você está na calçada, diante da porta trancada da sua casa. Você revira os bolsos e a mochila, mas a chave desta casa não está com você. A porta é firme e a fechadura é de cilindro. Dá para chamar um chaveiro pelo celular.',
      exits: [{ to: '@out', label: 'Desistir e ficar na calçada' }],
    },
  },
};
export const PX_TYPES = Object.keys(PX_PLACES);
