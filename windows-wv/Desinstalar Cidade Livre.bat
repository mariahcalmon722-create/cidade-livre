@echo off
chcp 65001 >nul
set "DEST=%LOCALAPPDATA%\Programs\Cidade Livre"
taskkill /f /im "Cidade Livre.exe" >nul 2>nul
del "%USERPROFILE%\Desktop\Cidade Livre.lnk" >nul 2>nul
del "%APPDATA%\Microsoft\Windows\Start Menu\Programs\Cidade Livre.lnk" >nul 2>nul
cd /d "%TEMP%"
rmdir /s /q "%DEST%" >nul 2>nul
echo O Cidade Livre foi desinstalado. Seu progresso salvo foi mantido.
echo Para apagar também o progresso, exclua a pasta "%APPDATA%\Cidade Livre".
pause
