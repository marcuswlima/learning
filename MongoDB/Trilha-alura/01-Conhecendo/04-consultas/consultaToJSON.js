const fs = require("fs");

// Valores recebidos do .sh
const colecao = process.env.COLECAO;
const saida = process.env.SAIDA;


//tratamento do colecao
const filtro = {"Ano de lançamento": 2018};            // {} = todos os documentos
const projecao = { _id: 0 };  // não exporta o _id

const documentos = db.getCollection(colecao).find(filtro, projecao).toArray();

fs.writeFileSync(saida, EJSON.stringify(documentos, null, 2) + "\n");
print(`${documentos.length} documento(s) gravado(s) em ${saida}`);

