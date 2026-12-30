import csv

with open('dados.csv', 'w') as f:
    escritor = csv.writer(f)
    escritor.writerow(['nome', 'idade'])
    escritor.writerow(['Ana', 32])    


with open('dados.csv', newline='') as f:
     leitor = csv.reader(f)
     for linha in leitor:
         print(linha)    