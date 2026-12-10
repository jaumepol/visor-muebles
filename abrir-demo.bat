@echo off
REM Abre la demo del Showroom 3D de Casa Nogal.
REM Deja esta ventana abierta mientras la enseñas; ciérrala para apagarla.
cd /d "%~dp0"
start "" http://localhost:5174
node server.js
