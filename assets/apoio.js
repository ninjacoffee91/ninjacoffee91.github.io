/*
  Apoio ("Me paga um café?"): endereços num lugar só, para todas as páginas.
  - url: página de doação (Ko-fi). Vazio = o botão do Ko-fi some.
  - pix: chave PIX. pixCodigo: o "PIX copia e cola" (BR Code estático, sem valor) gerado a partir dela.
    O QR Code fica em assets/pix-qr.svg e é feito do mesmo pixCodigo: se a chave mudar, gere os dois de novo
    (gerador em C:\Projetos\github\pix\gerar.py, fora do repositório, com as cópias em PNG e SVG).
  Sem url e sem pix, a seção de apoio fica escondida.
*/
window.NC91_APOIO = {
  url: "https://ko-fi.com/ninjacoffee91",
  pix: "ninjacoffee91@gmail.com",
  pixCodigo: "00020126450014br.gov.bcb.pix0123ninjacoffee91@gmail.com5204000053039865802BR5911CAINA GODOY6006BRASIL62070503***6304BCAC"
};
