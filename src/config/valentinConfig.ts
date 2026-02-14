/**
 * ============================================================
 * 💖 CONFIGURACIÓN CENTRAL — San Valentín Bubu & Dudu
 * ============================================================
 *
 * Para cambiar textos:  edita este archivo.
 * Para cambiar GIFs:    reemplaza archivos en /public/bubu-dudu/step-XX.gif
 *
 * Los query params ?para=...&de=...&apodo=... sobrescriben "defaults".
 * "{apodo}" dentro de textos se reemplaza automáticamente en runtime.
 */

export const VALENTIN_CONFIG = {
  /* ── Datos personales (overridables vía URL) ── */
  defaults: {
    para: "Cinthia",
    de: "Carlos",
    apodo: "Amorcito",
  },

  /* ── Textos de la UI ── */
  ui: {
    header: "Operación: enamorar a {apodo} 🧸💗",
    h1: "{apodo}, ¿quieres ser mi San Valentín?",
    subtitle:
      "Prometo caminatas, cine y viajes… con cariño rosé y sin letras pequeñas. 💘",
    footer: "Hecho con ❤️ por {de}",
  },

  /* ── Estado aceptado ── */
  accepted: {
    title: "¡Sabía que dirías que sí, {apodo}!",
    emoji: "💖",
    subtitle: "— {de}",
    recuerdoLabel: "Plan confirmado ✨",
    recuerdo:
      "Caminata + cine + salida a comer + pie de manzana 🥧 + InkaChips 🥔 + tú y yo. ✨",
  },

  /* ── 12 pasos "No" ── */
  steps: [
    { id: 1,  text: "¿Segurísima, {apodo}? 🥺🧸",                                              media: "/bubu-dudu/step-01.gif" },
    { id: 2,  text: "Ok… pero mi KPI de felicidad cae de golpe 📉💗",                           media: "/bubu-dudu/step-02.gif" },
    { id: 3,  text: "¿Lo reconsideras si lo hablamos caminando? 🚶‍♀️🚶‍♂️",                        media: "/bubu-dudu/step-03.gif" },
    { id: 4,  text: "Plan A: cine. Plan B: cine. Plan C: cine y postre 😌🎬",                   media: "/bubu-dudu/step-04.gif" },
    { id: 5,  text: "No digo nada… pero tengo un roadmap de saliditas contigo 🗺️💖",            media: "/bubu-dudu/step-05.gif" },
    { id: 6,  text: "Oferta corporativa: salida a comer + tiempo juntos (sin letras pequeñas) 🍽️✨", media: "/bubu-dudu/step-06.gif" },
    { id: 7,  text: "Puedo adjuntar evidencia: pie de manzana en camino 🥧😳",                  media: "/bubu-dudu/step-07.gif" },
    { id: 8,  text: "{apodo}, esto ya es un viaje emocional… aprobemos el viaje real ✈️🌎",     media: "/bubu-dudu/step-08.gif" },
    { id: 9,  text: "Si dices que no, activo mitigación: InkaChips + abrazos 🥔💘",             media: "/bubu-dudu/step-09.gif" },
    { id: 10, text: "Último intento antes de escalar a comité: tú y yo caminando y riéndonos 💼😄", media: "/bubu-dudu/step-10.gif" },
    { id: 11, text: "Ok, te doy espacio… pero mi corazón insiste con cariño infinito ♾️",       media: "/bubu-dudu/step-11.gif" },
    { id: 12, text: "Última oferta premium: cine + comida + pie de manzana + InkaChips + nosotros 💖🧸", media: "/bubu-dudu/step-12.gif" },
  ],
} as const;

export type ValentinConfig = typeof VALENTIN_CONFIG;
