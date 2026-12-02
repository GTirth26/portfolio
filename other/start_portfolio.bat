@echo off
title GANDHI TIRTH - PORTFOLIO LAUNCHER
color 0F

echo =======================================================
echo          LAUNCHING GANDHI TIRTH PORTFOLIO          
echo =======================================================
echo.

cd /d "%~dp0..\frontend"

echo [1/2] Starting Vite Dev Server on Port 5173...
start "PORTFOLIO-VITE" /d "%~dp0..\frontend" cmd /k npm run dev

echo [2/2] Waiting for server to initialize...
ping 127.0.0.1 -n 3 >nul

echo.
echo =======================================================
echo    OPENING PORTFOLIO IN GOOGLE CHROME...
echo =======================================================
echo.

start chrome "http://localhost:5173" || start "" "http://localhost:5173"

exit
