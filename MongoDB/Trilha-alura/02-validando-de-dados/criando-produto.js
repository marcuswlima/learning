db.createCollection("Produtos", {
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: ["ID", "Descrição", "Embalagem", "Quantidade", "Preço"],
      properties: {
        ID: { bsonType: "int" },
        Descrição: { bsonType: "string" },
        Embalagem: { bsonType: "string" },
        Quantidade: { bsonType: "int" },
        Preço: { bsonType: "double" },
      },
    },
  },
});
