// Constantes do mundo, tipos de carro e missões.
// Portado da versão em Canvas/HTML — a lógica de jogo é a mesma,
// só a forma de desenhar e de tocar som muda.

export const GRID = 25;          // 25x25 quadras
export const CELL = 128;         // tamanho de cada quadra (com rua)
export const ROAD_W = 34;        // largura da rua
export const WORLD_SIZE = GRID * CELL;
export const BUILD_MARGIN = ROAD_W / 2 + 6;

export function districtAt(cx, cy) {
  if (cx >= 17 || cy >= 17) return 'orla';
  if (cx < 8) return 'periferia';
  return 'centro';
}

export const DISTRICT_COLORS = {
  periferia: { road: '#5b5347', building: '#c9b98f', buildingEdge: '#a8996b' },
  centro:    { road: '#3a3d42', building: '#b9bec4', buildingEdge: '#8d939b' },
  orla:      { road: '#6b6142', building: '#e0c98f', buildingEdge: '#c2ab6c' },
};

export const CAR_TYPES = {
  popular:   { w: 34, h: 20, maxSpeed: 150, accel: 90,  brake: 160, turn: 2.6, hp: 120, color: '#8899aa' },
  taxi:      { w: 34, h: 20, maxSpeed: 180, accel: 110, brake: 170, turn: 2.8, hp: 100, color: '#ddbb33' },
  esportivo: { w: 34, h: 19, maxSpeed: 260, accel: 170, brake: 190, turn: 3.4, hp: 70,  color: '#dd3344' },
  van:       { w: 38, h: 22, maxSpeed: 120, accel: 60,  brake: 130, turn: 1.9, hp: 180, color: '#5577aa' },
  policia:   { w: 35, h: 20, maxSpeed: 200, accel: 130, brake: 180, turn: 3.0, hp: 150, color: '#22284a' },
};

export const MISSIONS = [
  { id: 1,  title: 'Roube um carro',        desc: 'Toque em ENTRAR perto de um carro.',                          type: 'ENTER_CAR' },
  { id: 2,  title: 'Perca a polícia',       desc: 'Fique procurado e se esconda dos policiais.',                 type: 'GET_WANTED_AND_LOSE', minStars: 1 },
  { id: 3,  title: 'Assalte a loja',        desc: 'Fique perto de uma Loja de Conveniência por alguns segundos.', type: 'ROB_STORE', seconds: 4 },
  { id: 4,  title: 'Entrega no tempo',      desc: 'Chegue no ponto marcado no mapa antes do tempo acabar.',       type: 'REACH_ZONE', timeLimit: 45 },
  { id: 5,  title: 'Corrida de rua',        desc: 'Chegue no ponto marcado dentro do tempo.',                     type: 'REACH_ZONE', timeLimit: 30 },
  { id: 6,  title: 'Derrote os policiais',  desc: 'Cause dano à polícia e sobreviva.',                            type: 'DEFEAT_COUNT', count: 3 },
  { id: 7,  title: 'Fuga de 2 estrelas',    desc: 'Sobreviva 20 segundos com 2 estrelas.',                        type: 'SURVIVE_WANTED', minStars: 2, seconds: 20 },
  { id: 8,  title: 'Compre uma casa',       desc: 'Você já tem uma casa. Compre uma segunda, numa Casa à Venda.',                            type: 'BUY_HOUSE' },
  { id: 9,  title: 'Fuga de 3 estrelas',    desc: 'Sobreviva 25 segundos com 3 estrelas.',                        type: 'SURVIVE_WANTED', minStars: 3, seconds: 25 },
  { id: 10, title: 'Domine a cidade',       desc: 'Derrote 5 policiais.',                                         type: 'DEFEAT_COUNT', count: 5 },
  { id: 11, title: 'Estilo novo',           desc: 'Compre 3 peças de roupa na Loja de Roupas.',                  type: 'BUY_CLOTHES', count: 3 },
  { id: 12, title: 'Motorista de táxi',     desc: 'Entre num táxi e conclua 2 corridas de passageiros.',         type: 'TAXI_COUNT', count: 2 },
  { id: 13, title: 'Arma pesada',           desc: 'Compre uma escopeta numa Loja de Armas.',                      type: 'OWN_SHOTGUN' },
  { id: 14, title: 'Corrida final',         desc: 'Chegue no ponto marcado dentro do tempo.',                     type: 'REACH_ZONE', timeLimit: 25 },
  { id: 15, title: 'Lenda da cidade',       desc: 'Sobreviva 40 segundos com 3 estrelas.',                        type: 'SURVIVE_WANTED', minStars: 3, seconds: 40 },
];
