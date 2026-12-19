// Oculta anúncios no Facebook (feed, sidebar e Marketplace).
//
// Três critérios, em ordem:
//  1. Texto "Patrocinado" / "Sponsored" (ignorando caracteres invisíveis).
//  2. Feed e sidebar: link com "utm_medium=paid" (direto ou em l.facebook.com) ou /ads/about.
//  3. Marketplace: link com "utm_" (cards orgânicos sempre têm link /marketplace/item/).
// Para cada anúncio, sobe até o maior bloco que não contém item orgânico e oculta esse bloco.
// Listagens "Patrocinado pelo vendedor" (com link de item) são mantidas.
(() => {
  const ITEM = 'a[href*="/marketplace/item/"]';
  const ZERO_WIDTH = /[\u200b\u200c\u200d\ufeff]/g;
  const LABEL = /^\s*(Patrocinado|Sponsored)\s*$/;
  const isMarketplace = location.pathname.startsWith('/marketplace');
  const PAID = isMarketplace
    ? 'a[href*="utm_"], a[href*="/ads/about"]'
    : 'a[href*="utm_medium=paid"], a[href*="utm_medium%3Dpaid"], a[href*="/ads/about"]';

  // Maior ancestral do elemento que ainda não contém item orgânico nem é grande demais.
  const adCard = (el) => {
    if (el.closest(ITEM)) return null; // listagem orgânica ou patrocinada pelo vendedor: mantém
    let best = null;
    let cur = el;
    while (cur && cur !== document.documentElement) {
      if (cur.querySelector(ITEM)) break;
      if (cur.innerText.length > 500) break;
      if (cur.querySelectorAll('a').length > 12) break;
      best = cur;
      cur = cur.parentElement;
    }
    return best;
  };

  const hide = (el) => {
    if (el && el.dataset.rpHidden !== '1') {
      el.style.setProperty('display', 'none', 'important');
      el.dataset.rpHidden = '1';
    }
  };

  const hideAds = () => {
    const root = document.body || document.documentElement;
    // 1. Pelo texto do rótulo
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    const labels = [];
    let node;
    while ((node = walker.nextNode())) {
      if (LABEL.test(node.nodeValue.replace(ZERO_WIDTH, ''))) labels.push(node.parentElement);
    }
    labels.forEach((el) => hide(adCard(el)));

    // 2 e 3. Pelos links de anúncio
    document.querySelectorAll(PAID).forEach((a) => hide(adCard(a)));
  };

  hideAds();
  // O Facebook carrega itens ao rolar a página, então observamos mudanças no DOM.
  new MutationObserver(hideAds).observe(document.documentElement, { childList: true, subtree: true });
})();
