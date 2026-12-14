/* VSL de la Formación Profesional en Peeling Químico · lo que se cambia sin tocar el diseño. */
const CONFIG = {
  pagina: "peeling",
  curso: "Formación en Peeling Químico",

  // Planilla de eventos (Apps Script). Vacía = no manda nada (se ve en la consola).
  registroUrl: "",
  metaPixel: "",

  video: {
    youtube: "",          // id del video de YouTube cuando Fran lo suba (lo que va después de v=)
    ofertaAntes: 300,     // la propuesta se abre estos segundos antes del final (300 = 5 minutos)
    ofertaSegundo: 0,     // o en un segundo exacto del video (si es mayor que 0, manda este)
    duracion: "29 min",
    portada: ""           // imagen de portada (la de Fran)
  },

  // Checkout de Hotmart. origen.js le agrega sck/xcod/src con la marca de Matteo.
  pago: "https://pay.hotmart.com/O96707870M?off=4f6kw0ec",
  precio: {
    valor: "145",
    moneda: "USD",
    lista: "USD 370",     // precio tachado (vacío = no se muestra)
    detalle: "Pago único · acceso inmediato",
    hasta: ""             // fecha límite real del precio, por ejemplo "2026-12-15T23:59:00-03:00"
  },

  // Versión de afiliados (carpeta afiliados/): su link de Hotmart y su precio.
  afiliados: {
    pago: "https://pay.hotmart.com/O96707870M?off=4f6kw0ec",
    precio: { valor: "145", lista: "" }
  },

  // Precio y pago según el país (versión propia). Los países que no están acá pagan en Hotmart, en su moneda
  // (los valores están en assets/js/precios.js). La carpeta afiliados/ no usa esto: ahí todos pagan en Hotmart.
  regiones: {
    AR: {
      medio: "mercadopago",
      simbolo: "$",
      valor: "234.320",     // precio en pesos: confirmarlo cuando cambie el dólar
      lista: "$ 597.920",   // precio tachado en pesos (vacío = no se muestra)
      detalle: "Pesos argentinos · pago único",
      pago: "https://link.mercadopago.com.ar/cmarketestetcico",
      montoFijo: false      // true si el link de Mercado Pago ya trae el monto puesto
    },
    VE: { medio: "whatsapp", wsp: "venezuela", detalle: "Pago único · te activamos el acceso al confirmar el pago" }
  },

  whatsapp: {
    dudas: "https://wa.me/543517702324?m=dudas",
    bolivares: "https://wa.me/543517702324?m=bolivares",
    venezuela: "https://wa.me/543517702324?m=venezuela",
    comprobante: "https://wa.me/543517702324?m=comprobante",
    lifetime: "https://wa.me/543517702324?m=lifetime"
  },

  origen: {
    asesor: "Matteo",
    numero: "543517702324",
    pagina: "peeling",
    sigla: "PQ",
    producto: "la Formación en Peeling Químico",
    claves: ["lifetime:datos", "clase-bootcamp:registro", "clase-lifeplus:registro"],
    mensajes: {
      "https://wa.me/543517702324?m=dudas": "Vi la clase de Peeling Químico y tengo una duda sobre la formación.",
      "https://wa.me/543517702324?m=bolivares": "Vi la clase de Peeling Químico y quiero pagar la formación en bolívares o por transferencia.",
      "https://wa.me/543517702324?m=venezuela": "Vi la clase de Peeling Químico y quiero empezar la Formación en Peeling Químico (USD 145). Estoy en Venezuela.",
      "https://wa.me/543517702324?m=comprobante": "Ya pagué la Formación en Peeling Químico por Mercado Pago. Te envío el comprobante para activar mi acceso.",
      "https://wa.me/543517702324?m=lifetime": "Vi la clase de Peeling Químico y quiero saber si me conviene Lifetime."
    }
  }
};
