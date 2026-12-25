/*
  Downloads do CodeDock: a única fonte de versão, arquivos e endereços do site.
  Atualize a cada versão publicada.

  Regras:
  - "url" só pode apontar para um arquivo que exista de verdade numa release do GitHub.
  - Com "url" vazio, os botões mostram "Em breve" e não baixam nada.
  - Nunca aponte para a pasta dist/ nem para cópias fora de uma release.
*/
window.CODEDOCK_DOWNLOADS = {
  version: "2.1.0",
  windows: {
    file: "CodeDock-2.1.0-instalador-win64.exe",
    size: "30 MB",
    url: "https://github.com/ninjacoffee91/codedock/releases/download/v2.1.0/CodeDock-2.1.0-instalador-win64.exe"
  },
  linux: {
    file: "codedock_2.1.0_amd64.deb",
    size: "57 MB",
    url: "https://github.com/ninjacoffee91/codedock/releases/download/v2.1.0/codedock_2.1.0_amd64.deb"
  },
  mac: {
    file: "",
    size: "",
    url: ""
  }
};
