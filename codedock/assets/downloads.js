/*
  Downloads do CodeDock: a única fonte de versão, arquivos e endereços do site.
  Atualize a cada versão publicada.

  Regras:
  - "url" só pode apontar para um arquivo que exista de verdade numa release do GitHub.
  - Com "url" vazio, os botões mostram "Em breve" e não baixam nada.
  - Nunca aponte para a pasta dist/ nem para cópias fora de uma release.
*/
window.CODEDOCK_DOWNLOADS = {
  version: "2.8.0",
  windows: {
    version: "2.8.0",
    file: "CodeDock-2.8.0-instalador-win64.exe",
    size: "4,4 MB",
    url: "https://github.com/ninjacoffee91/codedock/releases/download/v2.8.0/CodeDock-2.8.0-instalador-win64.exe"
  },
  linux: {
    version: "2.8.0",
    file: "codedock_2.8.0_amd64.deb",
    size: "6,0 MB",
    url: "https://github.com/ninjacoffee91/codedock/releases/download/v2.8.0/codedock_2.8.0_amd64.deb"
  },
  android: {
    version: "0.5.0",
    file: "CodeDock-Android-0.5.0-arm64.apk",
    size: "10,3 MB",
    url: "https://github.com/ninjacoffee91/codedock/releases/download/android-v0.5.0/CodeDock-Android-0.5.0-arm64.apk"
  },
  mac: {
    file: "",
    size: "",
    url: ""
  }
};
