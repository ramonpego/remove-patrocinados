// Oculta posts patrocinados no X.
// Critério: o post contém um link com o parâmetro "twclid=", que o X
// adiciona aos links de anúncios pagos. Não depende do idioma nem de classes CSS.
(() => {
  const style = document.createElement('style');
  style.textContent = `
    div[role="article"]:has(a[href*="twclid="]) {
      display: none !important;
    }
  `;
  (document.head || document.documentElement).appendChild(style);
})();
