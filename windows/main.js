// Aplicativo do Cidade Livre para Windows: janela própria, sem barra de navegador, tudo local.
const { app, BrowserWindow, protocol, net, Menu } = require('electron');
const path = require('path');
const fs = require('fs');
const { pathToFileURL } = require('url');

app.commandLine.appendSwitch('autoplay-policy', 'no-user-gesture-required');
protocol.registerSchemesAsPrivileged([{ scheme: 'app', privileges: { standard: true, secure: true, supportFetchAPI: true, stream: true, corsEnabled: true } }]);

const root = path.join(__dirname, 'site');

app.whenReady().then(() => {
  protocol.handle('app', (req) => {
    let p = decodeURIComponent(new URL(req.url).pathname);
    if (p === '/' || p === '') p = '/index.html';
    let f = path.normalize(path.join(root, p));
    if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) f = path.join(root, 'index.html');
    return net.fetch(pathToFileURL(f).toString(), { headers: req.headers });
  });
  Menu.setApplicationMenu(null);
  const w = new BrowserWindow({ width: 1100, height: 760, backgroundColor: '#000000', autoHideMenuBar: true, title: 'Cidade Livre', webPreferences: { spellcheck: false } });
  w.webContents.setWindowOpenHandler(() => ({ action: 'deny' }));
  w.on('page-title-updated', (e) => e.preventDefault());
  w.loadURL('app://jogo/');
  w.maximize();
});
app.on('window-all-closed', () => app.quit());
