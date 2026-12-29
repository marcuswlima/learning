const fs = require("fs");

// Valores recebidos do .sh
const colecao = process.env.COLECAO;
const saida = process.env.SAIDA;

// Tratamento da coleção
const filtro = { "Ano de lançamento": 2017 }; // {} = todos os documentos
const projecao = { _id: 0 };                  // não exporta o _id

// Colunas do CSV, na ordem desejada
const colunas = [
  "Série",
  "Ano de lançamento",
  "Temporadas disponíveis",
  "Linguagem",
  "Genero",
  "IMDb Avaliação",
  "Classificação",
];

// Converte um valor em uma célula do CSV
function celula(valor) {
  if (valor === null || valor === undefined) return ""; // campo ausente
  if (Array.isArray(valor)) valor = valor.join("|");    // lista vira texto
  if (valor instanceof Date) valor = valor.toISOString();

  const texto = String(valor);
  return /[",\r\n]/.test(texto) ? `"${texto.replace(/"/g, '""')}"` : texto;
}

const documentos = db.getCollection(colecao).find(filtro, projecao).toArray();

const linhas = [
  colunas.map(celula).join(","),                                      // cabeçalho
  ...documentos.map((doc) => colunas.map((c) => celula(doc[c])).join(",")),
];

fs.writeFileSync(saida, linhas.join("\n") + "\n");
print(`${documentos.length} documento(s) gravado(s) em ${saida}`);
