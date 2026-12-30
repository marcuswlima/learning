import sqlite3

banco_escola = sqlite3.connect("/home/marcuswlima/Developer/github/_dados/2026/12-doze/30-trinta/escola.db")

DDL = banco_escola.cursor()

DDL.execute('''
    CREATE TABLE IF NOT EXISTS estudantes(
        id INTEGER PRIMARY KEY,
        nome TEXT,
        idade INTEGER
    )
''')

DDL.execute('''
    CREATE TABLE IF NOT EXISTS disciplinas(
        id INTEGER PRIMARY KEY,
        nome_disciplina TEXT,
        estudante_id INTEGER,
        FOREIGN KEY (estudante_id) REFERENCES estudantes(id)
    )
''')

banco_escola.close()