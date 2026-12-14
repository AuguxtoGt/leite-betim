/* Leite Betim: Home Principal (60fps loop unico, troca rapida na Hero com pausa longa apos clique, sem Selecao). */
(() => {
  "use strict";

  const raiz = document.documentElement;
  const reduzido = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const limitar = (v, a, b) => Math.min(b, Math.max(a, v));
  const mix = (a, b, t) => a + (b - a) * t;
  const faixa = (v, a, b) => limitar((v - a) / (b - a), 0, 1);
  const suave = (t) => t * t * (3 - 2 * t);
  const mola = (t) => {
    const x = limitar(t, 0, 1) - 1;
    return 1 + 2.70158 * x * x * x + 1.70158 * x * x;
  };

  /* Palavra mobile dedicada no topo (100% legivel acima do texto e do produto) */
  const topo = $("#topo");
  if (topo && !$(".palavra-mobile", topo)) {
    const pm = document.createElement("div");
    pm.className = "palavra-mobile";
    pm.setAttribute("aria-hidden", "true");
    pm.textContent = "LEITE BETIM";
    topo.insertBefore(pm, $(".topo-texto", topo));
  }

  /* ---------- 1. abertura, menu e pausa de animacao offscreen ---------- */
  let abriu = false;
  const abrir = () => { if (!abriu) { abriu = true; raiz.classList.add("pronto"); } };
  if (reduzido) abrir();
  else {
    const primeiro = $(".viajante .produto.ativo");
    if (primeiro && !primeiro.complete) primeiro.addEventListener("load", () => setTimeout(abrir, 160), { once: true });
    else setTimeout(abrir, 160);
    setTimeout(abrir, 1200);
  }

  if (topo && "IntersectionObserver" in window) {
    new IntersectionObserver((entradas) => {
      topo.classList.toggle("topo-fora", !entradas[0].isIntersecting);
    }, { threshold: 0 }).observe(topo);
  }

  const menuBtn = $("#menu-btn");
  const gaveta = $("#gaveta-mobile");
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

  const recado = $("#recado");
  let recadoTempo;
  function avisar(texto) {
    if (!recado) return;
    recado.textContent = texto;
    recado.classList.add("visivel");
    clearTimeout(recadoTempo);
    recadoTempo = setTimeout(() => recado.classList.remove("visivel"), 2400);
  }

  /* ---------- 2. revelacoes e titulos letra por letra ---------- */
  $$("[data-revela][data-atraso]").forEach((el) => { el.style.transitionDelay = el.dataset.atraso + "ms"; });
  if (!reduzido) {
    $$("[data-letras]").forEach((el) => {
      el.setAttribute("aria-label", el.textContent.replace(/\s+/g, " ").trim());
      let i = 0;
      const quebrar = (no) => {
        [...no.childNodes].forEach((filho) => {
          if (filho.nodeType === 3) {
            const frag = document.createDocumentFragment();
            filho.textContent.split(/(\s+)/).forEach((pedaco) => {
              if (!pedaco) return;
              if (/^\s+$/.test(pedaco)) { frag.append(" "); return; }
              const palavra = document.createElement("span");
              palavra.className = "p";
              palavra.setAttribute("aria-hidden", "true");
              [...pedaco].forEach((ch) => {
                const l = document.createElement("span");
                l.className = "l";
                l.style.setProperty("--i", i++);
                l.textContent = ch;
                palavra.append(l);
              });
              frag.append(palavra);
            });
            filho.replaceWith(frag);
          } else if (filho.nodeType === 1) quebrar(filho);
        });
      };
      quebrar(el);
    });
  }

  const alvosRevela = $$("[data-revela], [data-letras]");
  if (reduzido || !("IntersectionObserver" in window)) alvosRevela.forEach((el) => el.classList.add("visto"));
  else {
    const obs = new IntersectionObserver((entradas) => {
      entradas.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("visto"); obs.unobserve(e.target); } });
    }, { threshold: 0.14, rootMargin: "0px 0px -4% 0px" });
    alvosRevela.forEach((el) => obs.observe(el));
  }

  /* ---------- 3. trocador de variante (troca rapida 2.5s; ao clicar, espera 7s e retoma) ---------- */
  const botoesVariante = $$(".trocador button");
  let timerAuto = null;
  let rodarQuadro = () => {};

  function trocarVariante(v) {
    if (!topo || topo.dataset.variante === v) return;
    const anterior = topo.dataset.variante;
    $$(`.viajante .produto[data-v="${anterior}"]`).forEach((el) => {
      el.classList.add("saindo");
      setTimeout(() => el.classList.remove("saindo"), 620);
    });
    topo.dataset.variante = v;
    $$("[data-v]").forEach((el) => { if (!el.matches(".trocador button")) el.classList.toggle("ativo", el.dataset.v === v); });
    botoesVariante.forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.v === v)));
    const botao = botoesVariante.find((b) => b.dataset.v === v);
    if (botao?.dataset.cor) raiz.style.setProperty("--mundo", botao.dataset.cor);
    if (botao?.dataset.corLuz) raiz.style.setProperty("--mundo-luz", botao.dataset.corLuz);
    resumoMonte();
    rodarQuadro(true);
  }

  function agendarProxima(delayMs) {
    if (reduzido || botoesVariante.length <= 1) return;
    clearTimeout(timerAuto);
    timerAuto = setTimeout(() => {
      if (scrollY <= 60 && !document.hidden) {
        const ordem = botoesVariante.map((b) => b.dataset.v);
        trocarVariante(ordem[(ordem.indexOf(topo.dataset.variante) + 1) % ordem.length]);
      }
      agendarProxima(2600);
    }, delayMs);
  }

  botoesVariante.forEach((b) => b.addEventListener("click", () => {
    trocarVariante(b.dataset.v);
    /* Usuario clicou: segura 7 segundos antes de voltar a trocar automaticamente */
    agendarProxima(7000);
  }));
  agendarProxima(2200);

  if (topo && !reduzido && matchMedia("(pointer: fine)").matches) {
    let px = 0, py = 0, pendP = false;
    topo.addEventListener("pointermove", (e) => {
      if (topo.classList.contains("topo-fora")) return;
      px = e.clientX;
      py = e.clientY;
      if (pendP) return;
      pendP = true;
      requestAnimationFrame(() => {
        pendP = false;
        topo.style.setProperty("--mx", ((px / (topo.offsetWidth || 1)) * 2 - 1).toFixed(3));
        topo.style.setProperty("--my", ((py / (topo.offsetHeight || 1)) * 2 - 1).toFixed(3));
      });
    }, { passive: true });
  }

  /* ---------- 4. loop unico 60fps: menu + viagem (desktop e mobile) + cena presa ---------- */
  const menu = $(".menu");
  const viajante = $("#viajante");
  const vaga = $("#vaga");
  const parada1 = $("#parada-1");
  const cartoesVoo = $$(".cartao[data-voo]");
  const todosCartoes = $$(".cartao");
  const cartoesBaixo = $$(".cartao.cartao-baixo");
  const destaque = $("[data-presa]");
  const itensDestaque = destaque ? $$(".acende li", destaque) : [];
  const etapasDestaque = destaque ? parseInt(destaque.dataset.etapas || "0", 10) : 0;
  const telaDesktop = matchMedia("(min-width: 761px)");

  const posDoc = (el) => {
    let x = 0, y = 0, n = el;
    while (n) { x += n.offsetLeft; y += n.offsetTop; n = n.offsetParent; }
    return { cx: x + el.offsetWidth / 2, by: y + el.offsetHeight, top: y, w: el.offsetWidth, h: el.offsetHeight };
  };

  let cache = null;
  let estadoFinal = "";
  let ultimoMenu = null;
  let ultimoOculta = null;
  let ultimoY = scrollY;
  let ultimoProgDestaque = -1;

  const limparCartoesVoo = () => {
    cartoesVoo.forEach((c) => {
      c.classList.remove("voando");
      c.style.setProperty("--chegou", "1");
      const prod = $(".cartao-produto", c);
      const solto = $(".solto", c);
      if (prod) { prod.style.transform = ""; prod.style.opacity = ""; }
      if (solto) { solto.style.transform = ""; solto.style.opacity = ""; }
    });
  };

  if (destaque && !reduzido) {
    destaque.style.setProperty("--telas", destaque.dataset.telas || "2.2");
    destaque.setAttribute("data-etapa", "0");
  }

  function medirTudo() {
    if (reduzido) return;
    const isDesk = telaDesktop.matches;
    const destPos = destaque ? posDoc(destaque) : null;
    const destPercurso = destaque ? Math.max(1, destaque.offsetHeight - innerHeight) : 1;

    if (!viajante || !vaga || !parada1) {
      cache = { isDesk, destTop: destPos?.top || 0, destPercurso };
      return;
    }

    limparCartoesVoo();
    raiz.classList.add("viagem");
    const p0 = posDoc(vaga);
    const p1 = posDoc(parada1);

    if (isDesk) {
      const apTop = $("#apresenta") ? posDoc($("#apresenta")).top : p1.top;
      const y1 = Math.max(160, apTop - 140);
      const pecas = cartoesVoo.map((cartao) => {
        const prod = $(".cartao-produto", cartao);
        const solto = $(".solto", cartao);
        return { cartao, prod, solto, variante: cartao.dataset.varianteCartao, alvo: posDoc(prod) };
      });
      const alvoRef = pecas[0]?.alvo || p1;
      const y2 = Math.max(y1 + 220, alvoRef.by - alvoRef.h / 2 - innerHeight * 0.44);
      cache = { isDesk: true, p0, p1, y1, y2, pecas, destTop: destPos?.top || 0, destPercurso };
    } else {
      const y1 = Math.max(140, p1.by - p1.h * 0.55 - innerHeight * 0.5);
      cache = { isDesk: false, p0, p1, y1, destTop: destPos?.top || 0, destPercurso };
    }
    estadoFinal = "";
    rodarQuadro(true);
  }

  rodarQuadro = (forcar = false) => {
    const y = scrollY;
    if (menu) {
      const rolou = y > 36;
      if (rolou !== ultimoMenu) { ultimoMenu = rolou; menu.classList.toggle("rolou", rolou); }
      const descendo = y > ultimoY + 6;
      const subindo = y < ultimoY - 6;
      const gavetaAberta = gaveta?.classList.contains("aberta");
      const deveOcultar = !gavetaAberta && y > 180 && (descendo ? true : (subindo ? false : Boolean(ultimoOculta)));
      if (deveOcultar !== ultimoOculta) { ultimoOculta = deveOcultar; menu.classList.toggle("oculta", deveOcultar); }
    }
    ultimoY = y;
    if (reduzido || !cache) return;

    if (viajante && cache.p0) {
      const { isDesk, p0, p1, y1 } = cache;

      if (!isDesk) {
        const t = faixa(y, 0, y1);
        if (t >= 1) {
          if (estadoFinal !== "mob-fim" || forcar) {
            estadoFinal = "mob-fim";
            viajante.style.opacity = "0";
            parada1.classList.add("chegou");
          }
        } else {
          estadoFinal = "mob-voo";
          parada1.classList.remove("chegou");
          const s = suave(t);
          const cx = mix(p0.cx, p1.cx, s);
          const by = mix(p0.by, p1.by, t);
          const w = mix(p0.w, p1.w, s);
          const giro = Math.sin(t * Math.PI) * -9;
          viajante.style.opacity = "1";
          viajante.style.transform = `translate3d(${(cx - p0.cx).toFixed(1)}px, ${(by - p0.by).toFixed(1)}px, 0) rotate(${giro.toFixed(2)}deg) scale(${(w / p0.w).toFixed(4)})`;
        }
      } else {
        const { y2, pecas } = cache;
        const vAtiva = topo?.dataset.variante || "1";

        if (y <= y1) {
          estadoFinal = "d-1";
          parada1.classList.remove("chegou");
          const t = faixa(y, 0, y1);
          const s = suave(t);
          const cx = mix(p0.cx, p1.cx, s);
          const by = mix(p0.by, p1.by, t);
          const w = mix(p0.w, p1.w, s);
          const giro = Math.sin(t * Math.PI) * -13;
          viajante.style.opacity = "1";
          viajante.style.transform = `translate3d(${(cx - p0.cx).toFixed(1)}px, ${(by - p0.by).toFixed(1)}px, 0) rotate(${giro.toFixed(2)}deg) scale(${(w / p0.w).toFixed(4)})`;
          pecas.forEach((p) => {
            if (!p.cartao.classList.contains("voando")) {
              p.cartao.classList.add("voando");
              p.cartao.style.setProperty("--chegou", "0");
              p.prod.style.opacity = "0";
              p.prod.style.transform = "";
              if (p.solto) { p.solto.style.opacity = "0"; p.solto.style.transform = "scale(0)"; }
            }
          });
        } else if (y < y2) {
          estadoFinal = "d-2";
          const u = faixa(y, y1, y2);
          parada1.classList.remove("chegou");
          const liderPeca = pecas.find((p) => p.variante === vAtiva) || pecas[0];
          const segurarY = y + innerHeight * 0.72;
          const holdCx = mix(p1.cx, innerWidth * 0.5, faixa(u, 0, 0.35));
          const holdBy = mix(p1.by, segurarY, faixa(u, 0, 0.35));
          const holdW = mix(p1.w, liderPeca.alvo.w * 1.06, faixa(u, 0, 0.35));

          const uLider = faixa(u, 0.42, 0.92);
          const sLider = suave(uLider);
          const lCx = mix(holdCx, liderPeca.alvo.cx, sLider);
          const lBy = mix(holdBy, liderPeca.alvo.by, sLider);
          const lW = mix(holdW, liderPeca.alvo.w, sLider);
          const lGiro = Math.sin(uLider * Math.PI) * 8;

          const entregouLider = u >= 0.92;
          viajante.style.opacity = entregouLider ? "0" : "1";
          if (!entregouLider) {
            viajante.style.transform = `translate3d(${(lCx - p0.cx).toFixed(1)}px, ${(lBy - p0.by).toFixed(1)}px, 0) rotate(${lGiro.toFixed(2)}deg) scale(${(lW / p0.w).toFixed(4)})`;
          }

          let ordemOutro = 0;
          pecas.forEach((p) => {
            p.cartao.classList.add("voando");
            if (p === liderPeca) {
              const chegouCard = faixa(u, 0.55, 0.92);
              p.cartao.style.setProperty("--chegou", chegouCard.toFixed(3));
              p.prod.style.opacity = entregouLider ? "1" : "0";
              p.prod.style.transform = "";
              if (p.solto) {
                const vs = faixa(u, 0.78, 1);
                p.solto.style.opacity = vs > 0.02 ? "1" : "0";
                p.solto.style.transform = `scale(${mola(vs).toFixed(3)})`;
              }
            } else {
              const k = ordemOutro++;
              const sai = 0.38 + k * 0.08;
              const chega = 0.86 + k * 0.06;
              const tv = faixa(u, sai, chega);
              const sv = suave(tv);
              const px = mix(holdCx, p.alvo.cx, sv);
              const py = mix(holdBy, p.alvo.by, sv) - Math.sin(tv * Math.PI) * 48;
              const pw = mix(holdW * 0.82, p.alvo.w, sv);
              const pg = Math.sin(tv * Math.PI) * (k % 2 ? 12 : -12);

              p.cartao.style.setProperty("--chegou", faixa(tv, 0.55, 1).toFixed(3));
              p.prod.style.opacity = tv > 0.02 ? "1" : "0";
              p.prod.style.transform = `translate3d(${(px - p.alvo.cx).toFixed(1)}px, ${(py - p.alvo.by).toFixed(1)}px, 0) rotate(${pg.toFixed(2)}deg) scale(${(pw / p.alvo.w).toFixed(4)})`;
              if (p.solto) {
                const vs = faixa(tv, 0.72, 1);
                p.solto.style.opacity = vs > 0.02 ? "1" : "0";
                p.solto.style.transform = `scale(${mola(vs).toFixed(3)})`;
              }
            }
          });
        } else if (estadoFinal !== "d-fim" || forcar) {
          estadoFinal = "d-fim";
          viajante.style.opacity = "0";
          parada1.classList.add("chegou");
          limparCartoesVoo();
        }
      }
    }

    if (destaque) {
      const prog = limitar((y - cache.destTop) / cache.destPercurso, 0, 1);
      if (Math.abs(prog - ultimoProgDestaque) > 0.002 || forcar) {
        ultimoProgDestaque = prog;
        destaque.style.setProperty("--progresso", prog.toFixed(4));
        const etapa = etapasDestaque ? limitar(Math.floor(prog * etapasDestaque + 0.35), 0, etapasDestaque) : 0;
        if (destaque.dataset.etapa !== String(etapa)) {
          destaque.dataset.etapa = String(etapa);
          itensDestaque.forEach((li, i) => li.classList.toggle("acesa", i < etapa));
        }
      }
    }
  };

  let pendScroll = false;
  addEventListener("scroll", () => {
    if (pendScroll) return;
    pendScroll = true;
    requestAnimationFrame(() => { pendScroll = false; rodarQuadro(false); });
  }, { passive: true });

  let timerResize;
  addEventListener("resize", () => {
    clearTimeout(timerResize);
    timerResize = setTimeout(medirTudo, 120);
  });
  addEventListener("load", medirTudo);
  if (document.fonts?.ready) document.fonts.ready.then(medirTudo);
  medirTudo();

  /* ---------- 5. cartoes: desktop fileira 2 + mobile TODOS os 6 uniformes ---------- */
  if (reduzido || !("IntersectionObserver" in window)) {
    todosCartoes.forEach((c) => c.classList.add("chegou"));
  } else {
    const obsCartao = new IntersectionObserver((entradas) => {
      entradas.forEach((e) => {
        if (!e.isIntersecting) return;
        const isDesk = telaDesktop.matches;
        const idx = todosCartoes.indexOf(e.target);
        const atraso = isDesk ? (cartoesBaixo.indexOf(e.target) % 3) * 90 : (idx % 2) * 90;
        setTimeout(() => e.target.classList.add("chegou"), Math.max(0, atraso));
        obsCartao.unobserve(e.target);
      });
    }, { threshold: 0.14 });
    todosCartoes.forEach((c) => obsCartao.observe(c));
  }

  /* ---------- 6. monte sua mesa mineira ---------- */
  const zona = $("#monte-zona");
  const monteProduto = $(".monte-produto");
  const monteTexto = $("#monte-texto");
  const montados = [];
  const LIMITE = 8;

  const base = () => botoesVariante.find((b) => b.getAttribute("aria-pressed") === "true")?.dataset.nome
    || monteTexto?.dataset.base || "Leite Integral 1L";

  function resumoMonte() {
    if (!monteTexto) return;
    const nomes = [...new Set(montados)];
    monteTexto.textContent = nomes.length ? base() + " + " + nomes.join(" + ") : base() + ", puro";
  }

  if (zona) {
    $$(".opcoes button").forEach((b) => b.addEventListener("click", () => {
      if (montados.length >= LIMITE) { avisar("Mesa cheia. Limpe para montar outra combinação."); return; }
      const img = document.createElement("img");
      img.className = "caido";
      img.src = b.dataset.img;
      img.alt = "";
      img.decoding = "async";
      img.style.left = (12 + Math.random() * 76).toFixed(1) + "%";
      img.style.top = (20 + Math.random() * 68).toFixed(1) + "%";
      img.style.setProperty("--r0", (Math.random() * 110 - 55).toFixed(0) + "deg");
      img.style.setProperty("--r1", (Math.random() * 34 - 17).toFixed(0) + "deg");
      img.style.zIndex = String(Math.round(parseFloat(img.style.top)));
      zona.append(img);
      montados.push(b.dataset.nome);
      resumoMonte();
      if (reduzido) { img.classList.add("pousou"); return; }
      requestAnimationFrame(() => requestAnimationFrame(() => img.classList.add("pousou")));
      setTimeout(() => {
        monteProduto.classList.remove("tremeu");
        void monteProduto.offsetWidth;
        monteProduto.classList.add("tremeu");
      }, 360);
    }));

    $("#monte-limpar")?.addEventListener("click", () => {
      $$(".caido", zona).forEach((img) => { img.classList.add("saiu"); setTimeout(() => img.remove(), 340); });
      montados.length = 0;
      resumoMonte();
    });
  }
})();
