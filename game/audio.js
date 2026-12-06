import { Platform, Vibration } from 'react-native';
import { createAudioPlayer, setAudioModeAsync } from 'expo-audio';
import * as Speech from 'expo-speech';
import { Asset } from 'expo-asset';

// Sons gravados/produzidos para o jogo, empacotados dentro do app (game/sounds).
const SRC = {
  airfryer_loop: require('./sounds/sfx_airfryer_loop.wav'),
  blender_loop: require('./sounds/sfx_blender_loop.wav'),
  breaker: require('./sounds/sfx_breaker.wav'),
  crash: require('./sounds/sfx_crash.wav'),
  door: require('./sounds/sfx_door.wav'),
  engine: require('./sounds/sfx_engine.wav'),
  fireplace_loop: require('./sounds/sfx_fireplace_loop.wav'),
  footstep: require('./sounds/sfx_footstep.wav'),
  footstep_2: require('./sounds/sfx_footstep_2.wav'),
  footstep_3: require('./sounds/sfx_footstep_3.wav'),
  footstep_run: require('./sounds/sfx_footstep_run.wav'),
  fridge_close: require('./sounds/sfx_fridge_close.wav'),
  fridge_open: require('./sounds/sfx_fridge_open.wav'),
  heli_loop: require('./sounds/sfx_heli_loop.wav'),
  horn: require('./sounds/sfx_horn.wav'),
  jump: require('./sounds/sfx_jump.wav'),
  kiss_soft: require('./sounds/sfx_kiss_soft.wav'),
  land: require('./sounds/sfx_land.wav'),
  microwave_beep: require('./sounds/sfx_microwave_beep.wav'),
  money: require('./sounds/sfx_money.wav'),
  phone_notify: require('./sounds/sfx_phone_notify.wav'),
  pickup: require('./sounds/sfx_pickup.wav'),
  pool_splash: require('./sounds/sfx_pool_splash.wav'),
  punch: require('./sounds/sfx_punch.wav'),
  radio1: require('./sounds/sfx_radio1.wav'),
  radio2: require('./sounds/sfx_radio2.wav'),
  radio3: require('./sounds/sfx_radio3.wav'),
  rain: require('./sounds/sfx_rain.wav'),
  reward: require('./sounds/sfx_reward.wav'),
  romance_chime: require('./sounds/sfx_romance_chime.wav'),
  safe_open: require('./sounds/sfx_safe_open.wav'),
  shot_pistol: require('./sounds/sfx_shot_pistol.wav'),
  shot_rifle: require('./sounds/sfx_shot_rifle.wav'),
  shot_shotgun: require('./sounds/sfx_shot_shotgun.wav'),
  shower_loop: require('./sounds/sfx_shower_loop.wav'),
  siren: require('./sounds/sfx_siren.wav'),
  switch: require('./sounds/sfx_switch.wav'),
  tap_loop: require('./sounds/sfx_tap_loop.wav'),
  thunder: require('./sounds/sfx_thunder.wav'),
  pas_areia: require('./sounds/pas_areia.mp3'),
  fur_areia: require('./sounds/fur_areia.mp3'),
  len_areia: require('./sounds/len_areia.mp3'),
  pas_grama: require('./sounds/pas_grama.mp3'),
  fur_grama: require('./sounds/fur_grama.mp3'),
  len_grama: require('./sounds/len_grama.mp3'),
  pas_chao: require('./sounds/pas_chao.mp3'),
  fur_chao: require('./sounds/fur_chao.mp3'),
  len_chao: require('./sounds/len_chao.mp3'),
  pas_rua: require('./sounds/pas_rua.mp3'),
  fur_rua: require('./sounds/fur_rua.mp3'),
  len_rua: require('./sounds/len_rua.mp3'),
  pas_casa: require('./sounds/pas_casa.mp3'),
  fur_casa: require('./sounds/fur_casa.mp3'),
  len_casa: require('./sounds/len_casa.mp3'),
  pas_madeira: require('./sounds/pas_madeira.mp3'),
  fur_madeira: require('./sounds/fur_madeira.mp3'),
  len_madeira: require('./sounds/len_madeira.mp3'),
  pas_pocas: require('./sounds/pas_pocas.mp3'),
  fur_pocas: require('./sounds/fur_pocas.mp3'),
  len_pocas: require('./sounds/len_pocas.mp3'),
  pas_lama: require('./sounds/pas_lama.mp3'),
  fur_lama: require('./sounds/fur_lama.mp3'),
  len_lama: require('./sounds/len_lama.mp3'),
  pas_metal: require('./sounds/pas_metal.mp3'),
  fur_metal: require('./sounds/fur_metal.mp3'),
  len_metal: require('./sounds/len_metal.mp3'),
  pas_correr: require('./sounds/pas_correr.mp3'),
  pas_pulo: require('./sounds/pas_pulo.mp3'),
  heist_radio_passos: require('./sounds/heist_radio_passos.mp3'),
  heist_sirene_portas: require('./sounds/heist_sirene_portas.mp3'),
  heist_cofre_alarme: require('./sounds/heist_cofre_alarme.mp3'),
  catraca: require('./sounds/catraca.mp3'),
  radio_seguranca: require('./sounds/radio_seguranca.mp3'),
  leitor_cartao: require('./sounds/leitor_cartao.mp3'),
  cofre: require('./sounds/cofre.mp3'),
  teclado: require('./sounds/teclado.mp3'),
  buzinas: require('./sounds/buzinas.mp3'),
  onibus_freio: require('./sounds/onibus_freio.mp3'),
  moto: require('./sounds/moto.mp3'),
  bomb_gb: require('./sounds/bomb_gb.mp3'),
  bomb_nl: require('./sounds/bomb_nl.mp3'),
  buzina_carro: require('./sounds/buzina_carro.mp3'),
  transito: require('./sounds/transito.mp3'),
  atm: require('./sounds/atm.mp3'),
  ambulancia: require('./sounds/ambulancia.mp3'),
  pol_sirene: require('./sounds/pol_sirene.mp3'),
  maquininha: require('./sounds/maquininha.mp3'),
  dinheiro_contagem: require('./sounds/dinheiro_contagem.mp3'),
  vento_loop: require('./sounds/sfx_vento_loop.wav'),
  mar_loop: require('./sounds/sfx_mar_loop.wav'),
};

