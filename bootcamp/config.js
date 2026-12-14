/* VSL del Bootcamp ¿Qué hago con esta piel? · lo que se cambia sin tocar el diseño. */
const CONFIG = {
  pagina: "bootcamp",
  curso: "el Bootcamp",

  // La misma planilla de la clase del Bootcamp anterior (hoja Eventos).
  registroUrl: "https://script.google.com/macros/s/AKfycbxfqI35QIK0DKLtMXlmpfUvZPBi0SxNVem2_JQcCsEHRVm-PxgkdXvByV5KlHIm5Ux1/exec",
  metaPixel: "",

  video: {
    youtube: "wknvf2fTohs",
    desdeSegundo: 6,      // los primeros 6 s son una placa del Bootcamp
    hastaSegundo: 2914,   // 48:34: ahí empieza la presentación con las fechas de noviembre, que ya pasaron
    ofertaAntes: 300,     // la propuesta se abre 5 minutos antes de ese corte
    duracion: "48 min",
    portada: ""
  },
  botonOferta: "Ver el Bootcamp y el precio",

  pago: "https://pay.hotmart.com/F108130345D?off=khch8zx2",
  precio: {
    valor: "125",
    moneda: "USD",
    lista: "USD 245",     // precio tachado (vacío = no se muestra)
    detalle: "Pago único · acceso inmediato",
    hasta: ""
  },

  // Los países que no están acá pagan en Hotmart, en su moneda (assets/js/precios.js).
  regiones: {
    AR: {
      medio: "mercadopago",
      simbolo: "$",
      valor: "195.000",
      lista: "$ 382.200",
      detalle: "o 3 cuotas sin interés de $ 65.000",
      pago: "https://mpago.li/2raEe9D",
      montoFijo: true     // el link de Mercado Pago ya trae el monto
    },
    VE: { medio: "whatsapp", wsp: "venezuela", detalle: "Pago único · te activamos el acceso al confirmar el pago" }
  },

  whatsapp: {
    dudas: "https://wa.me/543517702324?m=dudas",
    bolivares: "https://wa.me/543517702324?m=bolivares",
    venezuela: "https://wa.me/543517702324?m=venezuela",
    comprobante: "https://wa.me/543517702324?m=comprobante",
    alumna: "https://wa.me/543517702324?m=alumna"
  },

  origen: {
    asesor: "Matteo", numero: "543517702324", pagina: "bootcamp", sigla: "BC", producto: "el Bootcamp",
    claves: ["clase-bootcamp:registro", "lifetime:datos", "clase-lifeplus:registro"],
    mensajes: {
      "https://wa.me/543517702324?m=dudas": "Vi la clase y tengo una duda sobre el Bootcamp ¿Qué hago con esta piel?",
      "https://wa.me/543517702324?m=bolivares": "Vi la clase y quiero pagar el Bootcamp en bolívares o por transferencia.",
      "https://wa.me/543517702324?m=venezuela": "Vi la clase y quiero empezar el Bootcamp ¿Qué hago con esta piel? (USD 125). Estoy en Venezuela.",
      "https://wa.me/543517702324?m=comprobante": "Ya pagué el Bootcamp por Mercado Pago. Te envío el comprobante para activar mi acceso.",
      "https://wa.me/543517702324?m=alumna": "Vi la clase del Bootcamp y ya soy alumna de Coach Estético. ¿Qué valor me corresponde?"
    }
  }
};
