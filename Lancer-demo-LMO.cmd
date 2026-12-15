@echo off
rem Ouvre la démonstration du Portail La Mêlée Ouverte : double-cliquer sur ce fichier.
rem Il lance le petit serveur local (Node.js) puis ouvre le bureau dans une fenêtre d’application.
chcp 65001 >nul
cd /d "%~dp0"
where node >nul 2>nul || (echo Node.js est introuvable : installez-le depuis https://nodejs.org puis relancez ce fichier. & pause & exit /b 1)
rem Serveur dans une fenêtre réduite ; s’il tourne déjà, cette seconde copie s’arrête toute seule.
start "Serveur de la démonstration LMO" /min node outils\serveur-local.js app
timeout /t 2 /nobreak >nul
rem Fenêtre sans barre d’adresse avec Edge ; sinon le navigateur par défaut.
reg query "HKLM\SOFTWARE\Microsoft\Windows\CurrentVersion\App Paths\msedge.exe" >nul 2>nul && (start "" msedge --app=http://localhost:8765/) || start "" http://localhost:8765/
rem Pour arrêter la démonstration : fermer la fenêtre réduite « Serveur de la démonstration LMO ».
