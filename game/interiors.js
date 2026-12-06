import { NEW_PLACES } from './placedata';
import { PX_PLACES } from './placesxdata';
// Roupas, mochila/guarda-roupa e cômodos de casas e lojas.

const I = (id, slot, name, price, color, extra) => Object.assign({ id, slot, name, price, color }, extra || {});

export const ITEMS = [
  I('top_azul', 'top', 'blusa azul', 100, '#2f6fb3'),
  I('top_vermelha', 'top', 'blusa vermelha', 100, '#c0392b'),
  I('top_preta', 'top', 'blusa preta', 100, '#222222'),
  I('top_branca', 'top', 'blusa branca', 100, '#eceff1'),
  I('top_verde', 'top', 'blusa verde', 100, '#2e8b57'),
  I('top_amarela', 'top', 'blusa amarela', 100, '#e0b020'),
  I('top_rosa', 'top', 'blusa rosa', 120, '#e91e8c'),
  I('top_time', 'top', 'camisa de time azul e branca', 250, '#1565c0'),
  I('top_jaqueta', 'coat', 'jaqueta de couro preta', 600, '#1b1b1b'),
  I('casaco_moletom', 'coat', 'casaco de moletom cinza', 220, '#7a7f87'),
  I('casaco_jeans', 'coat', 'jaqueta jeans azul', 280, '#3a5f9c'),
  I('casaco_vermelho', 'coat', 'casaco de frio vermelho', 260, '#b02a2a'),
  I('calca_preta', 'bottom', 'calça preta', 160, '#1f232b'),
  I('calca_jeans', 'bottom', 'calça jeans azul', 180, '#34508a'),
  I('calca_cinza', 'bottom', 'calça cinza', 160, '#6b7078'),
  I('short_jeans', 'bottom', 'short jeans', 120, '#4a6aa8', { shorts: true }),
  I('short_preto', 'bottom', 'short preto', 110, '#202020', { shorts: true }),
  I('bermuda_verde', 'bottom', 'bermuda verde militar', 140, '#4b5d3a', { shorts: true }),
  I('meia_branca', 'socks', 'meia branca', 20, '#f2f2f2'),
  I('meia_preta', 'socks', 'meia preta', 20, '#222222'),
  I('meia_vermelha', 'socks', 'meia vermelha', 25, '#c62828'),
  I('meia_azul', 'socks', 'meia azul', 25, '#1e66d0'),
  I('tenis_branco', 'shoes', 'tênis branco', 300, '#f5f5f5'),
  I('tenis_preto', 'shoes', 'tênis preto', 300, '#1a1a1a'),
  I('tenis_vermelho', 'shoes', 'tênis vermelho', 320, '#d32f2f'),
  I('tenis_azul', 'shoes', 'tênis azul', 320, '#1e66d0'),
  I('chinelo', 'shoes', 'chinelo preto', 50, '#2a2a2a'),
  I('bota', 'shoes', 'bota marrom', 450, '#4a2f1a'),
  I('bone_preto', 'hat', 'boné preto', 80, '#111111'),
  I('bone_vermelho', 'hat', 'boné vermelho', 80, '#c62828'),
  I('bone_azul', 'hat', 'boné azul', 80, '#1e4fa0'),
  I('chapeu_palha', 'hat', 'chapéu de palha', 90, '#d9b866'),
  I('gorro', 'hat', 'gorro cinza', 70, '#777777'),
  I('top_laranja', 'top', 'blusa laranja', 100, '#e67e22'),
  I('top_roxa', 'top', 'blusa roxa', 110, '#7d3c98'),
  I('top_cinza', 'top', 'blusa cinza', 100, '#8d949b'),
  I('top_marinho', 'top', 'blusa azul-marinho', 110, '#1b2a49'),
  I('regata_branca', 'top', 'regata branca', 80, '#f7f7f7'),
  I('camisa_xadrez', 'top', 'camisa xadrez vermelha e preta', 160, '#a93226'),
  I('camisa_social', 'top', 'camisa social branca', 200, '#fafafa'),
  I('camiseta_listrada', 'top', 'camiseta listrada azul e branca', 120, '#5d8fd0'),
  I('casaco_verde', 'coat', 'casaco de frio verde', 260, '#2f6b45'),
  I('jaqueta_bomber', 'coat', 'jaqueta bomber preta', 380, '#222a2a'),
  I('blazer_preto', 'coat', 'blazer preto', 420, '#141414'),
  I('casaco_bege', 'coat', 'casaco bege de lã', 300, '#c9b28a'),
  I('calca_bege', 'bottom', 'calça bege', 170, '#c8b48f'),
  I('calca_verde', 'bottom', 'calça verde-oliva', 170, '#5b6b3c'),
  I('calca_social', 'bottom', 'calça social preta', 230, '#151515'),
  I('short_cinza', 'bottom', 'short cinza de moletom', 100, '#8a8f96', { shorts: true }),
  I('short_azul', 'bottom', 'short azul de tactel', 100, '#2874a6', { shorts: true }),
  I('bermuda_bege', 'bottom', 'bermuda bege', 130, '#cbb994', { shorts: true }),
  I('meia_cinza', 'socks', 'meia cinza', 20, '#8a8a8a'),
  I('meia_verde', 'socks', 'meia verde', 25, '#2e8b57'),
  I('meia_listrada', 'socks', 'meia listrada colorida', 30, '#d35400'),
  I('tenis_cinza', 'shoes', 'tênis cinza', 300, '#8d8d8d'),
  I('tenis_verde', 'shoes', 'tênis verde', 320, '#2e7d32'),
  I('tenis_rosa', 'shoes', 'tênis rosa', 320, '#ec6fa6'),
  I('sandalia_marrom', 'shoes', 'sandália marrom', 120, '#8d5a2b'),
  I('chinelo_azul', 'shoes', 'chinelo azul', 50, '#1e66d0'),
  I('chinelo_branco', 'shoes', 'chinelo branco', 50, '#f0f0f0'),
  I('bota_preta', 'shoes', 'bota preta de cano alto', 480, '#111111'),
  I('bota_curta', 'shoes', 'bota de cano curto cinza', 400, '#6e6e6e'),
  I('sapato_social_preto', 'shoes', 'sapato social preto', 350, '#0d0d0d'),
  I('sapato_social_marrom', 'shoes', 'sapato social marrom', 350, '#5a3a1e'),
  I('mocassim', 'shoes', 'mocassim marrom', 330, '#7a4b25'),
  I('bone_branco', 'hat', 'boné branco', 80, '#f2f2f2'),
  I('bone_verde', 'hat', 'boné verde', 80, '#2e7d32'),
  I('chapeu_social', 'hat', 'chapéu social preto', 150, '#0f0f0f'),
  I('gorro_preto', 'hat', 'gorro preto', 70, '#161616'),
  I('viseira_branca', 'hat', 'viseira branca', 60, '#fafafa'),
  I('cueca_branca', 'under', 'cueca branca', 30, '#f5f5f5', { g: 'm' }),
  I('cueca_preta', 'under', 'cueca preta', 30, '#111111', { g: 'm' }),
  I('cueca_azul', 'under', 'cueca azul', 30, '#1e66d0', { g: 'm' }),
  I('cueca_cinza', 'under', 'cueca cinza', 30, '#8a8a8a', { g: 'm' }),
  I('cueca_vermelha', 'under', 'cueca vermelha', 30, '#c62828', { g: 'm' }),
  I('cueca_listrada', 'under', 'cueca listrada', 35, '#5d6d7e', { g: 'm' }),
  I('calcinha_branca', 'under', 'calcinha branca', 30, '#f5f5f5', { g: 'f' }),
  I('calcinha_preta', 'under', 'calcinha preta', 30, '#111111', { g: 'f' }),
  I('calcinha_rosa', 'under', 'calcinha rosa', 30, '#f06ea9', { g: 'f' }),
  I('calcinha_vermelha', 'under', 'calcinha vermelha', 30, '#c62828', { g: 'f' }),
  I('calcinha_bege', 'under', 'calcinha bege', 30, '#d9b99b', { g: 'f' }),
  I('calcinha_azul', 'under', 'calcinha azul', 30, '#5dade2', { g: 'f' }),
  I('roupao_branco', 'robe', 'roupão de banho branco', 180, '#fafafa'),
  I('roupao_azul', 'robe', 'roupão de banho azul', 180, '#2e86c1'),
  I('roupao_rosa', 'robe', 'roupão de banho rosa', 180, '#f1948a'),
  I('roupao_verde', 'robe', 'roupão de banho verde', 180, '#52be80'),
  I('roupao_cinza', 'robe', 'roupão de banho cinza', 180, '#95a5a6'),
  I('roupao_vinho', 'robe', 'roupão de banho vinho', 180, '#7b241c'),
];

