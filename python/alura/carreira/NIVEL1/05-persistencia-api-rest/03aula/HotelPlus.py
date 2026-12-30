import sqlite3

PATH_DATABASE="/home/marcuswlima/Developer/github/_dados/2026/12-doze/30-trinta/HotelPlus.db"

#####################
## Criar
#####################
banco_escola = sqlite3.connect(PATH_DATABASE)

dml = banco_escola.cursor()

dml.execute('''
    CREATE TABLE IF NOT EXISTS usuarios(
        id INTEGER PRIMARY KEY,
        nome TEXT,
        email TEXT
    )
''')

banco_escola.close()


#####################
## Inserir
#####################
banco_escola = sqlite3.connect(PATH_DATABASE)
insert = banco_escola.cursor()

insert.execute('''
    insert into usuarios(nome,email)\
    values(?,?)
''',
('marcus william','marcus@example.com')
)

insert.execute('''
    insert into usuarios(nome,email)\
    values(?,?)
''',
('izabel','izabel@example.com')
)

banco_escola.commit()
banco_escola.close()

#####################
## Select
#####################
banco_escola = sqlite3.connect(PATH_DATABASE)

data_set = banco_escola.cursor()
data_set.execute('''
    SELECT * FROM usuarios
''')

usuarios = data_set.fetchall()
banco_escola.close()

for usuario in usuarios:
    print(usuario)


