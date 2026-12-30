db.Produtos.drop();
printjson("Dropou Produtos");

db.createCollection("Produtos", {
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: ["ID", "Descrição", "Embalagem", "Quantidade", "Preço"],
      properties: {
        ID: { bsonType: "int" },
        Descrição: { bsonType: "string", maxLength: 100 },
        Embalagem: { bsonType: "string", maxLength: 100 },
        Quantidade: { bsonType: "int" },
        Preço: { bsonType: "double" },
      },
    },
  },
});

printjson("Criou Produtos");