class AudioEngineClass {
  constructor() {
    this.ready = false;
    this.players = {};
    this.enginePlayer = null;
    this.sirenPlayer = null;
    this.speechEnabled = true;
  }

  setSpeechEnabled(v) { this.speechEnabled = !!v; if (!v) { try { Speech.stop(); } catch (e) {} } }

  // modo de áudio: toca pelo fone (com fio ou Bluetooth) quando ele estiver ligado, sem roubar a saída do aparelho
  async applyMode() {
    // No Android NÃO mexemos no modo de áudio: configurar o modo (em especial o "earpiece") liga o viva-voz e o som sai do aparelho mesmo com fone.
    // Sem configurar nada, o som de mídia segue a saída do sistema: fone com fio, Bluetooth ou alto-falante.
    if (Platform.OS === 'android') return;
    const modes = [
      { playsInSilentMode: true, shouldPlayInBackground: false, shouldRouteThroughEarpiece: false, interruptionMode: 'mixWithOthers', interruptionModeAndroid: 'duckOthers' },
      { playsInSilentMode: true, shouldPlayInBackground: false, shouldRouteThroughEarpiece: false },
      { playsInSilentMode: true },
    ];
    for (const m of modes) {
      try { await setAudioModeAsync(m); return; } catch (e) { /* tenta uma configuração mais simples */ }
    }
  }

  // converte um arquivo empacotado no app em um endereço local que o player entende
  async resolve(mod) {
    try {
      const a = Asset.fromModule(mod);
      if (!a.localUri) await a.downloadAsync();
      const uri = a.localUri || a.uri;
      if (uri) return { uri };
    } catch (e) { /* cai para o módulo direto */ }
    return mod;
  }

  async init() {
    if (this.ready) return;
    await this.applyMode();
    try {
      const keys = Object.keys(SRC);
      const list = await Promise.all(keys.map(k => this.resolve(SRC[k])));
      const files = {};
      keys.forEach((k, i) => { files[k] = list[i]; });
      this.files = files;
    } catch (e) { this.files = SRC; }
    const mk = (key, loop, vol) => {
      try { const p = createAudioPlayer(this.files[key]); p.loop = !!loop; p.volume = vol; return p; } catch (e) { return null; }
    };
    this.enginePlayer = mk('engine', true, 0);
    this.sirenPlayer = mk('pol_sirene', true, 0);
    this.rainPlayer = mk('rain', true, 0);
    this.radioPlayers = [null, 'radio1', 'radio2', 'radio3'].map(k => (k ? mk(k, true, 0.3) : null));
    this.want = { engine: false, siren: false, rain: false, radio: 0 };
    this.ready = true;
  }

