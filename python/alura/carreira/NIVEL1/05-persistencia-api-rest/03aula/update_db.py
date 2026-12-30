import sqlite3

banco_escola = sqlite3.connect("/home/marcuswlima/Developer/github/_dados/2026/12-doze/30-trinta/escola.db")

DML = banco_escola.cursor()

DML.execute("""
    UPDATE estudantes SET nome = ? WHERE 
    id = ?
""", ("Leandro", 2))

banco_escola.commit();
banco_escola.close();