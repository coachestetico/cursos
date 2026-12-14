/* PRECIOS POR PAÍS · de qué país es la visita y cuánto paga en Hotmart en su moneda.

   El país sale de la zona horaria del celular o la computadora (no pide permisos ni usa servicios externos)
   y la persona lo puede cambiar a mano en la caja del precio.

   HOTMART tiene lo que mostró el checkout de Hotmart el 11/12/2026 en cada país, por curso (impuestos incluidos
   donde Hotmart los muestra). Todos los días se ajusta solo con la cotización del dólar: si el euro sube 2 %
   desde esa fecha, el precio en euros baja 2 %. Si la cotización no carga, queda el valor de la tabla.

   Si cambia el precio en dólares de un curso (config.js → precio.valor), la tabla se ajusta en proporción.
   Para volver a tomar los valores: abrir el link de pago, "Cambiar país" y anotar el total de cada uno. */
(function () {
  /* Nombre del país, moneda, símbolo, cómo se escriben los números y cómo se llama la moneda */
  const EURO = ["EUR", "€", "es-ES", "euros"], DOLAR = ["USD", "USD", "es-AR", "dólares"];
  const LISTA = {
    AR: ["Argentina", "ARS", "$", "es-AR", "pesos argentinos"],
    BO: ["Bolivia", "BOB", "Bs", "es-AR", "bolivianos"],
    BR: ["Brasil", "BRL", "R$", "es-AR", "reales"],
    CA: ["Canadá", "CAD", "CA$", "es-AR", "dólares canadienses"],
    CL: ["Chile", "CLP", "CLP", "es-AR", "pesos chilenos"],
    CO: ["Colombia", "COP", "COP", "es-AR", "pesos colombianos"],
    CR: ["Costa Rica", "CRC", "₡", "es-AR", "colones"],
    CU: ["Cuba", ...DOLAR],
    EC: ["Ecuador", ...DOLAR],
    SV: ["El Salvador", ...DOLAR],
    ES: ["España", ...EURO],
    US: ["Estados Unidos", ...DOLAR],
    GT: ["Guatemala", "GTQ", "Q", "en-US", "quetzales"],
    HN: ["Honduras", "HNL", "L", "en-US", "lempiras"],
    MX: ["México", "MXN", "MX$", "en-US", "pesos mexicanos"],
    NI: ["Nicaragua", ...DOLAR],
    PA: ["Panamá", "PAB", "B/.", "en-US", "balboas"],
    PY: ["Paraguay", "PYG", "Gs.", "es-AR", "guaraníes"],
    PE: ["Perú", "PEN", "S/", "en-US", "soles"],
    PR: ["Puerto Rico", ...DOLAR],
    DO: ["República Dominicana", "DOP", "RD$", "en-US", "pesos dominicanos"],
    UY: ["Uruguay", "UYU", "UYU", "es-AR", "pesos uruguayos"],
    VE: ["Venezuela", ...DOLAR],
    DE: ["Alemania", ...EURO], AD: ["Andorra", ...EURO], AU: ["Australia", "AUD", "AU$", "en-US", "dólares australianos"],
    FR: ["Francia", ...EURO], IE: ["Irlanda", ...EURO], IT: ["Italia", ...EURO], PT: ["Portugal", ...EURO],
    GB: ["Reino Unido", "GBP", "£", "en-US", "libras"], CH: ["Suiza", "CHF", "CHF", "es-AR", "francos suizos"],
    EU: ["Otro país con euro", ...EURO], XX: ["Otro país", ...DOLAR]
  };
  /* Solo para nombrar de dónde son las compras reales de la burbuja */
  const OTROS = { RO: "Rumania", IL: "Israel", AL: "Albania" };

  const HOTMART = {
    microneedling: [
      { usd: 110, AR: 211460, ES: 131.89, IT: 132.98, FR: 130.8, DE: 129.71, PT: 134.07, IE: 134.07, EU: 131.89, AD: 131.89, CH: 102, GB: 108, CA: 177.45, AU: 196.9, MX: 2693.52, CO: 410449, CL: 143287, PE: 402, UY: 4792, PY: 725034, BO: 1402, PA: 117, CR: 51385, HN: 3117, GT: 889, DO: 7190, BR: 697 },
      { usd: 137, AR: 263364, ES: 163.35, IT: 164.7, FR: 162, DE: 160.65, PT: 166.05, IE: 166.05, EU: 163.35, AD: 163.35, CH: 127, GB: 134.4, CA: 219.45, AU: 246.3, MX: 3352.4, CO: 511195, CL: 178457, PE: 500, UY: 5969, PY: 902995, BO: 1744, PA: 145, CR: 63999, HN: 3882, GT: 1107, DO: 8954, BR: 868 }
    ],
    hifu: [
      { usd: 116, AR: 222994, ES: 137.94, IT: 139.08, FR: 136.8, DE: 135.66, PT: 140.22, IE: 140.22, EU: 137.94, AD: 137.94, CH: 107, GB: 114, CA: 185.85, AU: 207.9, MX: 2838.52, CO: 432837, CL: 151103, PE: 424, UY: 5054, PY: 764580, BO: 1478, PA: 123, CR: 54188, HN: 3287, GT: 938, DO: 7582, BR: 735 },
      { usd: 145, AR: 278744, ES: 174.24, IT: 175.68, FR: 172.8, DE: 171.36, PT: 177.12, IE: 177.12, EU: 174.24, AD: 174.24, CH: 134, GB: 142.8, CA: 233.1, AU: 260.7, MX: 3548.44, CO: 541047, CL: 188877, PE: 530, UY: 6317, PY: 955725, BO: 1847, PA: 154, CR: 67735, HN: 4109, GT: 1172, DO: 9477, BR: 919 }
    ],
    peeling: { usd: 145, AR: 278744, ES: 144, IT: 144, FR: 144, DE: 144, PT: 144, IE: 144, EU: 144, AD: 144, CH: 134, GB: 119, CA: 222, AU: 237, MX: 3548.44, CO: 541047, CL: 158720, PE: 530, UY: 6317, PY: 955725, BO: 1847, PA: 154, CR: 67735, HN: 4109, GT: 1172, DO: 9477, BR: 919 },
    lifetime: { usd: 1228, AR: 2360659, ES: 1456.84, IT: 1468.88, FR: 1444.8, DE: 1432.76, PT: 1480.92, IE: 1480.92, EU: 1456.84, AD: 1456.84, CH: 1122, GB: 1204.8, CA: 1960.35, AU: 2191.2, MX: 30046.32, CO: 4582092, CL: 1599585, PE: 4482, UY: 53492, PY: 8093997, BO: 15632, PA: 1295, CR: 573644, HN: 34789, GT: 9910, DO: 80259, BR: 7769 },
    lifeplus: { usd: 159, AR: 305657, ES: 189.97, IT: 191.54, FR: 188.4, DE: 186.83, PT: 193.11, IE: 193.11, EU: 189.97, AD: 189.97, CH: 147, GB: 156, CA: 254.1, AU: 284.9, MX: 3890.64, CO: 593284, CL: 207112, PE: 582, UY: 6927, PY: 1048002, BO: 2024, PA: 169, CR: 74275, HN: 4505, GT: 1284, DO: 10392, BR: 1007 },
    bootcamp: { usd: 125, AR: 240297, ES: 124, IT: 124, FR: 124, DE: 124, PT: 124, IE: 124, EU: 124, AD: 124, CH: 115, GB: 104, CA: 199.5, AU: 224.4, MX: 3058.92, CO: 466419, CL: 136827, PE: 457, UY: 5445, PY: 823902, BO: 1592, PA: 132, CR: 58392, HN: 3542, GT: 1009, DO: 8170, BR: 792 }
  };
  /* Países donde Hotmart muestra el total con impuestos incluidos */
  const CON_IVA = new Set(["ES", "IT", "FR", "DE", "PT", "IE", "EU", "AD", "GB", "MX", "CL", "AU"]);

  /* Cotización del dólar del día en que se tomó la tabla (10/12/2026) */
  const MERCADO = { ARS: 1627.99, EUR: 0.92221, MXN: 19.7804, COP: 3528.984, CLP: 1025.931, PEN: 3.46214, UYU: 41.2878, PYG: 6277.964, BOB: 12.06456, CRC: 443.0563, HNL: 26.92124, GTQ: 7.65136, DOP: 61.69791, BRL: 5.72503, GBP: 0.768939, CHF: 0.859473, CAD: 1.432238, AUD: 1.5314, PAB: 1 };
  const FUENTES = [
    "https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/usd.min.json",
    "https://latest.currency-api.pages.dev/v1/currencies/usd.min.json"
  ];
  const GUARDADO = "vsl:cotizacion";
  let hoy = null; // { EUR: 0.92, … }

  const leer = k => { try { return JSON.parse(localStorage.getItem(k)) || null; } catch (e) { return null; } };

  /* Trae la cotización de hoy (una vez cada 12 horas). Avisa con `listo` para volver a mostrar el precio. */
  async function cotizar(listo) {
    const g = leer(GUARDADO);
    if (g && g.t && Date.now() - g.t < 12 * 3600e3) { hoy = g.v; listo(); return; }
    for (const url of FUENTES) {
      try {
        const r = await fetch(url, { signal: AbortSignal.timeout ? AbortSignal.timeout(6000) : undefined });
        if (!r.ok) continue;
        const d = (await r.json()).usd || {};
        const v = {};
        Object.keys(MERCADO).forEach(m => { const x = Number(d[m.toLowerCase()]); if (x > 0) v[m] = x; });
        if (!v.EUR) continue;
        hoy = v;
        try { localStorage.setItem(GUARDADO, JSON.stringify({ t: Date.now(), v })); } catch (e) { /* sin almacenamiento */ }
        listo();
        return;
      } catch (e) { /* prueba con la otra */ }
    }
  }

  /* Cuánto se movió esa moneda desde que se tomó la tabla (si da un salto raro, no se usa) */
  function movimiento(moneda) {
    const r = hoy && hoy[moneda] && MERCADO[moneda] ? hoy[moneda] / MERCADO[moneda] : 1;
    return r > 0.6 && r < 1.7 ? r : 1;
  }

  /* Si hay más de una lectura del mismo curso, usa la del precio más parecido */
  function tabla(curso, usd) {
    return [].concat(HOTMART[curso] || {}).sort((a, b) => Math.abs((a.usd || 0) - usd) - Math.abs((b.usd || 0) - usd))[0];
  }

  /* Lo que se paga en Hotmart desde ese país. `local` = false cuando se muestra en dólares. */
  function precio(curso, pais, usd) {
    const p = LISTA[pais] || LISTA.XX, t = tabla(curso, usd);
    const valor = t[pais];
    if (p[1] === "USD" || !valor) return { local: false, simbolo: "USD", moneda: "dólares", factor: 1, numero: usd, valor: formato(usd, "es-AR") };
    const factor = valor / t.usd * movimiento(p[1]);
    return { local: true, simbolo: p[2], moneda: p[4], iva: CON_IVA.has(pais), factor, numero: usd * factor, valor: formato(usd * factor, p[3]), formato: n => formato(n, p[3]) };
  }
  function formato(n, idioma) {
    const e = Math.round(n);
    return String(e).replace(/\B(?=(\d{3})+(?!\d))/g, idioma === "en-US" ? "," : ".");
  }

  /* ---------- De qué país es ---------- */
  const ZONAS = {
    "America/Montevideo": "UY", "America/Santiago": "CL", "America/Punta_Arenas": "CL", "Pacific/Easter": "CL", "America/Asuncion": "PY",
    "America/La_Paz": "BO", "America/Lima": "PE", "America/Guayaquil": "EC", "Pacific/Galapagos": "EC", "America/Bogota": "CO",
    "America/Caracas": "VE", "America/Panama": "PA", "America/Costa_Rica": "CR", "America/Managua": "NI", "America/Tegucigalpa": "HN",
    "America/El_Salvador": "SV", "America/Guatemala": "GT", "America/Santo_Domingo": "DO", "America/Puerto_Rico": "PR",
    "America/Havana": "CU", "Europe/Madrid": "ES", "Atlantic/Canary": "ES", "Africa/Ceuta": "ES", "Europe/Rome": "IT",
    "Europe/Lisbon": "PT", "Atlantic/Madeira": "PT", "Atlantic/Azores": "PT", "Europe/Paris": "FR", "Europe/Berlin": "DE", "Europe/Busingen": "DE",
    "Europe/Dublin": "IE", "Europe/Andorra": "AD", "Europe/London": "GB", "Europe/Zurich": "CH"
  };
  const ZONAS_EURO = /^Europe\/(Vienna|Brussels|Amsterdam|Athens|Helsinki|Luxembourg|Malta|Bratislava|Ljubljana|Tallinn|Riga|Vilnius|Zagreb|Monaco|San_Marino|Vatican)$|^Asia\/Nicosia$/;
  function porZona(z) {
    if (!z) return "";
    if (/^America\/(Argentina\/|Buenos_Aires|Cordoba|Mendoza|Catamarca|Jujuy|Rosario)/.test(z)) return "AR";
    if (ZONAS[z]) return ZONAS[z];
    if (/^America\/(Mexico_City|Cancun|Merida|Monterrey|Chihuahua|Ciudad_Juarez|Hermosillo|Mazatlan|Matamoros|Ojinaga|Tijuana|Bahia_Banderas)$/.test(z)) return "MX";
    if (/^America\/(New_York|Chicago|Denver|Los_Angeles|Phoenix|Detroit|Boise|Anchorage|Juneau|Menominee|Indianapolis|Indiana\/|Kentucky\/|North_Dakota\/)|^Pacific\/Honolulu$/.test(z)) return "US";
    if (/^America\/(Toronto|Montreal|Vancouver|Edmonton|Winnipeg|Halifax|Regina|St_Johns|Moncton)$/.test(z)) return "CA";
    if (/^America\/(Sao_Paulo|Bahia|Fortaleza|Recife|Manaus|Belem|Cuiaba|Campo_Grande|Porto_Velho|Rio_Branco|Araguaina|Maceio|Santarem|Boa_Vista|Noronha)$/.test(z)) return "BR";
    if (/^Australia\//.test(z)) return "AU";
    if (ZONAS_EURO.test(z)) return "EU";
    return "";
  }

  window.PRECIOS = {
    precio, cotizar, porZona,
    existe: c => !!LISTA[c],
    nombre: c => (LISTA[c] ? LISTA[c][0] : OTROS[c] || ""),
    /* Para el selector: por orden alfabético, con los "otro país" al final */
    opciones: () => Object.keys(LISTA).filter(c => c !== "EU" && c !== "XX")
      .sort((a, b) => LISTA[a][0].localeCompare(LISTA[b][0], "es")).concat("EU", "XX").map(c => [c, LISTA[c][0]])
  };
})();
