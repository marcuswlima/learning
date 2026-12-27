# Passo a passo de estudos em JavaScript

Siga a ordem, porque cada etapa usa a anterior. Só avance quando conseguir fazer o projeto da etapa sem copiar de um tutorial.

## Progresso

- [ ] 1. Fundamentos
- [ ] 2. Funções e escopo
- [ ] 3. Arrays e objetos
- [ ] 4. DOM e eventos
- [ ] 5. Assincronismo
- [ ] 6. Objetos avançados e organização
- [ ] 7. Ferramentas e qualidade
- [ ] 8. Node.js e back-end
- [ ] 9. Próximos passos

## Etapas

### 1. Fundamentos

- `let` e `const` (e por que evitar `var`), tipos primitivos, template strings
- Operadores, `===` vs. `==`, valores truthy e falsy, `??` e `?.`
- `if`, `switch`, `for`, `while`, `for...of`

**Projeto:** jogo de adivinhação no console, com limite de tentativas.

### 2. Funções e escopo

- Declaração, expressão e arrow functions
- Parâmetros padrão, rest, retorno, callbacks
- Escopo, hoisting e closures

**Projeto:** calculadora com histórico guardado em uma closure.

### 3. Arrays e objetos

- `map`, `filter`, `find`, `reduce`, `some`, `every`, `sort`
- Desestruturação, spread, JSON, `Map` e `Set`
- Referência vs. valor, cópia rasa vs. profunda

**Projeto:** relatório de vendas a partir de um array de objetos (totais, filtros, agrupamentos).

### 4. DOM e eventos

- Selecionar, criar e alterar elementos
- Eventos, propagação, delegação, formulários
- `localStorage` e o risco de XSS com `innerHTML`

**Projeto:** lista de tarefas que persiste ao recarregar a página.

### 5. Assincronismo

- Event loop, Promises, `async/await`
- `fetch`, status HTTP, `try/catch`
- `Promise.all` e `Promise.allSettled`

**Projeto:** busca de endereço por CEP com a API ViaCEP, tratando carregamento e erros.

### 6. Objetos avançados e organização

- `this`, protótipos, classes, herança e composição
- Módulos (`import`/`export`), erros personalizados

**Projeto:** refatorar a lista de tarefas em módulos.

### 7. Ferramentas e qualidade

- npm, ESLint, Prettier, Vite
- Depuração com DevTools
- Testes com Vitest ou `node:test`

**Projeto:** testar as funções do relatório de vendas.

### 8. Node.js e back-end

- Arquivos, variáveis de ambiente, Express
- API REST, validação, autenticação básica
- Integração com MongoDB

**Projeto:** API da lista de tarefas, conectada ao front-end da etapa 4.

### 9. Próximos passos

- TypeScript primeiro, depois um framework como React

**Projeto final:** aplicação completa, com front-end, API, banco, testes e deploy.

## Como estudar cada etapa

1. Leia a teoria no [MDN](https://developer.mozilla.org/pt-BR/docs/Web/JavaScript) ou no [javascript.info](https://javascript.info).
2. Digite os exemplos e altere-os, prevendo o resultado antes de executar.
3. Faça o projeto e revise o código.
4. Explique o conceito com suas palavras. Se travar, revise esse ponto.

Dê atenção extra a **closures, referência vs. valor, `this` e event loop**, que costumam causar mais confusão.
