# Projeto Entendimento: Leite Betim (Laticínios Betim)

## 1. Visão Geral
Site institucional e vitrine interativa multi-páginas desenvolvido em modo **site modelo demonstrativo (ainda não oficial)** para a **Usina de Beneficiamento Laticínios Betim Ltda (Leite Betim)**, tradicional indústria mineira de laticínios fundada em **1992** na Fazenda Morada do Sol em Betim/MG (Registro estadual **IMA 3926**).

Todas as 6 páginas exibem faixa de aviso clara no topo e no rodapé informando tratar-se de um modelo demonstrativo ainda não oficial, sem WhatsApp, telefone, e-mail ou CNPJ (mantendo apenas o endereço oficial da usina na página `/onde-encontrar/`).

## 2. Páginas e Arquitetura (URLs Limpas)
- **`/` (`index.html`, `home.css`, `home.js`):** Home Principal em produção: nome gigante `LEITE BETIM`, troca de 3 clássicos (2,6s automático / 7s após clique), viagem do produto na rolagem (desktop e mobile fluido sem cobrir texto), multiplicação em voo nos 6 cartões da linha (animação uniforme no mobile), "Monte sua mesa mineira", cena presa de credenciais, fecho compacto e arte 3D com leite fresco e leite de morango escorrendo no rodapé (`img/leite-betim-3d-rodape.webp`).
- **`/produtos/` (`produtos/index.html`, `internas.css`, `internas.js`):** Catálogo completo dos 16 SKUs reais com fundo branco uniforme, busca em tempo real, filtros por categoria (suportando `?categoria=...`), ficha técnica em modal e vitrine complementar da queijaria mineira.
- **`/receitas/` (`receitas/index.html`, `internas.css`, `internas.js`):** Quatro receitas oficiais completas (Canjica com doce de leite e amendoim, Pudim de leite condensado com queijo, Leite condensado caseiro e Iogurte caseiro) com checklist interativo e contador de ingredientes separados.
- **`/onde-encontrar/` (`onde-encontrar/index.html`, `internas.css`, `internas.js`):** Segmentos parceiros atendidos, lista de cidades da Grande BH, cartão da usina com endereço oficial (`Rua João de Deus Fiúza de Moura, nº 35, Bairro Morada do Trevo, Betim/MG, CEP 32600-800`), horário administrativo e mapa interativo integrado.
- **Modelos alternativos locais (`/v3/` e `/v4/` — ocultos no `.gitignore` e `.vercelignore`):** Mantidos salvos localmente apenas para referência e eventual apresentação ao cliente, fora do repositório Git e fora do deploy em produção.

## 3. Performance, SEO e AEO/GEO
- **Performance 60fps:** Loop único de scroll em `requestAnimationFrame` com coordenadas em cache (zero `getBoundingClientRect()` em scroll), pausa de animações do topo quando offscreen, sem `filter: blur()` em flutuantes, sem `backdrop-filter: blur()` no menu fixo, `translate3d`, `width`/`height` explícitos, `decoding="async"`, `fetchpriority="high"` nas imagens principais e `loading="lazy"` abaixo da dobra.
- **SEO e AEO/GEO:** `<link rel="canonical">`, OpenGraph e Twitter Cards exclusivos por página e JSON-LD estruturado (`Organization`, `ItemList`, `Recipe`) com dados 100% reais.
- **Ativos:** 18 recortes WebP transparentes em `img/`, fotos oficiais em `assets/produtos/` e `assets/receitas/`, e logo oficial em `assets/brand/logo.png`.

## 4. Últimas Atualizações
- **14/12/2026:** Otimização geral de performance (60fps), SEO e AEO/GEO; inclusão de faixa fixa de aviso de site modelo em todas as páginas; limpeza do rodapé; correção de mobile na Home (palavra `LEITE BETIM` 100% legível, viagem suave do produto e animação uniforme em todos os cartões); remoção total de fontes vazadas, números de cards e seção "par guardado" em `/v3/` com seções limitadas a `<= 100svh`; criação do Modelo 3 (`/v4/`) sem voo da Hero; e redesign completo das 3 páginas internas (`/produtos/`, `/receitas/`, `/onde-encontrar/`) no mesmo sistema visual.
