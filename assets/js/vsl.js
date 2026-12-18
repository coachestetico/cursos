/* VSL de Coach Estético (HIFU, Peeling, Microneedling PRO, Lifetime, LIFE+ y Bootcamp): el video arriba y la
   propuesta abajo. Se abre sola unos minutos antes del final (CONFIG.video.ofertaAntes, en segundos), en un segundo
   exacto (CONFIG.video.ofertaSegundo) o al terminar. Si se abre antes, el video sigue: no lo corta ni mueve la página.
   Todo lo que hace queda en la planilla (CONFIG.registroUrl) con el mismo código que origen.js pone en los links.

   Pruebas: ?prueba no manda nada a la planilla · ?oferta abre la propuesta · ?borrador muestra lo que falta cargar
   · ?pais=ES muestra el precio y el pago como desde ese país. */
(function () {
  const $ = id => document.getElementById(id);
  const P = new URLSearchParams(location.search);
  const PRUEBA = P.has("prueba");
  const BORRADOR = P.has("borrador");
  const LOCAL = location.protocol === "file:" || /^(localhost|127\.0\.0\.1)$/.test(location.hostname); // en la compu no se anota nada
  const INICIO = Date.now();
  const CURSO = CONFIG.pagina;                          // hifu, peeling, microneedling, lifetime, lifeplus o bootcamp
  const AFILIADOS = CONFIG.variante === "afiliados";    // la carpeta afiliados/ (se arma con armar-afiliados.js)
  if (AFILIADOS) {                                      // su precio y su link, y se ve aparte en la planilla
    CONFIG.pagina += "-afiliados";
    const a = CONFIG.afiliados || {};
    if (a.pago) CONFIG.pago = a.pago;
    Object.assign(CONFIG.precio, a.precio);
  }
  const CLAVE = `vsl:${CONFIG.pagina}`;

  /* ---------- Quién es y qué hizo antes ---------- */
  const leer = k => { try { return JSON.parse(localStorage.getItem(k)) || null; } catch (e) { return null; } };
  const escribir = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* sin almacenamiento */ } };
  const estado = Object.assign({ primera: Date.now(), visitas: 0, segundo: 0, max: 0, hitos: [] }, leer(CLAVE));
  /* Si se cambió el video, lo que había visto del anterior no cuenta (CONFIG.video.anterior = el id que estaba antes) */
  const VIDEO = CONFIG.video.youtube;
  if ((estado.video || CONFIG.video.anterior || VIDEO) !== VIDEO) Object.assign(estado, { segundo: 0, max: 0, hitos: [], completo: false, empezo: false });
  estado.video = VIDEO;
  estado.visitas += 1;
  const guardar = () => escribir(CLAVE, estado);
  guardar();

  const MARCA = window.ORIGEN || null;
  if (!estado.id) { estado.id = Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-4); guardar(); }
  const idActual = () => (MARCA ? MARCA.persona().id : estado.id); // en la de afiliados no está origen.js
  const codigo = () => (MARCA ? MARCA.codigo() : "");

  const ua = navigator.userAgent || "";
  const dispositivo = /iPad|Tablet/i.test(ua) ? "tablet" : /Mobi|Android|iPhone/i.test(ua) ? "celular" : "computadora";
  const navegador = /Instagram/i.test(ua) ? "Instagram" : /FBAN|FBAV|FB_IAB|FBIOS|FB4A/i.test(ua) ? "Facebook"
    : /WhatsApp/i.test(ua) ? "WhatsApp" : /TikTok|musical_ly|BytedanceWebview/i.test(ua) ? "TikTok" : "Navegador";
  const zona = (() => { try { return Intl.DateTimeFormat().resolvedOptions().timeZone || ""; } catch (e) { return ""; } })();
  const vino = (() => {
    const o = {};
    ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "src", "ref"].forEach(k => { if (P.get(k)) o[k] = P.get(k).slice(0, 100); });
    if (P.get("fbclid")) o.fbclid = "sí";
    if (document.referrer && !document.referrer.startsWith(location.origin)) o.referrer = document.referrer.slice(0, 120);
    return o;
  })();
  if (!estado.vino && Object.keys(vino).length) { estado.vino = vino; guardar(); }

  /* ---------- Envío a la planilla ---------- */
  function enviar(cuerpo, alSalir) {
    if (!CONFIG.registroUrl || PRUEBA || LOCAL) { console.info("[planilla]", cuerpo); return; }
    const texto = JSON.stringify(cuerpo);
    if (alSalir && navigator.sendBeacon) { navigator.sendBeacon(CONFIG.registroUrl, new Blob([texto], { type: "text/plain;charset=utf-8" })); return; }
    fetch(CONFIG.registroUrl, { method: "POST", mode: "no-cors", keepalive: true, headers: { "Content-Type": "text/plain;charset=utf-8" }, body: texto })
      .catch(() => { /* sin conexión: no frena la página */ });
  }
  // En una línea, para las planillas que tienen una sola columna de detalle (Bootcamp)
  const resumen = extra => Object.entries(extra).filter(([, v]) => v !== "" && typeof v !== "object").map(([k, v]) => `${k}: ${v}`).join(" · ");
  function evento(nombre, extra = {}, alSalir = false) {
    enviar({
      tipo: "evento", pagina: CONFIG.pagina, id: idActual(), codigo: codigo(), evento: nombre,
      segundo: Math.round(maxVisto), porcentaje: porcentaje(), detalle: resumen(extra), ...extra
    }, alSalir);
    pixel(nombre, extra);
  }

  /* ---------- Píxel de Meta (se activa poniendo el número en CONFIG.metaPixel) ---------- */
  const PIXEL = {
    vio_oferta: ["track", "ViewContent"], clic_pago: ["track", "InitiateCheckout"], clic_whatsapp: ["track", "Contact"],
    empezo_video: ["trackCustom", "EmpezoLaClase"], vio_completo: ["trackCustom", "VioLaClase"]
  };
  function cargarPixel() {
    if (!CONFIG.metaPixel || PRUEBA || LOCAL) return;
    !function (f, b, e, v, n, t, s) { if (f.fbq) return; n = f.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments); }; if (!f._fbq) f._fbq = n; n.push = n; n.loaded = !0; n.version = "2.0"; n.queue = []; t = b.createElement(e); t.async = !0; t.src = v; s = b.getElementsByTagName(e)[0]; s.parentNode.insertBefore(t, s); }(window, document, "script", "https://connect.facebook.net/en_US/fbevents.js");
    window.fbq("init", CONFIG.metaPixel);
    window.fbq("track", "PageView");
  }
  function pixel(nombre) {
    if (!window.fbq || !PIXEL[nombre]) return;
    const [modo, ev] = PIXEL[nombre];
    window.fbq(modo, ev, { content_name: CONFIG.curso, content_category: "curso" }, { eventID: `${idActual()}-${CONFIG.pagina}-${nombre}` });
  }

  /* ---------- Precio y pago según el país ----------
     Versión propia: lo que dice CONFIG.regiones (Argentina → Mercado Pago, Venezuela → WhatsApp); el resto, Hotmart.
     Versión afiliados: Hotmart en todos los países. El precio de Hotmart en cada moneda sale de precios.js. */
  const pr = CONFIG.precio;
  const CLAVE_PAIS = "vsl:pais";
  const pedido = (P.get("pais") || "").toUpperCase(); // ?pais=ES para ver la página como desde España
  const elegido = leer(CLAVE_PAIS);
  let pais = PRECIOS.existe(pedido) ? pedido : PRECIOS.existe(elegido) ? elegido : PRECIOS.porZona(zona) || "XX";
  /* Con más de un plan (LIFE+), el elegido cambia el precio y el pago */
  const PLANES = CONFIG.planes || [];
  let plan = Math.max(0, PLANES.findIndex(p => p.elegido));
  const delPlan = (n = plan) => PLANES[n] || {};
  function region(n = plan) {
    const r = !AFILIADOS && CONFIG.regiones && CONFIG.regiones[pais];
    return r ? { ...r, ...((delPlan(n).regiones || {})[pais] || {}) } : { medio: "hotmart" };
  }

  /* En la de afiliados se respeta lo que trae el link del afiliado, para que la comisión sea suya. */
  function linkHotmart() {
    const u = new URL(delPlan().pago || CONFIG.pago);
    if (!AFILIADOS) return u.toString();
    P.forEach((v, k) => { if (/^(ref|ap|src|sck|xcod|hsrc|hotfeature|fbclid|gclid|utm_[a-z]+)$/.test(k)) u.searchParams.set(k, v.slice(0, 200)); });
    if (!u.searchParams.has("xcod")) u.searchParams.set("xcod", `matteo-afiliados_${CURSO}`); // se ve en Hotmart de qué página salió
    return u.toString();
  }

  const junto = (simbolo, valor) => (simbolo === "€" ? `${valor} €` : `${simbolo} ${valor}`);
  const dolares = (n = plan) => Number(delPlan(n).valor || pr.valor);
  function pintarPrecio() {
    const r = region();
    const h = PRECIOS.precio(CURSO, pais, dolares());
    const simbolo = r.simbolo || h.simbolo, valor = r.valor || h.valor;
    const listaUsd = Number(String(pr.lista || "").replace(/\D/g, ""));
    const lista = r.medio === "mercadopago" ? (r.lista || "") : !listaUsd ? "" : h.local ? junto(h.simbolo, h.formato(listaUsd * h.factor)) : pr.lista;
    const baja = lista && listaUsd > dolares() ? Math.round((1 - dolares() / listaUsd) * 100) : 0;
    $("precio-baja").textContent = baja ? `${baja} % OFF` : "";
    $("precio-baja").hidden = !baja;
    $("precio-valor").textContent = valor;
    $("precio-valor").classList.toggle("largo", String(valor).length > 7);
    $("precio-moneda").textContent = simbolo;
    $("precio-moneda").style.order = simbolo === "€" ? 1 : "";
    $("precio-lista").hidden = !lista;
    $("precio-lista").querySelector("s").textContent = lista;
    $("precio-detalle").textContent = r.detalle || delPlan().detalle || pr.detalle || "";
    $("barra-precio").textContent = r.barra || `${delPlan().nombre ? `${delPlan().nombre} · ` : ""}${junto(simbolo, valor)}`;
    if (lista && !r.barra) {
      const s = document.createElement("i"); // en el celu no entra
      s.className = "barra-antes";
      s.textContent = ` (antes ${lista})`;
      $("barra-precio").appendChild(s);
    }
    document.querySelectorAll(".plan").forEach((b, n) => {
      const x = region(n), y = PRECIOS.precio(CURSO, pais, dolares(n));
      b.setAttribute("aria-checked", String(n === plan));
      b.querySelector(".plan-precio").textContent = junto(x.simbolo || y.simbolo, x.valor || y.valor);
    });
    const nota = r.medio === "hotmart" && h.local
      ? `Valor aproximado en ${h.moneda}${h.iva ? ", con IVA incluido" : ""}. Hotmart te muestra el total exacto${pais === "AR" ? ", con impuestos y tarifas," : ""} antes de pagar.`
      : "";
    $("precio-nota").textContent = nota;
    $("precio-nota").hidden = !nota;
    document.querySelectorAll("[data-medio]").forEach(x => { x.hidden = !x.dataset.medio.split(" ").includes(r.medio); });
    document.querySelectorAll("[data-pago]").forEach(a => {
      if (r.medio === "mercadopago") { a.href = "#precio"; a.removeAttribute("target"); return; } // abre los pasos
      a.href = r.medio === "whatsapp" ? CONFIG.whatsapp[r.wsp] : linkHotmart();
      a.target = "_blank";
      a.rel = "noopener";
    });
  }

  const selector = $("pais");
  PRECIOS.opciones().forEach(([c, n]) => selector.add(new Option(n, c, false, c === pais)));
  selector.addEventListener("change", () => {
    const antes = pais;
    pais = selector.value;
    escribir(CLAVE_PAIS, pais);
    pintarPrecio();
    evento("cambio_pais", { antes, pais });
  });
  if ($("planes")) PLANES.forEach((p, n) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "plan";
    b.setAttribute("role", "radio");
    b.innerHTML = `<b>${p.nombre}</b><span class="plan-precio"></span>${p.etiqueta ? `<em>${p.etiqueta}</em>` : ""}`;
    b.addEventListener("click", () => { plan = n; pintarPrecio(); evento("eligio_plan", { plan: p.nombre }); });
    $("planes").appendChild(b);
  });
  pintarPrecio();
  PRECIOS.cotizar(pintarPrecio);

  /* Argentina: los tres pasos de Mercado Pago (copiar el monto, pagar y mandar el comprobante con el código) */
  let pasos = null;
  function abrirPasos() {
    const r = region();
    if (pasos) pasos.remove();
    pasos = document.createElement("dialog");
    pasos.className = "pasos";
    pasos.setAttribute("aria-label", "Pagar con Mercado Pago");
    const monto = `${r.simbolo} ${r.valor}`;
    let n = 0;
    const paso = (titulo, dentro) => `<li><span class="pasos-n">${++n}</span><div><b>${titulo}</b>${dentro}</div></li>`;
    pasos.innerHTML = `
      <button class="pasos-cerrar" type="button" aria-label="Cerrar">×</button>
      <span class="eyebrow">Pago en pesos</span>
      <h3>${CONFIG.curso.replace(/^el /, "")}${delPlan().nombre ? ` · ${delPlan().nombre}` : ""}</h3>
      <ol>
        ${r.montoFijo ? "" : paso("Copia el monto", `<div class="pasos-monto"><strong>${monto}</strong><button class="boton-chico" type="button" data-copiar>Copiar</button></div>`)}
        ${paso("Paga en Mercado Pago", `<p>${r.montoFijo ? "Elige" : "Pega el monto y elige"} tarjeta, débito o dinero en cuenta.${r.aviso ? ` ${r.aviso}` : ""}</p><a class="boton boton-mp" href="${r.pago}" target="_blank" rel="noopener" data-mp>Pagar ${monto}</a>`)}
        ${paso("Envía el comprobante", `<p>Matteo te activa el acceso.</p><a class="boton boton-wsp" href="${CONFIG.whatsapp.comprobante}" target="_blank" rel="noopener" data-comprobante>Enviar por WhatsApp</a>`)}
      </ol>`;
    document.body.appendChild(pasos);
    pasos.querySelector(".pasos-cerrar").addEventListener("click", () => pasos.close());
    pasos.addEventListener("click", e => { if (e.target === pasos) pasos.close(); });
    const copiar = pasos.querySelector("[data-copiar]");
    if (copiar) copiar.addEventListener("click", async () => {
      const numero = r.valor.replace(/\D/g, "");
      let ok = true;
      try { await navigator.clipboard.writeText(numero); } catch (e) { ok = false; }
      copiar.textContent = ok ? "Copiado" : numero;
      evento("copio_monto", { pais });
    });
    pasos.querySelector("[data-mp]").addEventListener("click", () => evento("abrio_mercadopago", { pais, monto }, true));
    pasos.querySelector("[data-comprobante]").addEventListener("click", () => evento("clic_whatsapp", { motivo: "comprobante", lugar: "pasos de Mercado Pago", pais }, true));
    if (pasos.showModal) pasos.showModal(); else pasos.setAttribute("open", "");
    escondeCompra();
  }

  const hasta = pr.hasta ? new Date(pr.hasta) : null;
  if (hasta && hasta > new Date()) {
    const dia = hasta.toLocaleDateString("es-AR", { weekday: "long", day: "numeric", month: "numeric", timeZone: "America/Argentina/Buenos_Aires" });
    const hora = hasta.toLocaleTimeString("es-AR", { hour: "2-digit", minute: "2-digit", timeZone: "America/Argentina/Buenos_Aires" });
    $("hasta-texto").textContent = `Este precio vale hasta el ${dia} a las ${hora} (hora de Argentina)`;
    $("hasta").hidden = false;
  }

  document.querySelectorAll("[data-pago]").forEach(a => a.addEventListener("click", e => {
    const r = region();
    evento("clic_pago", { lugar: a.dataset.pago, medio: r.medio, pais, plan: delPlan().nombre || "", sck: MARCA ? MARCA.marca() : "" }, true);
    if (r.medio === "mercadopago") { e.preventDefault(); abrirPasos(); }
  }));
  document.querySelectorAll("[data-wsp]").forEach(a => {
    a.href = CONFIG.whatsapp[a.dataset.wsp] || CONFIG.whatsapp.dudas;
    a.target = "_blank";
    a.rel = "noopener";
    a.addEventListener("click", () => evento("clic_whatsapp", { motivo: a.dataset.wsp, lugar: a.dataset.lugar || "" }, true));
  });
  document.querySelectorAll("[data-ir-precio]").forEach(b => b.addEventListener("click", e => {
    e.preventDefault();
    evento("clic_quiero", { lugar: b.dataset.irPrecio });
    $("precio").scrollIntoView({ behavior: "smooth", block: "start" });
  }));

  /* Temario y preguntas: qué abre cada uno */
  document.querySelectorAll(".modulo").forEach(d => d.addEventListener("toggle", () => {
    if (d.open) evento("abrio_modulo", { modulo: d.querySelector(".modulo-titulo b").textContent.trim() });
  }));
  document.querySelectorAll(".faq details").forEach(d => d.addEventListener("toggle", () => {
    if (d.open) evento("abrio_pregunta", { pregunta: d.querySelector("summary").textContent.trim() });
  }));
  document.querySelectorAll("[data-ver-todo]").forEach(b => b.addEventListener("click", () => {
    document.querySelectorAll(".modulo-oculto").forEach(m => m.classList.remove("modulo-oculto"));
    b.hidden = true;
    evento("vio_temario_completo");
  }));

  /* Resultados: carrusel con flechas (en el celu se desliza con el dedo) */
  document.querySelectorAll("[data-carrusel]").forEach(c => {
    const pista = c.querySelector(".carrusel-pista");
    let deslizo = false;
    c.querySelectorAll("[data-mover]").forEach(b => b.addEventListener("click", () => {
      pista.scrollBy({ left: Number(b.dataset.mover) * pista.clientWidth * 0.8, behavior: "smooth" });
    }));
    pista.addEventListener("scroll", () => {
      if (!deslizo && pista.scrollLeft > 60) { deslizo = true; evento("deslizo_resultados"); }
    }, { passive: true });
  });

  /* ---------- La propuesta ---------- */
  function irALaPropuesta() { $("puente").scrollIntoView({ behavior: "smooth", block: "start" }); }
  function abrirOferta(como) {
    const yaEstaba = !$("oferta").hidden;
    $("oferta").hidden = false;
    if ($("wsp-flotante")) $("wsp-flotante").hidden = false;
    document.body.classList.add("con-barra");
    barra();
    if (como === "por el video" && !estado.ofertaVideo) { estado.ofertaVideo = true; guardar(); } // solo esto se recuerda al volver
    if (yaEstaba) return;
    if (como !== "sin video") {
    const boton = document.createElement("a"); // debajo del video: baja a la propuesta sin cortar la clase
    boton.className = "boton ver-oferta aparece";
    boton.href = "#puente";
    boton.innerHTML = `${CONFIG.botonOferta || "Ver la formación y el precio"} <svg class="i"><use href="#abajo"/></svg>`;
    boton.addEventListener("click", e => { e.preventDefault(); evento("clic_ver_oferta", { como }); irALaPropuesta(); });
    document.querySelector(".video-caja").after(boton);
    }
    setTimeout(mostrarCompra, 5000);
    $("puente").classList.add("aparece");
    if (!estado.oferta) { estado.oferta = true; guardar(); evento("vio_oferta", { como }); }
    observar();
  }

  /* Barra fija: aparece con la propuesta, se esconde mientras se ve la caja del precio */
  let precioALaVista = false;
  function barra() { $("barra-fija").classList.toggle("visible", !$("oferta").hidden && !precioALaVista); }

  /* Burbuja de compras: desde que se abre la propuesta, muestra compras reales de Hotmart (compras.js),
     primero las del país de la visita. Cada una una sola vez; si la cierran, no aparece más. */
  const compras = (() => {
    const l = ((window.COMPRAS || {})[CURSO] || []).map(c => ({ c, azar: Math.random() })).sort((a, b) => a.azar - b.azar).map(x => x.c);
    const i = l.findIndex(c => c[1] === pais);
    if (i > 0) l.unshift(l.splice(i, 1)[0]);
    return l.length >= 5 ? l.slice(0, 12) : [];
  })();
  let compraCerrada = false, compraN = 0;
  function escondeCompra() { const b = $("compra"); if (b) b.classList.remove("visible"); }
  function mostrarCompra() {
    if (compraCerrada || compraN >= compras.length) return;
    if (document.hidden || (pasos && pasos.open)) { setTimeout(mostrarCompra, 8000); return; }
    let b = $("compra");
    if (!b) {
      b = document.createElement("div");
      b.id = "compra";
      b.className = "compra";
      b.innerHTML = '<span class="compra-ini"></span><div class="compra-texto"><b></b><span></span><small><svg class="i"><use href="#check"/></svg>Compra verificada en Hotmart</small></div><button type="button" aria-label="Cerrar">×</button>';
      b.querySelector("button").addEventListener("click", () => { compraCerrada = true; escondeCompra(); evento("cerro_burbuja"); });
      document.body.appendChild(b);
    }
    const [nombre, cc] = compras[compraN++];
    const de = PRECIOS.nombre(cc);
    b.querySelector(".compra-ini").textContent = nombre[0];
    b.querySelector("b").textContent = de ? `${nombre}, de ${de}` : nombre;
    b.querySelector(".compra-texto span").textContent = `compró ${CONFIG.curso}`;
    if (compraN === 1) evento("vio_burbuja");
    requestAnimationFrame(() => requestAnimationFrame(() => b.classList.add("visible")));
    setTimeout(escondeCompra, 7000);
    setTimeout(mostrarCompra, 7000 + 14000 + Math.random() * 10000);
  }

  let observado = false;
  function observar() {
    if (observado || !("IntersectionObserver" in window)) return;
    observado = true;
    const vistos = new Set();
    const io = new IntersectionObserver(entradas => entradas.forEach(e => {
      const nombre = e.target.dataset.evento;
      if (e.target.id === "precio") { precioALaVista = e.isIntersecting; barra(); }
      if (!e.isIntersecting || vistos.has(nombre)) return;
      vistos.add(nombre);
      evento(nombre);
    }), { threshold: 0.3 });
    document.querySelectorAll("[data-evento]").forEach(s => io.observe(s));
  }

  let scrollMax = 0;
  addEventListener("scroll", () => {
    const alto = document.documentElement.scrollHeight - innerHeight;
    if (alto > 0) scrollMax = Math.max(scrollMax, Math.min(100, Math.round(scrollY / alto * 100)));
    document.body.classList.toggle("paso-el-video", scrollY > document.querySelector(".arriba").offsetHeight - 160);
  }, { passive: true });

  /* ---------- Video de YouTube (sin adelantar) ---------- */
  const V = CONFIG.video;
  // Para probar un video antes de cargarlo: ?prueba&video=<id de YouTube>&ofertaen=<segundo>
  if (PRUEBA && P.get("video")) V.youtube = P.get("video");
  if (PRUEBA && P.get("ofertaen")) V.ofertaSegundo = Number(P.get("ofertaen")) || 0;
  let reproductor = null, listo = false, duracion = 0, maxVisto = estado.max || 0, quierePlay = false, pausadoPorPersona = false;
  const hitos = new Set(estado.hitos || []);
  const porcentaje = () => (duracion ? Math.min(100, Math.round(maxVisto / duracion * 100)) : 0);

  if (V.portada) {
    const desde = document.querySelector('script[src*="config.js"]').src; // la ruta es desde la carpeta del curso
    $("portada").classList.add("con-imagen");
    $("portada").style.setProperty("--imagen", `url("${new URL(V.portada, desde).href}")`);
  }
  if (V.duracion) { $("portada-duracion-texto").textContent = V.duracion; $("portada-duracion").hidden = false; }
  if (estado.segundo > 10 && !estado.completo) $("portada-etiqueta").textContent = "Seguir viendo la clase";

  const INICIO_VIDEO = V.desdeSegundo || 0;             // para saltear el arranque del video
  function medir() {                                     // para cortarlo antes del final: CONFIG.video.hastaSegundo
    const d = reproductor.getDuration() || 0;
    duracion = V.hastaSegundo && d ? Math.min(d, V.hastaSegundo) : d;
  }
  function segundoDeOferta() { return V.ofertaSegundo || (V.ofertaAntes && duracion ? Math.max(0, duracion - V.ofertaAntes) : 0); }

  /* Cuenta regresiva debajo del video: cuánto falta para que se abra la oferta y, después, para que termine la clase.
     Descuenta tiempo real: a 1.5x corre más rápido y en pausa se detiene. */
  const contador = document.createElement("div");
  contador.className = "contador";
  contador.hidden = true;
  contador.innerHTML = '<span class="contador-texto"></span><b class="contador-reloj" role="timer"></b><small>Quédate en la página: aparece aquí abajo y la clase sigue.</small>';
  $("video-pie").after(contador);
  function reloj(s) {
    const r = Math.max(0, Math.ceil(s));
    return `${Math.floor(r / 60)}:${String(r % 60).padStart(2, "0")}`;
  }
  function contar() {
    if (!listo || !quierePlay || !duracion) return;
    const t = reproductor.getCurrentTime() || 0;
    if (V.hastaSegundo && t >= duracion && !terminado && reproductor.getPlayerState() === YT.PlayerState.PLAYING) { reproductor.pauseVideo(); terminar(); }
    const abierta = !$("oferta").hidden;
    const meta = abierta ? duracion : segundoDeOferta() || duracion;
    contador.hidden = terminado;
    contador.classList.toggle("abierta", abierta);
    contador.querySelector(".contador-texto").textContent = abierta ? "La clase termina en" : "La oferta se abre en";
    contador.querySelector(".contador-reloj").textContent = reloj((meta - t) / (reproductor.getPlaybackRate() || 1));
  }
  setInterval(contar, 250);

  function cargarYoutube() {
    window.onYouTubeIframeAPIReady = () => {
      reproductor = new YT.Player("reproductor", {
        videoId: V.youtube,
        playerVars: { controls: 0, disablekb: 1, rel: 0, modestbranding: 1, playsinline: 1, fs: 0, iv_load_policy: 3, cc_load_policy: 0 },
        events: {
          onReady: () => { listo = true; medir(); if (quierePlay) reproducir(); },
          onStateChange: e => {
            const jugando = e.data === YT.PlayerState.PLAYING;
            $("icono-pausa").hidden = jugando || e.data === YT.PlayerState.BUFFERING || e.data === -1 || e.data === YT.PlayerState.ENDED;
            if (jugando && !duracion) medir();
            if (jugando && pausadoPorPersona) { pausadoPorPersona = false; evento("reanudo"); }
            if (e.data === YT.PlayerState.ENDED) terminar();
          },
          onError: e => { evento("error_video", { detalle: "YouTube: error " + e.data }); $("aviso-video").hidden = false; abrirOferta("el video no cargó"); }
        }
      });
    };
    const s = document.createElement("script");
    s.src = "https://www.youtube.com/iframe_api";
    document.head.appendChild(s);
  }

  function reproducir() {
    quierePlay = true;
    $("portada").hidden = true;
    $("capa-video").hidden = false;
    $("video-pie").hidden = false;
    if (!listo) {
      setTimeout(() => {
        if (listo) return;
        $("aviso-video").hidden = false;
        evento("error_video", { detalle: "YouTube no cargó en 15 s" });
        abrirOferta("el video no cargó");
      }, 15000);
      return;
    }
    $("aviso-video").hidden = true;
    terminado = false;
    const desde = estado.segundo > INICIO_VIDEO && estado.segundo < duracion - 5 && !estado.completo ? estado.segundo : INICIO_VIDEO;
    if (desde) reproductor.seekTo(desde, true);
    reproductor.unMute();
    reproductor.playVideo();
    if (!estado.empezo) { estado.empezo = true; guardar(); setTimeout(() => evento("empezo_video"), 2500); }
    else evento("siguio_viendo", { desde });
    setTimeout(() => {
      if (reproductor.getPlayerState() !== YT.PlayerState.PLAYING) { reproductor.mute(); reproductor.playVideo(); }
      if (reproductor.isMuted()) { $("sonido").hidden = false; evento("arranco_sin_sonido"); }
    }, 1500);
  }

  let terminado = false;
  function terminar() {
    if (terminado) return;
    terminado = true;
    maxVisto = duracion || maxVisto;
    if (!estado.completo) { estado.completo = true; guardar(); evento("vio_completo"); }
    $("portada").hidden = false; // tapa los videos sugeridos de YouTube
    $("portada").setAttribute("aria-label", "Ver otra vez");
    $("portada-etiqueta").textContent = "Ver otra vez";
    $("capa-video").hidden = true;
    $("sonido").hidden = true;
    abrirOferta("por el video");
    if (scrollY < document.querySelector(".arriba").offsetHeight * 0.6) setTimeout(irALaPropuesta, 500);
  }

  $("portada").addEventListener("click", () => {
    if (V.youtube) { reproducir(); return; }
    if (!BORRADOR && !PRUEBA) return;
    // Todavía no hay video: en el borrador se simula el final de la clase para ver la propuesta.
    $("portada-etiqueta").textContent = "Simulación: acá termina la clase";
    abrirOferta("por el video");
    setTimeout(irALaPropuesta, 500);
  });
  $("sonido").addEventListener("click", () => {
    reproductor.unMute(); reproductor.setVolume(100); reproductor.playVideo(); $("sonido").hidden = true; evento("activo_sonido");
  });
  $("capa-video").addEventListener("click", () => {
    if (!listo) return;
    if (reproductor.isMuted()) { reproductor.unMute(); $("sonido").hidden = true; evento("activo_sonido"); return; }
    if (reproductor.getPlayerState() === YT.PlayerState.PLAYING) { reproductor.pauseVideo(); pausadoPorPersona = true; evento("pauso"); }
    else reproductor.playVideo();
  });
  $("aviso-video-boton").addEventListener("click", () => { evento("recargo_por_video"); location.reload(); });
  document.querySelectorAll("[data-vel]").forEach(b => b.addEventListener("click", () => {
    if (!listo) return;
    reproductor.setPlaybackRate(Number(b.dataset.vel));
    document.querySelectorAll("[data-vel]").forEach(x => x.setAttribute("aria-pressed", String(x === b)));
    evento("cambio_velocidad", { velocidad: b.dataset.vel });
  }));

  const HITOS = [10, 25, 50, 75, 90];
  let ultimoGuardado = 0;
  setInterval(() => {
    if (!listo || !quierePlay || !reproductor.getCurrentTime) return; // sin play todavía no hay nada que anotar (si no, pisaría dónde había quedado)
    const t = reproductor.getCurrentTime() || 0;
    if (!duracion) medir();
    if (terminado) return;
    if (t > maxVisto) maxVisto = t;
    if (duracion) $("progreso-barra").style.width = `${Math.min(100, t / duracion * 100)}%`;
    const p = porcentaje();
    HITOS.forEach(h => { if (p >= h && !hitos.has(h)) { hitos.add(h); evento("progreso", { hito: h }); } });
    if (segundoDeOferta() && t >= segundoDeOferta()) abrirOferta("por el video");
    if (Date.now() - ultimoGuardado > 4000) {
      Object.assign(estado, { segundo: Math.floor(t), max: Math.floor(maxVisto), hitos: [...hitos] });
      ultimoGuardado = Date.now();
      guardar();
    }
  }, 1000);

  /* Al salir o cambiar de app: cuánto vio, cuánto tiempo estuvo y hasta dónde bajó */
  let ultimaSalida = { visto: -1, tiempo: 0 };
  function alSalir() {
    const tiempo = Math.round((Date.now() - INICIO) / 1000);
    if (Math.round(maxVisto) === ultimaSalida.visto && tiempo - ultimaSalida.tiempo < 10) return;
    ultimaSalida = { visto: Math.round(maxVisto), tiempo };
    evento("salio", { segundosEnPagina: tiempo, scrollMax }, true);
  }
  document.addEventListener("visibilitychange", () => { if (document.visibilityState === "hidden") alSalir(); });
  addEventListener("pagehide", alSalir);

  /* ---------- Arranque ---------- */
  if (BORRADOR) {
    document.body.classList.add("borrador");
    const aviso = document.createElement("div");
    aviso.className = "aviso-borrador";
    aviso.textContent = "Borrador: lo punteado es lo que falta cargar";
    document.body.appendChild(aviso);
  }
  cargarPixel();
  evento(estado.visitas > 1 ? "volvio" : "visita", { visitas: estado.visitas, dispositivo, navegador, zona, pais, vino,primeraVez: estado.vino || {} });

  if (V.youtube) cargarYoutube();
  else if (!BORRADOR && !PRUEBA) {                          // sin video cargado no se esconde la propuesta
    document.body.classList.add("sin-video");
    $("portada-etiqueta").textContent = "La clase, muy pronto";
    $("portada-duracion").hidden = true;
    abrirOferta("sin video");
  }

  if (estado.ofertaVideo || P.has("oferta") || P.get("prueba") === "oferta") abrirOferta("al volver");
})();
