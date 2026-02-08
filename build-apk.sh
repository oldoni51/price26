#!/bin/bash

# Script para construir APK do Price26
# Autor: GitHub Copilot
# Data: 2026-02-07

set -e

# Cores para output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Funções
print_success() {
    echo -e "${GREEN}✓ $1${NC}"
}

print_error() {
    echo -e "${RED}✗ $1${NC}"
}

print_info() {
    echo -e "${YELLOW}ℹ $1${NC}"
}

# Verificações
print_info "Iniciando verificações..."

if ! command -v java &> /dev/null; then
    print_error "Java não encontrado. Instale Java 17+"
    exit 1
fi
print_success "Java encontrado"

if [ -z "$ANDROID_HOME" ]; then
    print_info "ANDROID_HOME não configurado. Tentando localizar..."
    if [ -d "$HOME/Android/Sdk" ]; then
        export ANDROID_HOME="$HOME/Android/Sdk"
        print_success "ANDROID_HOME configurado: $ANDROID_HOME"
    else
        print_error "Android SDK não encontrado em $HOME/Android/Sdk"
        exit 1
    fi
else
    print_success "ANDROID_HOME já configurado: $ANDROID_HOME"
fi

# Script dir absoluto
SCRIPT_DIR="$( cd "$( dirname "${BASH_SOURCE[0]}" )" && pwd )"
ANDROID_DIR="$SCRIPT_DIR/android"
APP_DIR="$ANDROID_DIR/app"

cd "$ANDROID_DIR"

# Menu
echo ""
print_info "Escolha o tipo de build:"
echo "1) Debug APK (para teste em desenvolvimento)"
echo "2) Release APK (para produção/Google Play)"
echo "3) Release Bundle AAB (recomendado para Google Play)"
read -p "Digite sua escolha (1-3): " choice

case $choice in
    1)
        BUILD_TYPE="Debug"
        GRADLE_CMD="assembleDebug"
        ;;
    2)
        BUILD_TYPE="Release"
        GRADLE_CMD="assembleRelease"
        ;;
    3)
        BUILD_TYPE="Release Bundle"
        GRADLE_CMD="bundleRelease"
        ;;
    *)
        print_error "Opção inválida"
        exit 1
        ;;
esac

print_info "Iniciando build de $BUILD_TYPE..."
echo ""

# Executar build
if ! ./gradlew $GRADLE_CMD --no-daemon; then
    print_error "Build falhou!"
    exit 1
fi

# Mostrar resultado
echo ""
print_success "Build concluído com sucesso!"
echo ""

if [ "$GRADLE_CMD" = "assembleDebug" ]; then
    APK_PATH="$APP_DIR/build/outputs/apk/debug/app-debug.apk"
    if [ -f "$APK_PATH" ]; then
        SIZE=$(du -h "$APK_PATH" | cut -f1)
        print_success "APK Debug gerado: $APK_PATH (Tamanho: $SIZE)"
    fi
elif [ "$GRADLE_CMD" = "assembleRelease" ]; then
    APK_PATH="$APP_DIR/build/outputs/apk/release/app-release.apk"
    if [ -f "$APK_PATH" ]; then
        SIZE=$(du -h "$APK_PATH" | cut -f1)
        print_success "APK Release gerado: $APK_PATH (Tamanho: $SIZE)"
        echo ""
        print_info "Próximos passos:"
        echo "1. Teste o APK em um dispositivo/emulador"
        echo "2. Faça upload na Google Play Console"
    fi
elif [ "$GRADLE_CMD" = "bundleRelease" ]; then
    BUNDLE_PATH="$APP_DIR/build/outputs/bundle/release/app-release.aab"
    if [ -f "$BUNDLE_PATH" ]; then
        SIZE=$(du -h "$BUNDLE_PATH" | cut -f1)
        print_success "Bundle AAB gerado: $BUNDLE_PATH (Tamanho: $SIZE)"
        echo ""
        print_info "Próximos passos:"
        echo "1. Faça upload do AAB na Google Play Console"
        echo "2. O Google Play gerará os APKs otimizados automaticamente"
    fi
fi

print_success "Pronto!"
