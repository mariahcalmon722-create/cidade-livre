@echo off
chcp 65001 >nul
title Instalando o Cidade Livre
set "DEST=%LOCALAPPDATA%\Programs\Cidade Livre"
echo Instalando o Cidade Livre em:
echo %DEST%
echo.
reg query "HKLM\SOFTWARE\WOW6432Node\Microsoft\EdgeUpdate\Clients\{F3017226-FE2A-4295-8BDF-00C3A9A7E4C5}" >nul 2>nul
if errorlevel 1 reg query "HKCU\Software\Microsoft\EdgeUpdate\Clients\{F3017226-FE2A-4295-8BDF-00C3A9A7E4C5}" >nul 2>nul
if errorlevel 1 (
  echo Instalando o componente WebView2 da Microsoft, necessario para o jogo. Precisa de internet so desta vez...
  powershell -NoProfile -ExecutionPolicy Bypass -Command "Invoke-WebRequest 'https://go.microsoft.com/fwlink/p/?LinkId=2124703' -OutFile $env:TEMP\wv2.exe; Start-Process $env:TEMP\wv2.exe -ArgumentList '/silent /install' -Wait"
)
taskkill /f /im "Cidade Livre.exe" >nul 2>nul
if exist "%DEST%" rmdir /s /q "%DEST%"
mkdir "%DEST%"
xcopy "%~dp0*" "%DEST%\" /e /i /y /q >nul
if errorlevel 1 (
  echo Nao foi possivel copiar os arquivos. Extraia o ZIP inteiro antes de instalar e tente de novo.
  pause
  exit /b 1
)
del "%DEST%\Instalar Cidade Livre.bat" >nul 2>nul
powershell -NoProfile -ExecutionPolicy Bypass -Command "$s=New-Object -ComObject WScript.Shell; foreach($p in @([Environment]::GetFolderPath('Desktop'),[Environment]::GetFolderPath('Programs'))){ $l=$s.CreateShortcut((Join-Path $p 'Cidade Livre.lnk')); $l.TargetPath='%DEST%\Cidade Livre.exe'; $l.WorkingDirectory='%DEST%'; $l.Description='Cidade Livre'; $l.Save() }"
echo.
echo Pronto! O Cidade Livre foi instalado.
echo Ha um atalho "Cidade Livre" na Area de Trabalho e no Menu Iniciar.
echo O jogo vai abrir agora.
start "" "%DEST%\Cidade Livre.exe"
timeout /t 4 >nul
