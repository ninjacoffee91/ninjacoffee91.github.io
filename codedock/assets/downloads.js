/*
  Downloads do CodeDock: a única fonte de versão, arquivos e endereços do site.
  Atualize a cada versão publicada.

  Regras:
  - "url" só pode apontar para um arquivo que exista de verdade numa release do GitHub.
  - Com "url" vazio, os botões mostram "Em breve" e não baixam nada.
  - Nunca aponte para a pasta dist/ nem para cópias fora de uma release.
*/
window.CODEDOCK_DOWNLOADS = {
  version: "2.3.0",
  windows: {
    version: "2.3.0",
    file: "CodeDock-2.3.0-instalador-win64.exe",
    size: "31 MB",
    url: "https://github.com/ninjacoffee91/codedock/releases/download/v2.3.0/CodeDock-2.3.0-instalador-win64.exe"
  },
  linux: {
    version: "2.3.0",
    file: "codedock_2.3.0_amd64.deb",
    size: "57 MB",
    url: "https://github.com/ninjacoffee91/codedock/releases/download/v2.3.0/codedock_2.3.0_amd64.deb"
  },
  android: {
    version: "0.1.3",
    file: "CodeDock-Android-0.1.3-arm64.apk",
    size: "10 MB",
    url: "https://github.com/ninjacoffee91/codedock/releases/download/android-v0.1.3/CodeDock-Android-0.1.3-arm64.apk"
  },
  mac: {
    file: "",
    size: "",
    url: ""
  }
};
