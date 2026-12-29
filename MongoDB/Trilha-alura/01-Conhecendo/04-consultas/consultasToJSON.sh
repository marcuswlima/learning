#!/bin/bash
set -euo pipefail
cd "$(dirname "$0")"

################################
## Config Host MontoDB
################################
HOST=192.168.122.156
PORT=27017

################################
## Config DataBase
################################
DATABASE=Alura_series
URI="${MONGO_URI:-mongodb://$HOST:$PORT/$DATABASE}"

################################
## Gerar CSV
################################
export COLECAO="series"
export SAIDA="series.csv"

mongosh "$URI" --quiet --file "consultaToJSON.js"

