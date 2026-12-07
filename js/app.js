// Arma la pagina a partir de js/datos.js. Sin framework ni build: se sirve tal cual en GitHub Pages.
(function () {
  "use strict";

  const E = window.ESTUDIO, GENTE = window.INTEGRANTES, CATS = window.CATEGORIAS, PROY = window.PROYECTOS;

  const T = {
    es: {
      saltar: "Ir a los proyectos", navProyectos: "Proyectos", navEquipo: "Equipo", navContacto: "Contacto",
      coordenadas: "14.6349° N · 90.5069° O — Guatemala", verCatalogo: "Ver el catálogo",
      tituloEquipo: "Equipo", notaEquipo: "Cada integrante firma sus proyectos. Los de equipo llevan a todos.",
      tituloProyectos: "Catálogo de proyectos", notaProyectos: "Cada proyecto es un objeto del catálogo. Filtra por persona o por tipo de trabajo.",
      masProyectos: "Más proyectos", vacio: "No hay proyectos con ese filtro.",
      tituloContacto: "¿Construimos algo?", textoContacto: "Escríbele directo a quien hizo el proyecto que te interesa. Respondemos en español o en inglés.",
      pie: "Hecho a mano, sin plantillas.",
      cProyectos: "proyectos", cIntegrantes: "integrantes", cHack: "hackatones y retos", cVivo: "en línea hoy",
      todos: "Todos", todasCats: "Todo tipo", verSuyos: "Ver sus proyectos", proyectosDe: n => `${n} proyectos`,
      mostrando: (n, t) => `${n} de ${t} proyectos`,
      demo: "Ver en vivo", repo: "Código", org: "Organización", web: "Sitio", detalles: "Detalles",
      equipo: "Proyecto de equipo", cerrar: "Cerrar", titulo: "AstralCompany · Estudio de software en Guatemala"
    },
    en: {
      saltar: "Skip to projects", navProyectos: "Projects", navEquipo: "Team", navContacto: "Contact",
      coordenadas: "14.6349° N · 90.5069° W — Guatemala", verCatalogo: "Browse the catalog",
      tituloEquipo: "Team", notaEquipo: "Every member signs their own projects. Team projects carry everyone.",
      tituloProyectos: "Project catalog", notaProyectos: "Each project is an object in the catalog. Filter by person or by kind of work.",
      masProyectos: "More projects", vacio: "No projects match that filter.",
      tituloContacto: "Shall we build something?", textoContacto: "Reach out directly to whoever built the project you care about. We answer in Spanish or English.",
      pie: "Handmade, no templates.",
      cProyectos: "projects", cIntegrantes: "members", cHack: "hackathons & challenges", cVivo: "live today",
      todos: "Everyone", todasCats: "All kinds", verSuyos: "See their projects", proyectosDe: n => `${n} projects`,
      mostrando: (n, t) => `${n} of ${t} projects`,
      demo: "Live demo", repo: "Code", org: "Organization", web: "Website", detalles: "Details",
      equipo: "Team project", cerrar: "Close", titulo: "AstralCompany · Software studio in Guatemala"
    }
  };

  // ── estado ──
  const params = new URLSearchParams(location.search);
  let lang = (() => {
    const q = params.get("lang");
    if (q === "es" || q === "en") return q;
    try { const g = localStorage.getItem("astral-lang"); if (g === "es" || g === "en") return g; } catch (e) {}
    return (navigator.language || "es").toLowerCase().startsWith("es") ? "es" : "en";
  })();
  let filtroAutor = "todos", filtroCat = "todas";

  const $ = s => document.querySelector(s);
  const tx = v => (v == null ? "" : typeof v === "string" ? v : v[lang] || v.es || "");
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const persona = id => GENTE.find(g => g.id === id);
  const titulo = p => (lang === "en" && p.tituloEn) || p.titulo;
  const codigo = p => "AST-" + String(PROY.indexOf(p) + 1).padStart(3, "0");

  // ── piezas ──
  function imagen(p, clase) {
    if (p.img) {
      return `<img src="img/p/${esc(p.img)}.webp" alt="${esc(titulo(p))}" loading="lazy" decoding="async">`;
    }
    return `<div class="lamina" aria-hidden="true"><span>${esc(titulo(p))}</span></div>`;
  }

  function enlaces(p) {
    const ls = (p.enlaces || []).map(l => {
      const etiqueta = l.texto ? tx(l.texto) : T[lang][l.tipo] || T[lang].web;
      return `<a class="enlace" href="${esc(l.href)}" target="_blank" rel="noopener">${esc(etiqueta)} <span aria-hidden="true">↗</span></a>`;
    });
    if (p.nota) ls.push(`<span class="nota-privada">${esc(tx(p.nota))}</span>`);
    return ls.join("");
  }

  function firmas(p) {
    return p.autores.map(id => {
      const g = persona(id);
      const rol = p.roles && p.roles[id] ? tx(p.roles[id]) : "";
      return `<li><span class="quien">${esc(g.corto)}</span>${rol ? `<span>${esc(rol)}</span>` : ""}</li>`;
    }).join("");
  }

  function etiquetas(p) {
    return (p.tags || []).map(t => `<li>${esc(tx(t))}</li>`).join("");
  }

  function meta(p) {
    const partes = [codigo(p), tx(p.estado)];
    if (p.anio) partes.push(p.anio);
    return partes.filter(Boolean).map(x => `<span>${esc(x)}</span>`).join("");
  }

  function destacadoHTML(p) {
    return `<article class="destacado">
      <button type="button" class="destacado-img" data-ficha="${esc(p.id)}" aria-label="${esc(T[lang].detalles)}: ${esc(titulo(p))}">
        ${imagen(p)}<span class="codigo">${codigo(p)}</span>
      </button>
      <div class="destacado-texto">
        <p class="meta mono">${meta(p)}</p>
        <h3>${esc(titulo(p))}</h3>
        <p class="resumen">${esc(tx(p.resumen))}</p>
        <ul class="firmas">${firmas(p)}</ul>
        <ul class="etiquetas">${etiquetas(p)}</ul>
        <div class="acciones">${enlaces(p)}<button type="button" class="abrir-ficha" data-ficha="${esc(p.id)}">${T[lang].detalles}</button></div>
      </div>
    </article>`;
  }

  function tarjetaHTML(p) {
    const quienes = p.autores.map(id => persona(id).corto.split(" ")[0]).join(" · ");
    return `<button type="button" class="tarjeta" data-ficha="${esc(p.id)}">
      <div class="tarjeta-img">${imagen(p)}<span class="codigo">${codigo(p)}</span></div>
      <div class="tarjeta-cuerpo">
        <h3>${esc(titulo(p))}</h3>
        <p class="resumen">${esc(tx(p.resumen))}</p>
        <p class="meta mono"><span>${esc(quienes)}</span><span>${esc(tx(p.estado))}</span></p>
      </div>
    </button>`;
  }

  // ── secciones ──
  function pintarPortada() {
    $("#lema").textContent = tx(E.lema);
    $("#intro").textContent = tx(E.intro);
    const hack = PROY.filter(p => p.cats.includes("hack")).length;
    const vivo = PROY.filter(p => (p.enlaces || []).some(l => l.tipo === "demo")).length;
    $("#cifras").innerHTML = [
      [PROY.length, T[lang].cProyectos], [GENTE.length, T[lang].cIntegrantes],
      [hack, T[lang].cHack], [vivo, T[lang].cVivo]
    ].map(([n, l]) => `<div><dt>${n}</dt><dd>${esc(l)}</dd></div>`).join("");
  }

  function pintarEquipo() {
    $("#integrantes").innerHTML = GENTE.map(g => {
      const n = PROY.filter(p => p.autores.includes(g.id)).length;
      const ls = g.enlaces.map(l => `<a class="chip-enlace" href="${esc(l.href)}" target="_blank" rel="noopener">${esc(l.texto)} ↗</a>`).join("");
      return `<article class="integrante">
        <div class="avatar" aria-hidden="true">${esc(g.iniciales)}</div>
        <h3>${esc(g.nombre)}</h3>
        <p class="rol">${esc(tx(g.rol))}</p>
        <p class="bio">${esc(tx(g.bio))}</p>
        <div class="pie-tarjeta">${ls}<span class="mono" style="color:var(--gris)">${T[lang].proyectosDe(n)}</span>
          <button type="button" class="ver-suyos" data-autor="${esc(g.id)}">${T[lang].verSuyos} →</button></div>
      </article>`;
    }).join("");

    $("#contacto-lista").innerHTML = GENTE.map(g => `<div class="contacto-item">
      <h3>${esc(g.corto)}</h3>
      <div class="enlaces">${g.enlaces.map(l => `<a class="enlace" href="${esc(l.href)}" target="_blank" rel="noopener">${esc(l.texto)} <span aria-hidden="true">↗</span></a>`).join("")}</div>
    </div>`).join("");
  }

  function pintarFiltros() {
    const autores = [{ id: "todos", txt: T[lang].todos }].concat(GENTE.map(g => ({ id: g.id, txt: g.corto })));
    $("#filtro-autor").setAttribute("aria-label", lang === "es" ? "Filtrar por integrante" : "Filter by member");
    $("#filtro-autor").innerHTML = autores.map(a =>
      `<button type="button" class="filtro autor" data-autor="${a.id}" aria-pressed="${a.id === filtroAutor}">${esc(a.txt)}</button>`).join("");
    const cats = [{ id: "todas", es: T.es.todasCats, en: T.en.todasCats }].concat(CATS);
    $("#filtro-cat").setAttribute("aria-label", lang === "es" ? "Filtrar por tipo" : "Filter by kind");
    $("#filtro-cat").innerHTML = cats.map(c =>
      `<button type="button" class="filtro" data-cat="${c.id}" aria-pressed="${c.id === filtroCat}">${esc(c[lang])}</button>`).join("");
  }

  function pintarProyectos() {
    const lista = PROY.filter(p =>
      (filtroAutor === "todos" || p.autores.includes(filtroAutor)) &&
      (filtroCat === "todas" || p.cats.includes(filtroCat)));
    const dest = lista.filter(p => p.destacado), resto = lista.filter(p => !p.destacado);
    $("#destacados").innerHTML = dest.map(destacadoHTML).join("");
    $("#destacados").hidden = !dest.length;
    $("#rejilla").innerHTML = resto.map(tarjetaHTML).join("");
    $("#rejilla").hidden = !resto.length;
    $("#subtitulo-mas").hidden = !resto.length || !dest.length;
    $("#vacio").hidden = lista.length > 0;
    $("#contador").textContent = T[lang].mostrando(lista.length, PROY.length);
  }

  function traducirFijos() {
    document.documentElement.lang = lang;
    document.title = T[lang].titulo;
    document.querySelectorAll("[data-t]").forEach(el => { const v = T[lang][el.dataset.t]; if (typeof v === "string") el.textContent = v; });
    document.querySelectorAll(".idioma button").forEach(b => b.setAttribute("aria-pressed", b.dataset.lang === lang));
    $("#ficha-cerrar").setAttribute("aria-label", T[lang].cerrar);
  }

  function pintarTodo() {
    traducirFijos(); pintarPortada(); pintarEquipo(); pintarFiltros(); pintarProyectos();
  }

  // ── ficha ──
  const dialogo = $("#ficha");
  function abrirFicha(id) {
    const p = PROY.find(x => x.id === id);
    if (!p) return;
    $("#ficha-contenido").innerHTML = `
      <div class="ficha-img">${imagen(p)}</div>
      <div class="ficha-cuerpo">
        <p class="meta mono">${meta(p)}${p.autores.length > 1 ? `<span>${T[lang].equipo}</span>` : ""}</p>
        <h2 id="ficha-titulo">${esc(titulo(p))}</h2>
        <p class="resumen">${esc(tx(p.resumen))}</p>
        <p class="detalle">${esc(tx(p.detalle))}</p>
        <ul class="firmas">${firmas(p)}</ul>
        <ul class="etiquetas">${etiquetas(p)}</ul>
        <div class="acciones">${enlaces(p)}</div>
      </div>`;
    if (typeof dialogo.showModal === "function") dialogo.showModal(); else dialogo.setAttribute("open", "");
    history.replaceState(null, "", "#p-" + p.id);
  }
  function cerrarFicha() {
    if (dialogo.open) dialogo.close();
  }
  dialogo.addEventListener("close", () => {
    if (location.hash.startsWith("#p-")) history.replaceState(null, "", location.pathname + location.search + "#proyectos");
  });
  dialogo.addEventListener("click", e => { if (e.target === dialogo) cerrarFicha(); });
  $("#ficha-cerrar").addEventListener("click", cerrarFicha);

  // ── eventos ──
  document.addEventListener("click", e => {
    const f = e.target.closest("[data-ficha]");
    if (f) { abrirFicha(f.dataset.ficha); return; }
    const a = e.target.closest("[data-autor]");
    if (a) {
      filtroAutor = a.dataset.autor; pintarFiltros(); pintarProyectos();
      if (a.classList.contains("ver-suyos")) $("#proyectos").scrollIntoView({ behavior: "smooth" });
      return;
    }
    const c = e.target.closest("[data-cat]");
    if (c) { filtroCat = c.dataset.cat; pintarFiltros(); pintarProyectos(); return; }
    const l = e.target.closest("[data-lang]");
    if (l && l.dataset.lang !== lang) {
      lang = l.dataset.lang;
      try { localStorage.setItem("astral-lang", lang); } catch (err) {}
      pintarTodo();
    }
  });

  $("#anio").textContent = new Date().getFullYear();
  pintarTodo();
  if (location.hash.startsWith("#p-")) abrirFicha(location.hash.slice(3));

  // ── cielo: estrellas que titilan y siguen un poco al raton ──
  const lienzo = $("#cielo"), ctx = lienzo.getContext("2d");
  const quieto = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let estrellas = [], w = 0, h = 0, dpr = 1, mx = 0, my = 0, visible = true;

  function sembrar() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = lienzo.clientWidth; h = lienzo.clientHeight;
    lienzo.width = w * dpr; lienzo.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (!mx && !my) { mx = w / 2; my = h / 2; }
    let s = 7;
    const azar = () => (s = (s * 16807) % 2147483647) / 2147483647;
    const n = Math.round((w * h) / 2600);
    estrellas = Array.from({ length: n }, () => ({
      x: azar() * w, y: azar() * h, r: azar() ** 3 * 1.6 + 0.25,
      z: azar() * 0.9 + 0.1, f: azar() * Math.PI * 2, ambar: azar() < 0.06
    }));
    // una constelacion por integrante: unos pocos puntos unidos
    constelaciones = GENTE.map((g, i) => {
      const cx = w * (0.62 + i * 0.22), cy = h * (0.13 + i * 0.07);
      return Array.from({ length: 5 }, (_, k) => ({ x: cx + Math.cos(k * 1.3 + i) * (30 + azar() * 60), y: cy + Math.sin(k * 1.7 + i) * (20 + azar() * 35) }));
    });
  }
  let constelaciones = [];

  function dibujar(t) {
    ctx.clearRect(0, 0, w, h);
    const ox = (mx - w / 2) * 0.02, oy = (my - h / 2) * 0.02;
    for (const e of estrellas) {
      const brillo = quieto ? 0.8 : 0.55 + 0.45 * Math.sin(t * 0.0012 * (0.5 + e.z) + e.f);
      ctx.globalAlpha = brillo * (0.35 + e.z * 0.65);
      ctx.fillStyle = e.ambar ? "#f4c26b" : "#ece6d8";
      ctx.beginPath();
      ctx.arc(e.x + ox * e.z, e.y + oy * e.z, e.r, 0, 6.283);
      ctx.fill();
    }
    if (w > 700) {
      ctx.globalAlpha = 0.35; ctx.strokeStyle = "#f4c26b"; ctx.lineWidth = 0.6;
      for (const c of constelaciones) {
        ctx.beginPath();
        c.forEach((p, k) => (k ? ctx.lineTo(p.x + ox, p.y + oy) : ctx.moveTo(p.x + ox, p.y + oy)));
        ctx.stroke();
        ctx.fillStyle = "#f4c26b";
        for (const p of c) { ctx.globalAlpha = 0.9; ctx.beginPath(); ctx.arc(p.x + ox, p.y + oy, 1.8, 0, 6.283); ctx.fill(); }
        ctx.globalAlpha = 0.35;
      }
    }
    ctx.globalAlpha = 1;
    if (!quieto && visible) requestAnimationFrame(dibujar);
  }

  sembrar();
  requestAnimationFrame(dibujar);
  let espera;
  window.addEventListener("resize", () => { clearTimeout(espera); espera = setTimeout(() => { sembrar(); if (quieto) dibujar(0); }, 150); });
  window.addEventListener("pointermove", e => { mx = e.clientX; my = e.clientY; }, { passive: true });
  // no gastar CPU dibujando el cielo cuando la portada no se ve
  new IntersectionObserver(([en]) => {
    const antes = visible; visible = en.isIntersecting;
    if (visible && !antes && !quieto) requestAnimationFrame(dibujar);
  }).observe(lienzo);
})();
