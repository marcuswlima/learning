#!/bin/bash
set -euo pipefail

URI="${MONGO_URI:-mongodb://192.168.122.156:27017/Alura_series}"
PASTA="$(cd "$(dirname "$0")" && pwd)"
DADOS="$M_GITHUB/_dados/2026/12-doze/26-vinteeseis/alura-series.json"

# Valida tudo antes de o .js apagar a coleção
command -v mongoimport >/dev/null || { echo "mongoimport não instalado" >&2; exit 1; }
[[ -f "$DADOS" ]] || { echo "Arquivo não encontrado: $DADOS" >&2; exit 1; }

echo "$URI"
mongosh "$URI" --quiet --file "$PASTA/03-documentos.js"
mongoimport --uri "$URI" --collection series --file "$DADOS" --jsonArray
mongosh "$URI" --quiet --eval 'print("Total:", db.series.countDocuments())'
