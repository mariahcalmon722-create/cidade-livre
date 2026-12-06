#!/data/data/com.termux/files/usr/bin/bash
set -e
SRC="$HOME/clean-src"
OLD_ID=""
for d in cidade-livre2 cidade-livre; do
  if [ -z "$OLD_ID" ] && [ -f "$HOME/$d/app.json" ]; then
    OLD_ID=$(python3 -c "import json,os; p=os.path.expanduser('~/$d/app.json'); print(json.load(open(p))['expo']['extra']['eas']['projectId'])" 2>/dev/null || true)
  fi
done

cd ~
rm -rf cidade-livre2
npx --yes create-expo-app@latest cidade-livre2 --template blank --no-install --yes
cd cidade-livre2
rm -rf src app App.tsx App.js index.js index.ts index.tsx
cp "$SRC/App.js" "$SRC/index.js" "$SRC/eas.json" "$SRC/.easignore" .
cp -r "$SRC/game" ./game

python3 - "$OLD_ID" <<'PY'
import json, sys
pid = sys.argv[1]
d = json.load(open('package.json'))
d['main'] = 'index.js'
json.dump(d, open('package.json', 'w'), indent=2)
expo = {
  "name": "Cidade Livre",
  "slug": "cidade-livre",
  "version": "1.0.0",
  "orientation": "portrait",
  "userInterfaceStyle": "dark",
  "android": {"package": "com.mariah.cidadelivre", "permissions": ["VIBRATE"]},
  "plugins": ["expo-audio"]
}
if pid:
    expo["extra"] = {"eas": {"projectId": pid}}
json.dump({"expo": expo}, open('app.json', 'w'), indent=2)
print('config ok')
PY

npm install
npx expo install expo-audio expo-asset expo-file-system expo-speech expo-status-bar
printf 'node_modules/\n.expo/\n' >> .gitignore
git init -q
git add -A
git -c user.email=mariah@example.com -c user.name=Mariah commit -qm jogo
EAS_SKIP_AUTO_FINGERPRINT=1 eas build -p android --profile preview
