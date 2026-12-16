/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Links curtos impressos nos QR codes do livro "Let There B Light".
  // O QR aponta para o link curto; para trocar o destino, mude só o "destination".
  // permanent: false (307) para que o navegador não guarde o destino em cache.
  // Loja do livro (checkout com PIX): letbenglish.com/light (link da bio e QR do banner). Rewrite mantém a URL curta.
  async rewrites() {
    return [
      { source: '/light', destination: '/light/loja.html' },
      { source: '/flashcards', destination: '/light/flashcards.html' },
      // QR do flyer impresso: mesma página, origem marcada como "Flyer" na planilha.
      { source: '/flyer', destination: '/light/loja.html' },
      { source: '/caixa', destination: '/caixa/index.html' },
    ]
  },
  async redirects() {
    return [
      { source: '/light1', destination: '/light/you-did-it.html', permanent: false },
      { source: '/light1/week1', destination: '/light/week1.html', permanent: false },
      { source: '/light1/week2', destination: '/light/week2.html', permanent: false },
      { source: '/light1/week3', destination: '/light/week3.html', permanent: false },
      { source: '/light1/week4', destination: '/light/week4.html', permanent: false },
      { source: '/light1/week5', destination: '/light/week5.html', permanent: false },
      { source: '/light1/week6', destination: '/light/week6.html', permanent: false },
      { source: '/light1/words', destination: '/light/words.html', permanent: false },
      // QR da contracapa ("Leve o seu pra casa"). Trocar o destination pelo link de pagamento quando existir.
      { source: '/light1/comprar', destination: '/light', permanent: false },
      { source: '/light/lista.html', destination: '/light', permanent: false },
      { source: '/light/comprar.html', destination: '/light', permanent: false },
    ]
  },
}
module.exports = nextConfig
