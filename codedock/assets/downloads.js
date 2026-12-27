/*
  Downloads do CodeDock: a única fonte de versão, arquivos e endereços do site.
  Atualize a cada versão publicada.

  Regras:
  - "url" só pode apontar para um arquivo que exista de verdade numa release do GitHub.
  - Com "url" vazio, os botões mostram "Em breve" e não baixam nada.
  - Nunca aponte para a pasta dist/ nem para cópias fora de uma release.
*/
window.CODEDOCK_DOWNLOADS = {
  version: "2.2.3",
  windows: {
    version: "2.2.3",
    file: "CodeDock-2.2.3-instalador-win64.exe",
    size: "31 MB",
    url: "https://github.com/ninjacoffee91/codedock/releases/download/v2.2.3/CodeDock-2.2.3-instalador-win64.exe"
  },
  linux: {
    version: "2.2.3",
    file: "codedock_2.2.3_amd64.deb",
    size: "57 MB",
    url: "https://github.com/ninjacoffee91/codedock/releases/download/v2.2.3/codedock_2.2.3_amd64.deb"
  },
  mac: {
    file: "",
    size: "",
    url: ""
  }
};
