db.clientes.drop();
printjson("Dropou Clientes");

const STATUS_CIVIL = [
  "Solteiro(a)",
  "Casado(a)",
  "Separado(a)",
  "Divorciado(a)",
  "Viúvo(a)",
];

db.createCollection("clientes", {
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: ["nome", "cpf", "status_civil", "data_nascimento", "endereco"],
      properties: {
        nome: {
          bsonType: "string",
          description: "informe corretamente o nome do cliente",
        },
        cpf: {
          bsonType: "string",
          description: "informe corretamente o cpf do cliente",
        },
        status_civil: {
          bsonType: "string",
          enum: STATUS_CIVIL,
          description: "informe corretamente o status civil do cliente",
        },
        data_nascimento: {
          bsonType: "string",
          description: "informe corretamente a data de nascimento do cliente",
        },
        endereco: {
          bsonType: "string",
          description: "informe corretamente o endereço do cliente",
        },
      },
    },
  },
});

printjson("Criou Cliente com validação");

db.clientes.insertOne({
  nome: "Allana Esther Lara Monteiro",
  cpf: "207.588.7003-96",
  data_nascimento: "15/03/1962",
  genero: "Feminino",
  profissao: "Servente de obras",
  endereco:
    "Rua Deputado João Moura Santos, número 155, Matadouro, Teresina, PI, 64004-340",
  status_civil: "Divorciado(a)",
});

printjson("Inseriu 1 cliente");


/*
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
          enum: STATUS_CIVIL,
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


printjson("Evoluiu a validação de cliente");
*/