const MORE = [];
MORE.push(I('top_turquesa', 'top', 'blusa turquesa', 110, '#1abc9c'));
MORE.push(I('top_bordo', 'top', 'blusa bordô', 110, '#7b1e3a'));
MORE.push(I('top_lilas', 'top', 'blusa lilás', 110, '#b39ddb'));
MORE.push(I('top_salmao', 'top', 'blusa salmão', 110, '#fa8072'));
MORE.push(I('top_mostarda', 'top', 'blusa mostarda', 110, '#c9a227'));
MORE.push(I('top_verde_agua', 'top', 'blusa verde-água', 110, '#76d7c4'));
MORE.push(I('top_goiaba', 'top', 'blusa goiaba', 110, '#ec7063'));
MORE.push(I('top_bege', 'top', 'blusa bege', 110, '#d7c4a3'));
MORE.push(I('top_polo_branca', 'top', 'camisa polo branca', 110, '#f4f4f4'));
MORE.push(I('top_polo_azul', 'top', 'camisa polo azul', 110, '#2e5aa8'));
MORE.push(I('top_polo_preta', 'top', 'camisa polo preta', 110, '#1a1a1a'));
MORE.push(I('top_baby_look', 'top', 'blusinha de alças rosa-clara', 110, '#f8bbd0'));
MORE.push(I('top_floral', 'top', 'blusa floral estampada', 110, '#e57398'));
MORE.push(I('top_tie_dye', 'top', 'camiseta tie-dye colorida', 110, '#8e6bd1'));
MORE.push(I('top_corinthians', 'top', 'camisa de time preta e branca', 110, '#2b2b2b'));
MORE.push(I('top_selecao', 'top', 'camisa da seleção amarela', 110, '#f2c80f'));
MORE.push(I('casaco_azul', 'coat', 'casaco de frio azul', 280, '#2b5797'));
MORE.push(I('casaco_cinza_escuro', 'coat', 'casaco de moletom cinza-escuro', 280, '#4a4e55'));
MORE.push(I('jaqueta_jeans_preta', 'coat', 'jaqueta jeans preta', 280, '#222831'));
MORE.push(I('casaco_rosa', 'coat', 'casaco de frio rosa', 280, '#d98aa5'));
MORE.push(I('casaco_marrom', 'coat', 'casaco marrom de veludo', 280, '#6b4a2f'));
MORE.push(I('colete_preto', 'coat', 'colete acolchoado preto', 280, '#1b1b1b'));
MORE.push(I('cardigan_bege', 'coat', 'cardigã bege', 280, '#cdb892'));
MORE.push(I('jaqueta_vermelha', 'coat', 'jaqueta corta-vento vermelha', 280, '#c0392b'));
MORE.push(I('calca_vermelha', 'bottom', 'calça vermelha', 150, '#a93226'));
MORE.push(I('calca_azul_marinho', 'bottom', 'calça azul-marinho', 150, '#1c2b4a'));
MORE.push(I('calca_jeans_escura', 'bottom', 'calça jeans escura', 150, '#222f4d'));
MORE.push(I('calca_jeans_clara', 'bottom', 'calça jeans clara', 150, '#7a9cc9'));
MORE.push(I('calca_branca', 'bottom', 'calça branca', 150, '#f1f1f1'));
MORE.push(I('calca_marrom', 'bottom', 'calça marrom', 150, '#5d4037'));
MORE.push(I('calca_legging', 'bottom', 'calça legging preta', 150, '#161616'));
MORE.push(I('calca_cargo', 'bottom', 'calça cargo verde', 150, '#556b2f'));
MORE.push(I('short_vermelho', 'bottom', 'short vermelho', 120, '#b03a2e', { shorts: true }));
MORE.push(I('short_branco', 'bottom', 'short branco', 120, '#f4f4f4', { shorts: true }));
MORE.push(I('short_verde', 'bottom', 'short verde', 120, '#2e7d32', { shorts: true }));
MORE.push(I('short_rosa', 'bottom', 'short rosa', 120, '#e57ca3', { shorts: true }));
MORE.push(I('short_amarelo', 'bottom', 'short amarelo', 120, '#e0b020', { shorts: true }));
MORE.push(I('bermuda_jeans', 'bottom', 'bermuda jeans', 120, '#4a6aa8', { shorts: true }));
MORE.push(I('bermuda_preta', 'bottom', 'bermuda preta', 120, '#1a1a1a', { shorts: true }));
MORE.push(I('saia_jeans', 'bottom', 'saia jeans', 120, '#4a6aa8', { shorts: true }));
MORE.push(I('saia_preta', 'bottom', 'saia preta', 120, '#1a1a1a', { shorts: true }));
MORE.push(I('vestido_floral', 'bottom', 'vestido floral', 120, '#e57398', { shorts: true }));
MORE.push(I('meia_preta', 'socks', 'meia preta', 25, '#1a1a1a'));
MORE.push(I('meia_azul', 'socks', 'meia azul', 25, '#1e66d0'));
MORE.push(I('meia_vermelha', 'socks', 'meia vermelha', 25, '#c62828'));
MORE.push(I('meia_rosa', 'socks', 'meia rosa', 25, '#f06ea9'));
MORE.push(I('meia_amarela', 'socks', 'meia amarela', 25, '#e0b020'));
MORE.push(I('meia_alta_branca', 'socks', 'meia alta branca', 25, '#f7f7f7'));
MORE.push(I('meia_soquete', 'socks', 'meia soquete cinza', 25, '#9a9a9a'));
MORE.push(I('tenis_branco2', 'shoes', 'tênis branco de couro', 330, '#f4f4f4'));
MORE.push(I('tenis_preto2', 'shoes', 'tênis preto esportivo', 330, '#151515'));
MORE.push(I('tenis_azul2', 'shoes', 'tênis azul', 330, '#1e66d0'));
MORE.push(I('tenis_vermelho2', 'shoes', 'tênis vermelho', 330, '#c0392b'));
MORE.push(I('tenis_amarelo', 'shoes', 'tênis amarelo', 330, '#e0b020'));
MORE.push(I('tenis_roxo', 'shoes', 'tênis roxo', 330, '#7d3c98'));
MORE.push(I('tenis_corrida', 'shoes', 'tênis de corrida laranja', 330, '#e67e22'));
MORE.push(I('sandalia_preta', 'shoes', 'sandália preta', 330, '#1a1a1a'));
MORE.push(I('sandalia_dourada', 'shoes', 'sandália dourada', 330, '#c9a227'));
MORE.push(I('sandalia_rosa', 'shoes', 'sandália rosa', 330, '#ec6fa6'));
MORE.push(I('chinelo_preto', 'shoes', 'chinelo preto', 330, '#1a1a1a'));
MORE.push(I('chinelo_verde', 'shoes', 'chinelo verde', 330, '#2e8b57'));
MORE.push(I('chinelo_vermelho', 'shoes', 'chinelo vermelho', 330, '#c62828'));
MORE.push(I('bota_marrom', 'shoes', 'bota marrom', 330, '#6b4226'));
MORE.push(I('bota_chuva', 'shoes', 'bota de chuva amarela', 330, '#e8c21a'));
MORE.push(I('bota_cano_alto_branca', 'shoes', 'bota branca de cano alto', 330, '#f1f1f1'));
MORE.push(I('sapatilha_preta', 'shoes', 'sapatilha preta', 330, '#161616'));
MORE.push(I('sapatilha_rosa', 'shoes', 'sapatilha rosa', 330, '#e57ca3'));
MORE.push(I('salto_preto', 'shoes', 'sapato de salto preto', 330, '#111111'));
MORE.push(I('bone_amarelo', 'hat', 'boné amarelo', 85, '#e0b020'));
MORE.push(I('bone_rosa', 'hat', 'boné rosa', 85, '#e57ca3'));
MORE.push(I('bone_cinza', 'hat', 'boné cinza', 85, '#7a7f87'));
MORE.push(I('bone_laranja', 'hat', 'boné laranja', 85, '#e67e22'));
MORE.push(I('bone_aba_reta', 'hat', 'boné de aba reta preto', 85, '#151515'));
MORE.push(I('chapeu_panama', 'hat', 'chapéu panamá bege', 85, '#e8d7a8'));
MORE.push(I('chapeu_pescador', 'hat', 'chapéu de pescador verde', 85, '#4b5d3a'));
MORE.push(I('chapeu_cowboy', 'hat', 'chapéu de vaqueiro marrom', 85, '#7a4b25'));
MORE.push(I('chapeu_fedora', 'hat', 'chapéu fedora cinza', 85, '#6b6b6b'));
MORE.push(I('touca_vermelha', 'hat', 'touca vermelha', 85, '#c0392b'));
MORE.push(I('touca_azul', 'hat', 'touca azul-marinho', 85, '#1b2a49'));
MORE.push(I('touca_branca', 'hat', 'touca branca de lã', 85, '#f1f1f1'));
MORE.push(I('lenco_cabeca', 'hat', 'lenço colorido na cabeça', 85, '#d35400'));
MORE.push(I('tiara_rosa', 'hat', 'tiara rosa', 85, '#f06ea9'));
MORE.push(I('viseira_preta', 'hat', 'viseira preta', 85, '#161616'));
MORE.push(I('oculos_sol_preto', 'glasses', 'óculos de sol preto', 150, '#111111'));
MORE.push(I('oculos_sol_aviador', 'glasses', 'óculos de sol aviador dourado', 280, '#c9a227'));
MORE.push(I('oculos_sol_redondo', 'glasses', 'óculos de sol redondo marrom', 200, '#6b4226'));
MORE.push(I('oculos_sol_rosa', 'glasses', 'óculos de sol rosa', 180, '#e57ca3'));
MORE.push(I('oculos_grau_preto', 'glasses', 'óculos de grau de armação preta', 320, '#161616'));
MORE.push(I('oculos_grau_tartaruga', 'glasses', 'óculos de grau tartaruga', 340, '#8b5a2b'));
MORE.push(I('oculos_esportivo', 'glasses', 'óculos esportivo azul', 250, '#1e66d0'));
MORE.push(I('oculos_gatinho', 'glasses', 'óculos gatinho vermelho', 230, '#c0392b'));
MORE.push(I('relogio_digital_preto', 'watch', 'relógio digital preto', 180, '#1a1a1a'));
MORE.push(I('relogio_analogico_prata', 'watch', 'relógio analógico prateado', 350, '#c0c0c0'));
MORE.push(I('relogio_dourado', 'watch', 'relógio dourado de pulso', 600, '#c9a227'));
MORE.push(I('relogio_couro_marrom', 'watch', 'relógio de pulseira de couro marrom', 280, '#7a4b25'));
MORE.push(I('relogio_esportivo', 'watch', 'relógio esportivo vermelho', 260, '#c0392b'));
MORE.push(I('smartwatch_preto', 'watch', 'smartwatch preto', 900, '#111111'));
MORE.push(I('smartwatch_branco', 'watch', 'smartwatch branco', 900, '#f1f1f1'));
MORE.push(I('relogio_infantil', 'watch', 'relógio colorido de borracha', 120, '#26c6da'));
MORE.push(I('pulseira_prata', 'watch', 'pulseira prateada', 150, '#c0c0c0'));
MORE.push(I('pulseira_couro', 'watch', 'pulseira de couro trançado', 90, '#6b4226'));
MORE.push(I('pulseira_miçangas', 'watch', 'pulseira de miçangas coloridas', 40, '#e57398'));
MORE.push(I('colar_prata', 'neck', 'colar de prata fino', 250, '#c0c0c0'));
MORE.push(I('colar_dourado', 'neck', 'colar dourado com pingente', 400, '#c9a227'));
MORE.push(I('colar_perolas', 'neck', 'colar de pérolas', 500, '#f6f1e7'));
MORE.push(I('cordao_prata', 'neck', 'cordão de prata', 320, '#c0c0c0'));
MORE.push(I('cordao_dourado', 'neck', 'cordão dourado grosso', 550, '#c9a227'));
MORE.push(I('gargantilha_preta', 'neck', 'gargantilha preta', 60, '#161616'));
MORE.push(I('cachecol_vermelho', 'neck', 'cachecol vermelho de lã', 120, '#c0392b'));
MORE.push(I('cachecol_cinza', 'neck', 'cachecol cinza de lã', 120, '#8d949b'));
MORE.push(I('cachecol_xadrez', 'neck', 'cachecol xadrez', 140, '#a93226'));
MORE.push(I('lenco_pescoco', 'neck', 'lenço de seda no pescoço', 110, '#d35400'));
MORE.push(I('gravata_preta', 'neck', 'gravata preta', 130, '#111111'));
MORE.push(I('gravata_azul', 'neck', 'gravata azul', 130, '#1e4fa0'));
MORE.push(I('gravata_borboleta', 'neck', 'gravata borboleta preta', 110, '#111111'));
MORE.forEach(it => { if (!ITEMS.some(x => x.id === it.id)) ITEMS.push(it); });
export const ITEM = {};
ITEMS.forEach(it => { ITEM[it.id] = it; });

