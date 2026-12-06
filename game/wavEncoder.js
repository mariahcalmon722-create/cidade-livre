// Gera arquivos WAV (PCM 16-bit) inteiramente por código, na hora que o app
// abre. Nenhum som é pré-gravado: as formas de onda (seno, dente-de-serra,
// ruído branco) são calculadas amostra por amostra em JavaScript. Isso é o
// equivalente, em React Native puro, ao "motor de áudio" que no navegador
// seria feito com osciladores da Web Audio API — aqui não existe essa API,
// então fabricamos o WAV uma vez e tocamos com expo-audio.

const SAMPLE_RATE = 22050; // suficiente para efeitos curtos, arquivo pequeno

// Retorna um Uint8Array com o WAV completo (cabeçalho RIFF + amostras PCM16).
// expo-file-system aceita gravar um Uint8Array diretamente em disco
// (file.write(bytes)), então não precisamos passar por base64.
function encodeWavBytes(samplesLeft, samplesRight) {
  const numChannels = samplesRight ? 2 : 1;
  const numFrames = samplesLeft.length;
  const bytesPerSample = 2;
  const blockAlign = numChannels * bytesPerSample;
  const dataSize = numFrames * blockAlign;
  const buffer = new ArrayBuffer(44 + dataSize);
  const view = new DataView(buffer);

  function writeStr(offset, str) {
    for (let i = 0; i < str.length; i++) view.setUint8(offset + i, str.charCodeAt(i));
  }

  writeStr(0, 'RIFF');
  view.setUint32(4, 36 + dataSize, true);
  writeStr(8, 'WAVE');
  writeStr(12, 'fmt ');
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true); // PCM
  view.setUint16(22, numChannels, true);
  view.setUint32(24, SAMPLE_RATE, true);
  view.setUint32(28, SAMPLE_RATE * blockAlign, true);
  view.setUint16(32, blockAlign, true);
  view.setUint16(34, 16, true);
  writeStr(36, 'data');
  view.setUint32(40, dataSize, true);

  let offset = 44;
  for (let i = 0; i < numFrames; i++) {
    const l = Math.max(-1, Math.min(1, samplesLeft[i]));
    view.setInt16(offset, l < 0 ? l * 0x8000 : l * 0x7fff, true);
    offset += 2;
    if (numChannels === 2) {
      const r = Math.max(-1, Math.min(1, samplesRight[i]));
      view.setInt16(offset, r < 0 ? r * 0x8000 : r * 0x7fff, true);
      offset += 2;
    }
  }

  return new Uint8Array(buffer);
}

function envelope(i, n, attack, release) {
  const a = attack * n, r = release * n;
  if (i < a) return i / a;
  if (i > n - r) return Math.max(0, (n - i) / r);
  return 1;
}

/** Onda periódica simples: 'sine' | 'sawtooth' | 'square' */
export function tone(freq, duration, type = 'sine', opts = {}) {
  const n = Math.floor(SAMPLE_RATE * duration);
  const out = new Float32Array(n);
  const vol = opts.volume ?? 0.5;
  for (let i = 0; i < n; i++) {
    const t = i / SAMPLE_RATE;
    const phase = (t * freq) % 1;
    let s = 0;
    if (type === 'sine') s = Math.sin(2 * Math.PI * phase);
    else if (type === 'sawtooth') s = 2 * (phase - Math.floor(phase + 0.5));
    else if (type === 'square') s = phase < 0.5 ? 1 : -1;
    out[i] = s * vol * envelope(i, n, opts.attack ?? 0.02, opts.release ?? 0.15);
  }
  return out;
}

/** Ruído branco (usado em tiros, batidas, passos) */
export function noise(duration, opts = {}) {
  const n = Math.floor(SAMPLE_RATE * duration);
  const out = new Float32Array(n);
  const vol = opts.volume ?? 0.5;
  for (let i = 0; i < n; i++) {
    out[i] = (Math.random() * 2 - 1) * vol * envelope(i, n, opts.attack ?? 0.005, opts.release ?? 0.3);
  }
  return out;
}

/** Varredura de frequência (sirene) */
export function sweep(freqA, freqB, duration, opts = {}) {
  const n = Math.floor(SAMPLE_RATE * duration);
  const out = new Float32Array(n);
  const vol = opts.volume ?? 0.4;
  let phase = 0;
  for (let i = 0; i < n; i++) {
    const t = i / n;
    const freq = freqA + (freqB - freqA) * (0.5 - 0.5 * Math.cos(2 * Math.PI * t)); // vai e volta suave
    phase += freq / SAMPLE_RATE;
    out[i] = Math.sin(2 * Math.PI * phase) * vol;
  }
  return out;
}

export function mix(...buffers) {
  const n = Math.max(...buffers.map(b => b.length));
  const out = new Float32Array(n);
  for (const b of buffers) for (let i = 0; i < b.length; i++) out[i] += b[i];
  return out;
}

export function concat(...buffers) {
  const n = buffers.reduce((a, b) => a + b.length, 0);
  const out = new Float32Array(n);
  let o = 0;
  for (const b of buffers) { out.set(b, o); o += b.length; }
  return out;
}

export function silence(duration) {
  return new Float32Array(Math.floor(SAMPLE_RATE * duration));
}

export function toWavBytes(monoBuffer) {
  return encodeWavBytes(monoBuffer, null);
}

/** Gera um WAV com panning L/R fixo alternado ao longo do tempo (usado na sirene) */
export function toWavBytesPanned(monoBuffer, panLfoHz) {
  const n = monoBuffer.length;
  const left = new Float32Array(n);
  const right = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    const t = i / SAMPLE_RATE;
    const pan = Math.sin(2 * Math.PI * panLfoHz * t); // -1..1
    left[i] = monoBuffer[i] * (pan < 0 ? 1 : 1 - pan);
    right[i] = monoBuffer[i] * (pan > 0 ? 1 : 1 + pan);
  }
  return encodeWavBytes(left, right);
}

export { SAMPLE_RATE };
