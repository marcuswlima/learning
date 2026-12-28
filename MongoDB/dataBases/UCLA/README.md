# Voteview: votações nominais do Congresso dos EUA

## Download
<https://basedosdados.org/dataset/c68d443c-792b-4bc3-b07f-7fc53bc0614a?table=336a7aec-f2a2-4110-a4f9-d221ffa01e6b>


## Tabelas tratadas

- Membros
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
