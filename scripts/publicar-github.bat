@echo off
REM ============================================================
REM Publica el proyecto en GitHub — Cooperativa San Francisco Javier, INC.
REM Uso: haz doble clic en este archivo (o ejecútalo desde la
REM carpeta raíz del proyecto descargado).
REM Respetará .gitignore: NO sube .env, secretos ni node_modules.
REM ============================================================
setlocal
set REPO=https://github.com/JuanReyes0126/cooperativa-san-francisco-javier.git

echo.
echo -^> 1/5 Inicializando repositorio local en la rama main...
git init -b main >nul 2>&1 || git init
git checkout -b main >nul 2>&1 || git branch -M main

echo -^> 2/5 Agregando archivos del proyecto...
git add .

echo -^> 3/5 Creando el commit...
git commit -m "Sitio institucional — Cooperativa San Francisco Javier, INC." >nul 2>&1

echo -^> 4/5 Configurando remote origin: %REPO%
git remote remove origin >nul 2>&1
git remote add origin %REPO%

echo -^> 5/5 Publicando en la rama main...
git push -u origin main
if errorlevel 1 (
  echo.
  echo X No se pudo publicar. Verifica que Git este instalado
  echo   y que estes autenticado con GitHub (usa un Personal Access Token).
  pause
  exit /b 1
)

echo.
echo LISTO! Tu sitio esta publicado en:
echo    https://github.com/JuanReyes0126/cooperativa-san-francisco-javier
echo.
echo Siguiente paso: conectalo a Vercel (vercel.com) para tu enlace publico.
pause
