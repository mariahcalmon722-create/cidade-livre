#!/data/data/com.termux/files/usr/bin/bash
set -e
SRC="$HOME/clean-src"
cd ~
rm -rf cidade-livre-web
npx --yes create-expo-app@latest cidade-livre-web --template blank --no-install --yes
cd cidade-livre-web
rm -rf src app App.tsx App.js index.js index.ts index.tsx
cp "$SRC/App.js" "$SRC/index.js" .
cp -r "$SRC/game" ./game

python3 <<'PY'
import json
d = json.load(open('package.json'))
d['main'] = 'index.js'
json.dump(d, open('package.json', 'w'), indent=2)
json.dump({"expo": {"name": "Cidade Livre", "slug": "cidade-livre", "version": "1.0.0", "orientation": "default", "userInterfaceStyle": "dark",
  "web": {"bundler": "metro", "output": "single", "name": "Cidade Livre", "shortName": "Cidade Livre", "lang": "pt-BR"},
  "plugins": ["expo-audio"]}}, open('app.json', 'w'), indent=2)
PY

npm install
npx expo install expo-audio expo-asset expo-file-system expo-speech expo-status-bar react-dom react-native-web @expo/metro-runtime
npx expo export --platform web

APP="$HOME/cidade-livre-exe"
rm -rf "$APP" "$HOME/cidade-livre-windows"
mkdir -p "$APP/site"
cp -r dist/* "$APP/site/"
cp "$SRC/windows/main.js" "$SRC/windows/package.json" "$APP/"
cd "$APP"
npx --yes @electron/packager . "Cidade Livre" --platform=win32 --arch=x64 --electron-version=33.2.1 --out="$HOME/cidade-livre-windows" --overwrite --no-prune
PK="$HOME/cidade-livre-windows/Cidade Livre-win32-x64"
cp "$SRC/windows/LEIA-ME.txt" "$SRC/windows/CREDITOS-SONS-DE-PASSOS.txt" "$SRC/windows/Instalar Cidade Livre.bat" "$SRC/windows/Desinstalar Cidade Livre.bat" "$PK/"
mkdir -p ~/storage/downloads
python3 - <<'PY'
import os, zipfile
home = os.path.expanduser('~')
pk = os.path.join(home, 'cidade-livre-windows', 'Cidade Livre-win32-x64')
dst = os.path.join(home, 'storage', 'downloads', 'cidade-livre-windows.zip')
with zipfile.ZipFile(dst, 'w', zipfile.ZIP_DEFLATED) as z:
    for r, _, fs in os.walk(pk):
        for f in fs:
            p = os.path.join(r, f)
            z.write(p, os.path.join('Cidade Livre', os.path.relpath(p, pk)))
print('Pronto:', dst)
PY
echo "Aplicativo para Windows pronto em Downloads: cidade-livre-windows.zip. Copie para o computador, extraia e abra Instalar Cidade Livre.bat."