  // chamado de tempos em tempos: se o sistema pausou algum som ao trocar de saída (fone entrou ou saiu), retoma
  keepAlive() {
    if (!this.ready || !this.want) return;
    const chk = (p, on) => { try { if (p && on && p.playing === false) p.play(); } catch (e) {} };
    chk(this.enginePlayer, this.want.engine);
    chk(this.sirenPlayer, this.want.siren);
    chk(this.rainPlayer, this.want.rain);
    if (this.radioPlayers && this.want.radio) chk(this.radioPlayers[this.want.radio], true);
  }
  async refreshOutput() {
    await this.applyMode();
    this.keepAlive();
  }

  setRadio(idx) {
    if (!this.radioPlayers) return;
    this.radioPlayers.forEach((p, i) => {
      if (!p) return;
      try { if (i === idx) p.play(); else p.pause(); } catch (e) {}
    });
    if (this.want) this.want.radio = idx;
  }

  setRain(on) {
    if (!this.rainPlayer) return;
    try {
      if (this.want) this.want.rain = !!on;
      if (on) { this.rainPlayer.volume = 0.35; this.rainPlayer.play(); }
      else { this.rainPlayer.volume = 0; this.rainPlayer.pause(); }
    } catch (e) {}
  }
  thunder() { this._oneShot('thunder', 0.8); }
  pickup() { this._oneShot('pickup', 0.8); }
  door() { this._oneShot('door', 0.8); }

  _oneShot(key, volume = 1) {
    if (!this.ready) return;
    try {
      const p = createAudioPlayer(this.files[key]);
      p.volume = volume;
      p.play();
      // libera o player alguns segundos depois de tocar
      setTimeout(() => { try { p.remove(); } catch (e) {} }, 3500);
    } catch (e) { /* ignora falha pontual de áudio */ }
  }

  startEngine() {
    if (!this.enginePlayer) return;
    try {
      if (this.want) this.want.engine = true;
      this.enginePlayer.seekTo(0);
      this.enginePlayer.play();
    } catch (e) {}
  }
  updateEngine(speedFrac, on) {
    if (!this.enginePlayer) return;
    try {
      this.enginePlayer.volume = on ? (0.12 + speedFrac * 0.35) : 0;
      this.enginePlayer.playbackRate = 0.8 + speedFrac * 2.6;
      this.enginePlayer.shouldCorrectPitch = false; // deixa o pitch subir com a velocidade, como um motor de verdade
    } catch (e) {}
  }
  stopEngine() {
    if (!this.enginePlayer) return;
    if (this.want) this.want.engine = false;
    try { this.enginePlayer.volume = 0; this.enginePlayer.pause(); } catch (e) {}
  }

  startSiren() {
    if (!this.sirenPlayer) return;
    if (this.want) this.want.siren = true;
    try { this.sirenPlayer.seekTo(0); this.sirenPlayer.play(); } catch (e) {}
  }
  updateSiren(active, intensity) {
    if (!this.sirenPlayer) return;
    try { this.sirenPlayer.volume = active ? 0.25 + 0.15 * intensity : 0; } catch (e) {}
  }

