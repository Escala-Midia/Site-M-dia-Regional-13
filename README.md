# Escalas da Mídia

Estrutura modular pronta para publicação no GitHub Pages (com suporte a PWA e Web Push).

## Estrutura
- `index.html` — Página principal, meta tags PWA e carregamento ordenado dos scripts.
- `css/style.css` — Estilos completos (tema escuro/claro, 6 paletas, Games e micro-interações).
- `js/assets.js` — Caminhos centralizados das imagens extraídas e perguntas base do Cronix (`CRONIX_BASE_Q`).
- `js/script.js` — Núcleo do app, sincronização Supabase, fila offline, login Google, escalas, crachá, chat, XP, ranking e menu lateral.
- `js/games.js` — Games (Palavras, Cronix, Tetris), editor de card, painel técnico, ranking de Games, áudio e Minha Equipe.
- `js/init.js` — Inicialização (`boot()`), listener de busca, acessibilidade de modais e micro-interações/física elástica.
- `manifest.json` — Manifesto PWA com caminhos relativos compatíveis com GitHub Pages.
- `sw.js` — Service Worker (`escalas-midia-v20-mod`) com cache estático, fallback offline e eventos `push` / `notificationclick`.
- `assets/images/` — Imagens originais extraídas (`logo.png`, `games-bg.jpg`, `game-palavras.png`, `game-cronix.png`, `game-tetris.png`).
- `assets/icons/` — Ícones PNG PWA (`icon-192.png`, `icon-512.png`, `icon-maskable-192.png`, `icon-maskable-512.png`, `apple-touch-icon.png`).

## Melhorias e correções aplicadas
1. `js/script.js`: corrigidas 3 chamadas para funções inexistentes de tema/cor — `definTema(...)` -> `definirTema(...)` (em `alternarTema()` e em `settema`) e `definCor(...)` -> `definirCor(...)` (em `setcor`).
2. `js/games.js`: corrigido `_goTab` (interceptador de `act.go`) para verificar `d.t === 'games' || d.k === 'games'` (antes verificava apenas `d.k`, impedindo a contagem de sequência ao entrar em Games).
3. `css/style.css`: removidas propriedades duplicadas sobrescritas em `.gmw` e substituído o JPEG Base64 triplicado por `url(../assets/images/games-bg.jpg)`.
4. `js/script.js` + `manifest.json` + `assets/icons/`: substituído o gerador dinâmico de manifest e ícones via Blob por arquivos estáticos reais.
5. `sw.js`: Service Worker criado com pré-cache de todos os arquivos locais, exclusão de chamadas Supabase do cache, fallback offline para `index.html`, suporte a Google Fonts e listeners `push` / `notificationclick`.

## Publicação no GitHub Pages
Extraia o conteúdo de `Escalas-da-Midia.zip` na raiz do repositório (preservando as pastas `css/`, `js/` e `assets/`) e configure o GitHub Pages para servir da branch principal (`/ (root)`).
