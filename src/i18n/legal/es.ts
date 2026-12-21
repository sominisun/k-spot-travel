import type { LegalL10n } from "./en";

export const es: LegalL10n = {
  about: {
    p1: "K-SPOT Travel es una guía independiente para quienes se interesaron por Corea a través de una serie, película o programa. Explora {shows} títulos y {spots} lugares y compara visitas por tiempo, presupuesto, transporte y clima. No todos los lugares del catálogo son localizaciones de rodaje confirmadas.",
    p2: "Una persona edita y gestiona el sitio. My Korea Lens permite elegir y guardar un viaje gratis. Trip Edition es un PDF de pago único para consulta sin conexión; no es una reserva ni un itinerario personalizado. Los productos de pago y los enlaces de afiliados pueden apoyar este trabajo.",
    policyTitle: "Nuestra política de verificación",
    bullets: [
      { b: "Localizaciones:", t: "Korea Lens distingue localizaciones de rodaje respaldadas por fuentes, lugares vinculados al contexto de la obra y combinaciones editoriales de ruta. Revisa las pruebas y las notas de acceso de cada guía. Consultar fuentes en línea no equivale a una visita de campo; las entradas, los tiempos a pie y los accesos marcados como no confirmados siguen sin verificar." },
      { b: "Frescura:", t: "La fecha de revisión indica cuándo se consultó la información, no una comprobación en directo. No prometemos revisar todas las páginas cada trimestre. Antes de viajar, consulta la fuente oficial enlazada para horarios, cierres y reservas. Envía correcciones por Contacto junto con la URL." },
      { b: "Imágenes:", t: "Las fotos proceden de fuentes como Wikimedia Commons y materiales de la Organización de Turismo de Corea con condiciones de reutilización indicadas. Consulta el crédito y el enlace de cada imagen para conocer autoría y licencia. Una foto autorizada no demuestra una visita de K-SPOT y puede mostrar el recinto en vez de su entrada exacta." },
      { b: "Independencia:", t: "no estamos afiliados a ninguna plataforma de streaming ni productora. Los enlaces de afiliado jamás cambian lo que recomendamos — la selección es editorial primero y monetizada después." },
    ],
    contactLead: "Preguntas, correcciones, alianzas:",
  },
  contact: {
    rows: [
      { title: "Escribe a la editora", note: "Correcciones, ayuda con compras, colaboraciones y prensa. Una persona revisa los mensajes; el plazo de respuesta varía. Para visitas o reservas del mismo día, contacta directamente con el lugar." },
      { title: "Comunidad", body: "Invitación de Discord", note: "Se muestra solo cuando hay una invitación activa configurada." },
      { title: "K-SPOT Companion", body: "La barra de búsqueda de guías, abajo a la derecha", note: "Busca en nuestras guías publicadas, con ayuda de IA cuando está habilitada. No consulta disponibilidad en directo ni envía solicitudes de soporte al editor." },
    ],
    outro1: "Para corregir información, utiliza el enlace",
    outro2: "si aparece en la página, o envíanos la URL, el cambio y una fuente o fecha de visita por email. Abrir un enlace de correo no envía el mensaje: debes enviarlo desde tu aplicación de correo.",
    outroLinkLabel: "Nuestra política de verificación →",
  },
  effectiveLabel: "Vigente desde",
  privacy: [
    {
      h: "Qué recopilamos",
      ps: [
        "Analítica: tras tu consentimiento, Google Analytics recibe visitas y eventos de selección, guardado, apertura de mapas o confirmación de compra, con los identificadores pertinentes de página, elemento o transacción. El alojamiento también procesa datos técnicos de las solicitudes para servir y proteger el sitio.",
        "Estadísticas agregadas de visitas: Vercel Web Analytics cuenta las páginas vistas sin cookies de terceros. Funciona salvo que elijas rechazar la analítica, por lo que también cuenta las visitas en las que no se eligió nada. Registra la dirección de la página, la procedencia, la ubicación aproximada (país, región, ciudad), el tipo de dispositivo, el sistema operativo y el navegador. Las visitas se distinguen mediante un hash de la solicitud, que se descarta a las 24 horas.",
        "K-SPOT Companion: al enviar una pregunta, se transmiten al servidor los mensajes recientes, la página actual, los identificadores guardados y la selección y resultado de My Korea Lens. Las preguntas, respuestas y valoraciones enviadas pueden registrarse para soporte y revisión, y enviarse al canal de avisos del operador cuando está configurado. No hace falta una cuenta, pero no se garantiza el anonimato. No introduzcas datos personales ni de pago.",
        "El almacenamiento local conserva tus lugares, sellos, elección de cookies y resultado de My Korea Lens en este navegador, sin sincronización automática con una cuenta u otro dispositivo. Al usar Companion se envía el contexto guardado descrito arriba; el consentimiento analítico permite enviar eventos de uso. Borrar el navegador no elimina los registros ya enviados al servidor.",
        "Direcciones de email: solo cuando usas un formulario configurado o completas una compra de Trip Edition. Se usan únicamente para responder, suscribirte o gestionar ese pedido.",
        "Pagos: los procesa íntegramente nuestro merchant of record (Creem). Nunca vemos ni guardamos números de tarjeta; solo recibimos la confirmación del pedido y el email necesario para entregar tu compra.",
      ],
    },
    {
      h: "Cookies y publicidad",
      ps: [
        "Las cookies de analítica se cargan tras tu consentimiento en Configuración de cookies. La publicidad utiliza un mensaje de consentimiento de Google separado cuando esté configurado; puedes revisar o retirar esa elección en Privacidad publicitaria, en el pie de página. Sin consentimiento publicitario confirmado, este sitio no solicita anuncios.",
        "Tras la aprobación de Google AdSense, Google y sus socios podrán usar cookies publicitarias en contenidos editoriales gratuitos aptos. No mostramos anuncios en la cabecera de inicio, My Korea Lens, Trip Edition, el pago, la entrega de compras ni la información esencial de seguridad. También puedes gestionar los anuncios personalizados en adssettings.google.com.",
      ],
    },
    {
      h: "Con quién compartimos",
      ps: [
        "No vendemos datos personales. Según la función utilizada, los proveedores incluyen Vercel (alojamiento), Creem (pagos), Resend (formularios y correo configurados), Discord (avisos configurados) y Google (analítica consentida y anuncios habilitados). Cuando Companion con IA está habilitado, Anthropic procesa los mensajes recientes y el contexto de la página y del Lens guardado para responder. Al abrir enlaces externos de mapas, reservas o afiliados se aplican las políticas del destino.",
      ],
    },
    {
      h: "Tus derechos",
      ps: [
        "Los visitantes de la UE/EEE (RGPD), Reino Unido y California (CCPA) pueden solicitar acceso, corrección o eliminación de los datos personales que tengamos (en la práctica: tu email y los mensajes de chat que identifiques). Los datos de almacenamiento local se borran al instante desde la configuración de tu propio navegador.",
        "Solicitudes: {email} — respondidas en 30 días.",
      ],
    },
    {
      h: "Retención y menores",
      ps: [
        "Los registros de chat y contacto pueden permanecer en los registros del servidor y en los servicios de avisos o correo configurados. Actualmente no hay un calendario fijo de eliminación automática; no prometemos borrarlos a los 12 meses. Para solicitar la eliminación de un mensaje que conservemos, escribe a {email} con la fecha aproximada y los datos necesarios para localizarlo. Los registros de proveedores y de compras se sujetan a los requisitos de conservación de esos proveedores.",
        "El sitio no está dirigido a menores de 13 años y no recopilamos sus datos a sabiendas.",
      ],
    },
  ],
  terms: [
    {
      h: "1. Qué es este sitio",
      ps: [
        "K-SPOT Travel es una guía de viajes editorial independiente y una herramienta de planificación. No somos agencia de viajes, operador turístico ni plataforma de reservas; las reservas hechas a través de enlaces de socios son contratos entre tú y esos socios.",
        "No estamos afiliados, avalados ni patrocinados por Netflix, The Walt Disney Company, Apple ni ninguna cadena o productora. Los títulos se citan solo con fines de identificación y comentario. No alojamos ni reproducimos metraje, fotogramas ni pósteres con copyright.",
      ],
    },
    {
      h: "2. Exactitud — máximo esfuerzo, sin garantía",
      ps: [
        "La información de viaje cambia. Las fuentes y fechas de revisión, cuando se muestran, describen una consulta en línea, no una visita de campo ni disponibilidad en directo. No garantizamos un calendario fijo de revisión. Confirma apertura, acceso, precios y reservas con el lugar antes de viajar; las rutas y los tiempos son orientativos, no una garantía. En la máxima medida permitida por la ley, no respondemos por pérdidas derivadas de información desactualizada o inexacta.",
      ],
    },
    {
      h: "3. Producto de pago: Trip Edition",
      ps: [
        "K-SPOT Trip Edition 01 — Old Seoul on Screen ($4.90, pago único) es un PDF digital vendido a través de Creem, nuestro merchant of record. Creem gestiona el pago, los impuestos aplicables y los recibos. El precio vigente se muestra antes de pagar.",
        "Reembolsos: se puede solicitar un reembolso dentro de los 14 días posteriores a la compra si el PDF no se ha descargado ni entregado. Contáctanos con el email del pedido.",
        "La edición es una herramienta de viaje editorial, no asesoría profesional. Antes del viaje, vuelve a comprobar cierres, restricciones y otros datos que puedan cambiar.",
      ],
    },
    {
      h: "4. Divulgación de afiliados",
      ps: [
        "Algunos enlaces salientes (incluidos Klook, Trazy, Olive Young Global, StyleKorean, YesStyle y socios de alojamiento) son de afiliados. Reservar a través de ellos puede generarnos una comisión sin coste adicional para ti. Las selecciones editoriales se eligen antes de la monetización e independientemente de ella.",
      ],
    },
    {
      h: "5. Tu contenido",
      ps: [
        "Al enviar fotos o reportes mediante el canal de contacto para las páginas de lugares, confirmas que el contenido es tuyo y nos concedes una licencia no exclusiva para publicarlo en este sitio con crédito a tu nombre. Puedes retirar el permiso en cualquier momento y lo eliminaremos.",
      ],
    },
    {
      h: "6. Uso aceptable y propiedad intelectual",
      ps: [
        "No hagas scraping masivo del sitio, no lo presentes como propio ni lo uses con fines ilícitos. Nuestro texto original, la curaduría de la base de datos y el diseño están protegidos; las citas breves con enlace siempre son bienvenidas.",
        "Las fotos conservan los derechos y condiciones de reutilización indicados en sus créditos, incluidos Creative Commons, dominio público y KOGL cuando corresponda. Esas condiciones, y no las de este sitio, rigen su reutilización.",
      ],
    },
    {
      h: "7. Cambios y contacto",
      ps: [
        "Podemos actualizar estos términos a medida que evolucione el servicio; los cambios relevantes llevarán fecha al inicio de esta página. Para preguntas, usa la página de contacto del sitio.",
      ],
    },
  ],
  prevailNote: "Esta traducción se ofrece como referencia; en caso de discrepancia, prevalece la versión original en inglés.",
};
