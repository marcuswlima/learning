#!/bin/bash
set -euo pipefail

################################
## Config Log
################################
cd "$(dirname "$0")"
LOG="SEDEC_$(date +%Y%m%d_%H%M%S).log"

exec > >(tee -a "$LOG") 2>&1

trap 'rc=$?; echo "[$(date "+%F %T")] Fim (código de saída: $rc)"' EXIT
echo "[$(date "+%F %T")] Início da importação"

################################
## Config MontoDB
################################
HOST=192.168.122.156
PORT=27017

################################
## Config DataBase
################################
DATABASE=SEDEC
URI="${MONGO_URI:-mongodb://$HOST:$PORT/$DATABASE}"

################################
## Descompactar
################################
#gunzip -kf br_sedec_desastres_reconhecimentos_vigentes.csv.gz 


################################
## Insert MontoDB
################################
COLLECTION="reconhecimentoVigente"
DADOS="br_sedec_desastres_reconhecimentos_vigentes.csv"

mongoimport \
  --uri "$URI" \
  --collection $COLLECTION \
  --file "$DADOS" \
  --type csv \
  --headerline \
  --ignoreBlanks \
  --drop \
  --verbose=2

