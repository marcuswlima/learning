with open('dados.txt', 'w') as f:
    f.write('Olá mundo')

with open('dados.txt', 'a') as f:
    f.write('ultima linha')
    f.write('ultima linha')


with open('dados.txt', 'r') as f:
    conteudo = f.read()

print(conteudo)