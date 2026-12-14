/* VSL de Lifetime · lo que se cambia sin tocar el diseño. */
const CONFIG = {
  pagina: "lifetime",
  curso: "Lifetime",

  // La misma planilla de la página de Lifetime anterior ("Leads VSL Lifetime", hoja Eventos).
  registroUrl: "https://script.google.com/macros/s/AKfycbw2YV3B5ylL2mjio0BV6__9CazHQChCDpN0Fzcnbt2N9u4Uo6w_Qg-kcXdHTltk9QiPHw/exec",
  metaPixel: "",

  video: {
    youtube: "1lUDrd1hGZU",
    ofertaSegundo: 600,   // 10:00, cuando Dianela dice "mira para abajo" (el video dura 11:18)
    duracion: "11 min",
    portada: ""
  },
  botonOferta: "Ver qué incluye Lifetime",

  pago: "https://pay.hotmart.com/T104307778F?off=yji6v19j&checkoutMode=10",
  precio: {
    valor: "1228",
    moneda: "USD",
    lista: "USD 1.890",   // precio tachado (vacío = no se muestra)
    detalle: "Pago único · acceso de por vida",
    hasta: ""             // fecha límite real del precio, por ejemplo "2026-12-31T23:59:00-03:00"
  },

  // Los países que no están acá pagan en Hotmart, en su moneda (assets/js/precios.js).
  regiones: {
    AR: {
      medio: "mercadopago",
      simbolo: "12 × $",
      valor: "163.333",
      lista: "$ 2.950.000",
      detalle: "Sin interés · total $ 1.960.000",
      barra: "12 × $ 163.333 sin interés",
      pago: "https://mpago.li/19Eg95Z",
      montoFijo: true     // el link de Mercado Pago ya trae el monto
    },
    VE: { medio: "whatsapp", wsp: "venezuela", detalle: "Pago único · te activamos el acceso al confirmar el pago" }
  },

  whatsapp: {
    dudas: "https://wa.me/543517702324?m=dudas",
    bolivares: "https://wa.me/543517702324?m=bolivares",
    venezuela: "https://wa.me/543517702324?m=venezuela",
    comprobante: "https://wa.me/543517702324?m=comprobante"
  },

  origen: {
    asesor: "Matteo", numero: "543517702324", pagina: "lifetime", sigla: "LT", producto: "la Membresía Lifetime",
    claves: ["lifetime:datos", "lifetime:visitante", "clase-bootcamp:registro", "clase-lifeplus:registro"],
    mensajes: {
      "https://wa.me/543517702324?m=dudas": "Vi el video de Lifetime y tengo una duda.",
      "https://wa.me/543517702324?m=bolivares": "Vi el video de Lifetime y quiero pagarlo en bolívares o por transferencia.",
      "https://wa.me/543517702324?m=venezuela": "Vi el video de Lifetime y quiero empezar (USD 1.228). Estoy en Venezuela.",
      "https://wa.me/543517702324?m=comprobante": "Ya pagué Lifetime por Mercado Pago. Te envío el comprobante para activar mi acceso."
    }
  }
};
