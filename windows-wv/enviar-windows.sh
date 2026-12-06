#!/data/data/com.termux/files/usr/bin/bash
# Envia o projeto .NET para o GitHub, que compila o .exe do Windows, e baixa o resultado.
set -e
cd "$HOME/clean-src/windows-wv"
rm -rf jogo && mkdir jogo && cp ../App.js ../index.js jogo/ && cp -r ../game jogo/game
pkg install -y git gh zip >/dev/null 2>&1 || true
if ! gh auth status >/dev/null 2>&1; then
  echo "Entre na sua conta do GitHub. Siga as instruções na tela (abra o link e digite o código)."
  gh auth login -p https -w -s workflow
fi
if ! gh auth status 2>&1 | grep -q workflow; then gh auth refresh -h github.com -s workflow; fi
gh auth setup-git
USERNAME=$(gh api user -q .login)
REPO=cidade-livre-windows-wv
rm -rf .git
git init -q
git checkout -q -B main
git add -A
git -c user.email="mariah@example.com" -c user.name="Mariah" commit -qm "Cidade Livre para Windows"
if ! gh repo view "$USERNAME/$REPO" >/dev/null 2>&1; then gh repo create "$REPO" --private >/dev/null; fi
git remote remove origin 2>/dev/null || true
git remote add origin "https://github.com/$USERNAME/$REPO.git"
git push -q -f origin main
echo "Enviado. Aguardando o GitHub compilar o programa (leva uns 3 a 6 minutos)..."
RUN=""
for i in $(seq 1 30); do
  RUN=$(gh run list -R "$USERNAME/$REPO" -L 1 --json databaseId -q '.[0].databaseId' 2>/dev/null || true)
  [ -n "$RUN" ] && break
  sleep 4
done
[ -n "$RUN" ] || { echo "Não encontrei a compilação. Abra github.com/$USERNAME/$REPO/actions"; exit 1; }
gh run watch "$RUN" -R "$USERNAME/$REPO" --exit-status || { echo "A compilação falhou. Veja: gh run view $RUN -R $USERNAME/$REPO --log-failed"; gh run view "$RUN" -R "$USERNAME/$REPO" --log-failed | tail -40; exit 1; }
rm -rf "$HOME/cl-win" && mkdir -p "$HOME/cl-win"
gh run download "$RUN" -R "$USERNAME/$REPO" -n cidade-livre-windows -D "$HOME/cl-win"
mkdir -p "$HOME/storage/downloads"
python3 - <<'PY'
import os, zipfile
home = os.path.expanduser('~')
src = os.path.join(home, 'cl-win')
dst = os.path.join(home, 'storage', 'downloads', 'cidade-livre-windows.zip')
with zipfile.ZipFile(dst, 'w', zipfile.ZIP_DEFLATED) as z:
    for r, _, fs in os.walk(src):
        for f in fs:
            p = os.path.join(r, f)
            z.write(p, os.path.join('Cidade Livre', os.path.relpath(p, src)))
print('Pronto:', dst)
PY
echo "Aplicativo para Windows pronto em Downloads: cidade-livre-windows.zip. Copie para o computador, extraia e abra Instalar Cidade Livre.bat."
