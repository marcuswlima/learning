import sqlite3
from pathlib import Path

DATABASE_PATH="/home/marcuswlima/Developer/github/_dados/2026/12-doze/30-trinta/escola2.db"

def eliminar_banco():
    Path(DATABASE_PATH).unlink(missing_ok=True)  # não dá erro se o arquivo não existir

def conectar():
    banco = sqlite3.connect(DATABASE_PATH)
    return banco

def criar_tabela_estudantes():
    print('123')
    banco = conectar()
    create_table = banco.cursor()
    create_table.execute(
        """
            CREATE TABLE IF NOT EXISTS estudantes(
                id INTEGER PRIMARY KEY,
                nome TEXT,
                idade INTEGER)
        """
    )
    banco.close()

def criar_tabela_matricula():
    banco = conectar()
    create_table = banco.cursor()
    create_table.execute('''
        CREATE TABLE IF NOT EXISTS matriculas(
            id INTEGER PRIMARY KEY,
            nome_disciplina TEXT,
            estudante_id INTEGER,
            FOREIGN KEY (estudante_id) REFERENCES estudantes(id)
        )
    ''')
    banco.close()

def criar_estudante(nome:str, idade:int):
    banco = conectar()
    inserte = banco.cursor()
    inserte.execute("""
        INSERT INTO estudantes (nome, idade) \
        VALUES (?, ?)
    """, (nome, idade))
    banco.commit()
    banco.close()

def listar_estudantes():
    banco = conectar()
    data_set = banco.cursor()
    data_set.execute("""
        SELECT * FROM estudantes
    """)
    estudantes = data_set.fetchall()
    banco.close()
    for estudante in estudantes:
        print(estudante)

def criar_matricula(nome_disciplina:str, estudante_id:int)->None:
    banco = conectar()
    inserte = banco.cursor()
    inserte.execute("""
        INSERT INTO matriculas (nome_disciplina, estudante_id) \
        VALUES (?, ?)
    """, (nome_disciplina, estudante_id))
    banco.commit()
    banco.close()

def listar_matriculas()->None:
    banco = conectar()
    data_set = banco.cursor()
    data_set.execute("""
        SELECT m.id, e.nome, m.nome_disciplina
          FROM matriculas m
          join estudantes e on e.id = m.estudante_id
    """)
    matriculas = data_set.fetchall()
    banco.close()
    for matricula in matriculas:
        print(matricula)

