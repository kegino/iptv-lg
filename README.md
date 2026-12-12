# IPTV LG (`iptv-lg`)

Portal oficial **IPTV LG** (`https://iptvlg.site`) construído com TanStack Start, React 19, Tailwind CSS v4 e Nitro (`node-server`), pronto para deploy via Dockerfile / Easypanel.

## Recursos principais

- Identidade visual dedicada **Deep Burgundy-Graphite & LG Crimson Dark Mode** (`#0F090C` / `#E11D48` / `#FB7185`)
- SEO técnico completo em `pt-BR`: metas únicas por rota, canonicals, JSON-LD (`Organization`, `WebSite`, `WebPage` com `Speakable`, `Product`/`AggregateOffer`/`AggregateRating`, `OfferCatalog`, `HowTo`, `FAQPage`, `BlogPosting`, `BreadcrumbList`, `ItemList`, `ContactPage`), `sitemap.xml`, `rss.xml`, `robots.txt`, `llms.txt` e `llms-full.txt`
- Todas as imagens otimizadas em WebP com dimensões explícitas e favicons completos
- 5 artigos técnicos originais voltados para Smart TV LG webOS, LG Content Store, OLED/QNED/NanoCell e Magic Remote

## Build de produção

```powershell
$env:NITRO_PRESET='node-server'
npx vite build
```
