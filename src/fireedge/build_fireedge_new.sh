#!/bin/bash
 
# === USO ===
# ./build_fireedge.sh <REMOTE_USER> <REMOTE_HOST> [-r]
# Esempio:
#   ./build_fireedge.sh opennebula 192.168.1.100
#   ./build_fireedge.sh opennebula 192.168.1.100 -r
 
if [ "$#" -lt 2 ] || [ "$#" -gt 3 ]; then
    echo "❌ Uso: $0 <REMOTE_USER> <REMOTE_HOST> [-r]"
    exit 1
fi
 
REMOTE_USER="$1"
REMOTE_HOST="$2"
RESTART=false
 
if [ "$3" == "-r" ]; then
    RESTART=true
fi
 
# === CONFIGURAZIONE ===
NVM_DIR="$HOME/.nvm"
REMOTE_PATH="/usr/lib/one/fireedge/dist/"
REMOTE_SUDO="sudo"
NODE_VERSION="20"
 
# === RILEVA SISTEMA OPERATIVO ===
OS_TYPE=$(uname -s)
echo "💻 Sistema rilevato: $OS_TYPE"
 
# === INSTALLA NVM SE MANCANTE ===
if ! command -v nvm >/dev/null 2>&1; then
    echo "📥 NVM non trovato, installo..."
    if [[ "$OS_TYPE" == "Darwin" ]]; then
        if ! command -v brew >/dev/null 2>&1; then
            echo "❌ Homebrew non trovato. Installalo da https://brew.sh/"
            exit 1
        fi
        brew install nvm
        mkdir -p ~/.nvm
        export NVM_DIR="$HOME/.nvm"
        [ -s "$(brew --prefix nvm)/nvm.sh" ] && \. "$(brew --prefix nvm)/nvm.sh"
    else
        curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.7/install.sh | bash
        export NVM_DIR="$HOME/.nvm"
        [ -s "$NVM_DIR/nvm.sh" ] && \. "$NVM_DIR/nvm.sh"
    fi
else
    export NVM_DIR="$HOME/.nvm"
    if [[ "$OS_TYPE" == "Darwin" ]]; then
        [ -s "$(brew --prefix nvm)/nvm.sh" ] && \. "$(brew --prefix nvm)/nvm.sh"
    else
        [ -s "$NVM_DIR/nvm.sh" ] && \. "$NVM_DIR/nvm.sh"
    fi
fi
 
# === ATTIVA NODE ===
echo "⚙️ Attivo Node $NODE_VERSION..."
nvm install $NODE_VERSION
nvm use $NODE_VERSION
 
# === ENTRA NELLA DIRECTORY FIREEDGE ===
SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"

# Se lo script è nella root del repo, usa src/fireedge
# Se lo script è già dentro src/fireedge, usa la directory corrente
if [ -f "$SCRIPT_DIR/package.json" ]; then
    FIREEDGE_DIR="$SCRIPT_DIR"
elif [ -d "$SCRIPT_DIR/src/fireedge" ]; then
    FIREEDGE_DIR="$SCRIPT_DIR/src/fireedge"
else
    echo "❌ Impossibile trovare la directory fireedge"
    exit 1
fi
 
cd "$FIREEDGE_DIR"
echo "📁 Directory di lavoro: $(pwd)"
 
# === INSTALLA DIPENDENZE ===
echo "📦 Installo dipendenze..."
npm install
 
# === BUILD FIREEDGE ===
echo "🏗 Compilo build di produzione..."
npm run build
 
# === CREA DIRECTORY TEMPORANEA SUL SERVER ===
echo "🗂 Preparo directory temporanea sul server..."
ssh "$REMOTE_USER@$REMOTE_HOST" "mkdir -p /tmp/fireedge_build" || {
    echo "❌ Impossibile creare /tmp/fireedge_build sul server"
    exit 1
}
 
# === COPIA SU SERVER ===
echo "📤 Copio build su $REMOTE_HOST..."
scp -r dist/* "$REMOTE_USER@$REMOTE_HOST:/tmp/fireedge_build/" || {
    echo "❌ Copia dei file fallita"
    exit 1
}
