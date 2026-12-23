/*
  Downloads do CodeDock: a única fonte de versão, arquivos e endereços do site.
  Atualize a cada versão publicada.

  Regras:
  - "url" só pode apontar para um arquivo que exista de verdade numa release do GitHub.
  - Com "url" vazio, os botões mostram "Em breve" e não baixam nada.
  - Nunca aponte para a pasta dist/ nem para cópias fora de uma release.
*/
window.CODEDOCK_DOWNLOADS = {
  version: "1.15.2",
  windows: {
    file: "CodeDock-1.15.2-instalador-win64.exe",
    size: "114 MB",
    url: ""
  },
  linux: {
    file: "codedock_1.15.2_amd64.deb",
    size: "124 MB",
    url: ""
  }
};