  shoot(kind) { this._oneShot(kind === 'rifle' ? 'shot_rifle' : kind === 'shotgun' ? 'shot_shotgun' : 'shot_pistol', 0.8); }
  footstep(run) {
    if (run) { this._oneShot('footstep_run', 0.45); return; }
    this._step = ((this._step || 0) + 1 + Math.floor(Math.random() * 2)) % 3;
    this._oneShot(['footstep', 'footstep_2', 'footstep_3'][this._step], 0.45);
  }
  jump() { this._oneShot('pas_pulo', 0.8); }
  // Passos contínuos enquanto o personagem anda. superficie: areia|grama|chao|rua|casa|madeira|pocas|lama|metal
  // modo: normal | correr | furtivo | lento. Troca o som sozinho quando muda o piso ou o modo; para quando para de andar.
  walkLoop(surface, mode) {
    if (!this.ready || !this.files) return;
    const pre = mode === 'furtivo' ? 'fur_' : mode === 'lento' ? 'len_' : 'pas_';
    let key = mode === 'correr' ? 'pas_correr' : pre + surface;
    if (!this.files[key]) key = 'pas_chao';
    if (!this.files[key]) return;
    const vol = mode === 'furtivo' ? 0.45 : mode === 'lento' ? 0.6 : mode === 'correr' ? 0.8 : 0.7;
    this._walkSeen = Date.now();
    try {
      if (this._walkKey !== key) {
        if (this._walkP) { try { this._walkP.pause(); } catch (e) {} try { this._walkP.remove(); } catch (e) {} }
        const p = createAudioPlayer(this.files[key]);
        p.loop = true; p.volume = vol; p.play();
        this._walkP = p; this._walkKey = key;
      } else if (this._walkP && this._walkP.playing === false) { this._walkP.play(); }
      if (!this._walkT) this._walkT = setInterval(() => { if (this._walkP && Date.now() - (this._walkSeen || 0) > 220) this.walkStop(); }, 120);
    } catch (e) {}
  }
  walkStop() {
    try { if (this._walkP && this._walkP.playing !== false) this._walkP.pause(); } catch (e) {}
  }
  // alguns passos ao trocar de cômodo (dentro de casa e de lugares)
  stepsBurst(surface, mode, ms) {
    if (!this.ready || !this.files) return;
    const pre = mode === 'furtivo' ? 'fur_' : mode === 'lento' ? 'len_' : 'pas_';
    const key = this.files[pre + surface] ? pre + surface : 'pas_chao';
    try {
      const p = createAudioPlayer(this.files[key]);
      p.volume = mode === 'furtivo' ? 0.45 : 0.65; p.play();
      setTimeout(() => { try { p.pause(); } catch (e) {} try { p.remove(); } catch (e) {} }, ms || 1800);
    } catch (e) {}
  }
  land() { this._oneShot('land', 0.6); }
  notify() { this._oneShot('phone_notify', 0.7); }
  money() { this._oneShot('money', 0.7); }
  kiss() { this._oneShot('kiss_soft', 0.6); }
  chime() { this._oneShot('romance_chime', 0.7); }
  // toca um som em loop por alguns segundos (chuveiro, torneira, lareira, helicóptero...)
  playLoop(key, ms, volume = 0.6) {
    if (!this.ready || !this.files[key]) return;
    try {
      if (this._loops && this._loops[key]) { try { this._loops[key].remove(); } catch (e) {} clearTimeout(this._loopT && this._loopT[key]); }
      this._loops = this._loops || {}; this._loopT = this._loopT || {};
      const p = createAudioPlayer(this.files[key]);
      p.loop = true; p.volume = volume; p.play();
      this._loops[key] = p;
      this._loopT[key] = setTimeout(() => { try { p.remove(); } catch (e) {} if (this._loops[key] === p) delete this._loops[key]; }, ms);
    } catch (e) {}
  }
  // sons contínuos controlados pelo estado (torneira, chuveiro, aparelhos): ligam e desligam de verdade
  setLoop(key, on, volume = 0.5) {
    if (!this.ready || !this.files || !this.files[key]) return;
    this._hold = this._hold || {};
    try {
      if (on) {
        if (this._hold[key]) { if (this._hold[key].playing === false) this._hold[key].play(); return; }
        const p = createAudioPlayer(this.files[key]);
        p.loop = true; p.volume = volume; p.play();
        this._hold[key] = p;
      } else if (this._hold[key]) {
        const p = this._hold[key]; delete this._hold[key];
        try { p.pause(); } catch (e) {}
        try { p.remove(); } catch (e) {}
      }
    } catch (e) {}
  }
  stopAllHold() { Object.keys(this._hold || {}).forEach(k => this.setLoop(k, false)); }
  // efeitos da casa, escolhidos pelo texto do botão tocado
  houseSound(label) {
    const L = label || '';
    if (/^Abrir a geladeira/.test(L)) return this._oneShot('fridge_open', 0.7);
    if (/^Fechar a geladeira/.test(L)) return this._oneShot('fridge_close', 0.7);
    if (/micro-ondas/.test(L) && /^(Ligar|Desligar)/.test(L)) return this._oneShot('microwave_beep', 0.6);
    if (/liquidificador|batedeira/i.test(L) && /^Ligar/.test(L)) return this.setLoop('blender_loop', true, 0.5);
    if (/liquidificador|batedeira/i.test(L) && /^Desligar/.test(L)) return this.setLoop('blender_loop', false);
    if (/disjuntor/i.test(L)) return this._oneShot('breaker', 0.7);
    if (/^(Apagar|Acender) a luz/.test(L)) return this._oneShot('switch', 0.7);
    if (/^(Entrar na piscina|Mergulhar|Nadar)/.test(L)) return this._oneShot('pool_splash', 0.7);
    if (/^Acender a lareira/.test(L)) return this.playLoop('fireplace_loop', 7000, 0.5);
    if (/^(Ligar o motor|Decolar|Pousar)/.test(L)) return this.playLoop('heli_loop', 5000, 0.5);
    if (/^Dar banho em/.test(L)) return this.playLoop('shower_loop', 4500, 0.5);
    if (/^Fechar a porta do cofre/.test(L) || /^Apertar confirmar/.test(L) && !/errado/.test(L)) return this._oneShot('cofre', 0.7);
  }
  crash(intensity) { this._oneShot('crash', Math.min(1, 0.4 + intensity)); }
  // ---- sons dos lugares e da cidade ----
  keyboard() { this._oneShot('teclado', 0.6); }
  // pagamento: dinheiro conta as notas; cartão digita a senha e a maquininha imprime o comprovante
  payCash() { this._oneShot('dinheiro_contagem', 0.7); }
  payCard() { this._oneShot('atm', 0.6); setTimeout(() => this._oneShot('maquininha', 0.7), 2500); }
  atm() { this._oneShot('atm', 0.7); }
  receipt() { this._oneShot('maquininha', 0.7); }
  ambulance(ms) { this.playLoop('ambulancia', ms || 9000, 0.55); }
  fireNl(ms) { this.playLoop('bomb_nl', ms || 9000, 0.6); }
  fireGb(ms) { this.playLoop('bomb_gb', ms || 9000, 0.6); }
  policePass(ms) { this.playLoop('pol_sirene', ms || 8000, 0.45); }
  bus() { this._oneShot('onibus_freio', 0.7); }
  cardReader() { this._oneShot('leitor_cartao', 0.7); }
  turnstile() { this._oneShot('catraca', 0.7); }
  moto() { this._oneShot('moto', 0.5); }
  honks() { this._oneShot('buzinas', 0.45); }
  carHorn() { this._oneShot('buzina_carro', 0.6); }
  heist(step) { this._oneShot(step === 'alarme' ? 'heist_cofre_alarme' : step === 'sirene' ? 'heist_sirene_portas' : step === 'radio' ? 'radio_seguranca' : 'heist_radio_passos', 0.8); }
  setTraffic(on) { this.setLoop('transito', on, 0.3); }
  setBeach(on) { this.setLoop('mar_loop', on, 0.45); this.setLoop('vento_loop', on, 0.3); }
  horn() { this._oneShot('buzina_carro', 0.6); }
  reward() { this._oneShot('reward', 0.8); }
  punch() { this._oneShot('punch', 0.8); }

  vibrate(patternOrMs) {
    try { Vibration.vibrate(patternOrMs); } catch (e) {}
  }

  // endereço falado devagar, sem pressa; funciona também com o leitor de tela ligado
  speakAddress(text, rate) {
    try {
      Speech.stop();
      Speech.speak(text, { language: 'pt-BR', pitch: 1.0, rate: rate || 0.75 });
    } catch (e) {}
  }

  // mensagens do jogo na voz do jogo (sai junto com os sons, pelo fone quando ele estiver ligado)
  speakGame(text) {
    try {
      Speech.stop();
      Speech.speak(text, { language: 'pt-BR', pitch: 1.0, rate: 0.95, volume: 1.0 });
    } catch (e) {}
  }

  speak(text, radio) {
    if (!this.speechEnabled) return;
    try {
      Speech.stop();
      Speech.speak(text, {
        language: 'pt-BR',
        pitch: radio ? 0.6 : 1.0,
        rate: radio ? 1.05 : 1.0,
      });
    } catch (e) {}
  }
}

export const AudioEngine = new AudioEngineClass();
