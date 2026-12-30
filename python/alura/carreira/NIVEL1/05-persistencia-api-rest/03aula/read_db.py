import sqlite3

banco_escola = sqlite3.connect("/home/marcuswlima/Developer/github/_dados/2026/12-doze/30-trinta/escola.db")

data_set = banco_escola.cursor()

data_set.execute('''
    SELECT * FROM estudantes
''')

estudantes = data_set.fetchall()
banco_escola.close()

for estudante in estudantes:
    print(estudante)