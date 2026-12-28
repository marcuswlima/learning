# Desastres e Reconhecimentos Federais

## Download
<https://basedosdados.org/dataset/ac0ae399-fc78-4795-82ae-60c87504775f?table=e69cfe3b-60e8-41e2-8279-274043cc5ef0>


## Tabelas tratadas

- Reconhecimentos vigentes
  - Link de download funcional
- Reconhecimentos realizados
  - Link de download qubrado


## Decompactar

```Bash
##-k Keep (don't delete) input files during compression or decompression
gunzip -k br_sedec_desastres_reconhecimentos_vigentes.csv.gz 
```


## Imput MongoDB

```Bash
mongoimport \
  --uri "$URI" \
  --collection nomes \
  --type csv \
  --headerline \
  --ignoreBlanks \
  --file "$ARQUIVO" \
  --drop
```
