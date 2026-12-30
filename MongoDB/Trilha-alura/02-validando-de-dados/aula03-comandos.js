printjson("*************");
printjson("** Aula 03 **");
printjson("*************");

db.clientes.drop();
printjson("Dropou Clientes");
db.contas.drop();
printjson("Dropou contas");


const STATUS_CIVIL = [
  "Solteiro(a)",
  "Casado(a)",
  "Separado(a)",
  "Divorciado(a)",
  "Viúvo(a)",
];


//Criou Cliente com validação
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

//Criou Contas com validação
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

db.contas.insertOne({
  Numero_Conta: "04938-1",
  Agência: "5575",
  Tipo: "Conta salário",
  CPF: "207.588.703-96",
  Valor: 308,
});
printjson("Inseriu 1 conta");

//mais 1 cliente
db.clientes.insertOne({
  nome: "Cauê Luan da Paz",
  cpf: "426.239.760-23",
  data_nascimento: "16/02/1967",
  genero: "Masculino",
  profissao: "Vendedor em comércio atacadista",
  endereco:
    "Rua Vinte e Quatro, número 121, Três Vendas, Pelotas, RS, 96071-380",
  status_civil: "Casado(a)",
});
printjson("Inseriu 1 cliente");

//a conta respectiva
db.contas.insertOne({
  Numero_Conta: "0265177-7",
  Agência: "0944",
  Tipo: "Conta salário",
  CPF: "426.239.760-23",
  Valor: "1411",
});
printjson("Inseriu 1 conta");

