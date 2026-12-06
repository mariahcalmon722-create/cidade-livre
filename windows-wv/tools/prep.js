// Prepara o projeto Expo para exportar a MESMA versão do jogo do Android para a web.
const fs = require('fs');
const d = JSON.parse(fs.readFileSync('package.json', 'utf8'));
d.main = 'index.js';
fs.writeFileSync('package.json', JSON.stringify(d, null, 2));
fs.writeFileSync('app.json', JSON.stringify({ expo: { name: 'Cidade Livre', slug: 'cidade-livre', version: '1.0.0', orientation: 'default', userInterfaceStyle: 'dark',
  web: { bundler: 'metro', output: 'single', name: 'Cidade Livre', shortName: 'Cidade Livre', lang: 'pt-BR' }, plugins: ['expo-audio'] } }, null, 2));