export const SLOT_ORDER = ['robe', 'top', 'coat', 'under', 'bottom', 'socks', 'shoes', 'hat', 'glasses', 'neck', 'watch'];
export const SLOT_NAMES = { robe: 'roupão de banho', under: 'roupa íntima, por baixo da calça ou do short', top: 'blusa', coat: 'casaco ou jaqueta, por cima da blusa', bottom: 'calça ou short', socks: 'meia', shoes: 'calçado', hat: 'chapéu', glasses: 'óculos', neck: 'colar, cachecol ou gravata', watch: 'relógio ou pulseira' };
export const DEFAULT_OUTFIT = { robe: null, under: 'cueca_branca', top: 'top_azul', coat: null, bottom: 'calca_preta', socks: 'meia_branca', shoes: 'tenis_branco', hat: 'bone_preto' };

export const forGender = (it, gender) => !it.g || !gender || it.g === gender;
export function fixUnder(outfit, gender) {
  if (!outfit) return outfit;
  const u = outfit.under && ITEM[outfit.under];
  if (gender && u && u.g && u.g !== gender) outfit.under = gender === 'f' ? 'calcinha_branca' : 'cueca_branca';
  if (!outfit.under && outfit.bottom) outfit.under = gender === 'f' ? 'calcinha_branca' : 'cueca_branca';
  return outfit;
}
export function outfitText(outfit) {
  const parts = SLOT_ORDER.map(k => (outfit[k] && ITEM[outfit[k]] ? ITEM[outfit[k]].name : null)).filter(Boolean);
  if (!parts.length) return 'Você está sem roupas por cima. Vista algo.';
  if (parts.length === 1) return 'Você veste ' + parts[0] + '.';
  return 'Você veste ' + parts.slice(0, -1).join(', ') + ' e ' + parts[parts.length - 1] + '.';
}

