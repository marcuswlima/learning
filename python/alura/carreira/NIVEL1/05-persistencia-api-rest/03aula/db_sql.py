import sqlite3

conn = sqlite3.connect("/home/marcuswlima/Developer/github/_dados/soranatto.db")

cursor = conn.cursor()
cursor.execute("select id,nome, email from clientes")
lista = cursor.fetchall()

for linha in lista:
    print(linha)

conn.close()