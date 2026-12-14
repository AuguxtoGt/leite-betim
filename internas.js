/* Leite Betim: Interatividade limpa e leve das paginas internas (/produtos, /receitas, /onde-encontrar).
   Sem WhatsApp, telefone, e-mail ou CNPJ (site modelo demonstrativo). */
(() => {
  "use strict";

  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];

  /* ---------- 1. Menu inteligente (oculta ao descer, volta ao subir) e gaveta mobile ---------- */
  const menu = $(".menu");
  const gaveta = $("#gaveta-mobile");
  if (menu) {
    let ultimo = null;
    let ultimoOculta = null;
    let ultimoY = scrollY;
    let pend = false;
    const checar = () => {
      const y = scrollY;
      const rolou = y > 24;
      if (rolou !== ultimo) { ultimo = rolou; menu.classList.toggle("rolou", rolou); }
      const descendo = y > ultimoY + 6;
      const subindo = y < ultimoY - 6;
      const ab = gaveta?.classList.contains("aberta");
      const deveOcultar = !ab && y > 180 && (descendo ? true : (subindo ? false : Boolean(ultimoOculta)));
      if (deveOcultar !== ultimoOculta) { ultimoOculta = deveOcultar; menu.classList.toggle("oculta", deveOcultar); }
      ultimoY = y;
    };
    addEventListener("scroll", () => {
      if (pend) return;
      pend = true;
      requestAnimationFrame(() => { pend = false; checar(); });
    }, { passive: true });
    checar();
  }

  const menuBtn = $("#menu-btn");
  if (menuBtn && gaveta) {
    menuBtn.addEventListener("click", () => {
      const ab = gaveta.classList.toggle("aberta");
      menuBtn.setAttribute("aria-expanded", String(ab));
      gaveta.setAttribute("aria-hidden", String(!ab));
    });
    $$("a", gaveta).forEach((a) => a.addEventListener("click", () => {
      gaveta.classList.remove("aberta");
      menuBtn.setAttribute("aria-expanded", "false");
      gaveta.setAttribute("aria-hidden", "true");
    }));
  }

  /* ---------- 2. Catalogo Real de 16 SKUs (/produtos/) ---------- */
  const grade = $("#grade-produtos");
  if (grade) {
    const PRODUTOS = [
      {
        id: "leite-integral-1l",
        nome: "Leite Pasteurizado Integral",
        peso: "1 Litro",
        cat: "leites",
        catNome: "Leites Pasteurizados",
        recorte: true,
        cor: "#0B5E48",
        img: "../img/produto-integral.webp",
        curta: "Leite fresco pasteurizado com sabor tradicional mineiro e rigoroso controle diário.",
        completa: "Produzido a partir de ordenha selecionada e beneficiado com cadeia fria ininterrupta no Laticínio Betim. Ideal para o café da manhã em família, padarias e mercearias com giro diário.",
        conservacao: "Resfriado de 1°C a 10°C",
        indicacao: "Varejo alimentar, padarias e consumo familiar"
      },
      {
        id: "leite-desnatado-1l",
        nome: "Leite Pasteurizado Desnatado",
        peso: "1 Litro",
        cat: "leites",
        catNome: "Leites Pasteurizados",
        recorte: true,
        cor: "#00527A",
        img: "../img/produto-desnatado.webp",
        curta: "Leveza no teor de gordura mantendo cálcio, proteínas e frescor de fazenda.",
        completa: "Opção equilibrada para quem busca rotina leve sem abrir mão do frescor do leite pasteurizado mineiro. Inspecionado pelo IMA sob registro 3926.",
        conservacao: "Resfriado de 1°C a 10°C",
        indicacao: "Supermercados, padarias e dietas leves"
      },
      {
        id: "leite-integral-200ml",
        nome: "Leite Pasteurizado Integral Porção",
        peso: "200ml",
        cat: "leites",
        catNome: "Leites Pasteurizados",
        recorte: false,
        cor: "#FFFFFF",
        img: "../assets/produtos/leite-integral-200ml.jpg",
        curta: "Porção individual prática para lanches, cantinas, empresas e conveniência.",
        completa: "O mesmo padrão de qualidade do Leite Pasteurizado Integral Leite Betim em embalagem individual de 200ml, pensada para consumo imediato, kits escolares e refeitórios.",
        conservacao: "Resfriado de 1°C a 10°C",
        indicacao: "Lanchonetes, escolas, empresas e mercearias"
      },
      {
        id: "manteiga-200g",
        nome: "Manteiga de Primeira Qualidade",
        peso: "200g",
        cat: "manteigas",
        catNome: "Manteiga e Requeijão",
        recorte: true,
        cor: "#9E6510",
        img: "../img/produto-manteiga.webp",
        curta: "Manteiga comum com sal elaborada com creme de leite pasteurizado selecionado.",
        completa: "Textura macia, cor dourada natural e sabor marcante de manteiga mineira autêntica. Pote de 200g prático para mesa e gôndolas refrigeradas.",
        conservacao: "Resfriado de 1°C a 10°C",
        indicacao: "Supermercados, padarias, empórios e mesa"
      },
      {
        id: "manteiga-500g",
        nome: "Manteiga de Primeira Qualidade Família",
        peso: "500g",
        cat: "manteigas",
        catNome: "Manteiga e Requeijão",
        recorte: false,
        cor: "#FFFFFF",
        img: "../assets/produtos/manteiga-500g.jpg",
        curta: "Pote econômico de 500g com alto rendimento para receitas, confeitaria e famílias.",
        completa: "Elaborada exclusivamente com creme de leite pasteurizado e sal na medida certa. Excelente rendimento para uso culinário intenso e revenda em bairros residenciais.",
        conservacao: "Resfriado de 1°C a 10°C",
        indicacao: "Varejo, confeitarias artesanais e uso familiar"
      },
      {
        id: "requeijao-200g",
        nome: "Requeijão Cremoso Tradicional",
        peso: "200g",
        cat: "manteigas",
        catNome: "Manteiga e Requeijão",
        recorte: true,
        cor: "#144991",
        img: "../img/produto-requeijao.webp",
        curta: "Cremosidade aveludada que espalha fácil no pão de queijo e lanches quentes.",
        completa: "Copo de 200g com consistência encorpada e sabor suave. Também disponível na linha comercial em baldes e barras para padarias e lanchonetes.",
        conservacao: "Resfriado de 1°C a 10°C",
        indicacao: "Supermercados, padarias e cafeterias"
      },
      {
        id: "queijo-mucarela",
        nome: "Queijo Muçarela em Barra",
        peso: "Barra / Peça",
        cat: "queijos",
        catNome: "Queijos Mineiros",
        recorte: true,
        cor: "#1B5738",
        img: "../img/produto-mucarela.webp",
        curta: "Fatiamento uniforme e derretimento perfeito para padarias, pizzarias e frios.",
        completa: "Queijo muçarela inspecionado IMA 3926 com excelente elasticidade, sabor lácteo equilibrado e rendimento superior no fatiador automático ou no forno.",
        conservacao: "Resfriado de 1°C a 10°C",
        indicacao: "Padarias, supermercados, pizzarias e açougues"
      },
      {
        id: "creme-de-leite-10kg",
        nome: "Creme de Leite Cru Refrigerado",
        peso: "10 kg",
        cat: "industrial",
        catNome: "Uso Industrial",
        recorte: true,
        cor: "#072436",
        img: "../img/produto-creme-10kg.webp",
        curta: "Insumo lácteo refrigerado em embalagem de 10kg exclusivo para transformação industrial.",
        completa: "Matéria-prima com alto padrão físico-químico e rastreabilidade sanitária IMA 3926, fornecida para laticínios parceiros, fábricas de alimentos e indústria de transformação.",
        conservacao: "Cadeia fria industrial controlada",
        indicacao: "Indústrias de alimentos e laticínios"
      },
      {
        id: "bebida-morango-900g",
        nome: "Bebida Láctea Do Pomar Morango",
        peso: "900g",
        cat: "bebidas",
        catNome: "Bebidas Do Pomar",
        recorte: true,
        cor: "#991529",
        img: "../img/produto-morango.webp",
        curta: "Fermentada com polpa de morango em embalagem familiar econômica de 900g.",
        completa: "A linha Do Pomar combina base láctea fermentada cremosa com polpa de fruta sabor morango. Embalagem de 900g de alto giro em supermercados e mercearias.",
        conservacao: "Resfriado de 1°C a 10°C",
        indicacao: "Supermercados, mercearias e padarias"
      },
      {
        id: "bebida-coco-900g",
        nome: "Bebida Láctea Do Pomar Coco",
        peso: "900g",
        cat: "bebidas",
        catNome: "Bebidas Do Pomar",
        recorte: false,
        cor: "#FFFFFF",
        img: "../assets/produtos/bebida-coco-900g.jpg",
        curta: "Sabor suave e tropical com polpa de coco em pacote familiar de 900g.",
        completa: "Bebida láctea fermentada cremosa com toque marcante de coco, ideal para servir bem gelada no café da manhã ou lanche da tarde.",
        conservacao: "Resfriado de 1°C a 10°C",
        indicacao: "Supermercados, mercearias e padarias"
      },
      {
        id: "bebida-frutas-vermelhas-900g",
        nome: "Bebida Láctea Do Pomar Frutas Vermelhas",
        peso: "900g",
        cat: "bebidas",
        catNome: "Bebidas Do Pomar",
        recorte: false,
        cor: "#FFFFFF",
        img: "../assets/produtos/bebida-frutas-vermelhas-900g.jpg",
        curta: "Blend equilibrado de frutas vermelhas com textura cremosa em 900g.",
        completa: "Sabor frutado intenso e refrescante da linha Do Pomar em versão familiar de 900g, perfeita para vitaminas, smoothies e consumo puro.",
        conservacao: "Resfriado de 1°C a 10°C",
        indicacao: "Supermercados, mercearias e padarias"
      },
      {
        id: "bebida-salada-frutas-900g",
        nome: "Bebida Láctea Do Pomar Salada de Frutas",
        peso: "900g",
        cat: "bebidas",
        catNome: "Bebidas Do Pomar",
        recorte: false,
        cor: "#FFFFFF",
        img: "../assets/produtos/bebida-salada-frutas-900g.jpg",
        curta: "Combinação clássica de frutas tropicais em embalagem familiar de 900g.",
        completa: "Um dos sabores mais tradicionais das padarias mineiras, unindo cremosidade e aroma frutado em embalagem econômica de 900g.",
        conservacao: "Resfriado de 1°C a 10°C",
        indicacao: "Supermercados, mercearias e padarias"
      },
      {
        id: "bebida-morango-150g",
        nome: "Bebida Láctea Do Pomar Morango",
        peso: "150g",
        cat: "bebidas",
        catNome: "Bebidas Do Pomar",
        recorte: false,
        cor: "#FFFFFF",
        img: "../assets/produtos/bebida-morango-150g.jpg",
        curta: "Porção individual de 150g prática para lancheira, balcão de padaria e kits.",
        completa: "Versão individual pronta para beber da linha Do Pomar sabor Morango, com excelente aceitação em padarias, cantinas e kits de café da manhã.",
        conservacao: "Resfriado de 1°C a 10°C",
        indicacao: "Padarias, lanchonetes, escolas e conveniência"
      },
      {
        id: "bebida-coco-150g",
        nome: "Bebida Láctea Do Pomar Coco",
        peso: "150g",
        cat: "bebidas",
        catNome: "Bebidas Do Pomar",
        recorte: false,
        cor: "#FFFFFF",
        img: "../assets/produtos/bebida-coco-150g.jpg",
        curta: "Embalagem individual de 150g sabor coco para consumo rápido.",
        completa: "Praticidade na medida certa em sachê de 150g, mantendo toda a cremosidade da bebida láctea fermentada Do Pomar sabor Coco.",
        conservacao: "Resfriado de 1°C a 10°C",
        indicacao: "Padarias, lanchonetes, escolas e conveniência"
      },
      {
        id: "bebida-frutas-vermelhas-150g",
        nome: "Bebida Láctea Do Pomar Frutas Vermelhas",
        peso: "150g",
        cat: "bebidas",
        catNome: "Bebidas Do Pomar",
        recorte: false,
        cor: "#FFFFFF",
        img: "../assets/produtos/bebida-frutas-vermelhas-150g.jpg",
        curta: "Porção individual de 150g com sabor marcante de frutas vermelhas.",
        completa: "Opção individual refrescante e nutritiva de 150g da linha Do Pomar, ideal para balcões refrigerados de consumo imediato.",
        conservacao: "Resfriado de 1°C a 10°C",
        indicacao: "Padarias, lanchonetes, escolas e conveniência"
      },
      {
        id: "bebida-salada-frutas-150g",
        nome: "Bebida Láctea Do Pomar Salada de Frutas",
        peso: "150g",
        cat: "bebidas",
        catNome: "Bebidas Do Pomar",
        recorte: false,
        cor: "#FFFFFF",
        img: "../assets/produtos/bebida-salada-frutas-150g.jpg",
        curta: "Sachê individual de 150g sabor salada de frutas pronto para o lanche.",
        completa: "Todo o sabor da linha Do Pomar Salada de Frutas em embalagem compacta de 150g para lanches rápidos e kits corporativos.",
        conservacao: "Resfriado de 1°C a 10°C",
        indicacao: "Padarias, lanchonetes, escolas e conveniência"
      }
    ];

    const busca = $("#busca-catalogo");
    const vazio = $("#catalogo-vazio");
    const filtros = $$("[data-filtro]");
    const params = new URLSearchParams(location.search);
    let catAtiva = params.get("categoria") || "todos";
    let termo = "";

    const modal = $("#modal-produto");
    const modalMidia = $("#modal-midia");
    const modalImg = $("#modal-img");
    const modalCat = $("#modal-cat");
    const modalTitulo = $("#modal-titulo");
    const modalDesc = $("#modal-desc");
    const modalPeso = $("#modal-peso");
    const modalCons = $("#modal-conservacao");
    const modalInd = $("#modal-indicacao");

    function abrirModal(p) {
      if (!modal || !p) return;
      if (modalImg) { modalImg.src = p.img; modalImg.alt = p.nome + " " + p.peso + " Leite Betim"; }
      if (modalCat) modalCat.textContent = p.catNome;
      if (modalTitulo) modalTitulo.textContent = p.nome + " " + p.peso;
      if (modalDesc) modalDesc.textContent = p.completa;
      if (modalPeso) modalPeso.textContent = p.peso;
      if (modalCons) modalCons.textContent = p.conservacao;
      if (modalInd) modalInd.textContent = p.indicacao;
      modal.classList.add("aberto");
      modal.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
    }

    function fecharModal() {
      if (!modal) return;
      modal.classList.remove("aberto");
      modal.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
    }

    $("#modal-fechar")?.addEventListener("click", fecharModal);
    modal?.addEventListener("click", (e) => { if (e.target === modal) fecharModal(); });
    addEventListener("keydown", (e) => { if (e.key === "Escape" && modal?.classList.contains("aberto")) fecharModal(); });

    function renderizar() {
      const q = termo.trim().toLowerCase();
      const lista = PRODUTOS.filter((p) => {
        const okCat = catAtiva === "todos" || p.cat === catAtiva;
        const okBusca = !q || (p.nome + " " + p.peso + " " + p.catNome + " " + p.curta).toLowerCase().includes(q);
        return okCat && okBusca;
      });

      grade.innerHTML = lista.map((p) => (
        `<article class="card-produto" data-pid="${p.id}" tabindex="0" role="button" aria-label="Ver detalhes de ${p.nome} ${p.peso}">` +
          `<div class="card-palco">` +
            `<span class="card-peso">${p.peso}</span>` +
            `<img src="${p.img}" alt="${p.nome} ${p.peso} Leite Betim" loading="lazy" decoding="async">` +
          `</div>` +
          `<div class="card-corpo">` +
            `<span class="card-cat">${p.catNome}</span>` +
            `<h3 class="card-nome">${p.nome}</h3>` +
            `<p class="card-desc">${p.curta}</p>` +
            `<div class="card-ver"><span>Ver ficha técnica</span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg></div>` +
          `</div>` +
        `</article>`
      )).join("");

      if (vazio) vazio.hidden = lista.length > 0;
    }

    grade.addEventListener("click", (e) => {
      const card = e.target.closest("[data-pid]");
      if (!card) return;
      abrirModal(PRODUTOS.find((p) => p.id === card.dataset.pid));
    });
    grade.addEventListener("keydown", (e) => {
      if (e.key !== "Enter" && e.key !== " ") return;
      const card = e.target.closest("[data-pid]");
      if (!card) return;
      e.preventDefault();
      abrirModal(PRODUTOS.find((p) => p.id === card.dataset.pid));
    });

    filtros.forEach((btn) => {
      const ativo = btn.dataset.filtro === catAtiva;
      btn.classList.toggle("ativo", ativo);
      btn.addEventListener("click", () => {
        catAtiva = btn.dataset.filtro;
        filtros.forEach((b) => b.classList.toggle("ativo", b === btn));
        renderizar();
      });
    });

    busca?.addEventListener("input", (e) => {
      termo = e.target.value;
      renderizar();
    });

    renderizar();
  }

  /* ---------- 3. Contador de ingredientes marcados (/receitas/) ---------- */
  $$(".card-receita").forEach((card) => {
    const checks = $$(".lista-ingredientes input[type='checkbox']", card);
    const prog = $(".receita-progresso", card);
    if (!checks.length || !prog) return;
    const atualizar = () => {
      const marcados = checks.filter((c) => c.checked).length;
      prog.textContent = marcados + " de " + checks.length + " separados";
    };
    checks.forEach((c) => c.addEventListener("change", atualizar));
    atualizar();
  });
})();
