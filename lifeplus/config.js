/* VSL de LIFE+ · lo que se cambia sin tocar el diseño. */
const CONFIG = {
  pagina: "lifeplus",
  curso: "LIFE+",

  // La misma planilla de la clase de LIFE+ anterior (hoja Eventos).
  registroUrl: "https://script.google.com/macros/s/AKfycbz3vwZDSJl9czf9rpKf1twI9C4d2ZMJGYdYbtEJLzxrBV4A0CiRGU5Tg2XVVkZiajH0/exec",
  metaPixel: "",

  video: {
    youtube: "vjGVFBYrXZg",
    anterior: "-rm4GYKBWXE", // el video que estaba antes: quien lo había visto empieza este desde cero
    ofertaSegundo: 903,   // 15:03, cuando Dianela dice "¿cuál es la propuesta?" (el video dura 18:35)
    duracion: "18 min",
    portada: ""
  },
  botonOferta: "Ver qué incluye LIFE+",

  pago: "https://pay.hotmart.com/Y107763293A?off=ihyid3ia&checkoutMode=6",
  precio: { valor: "127", moneda: "USD", lista: "", detalle: "", hasta: "" },

  // Los planes: la persona elige y cambian el precio y el botón. "elegido" es el que aparece marcado
  // (el de 2 meses, porque es el que Dianela presenta en el video: 60 días por USD 127).
  planes: [
    {
      nombre: "2 meses", valor: "127", etiqueta: "El de la clase", elegido: true, detalle: "60 días de acceso · se renueva cada 2 meses y la cancelas cuando quieras",
      pago: "https://pay.hotmart.com/Y107763293A?off=ihyid3ia&checkoutMode=6",
      regiones: { AR: { valor: "195.000", pago: "https://mpago.la/17YdwZM" }, VE: { wsp: "venezuela2" } }
    },
    {
      nombre: "3 meses", valor: "159", etiqueta: "Menos por mes", detalle: "Se renueva cada 3 meses · la cancelas cuando quieras",
      pago: "https://pay.hotmart.com/Y107763293A?off=7pm0w91r&checkoutMode=6",
      regiones: { AR: { valor: "245.000", pago: "https://mpago.la/2x7vuYL" }, VE: { wsp: "venezuela3" } }
    }
  ],

  // Los países que no están acá pagan en Hotmart, en su moneda (assets/js/precios.js).
  regiones: {
    AR: { medio: "mercadopago", simbolo: "$", montoFijo: true, aviso: "Se renueva al terminar el período y la cancelas cuando quieras." },
    VE: { medio: "whatsapp", wsp: "venezuela2", detalle: "Te activamos el acceso al confirmar el pago" }
  },

  whatsapp: {
    dudas: "https://wa.me/543517702324?m=dudas",
    bolivares: "https://wa.me/543517702324?m=bolivares",
    venezuela2: "https://wa.me/543517702324?m=venezuela2",
    venezuela3: "https://wa.me/543517702324?m=venezuela3",
    comprobante: "https://wa.me/543517702324?m=comprobante",
    lifetime: "https://wa.me/543517702324?m=lifetime"
  },

  origen: {
    asesor: "Matteo", numero: "543517702324", pagina: "lifeplus", sigla: "LP", producto: "LIFE+",
    claves: ["clase-lifeplus:registro", "lifetime:datos", "clase-bootcamp:registro"],
    mensajes: {
      "https://wa.me/543517702324?m=dudas": "Vi la clase de LIFE+ y tengo una consulta.",
      "https://wa.me/543517702324?m=bolivares": "Vi la clase de LIFE+ y quiero pagar en bolívares o por transferencia.",
      "https://wa.me/543517702324?m=venezuela2": "Vi la clase de LIFE+ y quiero el plan de 2 meses (USD 127). Estoy en Venezuela.",
      "https://wa.me/543517702324?m=venezuela3": "Vi la clase de LIFE+ y quiero el plan de 3 meses (USD 159). Estoy en Venezuela.",
      "https://wa.me/543517702324?m=comprobante": "Ya pagué LIFE+ por Mercado Pago. Te envío el comprobante para activar mi acceso.",
      "https://wa.me/543517702324?m=lifetime": "Vi la clase de LIFE+ y quiero saber si me conviene más Lifetime."
    }
  }
};
