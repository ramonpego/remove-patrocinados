# Remover Patrocinados

Extensão Chrome (Manifest V3) que oculta patrocinados no X (Twitter) e anúncios no Facebook (feed e Marketplace).

## Arquivos
- `manifest.json`: configuração e sites onde a extensão roda.
- `content.js`: regra do X. Oculta posts com link que contém `twclid=`.
- `facebook.js`: regra do Facebook. Oculta posts com link `utm_medium=paid` ou `/ads/about`.

## Instalar no Chrome (Mac Mini)
1. Abra `chrome://extensions`.
2. Ative **Modo do desenvolvedor** (canto superior direito).
3. Clique em **Carregar sem compactação** e escolha esta pasta.
4. Recarregue o x.com e o facebook.com.

Depois de alterar o código, clique no ícone de recarregar da extensão em `chrome://extensions`.

## Limitações
- Anúncios sem esses links não são ocultados.
- No X, posts sem rótulo com `twclid=` também são ocultados (provavelmente anúncios, não confirmado).
- Se o Facebook ou o X mudarem o HTML, a regra pode parar de funcionar.

## Teste rápido no console (DevTools)
X:
```js
document.querySelectorAll('div[role="article"]:has(a[href*="twclid="])').length
```
Facebook:
```js
document.querySelectorAll('div[role="article"]:has(a[href*="utm_medium=paid"]), div[role="article"]:has(a[href*="utm_medium%3Dpaid"])').length
```