// Cada lugar tem cômodos. "exits" levam a outros cômodos; to '@out' é a porta da rua.
export const PLACES = {
  house: {
    start: 'sala', door: 'a porta da casa',
    rooms: {
      sala: {
        name: 'Sala de estar',
        desc: 'Você está na sala de estar. O piso é de madeira clara. No centro há um sofá cinza de três lugares virado para uma televisão presa na parede. Entre o sofá e a TV fica uma mesinha com um vaso de flores. À esquerda, uma janela com cortina branca dá para a rua. Atrás de você fica a porta da frente. Num canto há uma estante de livros, e perto do sofá fica uma tomada com carregador. Uma porta no fundo leva ao escritório uma porta de vidro de correr leva à varanda e, num canto, uma lareira de pedra aquece o ambiente. Um corredor à esquerda leva aos outros quartos, e uma passagem larga à direita leva à sala de jantar. Seguindo em frente, uma passagem aberta leva à cozinha, e à direita fica a porta do quarto.',
        exits: [
          { to: 'cozinha', label: 'Ir para a cozinha pela passagem aberta' },
          { to: 'escritorio', label: 'Abrir a porta do escritório e entrar', door: true },
          { to: 'varanda', label: 'Abrir a porta de vidro e ir para a varanda', door: true },
          { to: 'corredor', label: 'Ir para o corredor dos quartos' },
          { to: 'jantar', label: 'Ir para a sala de jantar pela passagem larga' },
          { to: 'quarto', label: 'Abrir a porta do quarto e entrar', door: true },
          { to: '@out', label: 'Abrir a porta da frente e sair para a rua', door: true },
        ],
      },
      cozinha: {
        name: 'Cozinha',
        desc: 'Você está na cozinha. É pequena e organizada, com azulejos brancos. Na parede do fundo ficam a pia de inox, um fogão de quatro bocas com forno embaixo e, ao lado, uma geladeira branca alta. Ao lado da geladeira há uma despensa de portas de correr. Sobre a bancada estão uma fritadeira AirFryer, um micro-ondas, uma batedeira, um liquidificador, uma panela de pressão elétrica e uma panela de arroz elétrica. Os armários de cima guardam mantimentos e os de baixo, panelas. No meio há uma mesa redonda com duas cadeiras. Sobre a bancada há uma fruteira, e há um armário de louça na parede e uma lixeira de pedal perto da pia. Numa lateral há uma lava-louça embutida uma porta leva à área de serviço e, na lateral, outra porta leva à garagem. Uma passagem sem porta liga a cozinha à sala de jantar. Atrás de você, a passagem volta para a sala.',
        exits: [
          { to: 'servico', label: 'Abrir a porta da área de serviço e entrar', door: true },
          { to: 'garagem', label: 'Abrir a porta lateral e ir para a garagem', door: true },
          { to: 'jantar', label: 'Ir para a sala de jantar pela passagem' },
          { to: 'sala', label: 'Voltar para a sala' },
        ],
      },
      biblioteca: {
        name: 'Biblioteca',
        desc: 'Você está na biblioteca, um cômodo silencioso e aconchegante, com cheiro de papel antigo. As paredes são cobertas do chão ao teto por estantes de madeira escura, organizadas em quatro seções: ficção, ciências, história e livros infantis, além de uma prateleira de poesia. Uma escada de madeira com rodinhas corre ao longo das estantes mais altas. No centro há uma poltrona de couro marrom com um abajur de pé ao lado e uma mesinha. Sob a janela fica uma mesa de estudos com uma luminária verde, e num canto repousa um globo terrestre antigo. A porta dupla volta para o escritório.',
        exits: [{ to: 'escritorio', label: 'Abrir a porta dupla e voltar para o escritório', door: true }],
      },
      heliponto: {
        name: 'Heliponto',
        desc: 'Você está no heliponto, uma plataforma de concreto no telhado da casa, cercada por um guarda-corpo de aço. No chão está pintado um grande H branco dentro de um círculo amarelo, com luzes de balizamento nas bordas. No centro está estacionado um helicóptero vermelho e preto. Num mastro, uma biruta laranja mostra a direção do vento. Num canto ficam um tanque de combustível com bomba, um extintor de incêndio vermelho e um pequeno abrigo com o rádio de comunicação. A escada de ferro desce de volta para a varanda.',
        exits: [{ to: 'varanda', label: 'Descer a escada de ferro até a varanda' }],
      },
      jantar: {
        name: 'Sala de jantar',
        desc: 'Você está na sala de jantar, um ambiente elegante de piso de madeira escura e paredes cor de vinho. No centro fica uma grande mesa retangular de madeira maciça, com oito cadeiras estofadas: uma em cada cabeceira, e três de cada lado. Sobre a mesa há um caminho de mesa branco e um vaso de flores. Acima dela pende um lustre de cristal. Encostado numa parede está um aparador com louças, taças e talheres, e na outra há uma janela alta com cortinas douradas. Uma passagem leva à cozinha, e outra volta para a sala de estar.',
        exits: [
          { to: 'cozinha', label: 'Ir para a cozinha pela passagem' },
          { to: 'sala', label: 'Voltar para a sala de estar' },
        ],
      },
      corredor: {
        name: 'Corredor dos quartos',
        desc: 'Você está num corredor estreito de piso de madeira, com paredes beges e quadros de paisagens. Uma luminária de teto ilumina o caminho. Há três portas: a primeira, à esquerda, é do quarto de hóspedes; a da direita é do quarto das crianças; e a do fundo é da suíte. Entre elas, uma porta branca leva ao banheiro social. Atrás de você, o corredor volta para a sala.',
        exits: [
          { to: 'hospedes', label: 'Abrir a porta do quarto de hóspedes e entrar', door: true },
          { to: 'infantil', label: 'Abrir a porta do quarto das crianças e entrar', door: true },
          { to: 'social', label: 'Abrir a porta do banheiro social e entrar', door: true },
          { to: 'suite', label: 'Abrir a porta da suíte e entrar', door: true },
          { to: 'sala', label: 'Voltar para a sala' },
        ],
      },
      social: {
        name: 'Banheiro social',
        desc: 'Você está no banheiro social, usado pelas visitas e pelas crianças. É claro e limpo, com paredes de azulejo branco e piso cinza. À esquerda fica o box com chuveiro e cortina transparente. À frente há uma pia de bancada com gabinete e espelho com moldura, e ao lado o vaso sanitário com um cestinho de papel. Uma toalha de rosto verde está pendurada num gancho. A porta volta para o corredor.',
        exits: [{ to: 'corredor', label: 'Abrir a porta e voltar para o corredor', door: true }],
      },
      hospedes: {
        name: 'Quarto de hóspedes',
        desc: 'Você está no quarto de hóspedes. É simples e arrumado, com paredes cor de creme e cortinas brancas. Há uma cama de solteiro grande com colcha xadrez, um criado-mudo com abajur, um armário de duas portas e, sob a janela, uma poltrona de leitura. Um tapete cinza cobre o piso. A porta volta para o corredor.',
        exits: [{ to: 'corredor', label: 'Abrir a porta e voltar para o corredor', door: true }],
      },
      infantil: {
        name: 'Quarto das crianças',
        desc: 'Você está no quarto das crianças. É colorido, com paredes amarelas e estrelas coladas no teto. Há um beliche de madeira com duas camas, uma caixa de brinquedos, uma escrivaninha pequena com lápis de cor e uma estante baixa com livros ilustrados. Um tapete de pista de carrinhos cobre o chão. A porta volta para o corredor.',
        exits: [{ to: 'corredor', label: 'Abrir a porta e voltar para o corredor', door: true }],
      },
      suite: {
        name: 'Suíte',
        desc: 'Você está na suíte, o maior quarto do fundo da casa, com paredes cinza-claras e cortinas pesadas de veludo azul. Há uma cama king com cabeceira estofada, dois criados-mudos com abajures, uma penteadeira com espelho redondo e um closet aberto. Uma poltrona fica perto da janela, com vista para o quintal. A porta volta para o corredor.',
        exits: [{ to: 'corredor', label: 'Abrir a porta e voltar para o corredor', door: true }],
      },
      garagem: {
        name: 'Garagem',
        desc: 'Você está na garagem, um espaço amplo de piso de cimento polido e paredes cinza. À frente fica o portão basculante de metal, que dá para a rua. No meio há vaga para um carro, com uma mancha de óleo no chão. Na parede da esquerda ficam uma bancada de ferramentas com painel de ganchos e, ao lado, uma prateleira alta com caixas. Ao lado do portão fica o quadro de energia elétrica, uma caixa de metal cinza. Uma bicicleta azul está pendurada num gancho no fundo. Uma lâmpada fluorescente ilumina o ambiente. A porta pela qual você entrou volta para a cozinha.',
        exits: [
          { to: '@out', label: 'Sair pelo portão da garagem para a rua', door: true },
          { to: 'cozinha', label: 'Abrir a porta e voltar para a cozinha', door: true },
        ],
      },
      varanda: {
        name: 'Varanda',
        desc: 'Você está na varanda, ampla e coberta, de piso de madeira tratada e guarda-corpo de ferro branco. À esquerda há uma rede de algodão listrada presa a dois ganchos. No centro fica uma mesa de jantar de madeira com quatro cadeiras. No canto direito está uma churrasqueira de tijolos com bancada, e ao longo do guarda-corpo há vasos de plantas. Dali se vê o quintal, com a piscina logo abaixo, por três degraus. Uma escada de ferro, do lado de fora, sobe até o heliponto, no telhado. A porta de vidro de correr volta para a sala.',
        exits: [
          { to: 'piscina', label: 'Descer os degraus até a piscina' },
          { to: 'heliponto', label: 'Subir a escada de ferro até o heliponto no telhado' },
          { to: 'sala', label: 'Abrir a porta de vidro e voltar para a sala', door: true },
        ],
      },
      piscina: {
        name: 'Piscina',
        desc: 'Você está na área da piscina, no quintal murado, com piso antiderrapante cor de areia. A piscina é retangular, de azulejos azul-claros, com oito metros de comprimento, uma escada de aço no lado raso e profundidade de um metro e vinte a dois metros. Ao lado ficam duas espreguiçadeiras brancas com uma mesinha, um chuveirão na parede e um boia em formato de rosca. A casa de máquinas, com a bomba e o filtro, fica num canto. Os degraus de volta levam à varanda.',
        exits: [{ to: 'varanda', label: 'Subir os degraus e voltar para a varanda' }],
      },
      escritorio: {
        name: 'Escritório',
        desc: 'Você está no escritório, um cômodo silencioso de paredes verde-musgo e piso de madeira. Sob a janela fica uma mesa grande de madeira com um computador de mesa completo: monitor de 24 polegadas, gabinete preto no chão ao lado, teclado, mouse com mousepad, caixas de som e uma entrada para fone de ouvido. Diante da mesa há uma cadeira giratória de couro preto. Na parede atrás da mesa, escondido atrás de um quadro, há um cofre de aço. Num canto fica uma impressora branca sobre um armário baixo, com uma tomada e um carregador na parede. A porta pela qual você entrou volta para a sala. Uma porta dupla de madeira, no fundo, leva à biblioteca.',
        exits: [
          { to: 'biblioteca', label: 'Abrir a porta dupla e entrar na biblioteca', door: true },
          { to: 'sala', label: 'Abrir a porta e voltar para a sala', door: true },
        ],
      },
      servico: {
        name: 'Área de serviço',
        desc: 'Você está na área de serviço, um cômodo pequeno e arejado, com piso de cerâmica clara e uma janela basculante. Ao fundo fica a máquina de lavar roupa branca. Ao lado dela há um cesto de vime para a roupa suja e, sob a janela, um tanque de cimento. Um varal de aço corre de uma parede à outra. A porta pela qual você entrou volta para a cozinha.',
        exits: [{ to: 'cozinha', label: 'Abrir a porta e voltar para a cozinha', door: true }],
      },
      quarto: {
        name: 'Quarto',
        desc: 'Você está no quarto. Ele é aconchegante, com cortinas azuis. A cama de casal fica encostada na parede da direita, com lençol azul-marinho e dois travesseiros. À esquerda há um guarda-roupa grande de madeira escura, com duas portas e uma gaveta embaixo. Ao lado dele fica um espelho de corpo inteiro. Na cabeceira da cama há um criado-mudo com um abajur. No fundo do guarda-roupa, atrás de uma tábua, há um cofre embutido. Uma porta ao fundo leva ao banheiro, e a porta pela qual você entrou volta para a sala.',
        exits: [
          { to: 'banheiro', label: 'Abrir a porta do banheiro e entrar', door: true },
          { to: 'sala', label: 'Abrir a porta e voltar para a sala', door: true },
        ],
      },
      banheiro: {
        name: 'Banheiro',
        desc: 'Você está no banheiro. É pequeno, com piso xadrez preto e branco. À esquerda fica o box com chuveiro. À frente está a pia, com um espelho em cima, e ao lado dela o vaso sanitário. Toalhas azuis estão penduradas atrás da porta, que volta para o quarto.',
        exits: [{ to: 'quarto', label: 'Abrir a porta e voltar para o quarto', door: true }],
      },
    },
  },
  clothes: {
    start: 'salao', door: 'a porta da loja',
    rooms: {
      salao: {
        name: 'Salão da loja',
        desc: 'Você está no salão da loja de roupas. O ambiente é claro e perfumado, com música suave. À frente fica o balcão do caixa, com uma atendente sorridente. À esquerda ficam as araras de blusas e jaquetas. À direita, as prateleiras de calças e shorts. Ao fundo há a seção de meias, uma parede de calçados e uma vitrine de bonés e chapéus. No canto fica o provador, com uma cortina verde. A porta da rua fica atrás de você.',
        exits: [
          { to: 'blusas', label: 'Ir para a seção de blusas e jaquetas' },
          { to: 'calcas', label: 'Ir para a seção de calças e shorts' },
          { to: 'meias', label: 'Ir para a seção de meias' },
          { to: 'tenis', label: 'Ir para a parede de calçados' },
          { to: 'chapeus', label: 'Ir para a vitrine de bonés e chapéus' },
          { to: 'acessorios', label: 'Ir para a vitrine de relógios, óculos e colares' },
          { to: 'provador', label: 'Entrar no provador' },
          { to: '@out', label: 'Abrir a porta e sair para a rua', door: true },
        ],
      },
      blusas: {
        name: 'Seção de blusas',
        desc: 'Você está na seção de blusas. Há araras compridas com blusas de cores vivas: azul, vermelha, preta, branca, verde, amarela e rosa. Em um cabide especial, em destaque, ficam uma camisa de time azul e branca e uma jaqueta de couro preta.',
        exits: [{ to: 'salao', label: 'Voltar para o salão' }],
      },
      calcas: {
        name: 'Seção de calças e shorts',
        desc: 'Você está na seção de calças e shorts. Pilhas dobradas de calças jeans azuis, pretas e cinzas ocupam as prateleiras de cima. Embaixo estão os shorts de jeans, os pretos e as bermudas verde militar.',
        exits: [{ to: 'salao', label: 'Voltar para o salão' }],
      },
      meias: {
        name: 'Seção de meias',
        desc: 'Você está na seção de meias. Uma gôndola baixa tem pares de meias enroladas, separados por cor: branca, preta, vermelha e azul.',
        exits: [{ to: 'salao', label: 'Voltar para o salão' }],
      },
      tenis: {
        name: 'Parede de calçados',
        desc: 'Você está diante da parede de calçados. Em prateleiras iluminadas ficam tênis branco, preto, vermelho e azul, um chinelo preto simples e uma bota marrom de cano curto. Há um banquinho para experimentar.',
        exits: [{ to: 'salao', label: 'Voltar para o salão' }],
      },
      chapeus: {
        name: 'Vitrine de bonés e chapéus',
        desc: 'Você está na vitrine de bonés e chapéus. Ganchos na parede exibem bonés preto, vermelho e azul, um chapéu de palha de aba larga e um gorro cinza de lã.',
        exits: [{ to: 'salao', label: 'Voltar para o salão' }],
      },
      acessorios: {
        name: 'Vitrine de acessórios',
        desc: 'Você está na vitrine de acessórios. Um balcão de vidro iluminado exibe relógios de pulso digitais, analógicos e smartwatches, pulseiras de couro e de miçangas, óculos de sol e de grau em armações de várias cores, colares de prata e dourados, cachecóis de lã e gravatas dobradas.',
        exits: [{ to: 'salao', label: 'Voltar para o salão' }],
      },
      provador: {
        name: 'Provador',
        desc: 'Você está dentro do provador. É um cubículo estreito, fechado por uma cortina verde, com um banco, ganchos na parede e um espelho de corpo inteiro. Aqui você pode vestir o que está na sua mochila e se olhar no espelho.',
        exits: [{ to: 'salao', label: 'Abrir a cortina e voltar para o salão' }],
      },
    },
  },
  weapon: {
    start: 'balcao', door: 'a porta blindada',
    rooms: {
      balcao: {
        name: 'Balcão',
        desc: 'Você está na Loja de Armas. O ambiente é frio e silencioso, com paredes cinza e luzes brancas. Atrás de um balcão de vidro blindado, um vendedor corpulento de colete observa você. Na parede atrás dele estão penduradas pistolas, rifles e uma escopeta de cano longo. Atrás de você fica a porta da rua, e à direita uma cortina leva à vitrine de proteção.',
        exits: [
          { to: 'vitrine', label: 'Ir para a vitrine de proteção' },
          { to: '@out', label: 'Abrir a porta e sair para a rua', door: true },
        ],
      },
      vitrine: {
        name: 'Vitrine de proteção',
        desc: 'Você está na vitrine de proteção. Coletes à prova de balas pretos vestem manequins sem rosto. Em prateleiras de aço há caixas de munição empilhadas, separadas por tipo.',
        exits: [{ to: 'balcao', label: 'Voltar para o balcão' }],
      },
    },
  },
  store: {
    start: 'prateleiras', door: 'a porta de vidro',
    rooms: {
      prateleiras: {
        name: 'Corredores',
        desc: 'Você está nos corredores da loja de conveniência. São estreitos e bem iluminados, com prateleiras de salgadinhos, chocolates, biscoitos e refrigerantes. Ao fundo há uma geladeira com água, sucos e sanduíches embalados. Atrás de você fica a porta de vidro que dá para a rua, e à frente, o caixa.',
        exits: [
          { to: 'caixa', label: 'Ir até o caixa' },
          { to: '@out', label: 'Abrir a porta e sair para a rua', door: true },
        ],
      },
      caixa: {
        name: 'Caixa',
        desc: 'Você está no caixa. Um atendente de boné e olhar cansado está atrás do balcão, ao lado de uma máquina de cartão e de uma caixa de doces. Uma câmera de segurança está apontada para você, no teto.',
        exits: [{ to: 'prateleiras', label: 'Voltar para os corredores' }],
      },
    },
  },
  garage: {
    start: 'galpao', door: 'o portão',
    rooms: {
      galpao: {
        name: 'Galpão',
        desc: 'Você está no galpão da sua garagem. É um espaço amplo, com piso de cimento manchado e cheiro de graxa. Uma bancada de ferramentas ocupa a parede da esquerda. No canto há uma maca simples e uma caixa de primeiros socorros. O portão fica atrás de você, e ao fundo há a oficina.',
        exits: [
          { to: 'oficina', label: 'Ir para a oficina ao fundo' },
          { to: '@out', label: 'Abrir o portão e sair para a rua', door: true },
        ],
      },
      oficina: {
        name: 'Oficina',
        desc: 'Você está na oficina. Há um elevador hidráulico no centro, latas de tinta de várias cores empilhadas e uma pistola de pintura pendurada. Um mecânico de macacão sujo limpa as mãos num pano e espera suas ordens.',
        exits: [{ to: 'galpao', label: 'Voltar para o galpão' }],
      },
    },
  },
};

