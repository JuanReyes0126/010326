#!/usr/bin/env bash
# ============================================================
# Publica el proyecto en GitHub — Cooperativa San Francisco Javier, INC.
# Uso: desde la carpeta raíz del proyecto descargado:
#   bash scripts/publicar-github.sh
# Respetará .gitignore: NO sube .env, secretos ni node_modules.
# ============================================================
set -e

REPO="https://github.com/JuanReyes0126/cooperativa-san-francisco-javier.git"

echo ""
echo "→ 1/5 Inicializando repositorio local en la rama main..."
git init -b main 2>/dev/null || { git init; git checkout -b main 2>/dev/null || git branch -M main; }

echo "→ 2/5 Agregando archivos del proyecto..."
git add .

echo "→ 3/5 Creando el commit..."
git commit -m "Sitio institucional — Cooperativa San Francisco Javier, INC." || echo "   (ya existía un commit, continuando)"

echo "→ 4/5 Configurando remote origin: $REPO"
git remote remove origin 2>/dev/null || true
git remote add origin "$REPO"

echo "→ 5/5 Publicando en la rama main..."
git push -u origin main

echo ""
echo "✅ ¡Listo! Tu sitio está publicado en:"
echo "   https://github.com/JuanReyes0126/cooperativa-san-francisco-javier"
echo ""
echo "Siguiente paso: conéctalo a Vercel (vercel.com → Add New → Project)"
echo "para obtener tu enlace público en ~1 minuto."
