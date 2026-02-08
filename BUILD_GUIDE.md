# Guia de Build para APK - Price26

## ✅ Configurações Realizadas

### 1. Versões do SDK Android
O arquivo `android/build.gradle` foi atualizado com as versões corretas:
- **Min SDK**: 26 (Android 8.0+)
- **Target SDK**: 36 (Android 15)
- **Compile SDK**: 36
- **Build Tools**: 35.0.0
- **NDK**: 27.0.12271198

### 2. Keystore de Produção
Um keystore de release foi gerado em `android/app/release.keystore` com as seguintes propriedades:
- ✅ Algoritmo RSA com 2048 bits
- ✅ Validade: 10.000 dias (até 2052)
- ✅ Alias: `price26-key`
- ✅ Configurado automaticamente no `build.gradle`

### 3. Arquivo de Signing
O `android/app/build.gradle` foi atualizado para assinar o APK de release com o keystore correto.

---

## 🚀 Como Gerar o APK

### Opção Fácil (Recomendado) - Usar o Script:
```bash
cd /home/oldoni/app/price26
./build-apk.sh
```

O script irá:
1. Verificar se Java e Android SDK estão instalados
2. Oferecer menu para escolher tipo de build
3. Executar o build
4. Mostrar localização do arquivo final

### Opção Manual - Linha de Comando:

#### Debug (para testes em desenvolvimento):
```bash
cd /home/oldoni/app/price26/android
export ANDROID_HOME=$HOME/Android/Sdk
./gradlew assembleDebug
# APK será gerado em: app/build/outputs/apk/debug/app-debug.apk
```

#### Release (para produção):
```bash
cd /home/oldoni/app/price26/android
export ANDROID_HOME=$HOME/Android/Sdk
./gradlew assembleRelease
# APK será gerado em: app/build/outputs/apk/release/app-release.apk
```

#### Bundle (recomendado para Google Play):
```bash
cd /home/oldoni/app/price26/android
export ANDROID_HOME=$HOME/Android/Sdk
./gradlew bundleRelease
# Bundle será gerado em: app/build/outputs/bundle/release/app-release.aab
```

---

## 📱 Instalando o APK em um Dispositivo

### Com Cable USB:
```bash
cd /home/oldoni/app/price26/android
export ANDROID_HOME=$HOME/Android/Sdk
./gradlew installDebug  # Instala o debug direto no dispositivo
```

### Manualmente:
```bash
# Conecte seu dispositivo via USB e copie o APK
adb install -r app/build/outputs/apk/release/app-release.apk
```

---

## 📊 Informações Importantes

### Credenciais do Keystore (MANTENHA EM SEGURANÇA):
- **Arquivo**: `android/app/release.keystore`
- **Senha Keystore**: `price26@2026`
- **Alias**: `price26-key`
- **Senha Chave**: `price26@2026`

⚠️ **NUNCA compartilhe o arquivo `release.keystore` ou suas senhas**
⚠️ **O arquivo está no `.gitignore` e não será versionado**

### Troubleshooting:

#### "Permissão negada" no gradlew:
```bash
chmod +x android/gradlew
```

#### Limpar cache e tentar novamente:
```bash
cd android
rm -rf .gradle build app/build
./gradlew clean
```

#### ANDROID_HOME não encontrado:
```bash
export ANDROID_HOME=$HOME/Android/Sdk
export PATH=$PATH:$ANDROID_HOME/tools:$ANDROID_HOME/tools/bin:$ANDROID_HOME/platform-tools
```

#### Build muito lento/travando:
- Reduza outras aplicações
- Aumente memória do Gradle:
  ```bash
  export GRADLE_OPTS="-Xmx2048m"
  ```

---

## 📤 Upload na Google Play Console

### Procedimento:
1. Acesse [Google Play Console](https://play.google.com/console)
2. Selecione seu app (price26)
3. Vá para **Lançamento** > **Testes internos/Beta/Produção**
4. Clique em **Criar novo lançamento**
5. Faça upload do arquivo `.aab` (Bundle) ou `.apk`
6. Preencha as notas da versão
7. Revise e publique

### Para Teste Interno:
Crie um lançamento em **Testes internos** primeiro para testar antes de colocar em produção.

---

## ✨ Status do Projeto

- ✅ Configuração Android correta
- ✅ Keystore de produção gerado
- ✅ Sem erros TypeScript
- ✅ Dependências instaladas
- ✅ Pronto para gerar APK

---

## 📝 Próximos Passos Recomendados

1. **Teste em desenvolvimento**:
   ```bash
   ./build-apk.sh  # Escolha opção 1 (Debug)
   adb install -r android/app/build/outputs/apk/debug/app-debug.apk
   ```

2. **Teste o app completamente** em um dispositivo Android

3. **Gerar APK de release**:
   ```bash
   ./build-apk.sh  # Escolha opção 3 (Bundle AAB)
   ```

4. **Upload na Google Play Console**

5. **Configurar versioning** conforme necessário em `app.json` e `android/app/build.gradle`

---

## 📚 Referências

- [React Native Android Build](https://reactnative.dev/docs/signed-apk-android)
- [Expo Build Guide](https://docs.expo.dev/build/setup/)
- [Google Play Console](https://support.google.com/googleplay/android-developer)
- [Gradle Documentation](https://gradle.org/releases/)

---

**Data**: 7 de fevereiro de 2026  
**Status**: ✅ Pronto para build