// Coisas para examinar nas lojas (descrição apenas).
const THINGS = {
  clothes: {
    salao: [['Balcão do caixa', 'Balcão de madeira clara, com um computador, uma máquina de cartão e sacolinhas de papel com o nome da loja.'], ['Atendente', 'Uma moça de uniforme preto, crachá no peito e sorriso simpático. Ela dobra camisetas enquanto observa a loja.']],
    blusas: [['Jaqueta de couro em destaque', 'Pendurada num cabide dourado, brilha sob um spot de luz. Cheira a couro novo.']],
    calcas: [['Prateleira de jeans', 'Pilhas bem dobradas, da mais clara à mais escura, com etiquetas de tamanho.']],
    meias: [['Gôndola de meias', 'Uma gôndola baixa, com meias enroladas em pares e presas por uma fitinha.']],
    tenis: [['Banquinho', 'Um banquinho baixo, estofado de preto, para experimentar os calçados.']],
    chapeus: [['Espelho pequeno', 'Um espelho redondo preso na parede para você ver como o chapéu fica.']],
    provador: [['Cortina verde', 'Uma cortina grossa que fecha o provador. Do lado de fora ouve-se a música baixinha.']],
  },
  weapon: {
    balcao: [['Vendedor', 'Um homem corpulento, de colete, braços cruzados. Ele fala pouco e olha firme.'], ['Parede de armas', 'Pistolas, rifles e uma escopeta de cano longo, presos em ganchos. Tudo limpo e brilhante.']],
    vitrine: [['Manequins de colete', 'Manequins sem rosto vestindo coletes pretos, em fileira.']],
  },
  store: {
    prateleiras: [['Geladeira de bebidas', 'Uma geladeira de vidro com água, sucos e sanduíches embalados. Zumbe baixinho.'], ['Máquina de refrigerante', 'Uma máquina vermelha com botões iluminados e uma fenda para moedas.']],
    caixa: [['Câmera de segurança', 'Uma câmera preta no teto, com uma luz vermelha piscando, apontada para o caixa.'], ['Caixa de doces', 'Uma caixa de papelão cheia de balas e chocolates ao lado da máquina de cartão.']],
  },
  garage: {
    galpao: [['Bancada de ferramentas', 'Uma bancada de aço com chaves, alicates e martelos pendurados em ordem.'], ['Maca', 'Uma maca simples, coberta com lençol branco, ao lado da caixa de primeiros socorros.']],
    oficina: [['Elevador hidráulico', 'Uma plataforma de aço que ergue os carros para consertar por baixo.'], ['Latas de tinta', 'Latas empilhadas, de várias cores, com amostras pintadas nas tampas.']],
  },
};
Object.assign(PLACES, NEW_PLACES, PX_PLACES);
Object.keys(THINGS).forEach(t => Object.keys(THINGS[t]).forEach(r => { PLACES[t].rooms[r].things = THINGS[t][r].map(x => ({ name: x[0], desc: x[1] })); }));

