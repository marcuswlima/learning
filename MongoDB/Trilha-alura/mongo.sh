#!/bin/bash
# Escolhe um servidor MongoDB cadastrado, depois um banco dele, e abre o mongosh.
#
# Uso:
#   ./mongo.sh             menus de servidor e de banco
#   ./mongo.sh --quiet     argumentos extras vão para o mongosh
#################################################
##Prompt criação
#################################################
# crie um shell script para ser ver wapper para o mongodbsh. shell deverá apresentar uma lista 
# fechada com os URI previamente cadastrados. O script deverá receber a escolhar de qual 
# URI deverá ser usado, conectar no URI escolhido, ler os bancos, apresentar em 
# forma de menu os bancos, receber a informação referente um banco escolhido e conectar ao 
# banco escolhido. O script ficará em `/home/marcuswlima/Developer/github/learning/MongoDB/Trilha-alura` 
# e deverá ser sobrescrito
# ################################################
set -euo pipefail

################################
## URIs cadastrados
################################
# Formato: "Nome|URI", com o URI sem o nome do banco.
# Não grave senhas aqui: use uma variável de ambiente, por exemplo
#   "Atlas|mongodb+srv://usuario:${ATLAS_SENHA:-}@cluster.exemplo.mongodb.net"
SERVIDORES=(
  "VM Fedora|mongodb://192.168.122.156:27017"
  "Local|mongodb://localhost:27017"
)

command -v mongosh >/dev/null || { echo "mongosh não instalado" >&2; exit 1; }

################################
## Funções
################################
# montar_uri URI BANCO [PARAMETRO]: encaixa o banco e um parâmetro no URI
montar_uri() {
  local base="${1%%\?*}" params=""
  [[ "$1" == *\?* ]] && params="${1#*\?}"
  base="${base%/}"
  # Com usuário no URI, o banco do caminho viraria a base de autenticação
  if [[ "$base" == *@* && "$params" != *authSource=* ]]; then
    params="${params:+$params&}authSource=admin"
  fi
  [[ -n "${3:-}" ]] && params="${params:+$params&}$3"
  echo "$base/$2${params:+?$params}"
}

# escolher MAXIMO: lê uma opção de 1 a MAXIMO, v ou s, e grava em OPCAO
escolher() {
  while true; do
    read -rp "Escolha uma opção: " OPCAO || { echo; exit 0; }
    case "$OPCAO" in
      [sS]) exit 0 ;;
      [vV]) [[ "${2:-}" == voltar ]] && { OPCAO=v; return; } ;;
    esac
    # 10# evita que 08 e 09 sejam lidos como octal
    if [[ "$OPCAO" =~ ^[0-9]{1,4}$ ]] && (( 10#$OPCAO >= 1 && 10#$OPCAO <= $1 )); then
      OPCAO=$((10#$OPCAO))
      return
    fi
    echo "Opção inválida: $OPCAO" >&2
  done
}

while true; do
  ################################
  ## Menu de servidores
  ################################
  echo
  echo "Servidores cadastrados:"
  for i in "${!SERVIDORES[@]}"; do
    nome="${SERVIDORES[i]%%|*}"
    uri="${SERVIDORES[i]#*|}"
    # Mostra só o endereço, sem usuário e senha
    endereco="${uri#*://}"
    printf '  %2d) %s (%s)\n' "$((i + 1))" "$nome" "${endereco##*@}"
  done
  echo "   s) Sair"
  echo
  escolher "${#SERVIDORES[@]}"
  NOME="${SERVIDORES[OPCAO - 1]%%|*}"
  URI="${SERVIDORES[OPCAO - 1]#*|}"

  ################################
  ## Busca os bancos
  ################################
  echo
  echo "Consultando os bancos de $NOME ..."
  if ! LISTA="$(mongosh "$(montar_uri "$URI" "" serverSelectionTimeoutMS=5000)" --quiet --eval \
    'db.adminCommand({ listDatabases: 1, nameOnly: true }).databases.forEach(d => print(d.name))' </dev/null)"; then
    echo "Não foi possível listar os bancos de $NOME. O servidor está ligado?" >&2
    continue
  fi

  # Os bancos internos do MongoDB ficam fora do menu
  BANCOS=()
  while IFS= read -r nome; do
    case "$nome" in
      ""|admin|config|local) ;;
      *) BANCOS+=("$nome") ;;
    esac
  done <<< "$LISTA"

  if (( ${#BANCOS[@]} == 0 )); then
    echo "Nenhum banco encontrado em $NOME." >&2
    continue
  fi

  ################################
  ## Menu de bancos
  ################################
  echo
  echo "Bancos de $NOME:"
  for i in "${!BANCOS[@]}"; do
    printf '  %2d) %s\n' "$((i + 1))" "${BANCOS[i]}"
  done
  echo "   v) Voltar aos servidores"
  echo "   s) Sair"
  echo
  escolher "${#BANCOS[@]}" voltar
  [[ "$OPCAO" == v ]] && continue
  DATABASE="${BANCOS[OPCAO - 1]}"

  ################################
  ## Conecta
  ################################
  echo
  echo "Conectando em $DATABASE ($NOME) ..."
  exec mongosh "$(montar_uri "$URI" "$DATABASE")" "$@"
done
