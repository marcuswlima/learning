db.runCommand({
  collMod: "clientes",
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
          maxLength:14,
          minLength:14,
          description: "informe corretamente o cpf do cliente na conta",
        },
      },
    },
  },
})