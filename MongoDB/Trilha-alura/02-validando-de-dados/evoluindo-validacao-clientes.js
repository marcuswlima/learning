db.runCommand({
  collMod: "clientes",
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: ["nome", "cpf", "status_civil", "data_nascimento", "endereco"],
      properties: {
        nome: {
          bsonType: "string",
          maxLength:150,
          description: "informe corretamente o nome do cliente",
        },
        cpf: {
          bsonType: "string",
          maxLength:14,
          minLength:14,
          description: "informe corretamente o cpf do cliente",
        },
        status_civil: {
          bsonType: "string",
          enum: [
            "Solteiro(a)",
            "Casado(a)",
            "Separado(a)",
            "Divorciado(a)",
            "Viúvo(a)",
          ],
          description: "informe corretamente o status civil do cliente",
        },
        data_nascimento: {
          bsonType: "string",
          description: "informe corretamente a data de nascimento do cliente",
        },
        endereco: {
          bsonType: "string",
          maxLength:150,
          description: "informe corretamente o endereço do cliente",
        },
      },
    },
  },
});
