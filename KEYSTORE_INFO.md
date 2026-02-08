# Informações do Keystore de Produção

## ⚠️ CONFIDENCIAL - Guarde com Segurança

### Keystore de Release
- **Arquivo**: `android/app/release.keystore`
- **Alias**: `price26-key`
- **Senha do Keystore**: `price26@2026`
- **Senha da Chave**: `price26@2026`
- **Validade**: 10.000 dias (até 2052)

### Como usar

#### Para gerar APK de Release localmente:
```bash
cd android
./gradlew assembleRelease
```

O APK será gerado em: `android/app/build/outputs/apk/release/app-release.apk`

#### Para upload na Google Play:
```bash
cd android
./gradlew bundleRelease
```

Será gerado um arquivo `.aab` (Android App Bundle) em: `android/app/build/outputs/bundle/release/app-release.aab`

### Versões do SDK Configuradas:
- **min SDK**: 26 (Android 8.0+)
- **target SDK**: 36 (Android 15)
- **compile SDK**: 36
- **Build Tools**: 35.0.0
- **NDK Version**: 27.0.12271198

### .gitignore
Certifique-se que o keystore está no `.gitignore`:
```
android/app/release.keystore
```

### Próximos Passos:
1. Gere o APK com `./gradlew assembleRelease`
2. Teste em um dispositivo real
3. Realize upload na Google Play Console
4. **Nunca compartilhe este arquivo ou suas credenciais**
