# Programação com Claude – Trilha de estudos

Passo a passo para aprender a programar **com** o Claude (Claude Code, o assistente no terminal) e **usando** o Claude dentro dos seus programas (API e agentes). Os exemplos são em **Python**.

Cada etapa tem objetivo, conceitos, prática e um critério de conclusão. Só avance quando conseguir marcar os itens de **"Pronto quando"**.

> Conteúdo conferido com a documentação oficial em **27/12/2026**. Modelos, preços e recursos mudam rápido: na dúvida, vale o que está nos links.

---

## Sumário

- [Visão geral](#visão-geral)
- [Etapa 0 – Fundamentos e ambiente](#etapa-0--fundamentos-e-ambiente)
- [Etapa 1 – Claude Code no dia a dia](#etapa-1--claude-code-no-dia-a-dia)
- [Etapa 2 – Engenharia de prompt](#etapa-2--engenharia-de-prompt)
- [Etapa 3 – Personalizar o Claude Code](#etapa-3--personalizar-o-claude-code)
- [Etapa 4 – Primeiros passos na API](#etapa-4--primeiros-passos-na-api)
- [Etapa 5 – Saída estruturada e documentos](#etapa-5--saída-estruturada-e-documentos)
- [Etapa 6 – Ferramentas (tool use)](#etapa-6--ferramentas-tool-use)
- [Etapa 7 – MCP](#etapa-7--mcp)
- [Etapa 8 – Agentes](#etapa-8--agentes)
- [Etapa 9 – Qualidade, custo e segurança](#etapa-9--qualidade-custo-e-segurança)
- [Projeto final](#projeto-final)
- [Erros comuns](#erros-comuns)
- [Referências](#referências)

---

## Visão geral

```mermaid
flowchart LR
    E0[0 · Fundamentos] --> E1[1 · Claude Code]
    E1 --> E2[2 · Prompts]
    E2 --> E3[3 · Personalização]
    E2 --> E4[4 · API]
    E4 --> E5[5 · Saída estruturada]
    E5 --> E6[6 · Ferramentas]
    E6 --> E7[7 · MCP]
    E7 --> E8[8 · Agentes]
    E3 --> E8
    E8 --> E9[9 · Qualidade e custo]
    E9 --> PF[Projeto final]
```

| Produto | O que é | Use quando |
|---|---|---|
| **Claude Code** | Assistente que lê, edita e executa código no seu projeto | Você está desenvolvendo |
| **Claude API** | Endpoint HTTP com SDK em Python e outras linguagens | Seu programa precisa chamar o modelo |
| **Agent SDK** | O motor do Claude Code como biblioteca | Seu programa precisa de um agente que mexe em arquivos e comandos, na sua máquina |
| **Managed Agents** (beta) | Agentes executados na infraestrutura da Anthropic | Você não quer hospedar o agente |

**Pré-requisitos:** Python básico (funções, classes, `dict`, `venv`), Git, terminal e noção de HTTP/JSON. A trilha [Carreira Python](../python/alura/carreira/README.md) cobre isso.

---

## Etapa 0 – Fundamentos e ambiente

**Objetivo:** entender o vocabulário e deixar o ambiente pronto.

| Termo | Significado |
|---|---|
| **Token** | Pedaço de texto que o modelo processa. É a unidade de cobrança |
| **Janela de contexto** | Tudo que o modelo enxerga de uma vez: instruções, histórico, arquivos e resposta |
| **Prompt / system prompt** | O pedido do usuário / as instruções permanentes de quem programou |
| **Alucinação** | Resposta convincente, porém falsa. Por isso se verifica o resultado |
| **Effort** | Quanto o modelo se dedica a pensar, de `low` a `max` |
| **Agente** | Modelo em laço: decide, usa uma ferramenta, observa o resultado e repete |

**Modelos** (preço em US$ por 1 milhão de tokens, entrada / saída):

| Modelo | ID | Preço | Perfil |
|---|---|---|---|
| Fable 5.2 | `claude-fable-5-2` | 8 / 40 | O mais capaz, para tarefas muito difíceis |
| Opus 5.6 | `claude-opus-5-6` | 4 / 20 | Padrão recomendado para programação e agentes |
| Sonnet 5.6 | `claude-sonnet-5-6` | 2 / 10 | Equilíbrio entre custo e qualidade |
| Haiku 5.5 | `claude-haiku-5-5` | 0,10 / 0,50 (até 100 mil tokens de prompt) | Rápido e barato, bom para exercícios |

**Prática**

```bash
claude --version          # confirma a instalação do Claude Code

cd claude
python3 -m venv .venv
source .venv/bin/activate
pip install anthropic
```

**Pronto quando**

- [ ] Explico token, contexto e agente com minhas palavras.
- [ ] Sei a diferença entre Claude Code, API e Agent SDK.
- [ ] `.venv/` está no `.gitignore`.

📖 [Modelos](https://platform.claude.com/docs/en/about-claude/models/overview) · [Preços](https://platform.claude.com/docs/en/about-claude/pricing) · [Instalação do Claude Code](https://code.claude.com/docs/en/setup)

---

## Etapa 1 – Claude Code no dia a dia

**Objetivo:** usar o Claude Code com método, sem aceitar código às cegas.

O ciclo de trabalho é **explorar → planejar → implementar → verificar → commitar**.

| Comando | Para que serve |
|---|---|
| `claude` | Abre uma sessão interativa |
| `claude -c` / `claude -r` | Continua a última sessão / escolhe uma anterior |
| `/init` | Cria o `CLAUDE.md` do projeto |
| `/clear` | Limpa o contexto ao trocar de assunto |
| `/compact` | Resume a conversa para liberar contexto |
| `/model` | Troca o modelo |
| `Shift+Tab` | Alterna os modos de permissão, incluindo o de planejamento |
| `Esc` | Interrompe o Claude |
| `@arquivo` | Inclui um arquivo no pedido |
| `!comando` | Executa um comando do terminal na sessão |

**Prática**

1. Abra um projeto seu e peça: *"explique a arquitetura deste projeto, sem alterar nada"*.
2. No modo de planejamento, peça uma melhoria pequena. Leia e critique o plano antes de aprovar.
3. Peça testes para a mudança e mande executá-los.
4. Revise com `git diff` antes de commitar.

**Pronto quando**

- [ ] Concluí uma alteração real passando pelas cinco fases.
- [ ] Recusei ou corrigi pelo menos uma sugestão e sei dizer por quê.
- [ ] Sei quando usar `/clear` e quando usar `/compact`.

📖 [Início rápido](https://code.claude.com/docs/en/quickstart) · [Boas práticas](https://code.claude.com/docs/en/best-practices) · [Fluxos comuns](https://code.claude.com/docs/en/common-workflows) · [Modos de permissão](https://code.claude.com/docs/en/permission-modes)

---

## Etapa 2 – Engenharia de prompt

**Objetivo:** escrever pedidos que funcionam na primeira tentativa, tanto no Claude Code quanto na API.

1. **Seja específico:** diga o resultado esperado, as restrições e o formato.
2. **Dê contexto e o motivo:** "a função roda no celular, offline" ajuda mais que "faça otimizado".
3. **Mostre exemplos** de entrada e saída.
4. **Separe as partes com tags**, como `<documento>` e `<instrucoes>`.
5. **Defina como verificar:** testes, comando a executar, critério de aceite.

| Fraco | Melhor |
|---|---|
| "Conserte o login" | "O login falha com e-mail em maiúsculas. Reproduza com um teste em `tests/test_login.py`, corrija a causa e rode a suíte." |
| "Resuma o texto" | "Resuma em 3 tópicos de até 15 palavras, para quem não é da área. Se faltar informação, diga." |

**Prática:** escolha uma tarefa, escreva três versões do prompt, compare os resultados e anote o que mudou em `02-prompts/diario.md`.

**Pronto quando**

- [ ] Tenho um diário com pelo menos 5 comparações.
- [ ] Meus pedidos incluem um critério de verificação.

📖 [Boas práticas de prompt](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices)

---

## Etapa 3 – Personalizar o Claude Code

**Objetivo:** ensinar ao Claude Code as regras do seu projeto e automatizar o que se repete.

| Recurso | Onde fica | Quando usar |
|---|---|---|
| **CLAUDE.md** | Raiz do projeto | Convenções que valem sempre |
| **Permissões** | `.claude/settings.json` | Liberar ou bloquear ações |
| **Skill** | `.claude/skills/<nome>/SKILL.md` | Procedimento repetido, chamado com `/<nome>` |
| **Hook** | `.claude/settings.json` | Algo que deve acontecer **sempre**, sem depender do modelo |
| **Subagente** | `.claude/agents/<nome>.md` | Tarefa isolada, com contexto e ferramentas próprios |
| **Plugin** | Pacote instalável | Compartilhar tudo isso entre projetos |

> `CLAUDE.md` é orientação: o modelo pode falhar em seguir. Para uma regra que não pode falhar, use hook ou permissão.

### 3.1 CLAUDE.md

Mantenha curto. Só entra o que o Claude não descobriria lendo o código:

```markdown
# Convenções
- Commits no formato `ÁREA: descrição`, em português.
- Python: use `venv` e testes com `unittest`.
- Não altere arquivos em `cmake-3.27.1/`.
```

### 3.2 Skill

`.claude/skills/resumir-mudancas/SKILL.md`:

```markdown
---
description: Resume as mudanças não commitadas e aponta riscos. Use quando o usuário perguntar o que mudou ou pedir uma mensagem de commit.
---

## Mudanças atuais

!`git diff HEAD`

## Instruções

Resuma as mudanças em até três tópicos e liste os riscos.
Depois sugira uma mensagem de commit no formato `ÁREA: descrição`.
```

A linha com `` !`comando` `` executa o comando e insere o resultado no texto. Para receber parâmetros, use `$ARGUMENTS`.

### 3.3 Hook

Este hook em `.claude/settings.json` registra todo comando de terminal que o Claude tentar executar (requer `jq`):

```json
{
  "hooks": {
    "PreToolUse": [
      {
        "matcher": "Bash",
        "hooks": [
          {
            "type": "command",
            "command": "jq -r .tool_input.command >> ~/.claude/bash.log"
          }
        ]
      }
    ]
  }
}
```

Em `PreToolUse`, sair com código **2** bloqueia a ação e devolve ao Claude o texto escrito em `stderr`. Confira os hooks ativos com `/hooks`.

### 3.4 Subagente

`.claude/agents/revisor.md`:

```markdown
---
name: revisor
description: Revisa código Python em busca de erros e falta de testes. Use após alterar código.
tools: Read, Grep, Glob
model: sonnet
---

Você é um revisor de código. Para cada problema, informe arquivo e linha,
explique o impacto e proponha a correção. Não altere arquivos.
```

Para chamar: *"use o agente revisor nas últimas mudanças"*.

### 3.5 Uso em scripts

```bash
git diff main | claude -p "Aponte erros de digitação neste diff, um por linha"
claude -p "Resuma este projeto" --output-format json | jq -r '.result'
```

**Pronto quando**

- [ ] O repositório tem um `CLAUDE.md` enxuto e o Claude segue as convenções.
- [ ] Criei uma skill que uso de verdade.
- [ ] Criei um hook e comprovei que ele dispara.
- [ ] Sei escolher entre CLAUDE.md, skill, hook e subagente.

📖 [CLAUDE.md](https://code.claude.com/docs/en/memory) · [Permissões](https://code.claude.com/docs/en/permissions) · [Skills](https://code.claude.com/docs/en/skills) · [Hooks](https://code.claude.com/docs/en/hooks-guide) · [Subagentes](https://code.claude.com/docs/en/sub-agents) · [Plugins](https://code.claude.com/docs/en/plugins/overview) · [Modo não interativo](https://code.claude.com/docs/en/headless)

---

## Etapa 4 – Primeiros passos na API

**Objetivo:** chamar o Claude a partir de um programa Python.

### 4.1 Autenticação

```bash
ant auth login   # ou defina ANTHROPIC_API_KEY
```

O `ant` é a CLI da Anthropic ([instalação](https://platform.claude.com/docs/en/cli-sdks-libraries/cli/quickstart)). O login usa uma conta do **Claude Console**, separada do claude.ai, e o uso da API é cobrado nela.

> **Nunca** escreva a chave no código nem faça commit dela. Se vazar, revogue no Console.

### 4.2 Primeira chamada

```python
import anthropic

client = anthropic.Anthropic()  # lê a credencial do ambiente

resposta = client.messages.create(
    model="claude-opus-5-6",
    max_tokens=16000,
    system="Você é um professor de Python. Responda em português.",
    messages=[{"role": "user", "content": "O que é um decorator?"}],
)

for bloco in resposta.content:
    if bloco.type == "text":
        print(bloco.text)

print(resposta.stop_reason, resposta.usage)
```

O que observar:

- `content` é uma **lista de blocos**. Confira o `type` antes de ler o texto.
- `stop_reason` diz por que a resposta terminou: `end_turn` (normal), `max_tokens` (cortada), `tool_use` (quer uma ferramenta), `refusal` (recusada).
- `usage` mostra os tokens consumidos, ou seja, o custo.

### 4.3 Conversa com streaming

A API **não guarda memória**: a cada chamada você reenvia o histórico.

```python
import anthropic

client = anthropic.Anthropic()
historico = []

while (pergunta := input("\nVocê: ").strip()) != "sair":
    if not pergunta:
        continue
    historico.append({"role": "user", "content": pergunta})

    with client.messages.stream(
        model="claude-opus-5-6",
        max_tokens=64000,
        messages=historico,
    ) as stream:
        for texto in stream.text_stream:
            print(texto, end="", flush=True)
        final = stream.get_final_message()

    # Guarde o content completo, não só o texto
    historico.append({"role": "assistant", "content": final.content})
```

### 4.4 Controle e erros

- **Profundidade:** `output_config={"effort": "low"}`, com os níveis `low`, `medium`, `high`, `xhigh` e `max`.
- **Novas tentativas:** o SDK já repete falhas temporárias (`max_retries`, padrão 2). Não escreva seu próprio laço.
- **Exceções:** trate da mais específica para a mais geral.

```python
try:
    resposta = client.messages.create(...)
except anthropic.AuthenticationError:
    print("Credencial inválida")
except anthropic.RateLimitError:
    print("Limite atingido, tente mais tarde")
except anthropic.APIStatusError as e:
    print(f"Erro da API: {e.status_code}")
except anthropic.APIConnectionError:
    print("Falha de rede")
```

**Prática:** crie um chat de terminal com streaming que, ao sair, mostre os tokens usados e o custo estimado.

**Pronto quando**

- [ ] O chat lembra o que foi dito antes, e sei explicar por quê.
- [ ] Trato `stop_reason` e exceções.
- [ ] Nenhuma credencial aparece no Git.

📖 [Primeiros passos](https://platform.claude.com/docs/en/get-started) · [Messages API](https://platform.claude.com/docs/en/build-with-claude/working-with-messages) · [Streaming](https://platform.claude.com/docs/en/build-with-claude/streaming) · [Effort](https://platform.claude.com/docs/en/build-with-claude/effort) · [Erros](https://platform.claude.com/docs/en/api/errors)

---

## Etapa 5 – Saída estruturada e documentos

**Objetivo:** transformar texto, imagem e PDF em dados que o programa consegue usar.

```python
import anthropic
from pydantic import BaseModel


class Gasto(BaseModel):
    descricao: str
    valor: float
    categoria: str


class Extrato(BaseModel):
    gastos: list[Gasto]


client = anthropic.Anthropic()

resposta = client.messages.parse(
    model="claude-opus-5-6",
    max_tokens=16000,
    messages=[{
        "role": "user",
        "content": "Extraia os gastos: padaria 18,50; uber 32,90; farmácia 74,00",
    }],
    output_format=Extrato,
)

if resposta.stop_reason != "end_turn":
    raise RuntimeError(f"Sem resultado utilizável: {resposta.stop_reason}")

for gasto in resposta.parsed_output.gastos:
    print(gasto.categoria, gasto.valor)
```

O formato é garantido, mas o **conteúdo não**: valide valores, datas e totais no seu código.

**Prática:** leia um PDF ou imagem **fictícia** de extrato, extraia os gastos e confira se a soma bate com o total. Serve de evolução para o projeto [extrato-cartao](../python/extrato-cartao/README.md). Evite enviar dados bancários reais.

**Pronto quando**

- [ ] Extraio dados tipados sem usar regex na resposta.
- [ ] Enviei uma imagem e um PDF.
- [ ] Meu código detecta quando a extração está errada.

📖 [Saída estruturada](https://platform.claude.com/docs/en/build-with-claude/structured-outputs) · [Imagens](https://platform.claude.com/docs/en/build-with-claude/vision) · [PDF](https://platform.claude.com/docs/en/build-with-claude/pdf-support) · [Citações](https://platform.claude.com/docs/en/build-with-claude/citations)

---

## Etapa 6 – Ferramentas (tool use)

**Objetivo:** permitir que o Claude use funções do seu programa. É a base de qualquer agente.

```mermaid
sequenceDiagram
    participant P as Seu programa
    participant C as Claude
    P->>C: pergunta + lista de ferramentas
    C-->>P: tool_use (nome e argumentos)
    P->>P: executa a função
    P->>C: tool_result
    C-->>P: resposta final
```

O Claude **não executa** sua função: ele pede, e quem executa é o seu programa. O *tool runner* do SDK (beta) cuida desse laço:

```python
import anthropic
from anthropic import beta_tool

client = anthropic.Anthropic()


@beta_tool
def consultar_estoque(produto: str) -> str:
    """Consulta a quantidade em estoque de um produto.

    Args:
        produto: Nome do produto, em minúsculas.
    """
    estoque = {"teclado": 12, "mouse": 0}
    if produto not in estoque:
        return f"Produto não encontrado: {produto}"
    return f"{estoque[produto]} unidades"


runner = client.beta.messages.tool_runner(
    model="claude-opus-5-6",
    max_tokens=16000,
    tools=[consultar_estoque],
    messages=[{"role": "user", "content": "Tem mouse e teclado em estoque?"}],
)

for mensagem in runner:
    for bloco in mensagem.content:
        if bloco.type == "text":
            print(bloco.text)
        elif bloco.type == "tool_use":
            print(f"[ferramenta] {bloco.name}({bloco.input})")
```

**Prática**

1. Rode o exemplo e identifique cada passo do diagrama.
2. Refaça **sem** o runner, escrevendo o laço `while` com `stop_reason == "tool_use"`.
3. Crie uma ferramenta que grava dados e peça confirmação do usuário **dentro** da função.

**Pronto quando**

- [ ] Escrevi o laço manual e entendo o que o runner automatiza.
- [ ] Erros da ferramenta voltam ao Claude como mensagem, sem derrubar o programa.
- [ ] Ações que alteram dados pedem confirmação.

📖 [Tool use](https://platform.claude.com/docs/en/agents-and-tools/tool-use/overview)

---

## Etapa 7 – MCP

**Objetivo:** publicar ferramentas num padrão aberto, o **Model Context Protocol**, para que várias aplicações usem o mesmo servidor.

```bash
pip install "mcp[cli]"
```

`07-mcp/servidor.py`:

```python
from mcp.server import MCPServer

mcp = MCPServer("estudos")


@mcp.tool()
def contar_palavras(texto: str) -> int:
    """Conta as palavras de um texto."""
    return len(texto.split())


if __name__ == "__main__":
    mcp.run(transport="stdio")
```

Registre no Claude Code, a partir da pasta `claude/`, e confira:

```bash
claude mcp add estudos -- "$PWD/.venv/bin/python" "$PWD/07-mcp/servidor.py"
claude mcp list
```

> Em servidor `stdio`, **não use `print()`**: a saída padrão transporta o protocolo. Use `logging`, que escreve em `stderr`.

> Instale só servidores MCP de fontes confiáveis. Eles rodam com o seu acesso e podem trazer textos maliciosos para o contexto.

**Prática:** crie um servidor que consulte, **somente leitura**, um banco SQLite de estudos. Depois faça uma pergunta sobre os dados no Claude Code.

**Pronto quando**

- [ ] O Claude Code usa uma ferramenta criada por mim.
- [ ] Sei quando basta uma função (etapa 6) e quando vale um servidor MCP.

📖 [MCP no Claude Code](https://code.claude.com/docs/en/mcp) · [Criar um servidor](https://modelcontextprotocol.io/docs/develop/build-server)

---

## Etapa 8 – Agentes

**Objetivo:** construir um programa em que o Claude decide os passos.

Antes, pergunte se precisa mesmo de um agente. Se os passos são conhecidos, um script com uma ou mais chamadas à API é mais barato e previsível.

| Opção | Quem cuida do laço | Onde roda |
|---|---|---|
| Laço manual / tool runner | Você / o SDK | Sua máquina |
| **Agent SDK** | O motor do Claude Code, com ferramentas prontas | Sua máquina |
| **Managed Agents** (beta) | Anthropic | Nuvem da Anthropic |

```bash
pip install claude-agent-sdk
export ANTHROPIC_API_KEY=sua-chave   # forma de autenticação indicada na documentação do Agent SDK
```

```python
import asyncio

from claude_agent_sdk import (
    AssistantMessage,
    ClaudeAgentOptions,
    ResultMessage,
    query,
)


async def main():
    opcoes = ClaudeAgentOptions(
        tools=["Read", "Glob", "Grep"],  # só leitura
        system_prompt="Você é um revisor de código Python. Responda em português.",
    )
    async for mensagem in query(
        prompt="Liste os possíveis erros dos arquivos .py desta pasta.",
        options=opcoes,
    ):
        if isinstance(mensagem, AssistantMessage):
            for bloco in mensagem.content:
                if hasattr(bloco, "text"):
                    print(bloco.text)
        elif isinstance(mensagem, ResultMessage):
            print("Fim:", mensagem.subtype)


asyncio.run(main())
```

`tools` **limita** as ferramentas disponíveis. Já `allowed_tools` só as **pré-aprova**: as demais continuam acessíveis, conforme o modo de permissão.

**Prática**

1. Rode o revisor em um projeto pequeno.
2. Libere `Edit` e compare o resultado numa branch separada.
3. Leia o início rápido do Managed Agents e liste o que mudaria no seu agente.

**Pronto quando**

- [ ] Sei justificar agente ou script simples para um caso real.
- [ ] Meu agente tem só as ferramentas de que precisa.
- [ ] Reviso o que ele fez com `git diff`.

📖 [Agent SDK](https://code.claude.com/docs/en/agent-sdk/overview) · [Referência Python](https://code.claude.com/docs/en/agent-sdk/python) · [Permissões](https://code.claude.com/docs/en/agent-sdk/permissions) · [Managed Agents](https://platform.claude.com/docs/en/managed-agents/overview)

---

## Etapa 9 – Qualidade, custo e segurança

**Objetivo:** sair do "funcionou uma vez" para algo confiável.

### Qualidade

Uma **avaliação** (*eval*) é o teste automatizado do prompt: um conjunto de casos com resultado esperado e uma nota. Comece com uns 20 casos, incluindo os difíceis, e rode a cada mudança de prompt ou modelo.

### Custo

| Técnica | Quando usar |
|---|---|
| **Cache de prompt** (`cache_control={"type": "ephemeral"}`) | O início do prompt se repete. A leitura do cache custa uma fração do preço normal |
| **Lotes** (Batch API) | Não há pressa: metade do preço |
| **Effort menor** ou **modelo menor** | A avaliação mostra que a qualidade se mantém |
| **Contagem de tokens** (`messages.count_tokens`) | Estimar antes de enviar |

O cache só funciona se o início do prompt for **idêntico**: deixe o conteúdo fixo no começo e o variável no fim. Confirme em `usage.cache_read_input_tokens`.

### Segurança

- [ ] Credenciais fora do código e do Git.
- [ ] Texto externo (páginas, e-mails, arquivos) tratado como **dado**, nunca como instrução: é o risco de *prompt injection*.
- [ ] Ferramentas com o menor privilégio possível e confirmação para ações irreversíveis.
- [ ] Dados pessoais só quando necessários. Consulte antes a política de retenção do modelo: o Opus 5.6, por exemplo, exige retenção de 30 dias.
- [ ] Recusas (`stop_reason == "refusal"`) tratadas no programa.

**Prática:** crie uma avaliação de 20 casos para o extrator da etapa 5 e compare Opus, Sonnet e Haiku em acerto e custo.

**Pronto quando**

- [ ] Tenho uma tabela de acerto × custo e escolhi o modelo com base nela.
- [ ] Vi `cache_read_input_tokens` maior que zero.

📖 [Avaliações](https://platform.claude.com/docs/en/test-and-evaluate/develop-tests) · [Cache](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) · [Lotes](https://platform.claude.com/docs/en/build-with-claude/batch-processing) · [Contagem de tokens](https://platform.claude.com/docs/en/build-with-claude/token-counting) · [Prompt injection](https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/mitigate-jailbreaks)

---

## Projeto final

Escolha um e aplique a trilha inteira:

| Projeto | O que exercita |
|---|---|
| **Assistente do extrato** | Lê faturas, categoriza gastos e responde perguntas (etapas 5, 6 e 9) |
| **Tutor deste repositório** | Servidor MCP que busca nas suas anotações e cria exercícios (etapas 3 e 7) |
| **Glicemia** ([PROJETO.md](glicemia/PROJETO.md)) | Construir o app com o Claude Code, usando plano, CLAUDE.md, skills e testes (etapas 1 a 3) |

> No Glicemia, use o Claude para **desenvolver** o app. O documento do projeto define que ele não dá recomendações médicas nem calcula doses, e isso vale também para funções com IA.

**Entrega:** README, testes, avaliação (se chamar a API), custo estimado e nenhuma credencial no Git.

---

## Erros comuns

| Erro | Correção |
|---|---|
| Aceitar código sem ler | Revisar o `git diff` e rodar os testes |
| Uma sessão longa para vários assuntos | `/clear` a cada assunto |
| `CLAUDE.md` enorme | Só o essencial. Procedimentos viram skills |
| Ler `content[0].text` direto | Percorrer os blocos e conferir o `type` |
| Copiar exemplos antigos com `budget_tokens` ou `temperature` | Não funcionam no Opus 5.6. Use `effort` e instruções no prompt |
| Começar por um agente | Começar por uma chamada simples e evoluir |

---

## Referências

- [Documentação do Claude Code](https://code.claude.com/docs/en/overview)
- [Documentação da API](https://platform.claude.com/docs/en/home)
- [SDK Python](https://platform.claude.com/docs/en/cli-sdks-libraries/sdks/python)
- [Model Context Protocol](https://modelcontextprotocol.io/)
- [Exemplos do Agent SDK](https://github.com/anthropics/claude-agent-sdk-demos)
