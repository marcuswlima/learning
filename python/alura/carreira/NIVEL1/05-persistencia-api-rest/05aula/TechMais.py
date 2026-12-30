import sqlite3
from pathlib import Path

DATABASE_PATH="/home/marcuswlima/Developer/github/_dados/2026/12-doze/30-trinta/loja.db"

def eliminar_banco()->None:
    Path(DATABASE_PATH).unlink(missing_ok=True)  # não dá erro se o arquivo não existir

def conectar()->sqlite3.connect:
    banco = sqlite3.connect(DATABASE_PATH)
    return banco

def criar_tabela_produto()->None:
    banco = conectar()
    create_table = banco.cursor()
    create_table.execute(
        """
            CREATE TABLE IF NOT EXISTS produto(
                id INTEGER PRIMARY KEY,
                nome TEXT,
                preco double)
        """
    )
    banco.close()

def criar_produto(nome:str, preco:float)->None:
    banco = conectar()
    inserte = banco.cursor()
    inserte.execute("""
        INSERT INTO produto (nome, preco) \
        VALUES (?, ?)
    """, (nome, preco))
    banco.commit()
    banco.close()

def listar_produtos()->None:
    banco = conectar()
    data_set = banco.cursor()
    data_set.execute("""
        SELECT p.*
          FROM produto p
    """)
    produtos = data_set.fetchall()
    banco.close()
    for produto in produtos:
        print(produto)



