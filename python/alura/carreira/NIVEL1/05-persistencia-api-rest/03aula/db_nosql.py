from pymongo import MongoClient

URI = "mongodb://192.168.122.156:27017"

servidor = MongoClient(URI, serverSelectionTimeoutMS=5000)
banco_de_dados = servidor["showbank"]
colecao_clientes = banco_de_dados["clientes"]

clientes = list(colecao_clientes.find())

print(clientes)
'''
/*
from pymongo import MongoClient
from pymongo.errors import PyMongoError

URI = "mongodb://192.168.122.156:27017"

try:
    with MongoClient(URI, serverSelectionTimeoutMS=5000) as client:
        for nome in client.list_database_names():
            print(nome)
except PyMongoError as erro:
    print(f"Erro ao acessar o MongoDB: {erro}")
*/
'''