#!/bin/bash

mongosh --nodb --quiet --file "$(dirname "$0")/03-documentos.js"


mongoimport   \
  --uri "mongodb://192.168.122.156:27017/Alura_series" \
  --collection series \
  --file $M_GITHUB/_dados/2026/12-doze/26-vinteeseis/alura-series.json \
  --jsonArray

