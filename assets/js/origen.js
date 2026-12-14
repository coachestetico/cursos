/* ORIGEN · todo lo que sale de esta página queda marcado como venta de Matteo.
   Es el mismo archivo en todas las VSL; lo que cambia de una página a otra está en CONFIG.origen (config.js).

   - Links de Hotmart: se les agrega sck, xcod y src. Hotmart guarda sck en cada venta
     (purchase.tracking.source_sck) y xcod (purchase.tracking.external_code): matteo_<página>_<id de la persona>.
   - Links de WhatsApp (wa.link, wa.me, api.whatsapp.com): se cambian por un mensaje dirigido a Matteo
     con el código de la persona, que queda escrito en el chat: "Código: MS-<sigla>-<5 primeras letras del id>".
   - Se aplica solo a todos los links de la página, también a los que se crean después, y otra vez al tocarlos.
   - Los links de grupos de WhatsApp (chat.whatsapp.com) y los de Mercado Pago no se tocan
     (Mercado Pago no guarda datos extra: esas ventas se marcan por el WhatsApp del comprobante). */
(function () {
  const C = Object.assign(
    { asesor: "Matteo", numero: "543517702324", pagina: "vsl", sigla: "VS", producto: "", claves: [], mensajes: {} },
    (typeof CONFIG !== "undefined" && CONFIG.origen) || {}
  );
  const CLAVE = "origen:visitante";
  const limpio = s => String(s || "").toLowerCase().replace(/[^a-z0-9]/g, "");
  const leer = k => { try { return JSON.parse(localStorage.getItem(k)) || null; } catch (e) { return null; } };

  /* Id propio del navegador, por si la página todavía no tiene uno (antes de registrarse). */
  function idPropio() {
    let v = leer(CLAVE);
    if (!v || !v.id) {
      const azar = window.crypto && crypto.getRandomValues
        ? Array.from(crypto.getRandomValues(new Uint32Array(2)), n => n.toString(36)).join("")
        : String(Math.random()).slice(2) + Date.now().toString(36);
      v = { id: azar.slice(0, 12), primera: Date.now() };
      try { localStorage.setItem(CLAVE, JSON.stringify(v)); } catch (e) { /* sin almacenamiento */ }
    }
    return v.id;
  }

  /* Quién es: el id del link (?id=), el que guardó la página, o el propio. */
  function persona() {
    let nombre = "";
    const guardados = C.claves.map(leer).filter(Boolean);
    guardados.forEach(d => { if (!nombre && d.nombre) nombre = String(d.nombre); });
    const enLink = new URLSearchParams(location.search).get("id");
    if (enLink) return { id: enLink, nombre };
    const conId = guardados.find(d => d.id);
    return { id: conId ? String(conId.id) : idPropio(), nombre };
  }

  const codigoDe = id => `MS-${C.sigla}-${(limpio(id).slice(0, 5) || "00000").toUpperCase()}`;
  const marcaDe = id => `matteo_${limpio(C.pagina)}_${limpio(id)}`.slice(0, 60);

  const esHotmart = h => /^https?:\/\/([a-z0-9-]+\.)*hotmart\.com\//i.test(h);
  const esWhatsapp = h => /^https?:\/\/(wa\.link|wa\.me|api\.whatsapp\.com|web\.whatsapp\.com)\//i.test(h);

  function linkHotmart(href, p) {
    const u = new URL(href);
    const m = marcaDe(p.id);
    u.searchParams.set("sck", m);
    u.searchParams.set("xcod", m);
    u.searchParams.set("src", `matteo-${limpio(C.pagina)}`);
    return u.toString();
  }

  function linkWhatsapp(original, p, detalle) {
    const base = C.mensajes[original] || C.mensajes.dudas
      || `Vengo de la página de ${C.producto || "Coach Estético"} y tengo una consulta`;
    const nombre = p.nombre.trim().split(/\s+/)[0];
    const texto = `¡Hola ${C.asesor}!${nombre ? ` Soy ${nombre}.` : ""} ${base}${detalle ? ` (${detalle})` : ""}\n\nCódigo: ${codigoDe(p.id)}`;
    return `https://wa.me/${C.numero}?text=${encodeURIComponent(texto)}`;
  }

  /* Si dos botones de planes llevan al mismo WhatsApp, el mensaje dice cuál tocó ("2 meses", "3 meses"). */
  function detalleDe(a, original) {
    const caja = a.closest("#planes");
    if (!caja) return "";
    const iguales = [...caja.querySelectorAll("a")].filter(x => (x.dataset.origenOriginal || x.getAttribute("href")) === original);
    return iguales.length > 1 ? a.textContent.split("·")[0].trim() : "";
  }

  function marcar(a, forzar) {
    const actual = a.getAttribute("href") || "";
    if (!actual || (!forzar && actual === a.dataset.origenHecho)) return;
    const original = actual === a.dataset.origenHecho ? a.dataset.origenOriginal : actual;
    let nuevo;
    if (esHotmart(original)) nuevo = linkHotmart(original, persona());
    else if (esWhatsapp(original)) nuevo = linkWhatsapp(original, persona(), detalleDe(a, original));
    else return;
    a.dataset.origenOriginal = original;
    a.dataset.origenHecho = nuevo;
    if (nuevo !== actual) a.setAttribute("href", nuevo);
  }
  const marcarTodo = () => document.querySelectorAll("a[href]").forEach(a => marcar(a, false));

  /* Al tocar, se vuelve a armar con lo último que se sabe (por ejemplo, el nombre después de registrarse). */
  document.addEventListener("click", e => {
    const a = e.target.closest && e.target.closest("a[href]");
    if (a) marcar(a, true);
  }, true);

  function arrancar() {
    marcarTodo();
    new MutationObserver(marcarTodo).observe(document.body, { subtree: true, childList: true, attributes: true, attributeFilter: ["href"] });
  }
  if (document.body) arrancar(); else document.addEventListener("DOMContentLoaded", arrancar);

  window.ORIGEN = {
    persona,
    codigo: () => codigoDe(persona().id),
    marca: () => marcaDe(persona().id),
    codigoDe, marcaDe, marcarTodo
  };
})();