// O bolso é sempre o bolso da roupa que o personagem está vestindo.
export function pocketName(outfit) {
  const id = outfit && outfit.bottom;
  const it = id && ITEM[id];
  if (!it) return 'bolso da roupa que você deixou separada';
  const male = /^(short|bermuda)/.test(it.name);
  return 'bolso ' + (male ? 'do ' : 'da ') + it.name;
}
// Troca "no bolso", "do bolso"... por "no bolso da calça preta" etc. (não mexe nos bolsos da mochila)
export function pocketPhrase(text, outfit) {
  const full = pocketName(outfit);
  return String(text).replace(/\b(no|do|ao|pelo) bolso\b(?! (da|do|de|lateral|interno)\b)/gi, (m, p) => {
    const rest = full.replace(/^bolso /, '');
    const pre = p.toLowerCase() === 'pelo' ? 'pelo' : p;
    return pre + ' bolso ' + rest;
  });
}

// Criação de personagem
export const SKIN_OPTIONS = [
  { id: 'clara', name: 'pele clara', color: '#f1c9a5' },
  { id: 'morena_clara', name: 'pele morena clara', color: '#e0a37a' },
  { id: 'morena', name: 'pele morena', color: '#b97a50' },
  { id: 'negra', name: 'pele negra', color: '#6e4328' },
];
export const HAIR_OPTIONS = [
  { id: 'preto', name: 'preto', color: '#1a1410' },
  { id: 'castanho', name: 'castanho', color: '#4a2f1a' },
  { id: 'loiro', name: 'loiro', color: '#d9b866' },
  { id: 'ruivo', name: 'ruivo', color: '#a8451f' },
];
export const HAIR_LENGTHS = [{ id: 'curto', name: 'curto' }, { id: 'medio', name: 'na altura dos ombros' }, { id: 'longo', name: 'longo' }];
export const START_OUTFITS = {
  m: [
    { name: 'Casual: blusa azul, calça preta, tênis branco e boné preto', outfit: { top: 'top_azul', coat: null, bottom: 'calca_preta', socks: 'meia_branca', shoes: 'tenis_branco', hat: 'bone_preto' } },
    { name: 'Esportivo: camisa de time, short jeans e tênis preto', outfit: { top: 'top_time', coat: null, bottom: 'short_jeans', socks: 'meia_branca', shoes: 'tenis_preto', hat: null } },
    { name: 'Estiloso: blusa preta, jaqueta jeans, calça jeans e bota', outfit: { top: 'top_preta', coat: 'casaco_jeans', bottom: 'calca_jeans', socks: 'meia_preta', shoes: 'bota', hat: null } },
  ],
  f: [
    { name: 'Casual: blusa rosa, calça jeans e tênis branco', outfit: { top: 'top_rosa', coat: null, bottom: 'calca_jeans', socks: 'meia_branca', shoes: 'tenis_branco', hat: null } },
    { name: 'Verão: blusa branca, short jeans, tênis azul e boné azul', outfit: { top: 'top_branca', coat: null, bottom: 'short_jeans', socks: 'meia_branca', shoes: 'tenis_azul', hat: 'bone_azul' } },
    { name: 'Estilosa: blusa verde, casaco de moletom, calça preta e tênis preto', outfit: { top: 'top_verde', coat: 'casaco_moletom', bottom: 'calca_preta', socks: 'meia_preta', shoes: 'tenis_preto', hat: null } },
  ],
};
export function charText(c) {
  if (!c || !c.gender) return 'Personagem ainda não criado.';
  const sk = SKIN_OPTIONS.find(x => x.id === c.skin), hr = HAIR_OPTIONS.find(x => x.id === c.hair), hl = HAIR_LENGTHS.find(x => x.id === c.hairLen);
  return 'Seu personagem é ' + (c.gender === 'f' ? 'uma mulher' : 'um homem') + ', com ' + (sk ? sk.name : 'pele morena clara') + ' e cabelo ' + (hr ? hr.name : 'castanho') + ' ' + (hl ? hl.name : 'curto') + '.';
}
// Fala do jogo no gênero do personagem
export function genderize(text, gender) {
  if (gender !== 'f' && gender !== 'm') return text;
  const o = gender === 'f' ? 'a' : 'o';
  let t = String(text);
  t = t.replace(/\b(descansad|cansad|sentad|deitad|sozinh|bem-vind|ensaboad|relaxad|cheiros|encharcad)[oa]\b/g, (m, r) => r + o);
  t = t.replace(/\b(Você (?:ainda |já )?(?:está|ficou|fica|continua|se sente)(?: bem| muito)? )(?:(todo|toda) )?(molhad|limp|sec|vestid|pelad)[oa]\b/g, (m, pre, tt, r) => pre + (tt ? (gender === 'f' ? 'toda ' : 'todo ') : '') + r + o);
  return t;
}

export const EYE_OPTIONS = [{ id: 'castanhos', name: 'olhos castanhos' }, { id: 'pretos', name: 'olhos pretos' }, { id: 'azuis', name: 'olhos azuis' }, { id: 'verdes', name: 'olhos verdes' }, { id: 'mel', name: 'olhos cor de mel' }, { id: 'cinzentos', name: 'olhos cinzentos' }];
export const KID_NAMES = { m: ['Miguel', 'Davi', 'Arthur', 'Heitor', 'Théo', 'Lucas'], f: ['Helena', 'Alice', 'Laura', 'Valentina', 'Sofia', 'Maria'] };
export const KID_AGES = [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];
