/* VSL de Microneedling PRO · lo que se cambia sin tocar el diseño. */
const CONFIG = {
  pagina: "microneedling",
  curso: "Microneedling PRO",

  // Planilla de eventos (Apps Script). Vacía = no manda nada (se ve en la consola).
  registroUrl: "",
  metaPixel: "",

  video: {
    youtube: "fN7cO3BaQEY", // id del video de YouTube (lo que va después de v=)
    ofertaAntes: 300,     // la propuesta se abre estos segundos antes del final (300 = 5 minutos)
    ofertaSegundo: 0,     // o en un segundo exacto del video (si es mayor que 0, manda este)
    duracion: "27 min",     // texto en la portada
    portada: "../assets/img/microneedling/portada.jpg" // la portada de Fran
  },

  // Checkout de Hotmart. origen.js le agrega sck/xcod/src con la marca de Matteo.
  pago: "https://pay.hotmart.com/I107605729P?off=my1tp1z4",
  precio: {
    valor: "110",
    moneda: "USD",
    lista: "USD 245",     // precio tachado (vacío = no se muestra)
    detalle: "Pago único · acceso inmediato",
    hasta: ""             // fecha límite real del precio, por ejemplo "2026-12-15T23:59:00-03:00"
  },

  // Versión de afiliados (carpeta afiliados/): su link de Hotmart y su precio.
  afiliados: {
    pago: "https://pay.hotmart.com/I107605729P?off=or0bif0o",
    precio: { valor: "137", lista: "" }
  },

  // Precio y pago según el país (versión propia). Los países que no están acá pagan en Hotmart, en su moneda
  // (los valores están en assets/js/precios.js). La carpeta afiliados/ no usa esto: ahí todos pagan en Hotmart.
  regiones: {
    AR: {
      medio: "mercadopago",
      simbolo: "$",
      valor: "177.760",     // precio en pesos: confirmarlo cuando cambie el dólar
      lista: "$ 395.920",   // precio tachado en pesos (vacío = no se muestra)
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
    pagina: "microneedling",
    sigla: "MN",
    producto: "Microneedling PRO",
    claves: ["lifetime:datos", "clase-bootcamp:registro", "clase-lifeplus:registro"],
    mensajes: {
      "https://wa.me/543517702324?m=dudas": "Vi la clase de Microneedling y tengo una duda sobre Microneedling PRO.",
      "https://wa.me/543517702324?m=bolivares": "Vi la clase de Microneedling y quiero pagar Microneedling PRO en bolívares o por transferencia.",
      "https://wa.me/543517702324?m=venezuela": "Vi la clase de Microneedling y quiero empezar Microneedling PRO (USD 110). Estoy en Venezuela.",
      "https://wa.me/543517702324?m=comprobante": "Ya pagué Microneedling PRO por Mercado Pago. Te envío el comprobante para activar mi acceso.",
      "https://wa.me/543517702324?m=lifetime": "Vi la clase de Microneedling y quiero saber si me conviene Lifetime."
    }
  }
};
