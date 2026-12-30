db.contas.drop();
printjson("Dropou contas");

db.createCollection("contas", {
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: ["Numero_Conta", "Tipo", "CPF"],
      properties: {
        Numero_Conta: {
          bsonType: "string",
          description: "informe corretamente o numero da conta",
        },
        Tipo: {
          bsonType: "string",
          enum: ["Conta corrente", "Conta poupança", "Conta salário"],
          description: "informe corretamente o tipo da conta",
        },
        CPF: {
          bsonType: "string",
          description: "informe corretamente o cpf do cliente na conta",
        },
      },
    },
  },
});

printjson("Criou Contas com validação");

db.contas.insertOne({
  Numero_Conta: "04938-1",
  Agência: "5575",
  Tipo: "Conta salário",
  CPF: "207.588.703-96",
  Valor: 308,
});


printjson("Inseriu 1 conta");
