printjson("*************");
printjson("** Aula 05 **");
printjson("*************");

const info = db.getCollectionInfos({ name: "clientes" })[0];
const schema = info?.options?.validator?.$jsonSchema;

printjson(schema);


