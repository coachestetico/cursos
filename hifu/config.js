/* VSL de Anatomía del HIFU · lo que se cambia sin tocar el diseño. */
const CONFIG = {
  pagina: "hifu",
  curso: "Anatomía del HIFU",

  // Planilla de eventos (Apps Script). Vacía = no manda nada (se ve en la consola).
  registroUrl: "",
  metaPixel: "",

  video: {
    youtube: "t_lpEAMzJMY", // id del video de YouTube (lo que va después de v=)
    hastaSegundo: 1892,   // 31:32: ahí empieza a hablar de la clase en vivo del 31 de mayo, que ya pasó (el video dura 34:29)
    ofertaAntes: 300,     // la propuesta se abre estos segundos antes de ese corte (300 = 5 minutos)
    ofertaSegundo: 0,     // o en un segundo exacto del video (si es mayor que 0, manda este)
    duracion: "31 min",   // texto en la portada
    portada: ""           // imagen de portada (la de Fran), por ejemplo "portada.webp"
  },

  // Checkout de Hotmart. origen.js le agrega sck/xcod/src con la marca de Matteo.
  pago: "https://pay.hotmart.com/L107606768X?off=cpttanzb",
  precio: {
    valor: "116",
    moneda: "USD",
    lista: "USD 245",     // precio tachado (vacío = no se muestra)
    detalle: "Pago único · acceso inmediato",
    hasta: ""             // fecha límite real del precio, por ejemplo "2026-12-15T23:59:00-03:00" (vacío = sin fecha)
  },

  // Versión de afiliados (carpeta afiliados/): su link de Hotmart y su precio.
  afiliados: {
    pago: "https://pay.hotmart.com/L107606768X?off=53jpg6q5",
    precio: { valor: "145", lista: "" }
  },

  // Precio y pago según el país (versión propia). Los países que no están acá pagan en Hotmart, en su moneda
  // (los valores están en assets/js/precios.js). La carpeta afiliados/ no usa esto: ahí todos pagan en Hotmart.
  regiones: {
    AR: {
      medio: "mercadopago",
      simbolo: "$",
      valor: "187.456",     // precio en pesos: confirmarlo cuando cambie el dólar
      lista: "$ 395.920",   // precio tachado en pesos (vacío = no se muestra)
      detalle: "Pesos argentinos · pago único",
      pago: "https://link.mercadopago.com.ar/cmarketestetcico",
      montoFijo: false      // true si el link de Mercado Pago ya trae el monto puesto
    },
    VE: { medio: "whatsapp", wsp: "venezuela", detalle: "Pago único · te activamos el acceso al confirmar el pago" }
  },

  // Botones de WhatsApp: origen.js los cambia por un mensaje a Matteo con el código de la persona.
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
    pagina: "hifu",
    sigla: "HF",
    producto: "Anatomía del HIFU",
    claves: ["lifetime:datos", "clase-bootcamp:registro", "clase-lifeplus:registro"],
    mensajes: {
      "https://wa.me/543517702324?m=dudas": "Vi la clase de HIFU y tengo una duda sobre Anatomía del HIFU.",
      "https://wa.me/543517702324?m=bolivares": "Vi la clase de HIFU y quiero pagar Anatomía del HIFU en bolívares o por transferencia.",
      "https://wa.me/543517702324?m=venezuela": "Vi la clase de HIFU y quiero empezar Anatomía del HIFU (USD 116). Estoy en Venezuela.",
      "https://wa.me/543517702324?m=comprobante": "Ya pagué Anatomía del HIFU por Mercado Pago. Te envío el comprobante para activar mi acceso.",
      "https://wa.me/543517702324?m=lifetime": "Vi la clase de HIFU y quiero saber si me conviene Lifetime."
    }
  }
};
