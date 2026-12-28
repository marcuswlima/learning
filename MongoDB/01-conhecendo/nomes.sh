#!/bin/bash
set -euo pipefail

URI="${MONGO_URI:-mongodb://192.168.122.156:27017/nomes}"
PASTA="$(cd "$(dirname "$0")" && pwd)"
DADOS="$M_GITHUB/_dados/2026/12-doze/26-vinteeseis"

# Valida tudo antes de o .js apagar a coleção
command -v mongoimport >/dev/null || { echo "mongoimport não instalado" >&2; exit 1; }

################################3
## Nomes
################################3
ARQUIVO="$DADOS/nomes.csv"
[[ -f "$ARQUIVO" ]] || { echo "Arquivo não encontrado: $ARQUIVO" >&2; exit 1; }
mongoimport \
  --uri "$URI" \
  --collection nomes \
  --type csv \
  --headerline \
  --ignoreBlanks \
  --file "$ARQUIVO" \
  --drop

################################3
## grupos
################################3
ARQUIVO="$DADOS/grupos.csv"
[[ -f "$ARQUIVO" ]] || { echo "Arquivo não encontrado: $ARQUIVO" >&2; exit 1; }
mongoimport \
  --uri "$URI" \
  --collection grupos \
  --type csv \
  --headerline \
  --ignoreBlanks \
  --file "$ARQUIVO" \
  --drop
