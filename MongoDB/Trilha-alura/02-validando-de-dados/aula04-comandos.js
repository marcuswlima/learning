printjson("*************");
printjson("** Aula 04 **");
printjson("*************");

//Evoluiu a validação de cliente
db.runCommand({
  collMod: "clientes",
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: ["nome", "cpf", "status_civil", "data_nascimento", "endereco"],
      properties: {
        nome: {
          bsonType: "string",
          maxLength: 150,
          description: "informe corretamente o nome do cliente",
        },
        cpf: {
          bsonType: "string",
          maxLength: 14,
          minLength: 14,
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
          maxLength: 150,
          description: "informe corretamente o endereço do cliente",
        },
      },
    },
  },
});
printjson("Evoluiu a validação de cliente");

//Evoluiu a validação de Conta
db.runCommand({
  collMod: "contas",
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: ["Numero_Conta", "Tipo", "CPF"],
      properties: {
        Numero_Conta: {
          bsonType: "string",
          maxLength: 14,
          description: "informe corretamente o numero da conta",
        },
        Tipo: {
          bsonType: "string",
          enum: ["Conta corrente", "Conta poupança", "Conta salário"],
          description: "informe corretamente o tipo da conta",
        },
        CPF: {
          bsonType: "string",
          maxLength: 14,
          minLength: 14,
          description: "informe corretamente o cpf do cliente na conta",
        },
      },
    },
  },
});

printjson("Evoluiu a validação de Contas");

//Evoluiu a validação de cliente
// 1) additionalProperties
// 2) Informar campos que podem ser nulos
// 3) Validar campo _id

db.runCommand({
  collMod: "clientes",
  validator: {
    $jsonSchema: {
      bsonType: "object",
      additionalProperties: false,
      required: [
        "_id",
        "nome",
        "cpf",
        "status_civil",
        "data_nascimento",
        "endereco",
        "genero",
        "profissao",
      ],
      properties: {
        _id: { bsonType: "objectId" },
        nome: {
          bsonType: "string",
          maxLength: 150,
          description: "informe corretamente o nome do cliente",
        },
        cpf: {
          bsonType: "string",
          maxLength: 14,
          minLength: 14,
          description: "informe corretamente o cpf do cliente",
        },
        status_civil: {
          bsonType: "string",
          enum: STATUS_CIVIL,
          description: "informe corretamente o status civil do cliente",
        },
        data_nascimento: {
          bsonType: ["string", "null"],
          description: "informe corretamente a data de nascimento do cliente",
        },
        endereco: {
          bsonType: "string",
          maxLength: 150,
          description: "informe corretamente o endereço do cliente",
        },
        genero: {
          bsonType: "string",
          maxLength: 50,
          description: "informe corretamente o genero do cliente",
        },
        profissao: {
          bsonType: "string",
          maxLength: 50,
          description: "informe corretamente o profissao do cliente",
        },
      },
    },
  },
});
printjson("Evoluiu a validação de cliente");

db.runCommand({
  collMod: "contas",
  validator: {
    $jsonSchema: {
      bsonType: "object",
      additionalProperties: false,
      required: ["_id", "Numero_Conta", "Tipo", "CPF", "Valor",'Agencia'],
      properties: {
        _id: { bsonType: "objectId" },
        Numero_Conta: {
          bsonType: "string",
          maxLength: 14,
          description: "informe corretamente o numero da conta",
        },
        Tipo: {
          bsonType: "string",
          enum: ["Conta corrente", "Conta poupança", "Conta salário"],
          description: "informe corretamente o tipo da conta",
        },
        CPF: {
          bsonType: "string",
          maxLength: 14,
          minLength: 14,
          description: "informe corretamente o cpf do cliente na conta",
        },
        Agencia: {
          bsonType: "string",
          description: "informe corretamente a agencia do cliente na conta",
        },
        Valor: {
          bsonType: "double",
          description: "informe corretamente o valor da conta",
        },
      },
    },
  },
  validationLevel: 'moderate',
});
printjson("Evoluiu a validação de Contas");

//inserindo em clientes
db.clientes.insertOne({
  nome: "Filipe Leonardo Corte Real",
  cpf: "280.448.684-29",
  genero: "Masculino",
  profissao: "Surpevisor de vendas comercial",
  data_nascimento: null,
  endereco:
    "Avenida Aeroclube, número 156, Tambor, Campina Grande, PB, 58414-710",
  status_civil: "Casado(a)",
});
printjson("Inseriu 1 cliente");

//a conta respectiva
db.contas.insertOne({
  Numero_Conta: "1234177-7",
  Agencia: "0944",
  Tipo: "Conta poupança",
  CPF: "280.448.684-29",
  Valor: 141.1,
});
printjson("Inseriu 1 conta");

