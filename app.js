// =========================================================
// 1) CATÁLOGO DE MUEBLES
// Para añadir un mueble: copia un bloque y cambia los datos.
//  - modelo: archivo 3D (.glb o .gltf) dentro de la carpeta "modelos"
//  - acabados: solo si el archivo 3D trae varios colores ("variantes").
//    La clave es el nombre de la variante dentro del archivo.
// Los textos van en 3 idiomas: es (español), en (inglés), de (alemán).
// =========================================================
const CATALOGO = [
  {
    id: "butaca-formentor",
    categoria: "sillones",
    nombre: "Butaca Formentor",
    precio: 1290,
    modelo: "modelos/mid_century_lounge_chair/mid_century_lounge_chair.gltf",
    texto: {
      es: "Butaca giratoria de inspiración mid-century, en piel envejecida y carcasa de madera curvada.",
      en: "Mid-century inspired swivel lounge chair in aged leather with a curved wooden shell.",
      de: "Drehbarer Loungesessel im Mid-Century-Stil aus gealtertem Leder mit gebogener Holzschale.",
    },
    acabados: {},
  },
  {
    id: "sillon-bellver",
    categoria: "sillones",
    nombre: "Sillón Bellver",
    precio: 790,
    modelo: "modelos/modern_arm_chair_01/modern_arm_chair_01.gltf",
    texto: {
      es: "Sillón de líneas rectas con estructura de madera maciza y cojines de piel.",
      en: "Clean-lined armchair with a solid wood frame and leather cushions.",
      de: "Geradliniger Sessel mit Massivholzgestell und Lederkissen.",
    },
    acabados: {},
  },
  {
    id: "puf-valldemossa",
    categoria: "sillones",
    nombre: "Puf Valldemossa",
    precio: 390,
    modelo: "modelos/Ottoman_01/Ottoman_01.gltf",
    texto: {
      es: "Puf capitoné en piel, perfecto como reposapiés o asiento auxiliar.",
      en: "Padded leather ottoman, perfect as a footrest or extra seat.",
      de: "Gepolsterter Lederhocker, ideal als Fußablage oder Beistellsitz.",
    },
    acabados: {},
  },
  {
    id: "aparador-tramuntana",
    categoria: "almacenaje",
    nombre: "Aparador Tramuntana",
    precio: 1150,
    modelo: "modelos/modern_wooden_cabinet/modern_wooden_cabinet.gltf",
    texto: {
      es: "Aparador bajo con frentes de listones de madera, ideal para el salón o como mueble de TV.",
      en: "Low sideboard with slatted wooden fronts, ideal for the living room or as a TV unit.",
      de: "Niedriges Sideboard mit Lamellenfronten aus Holz, ideal fürs Wohnzimmer oder als TV-Möbel.",
    },
    acabados: {},
  },
  {
    id: "mesa-portixol",
    categoria: "mesas",
    nombre: "Mesa de centro Portixol",
    precio: 490,
    modelo: "modelos/coffee_table_round_01/coffee_table_round_01.gltf",
    texto: {
      es: "Mesa de centro redonda con sobre de piedra y patas curvas de acero.",
      en: "Round coffee table with a stone top and curved steel legs.",
      de: "Runder Couchtisch mit Steinplatte und geschwungenen Stahlbeinen.",
    },
    acabados: {},
  },
  {
    id: "mesa-deia",
    categoria: "mesas",
    nombre: "Mesa de centro Deià",
    precio: 620,
    modelo: "modelos/modern_coffee_table_01/modern_coffee_table_01.gltf",
    texto: {
      es: "Mesa de centro con sobre efecto cemento e incrustaciones y marco de madera.",
      en: "Coffee table with a concrete-effect inlaid top and wooden frame.",
      de: "Couchtisch mit Platte in Betonoptik mit Intarsien und Holzrahmen.",
    },
    acabados: {},
  },
];

// =========================================================
// 2) TEXTOS DE LA PÁGINA EN 3 IDIOMAS
// =========================================================
const TEXTOS = {
  es: {
    iaCard: "Pruébalo en tu salón con IA", iaCardSub: "Sube una foto y te lo enseñamos colocado",
    iaTitulo: "Pruébalo en tu salón", iaTexto: "Sube una foto de tu salón y nuestra IA colocará este mueble con la luz y las sombras de tu casa.",
    iaSubir: "Haz o elige una foto", iaDonde: "¿Dónde lo pondrías? (opcional)", iaDondeEj: "Ej.: junto a la ventana, al lado del sofá",
    iaConsent: "En la foto no salen personas y acepto que se procese con IA (Google) solo para generar esta imagen.",
    iaGenerar: "Colocar el mueble", iaVersion: "Generar otra versión", iaTocar: "Toca la foto donde quieras el mueble (opcional).", iaAqui: "Aquí", iaCambiarFoto: "Cambiar foto", iaQuitarPunto: "Quitar punto", iaMover: "Mover a otro sitio", iaMoverTexto: "Toca o arrastra el punto donde quieras el mueble.", iaColocarAqui: "Colocar aquí", iaCancelar: "Cancelar", iaFaltaPunto: "Toca primero la foto para elegir el sitio.", iaNuevaLista: "¡Nueva versión lista!", iaVersionDe: "Versión {n} de {t}", iaDescargar: "Descargar", iaOtra: "Probar otra foto",
    iaAntes: "Ver antes", iaDespues: "Ver después",
    iaNota: "Imagen orientativa generada por IA. Para comprobar las medidas exactas usa «Ver en mi casa».",
    iaSimulada: "Modo prueba: la IA no está conectada, se muestra tu foto original.",
    iaFaltaFoto: "Primero elige una foto.", iaFaltaConsent: "Marca la casilla para continuar.", iaFalloRed: "No se ha podido conectar. Inténtalo de nuevo.",
    iaCargando: ["Analizando tu salón…", "Colocando el mueble…", "Ajustando la luz y las sombras…", "Comprobando la calidad…", "Últimos retoques…"],
    iaMejorando: ["Buscando otra colocación…", "Ajustando la luz y las sombras…", "Comprobando la calidad…", "Casi listo…"],
    showroom: "Showroom 3D", pedirCita: "Pedir cita", cargando: "Preparando el mueble…",
    pista: "Arrastra para girar · Rueda o pellizca para acercar",
    medidas: "Medidas", girar: "Girar", dia: "Día", calido: "Cálido", noche: "Noche",
    desde: "Desde", acabado: "Acabado", medidasTitulo: "Medidas", ancho: "Ancho", alto: "Alto", fondo: "Fondo",
    v1: "Transporte y montaje profesional", v2: "Asesoramiento de nuestros interioristas", v3: "Medidas, acabados y tejidos a medida",
    verEnCasa: "Ver en mi casa", presupuesto: "Pedir presupuesto",
    coleccion: "Nuestra colección en 3D", todo: "Todo",
    sofas: "Sofás", sillones: "Sillones y pufs", mesas: "Mesas", almacenaje: "Aparadores", sillas: "Sillas",
    unAcabado: "Disponible en más acabados y tejidos en nuestro showroom.",
    pieLema: "Muebles con alma mediterránea.", visitanos: "Showroom 3D", horario: "Proyecto",
    pieTexto: "Gira cada mueble, compara acabados y míralo en tu casa antes de comprar.",
    horarioTexto: "Casa Nogal es una tienda inventada para enseñar cómo funciona un showroom 3D.",
    aviso: "Demostración: los modelos 3D y los precios son de ejemplo. Modelos de Poly Haven (CC0).",
    arTitulo: "Míralo en tu salón",
    arTexto: "Escanea el código con la cámara del móvil, pulsa «Ver en mi casa» y apunta al suelo: el mueble aparecerá a tamaño real.",
    qrLocal: "Vista previa: cuando la demo esté publicada en internet, este código abrirá el mueble en cualquier móvil.",
    tituloPresupuesto: "Pide tu presupuesto", tituloCita: "Reserva tu visita",
    fNombre: "Nombre", fTelefono: "Teléfono", fInteres: "Me interesa", fMensaje: "Mensaje (opcional)",
    oPresupuesto: "Presupuesto de este mueble", oVisita: "Visitar el showroom", oInteriorismo: "Proyecto de interiorismo",
    fError: "Rellena nombre, teléfono y un email válido.", fErrorEnvio: "No se ha podido enviar. Inténtalo de nuevo o llámanos.", enviar: "Enviar solicitud",
    gracias: "¡Gracias!", cerrar: "Cerrar",
    exito: (n) => `${n}, hemos recibido tu solicitud. Un asesor de Casa Nogal te contactará en menos de 24 horas.`,
    notaDemo: "Demo: en la versión final esta solicitud llega directamente al email de la tienda.",
    acabadoDe: "Acabado",
  },
  en: {
    iaCard: "Try it in your room with AI", iaCardSub: "Upload a photo and we'll show it in place",
    iaTitulo: "Try it in your room", iaTexto: "Upload a photo of your room and our AI will place this piece with your home's light and shadows.",
    iaSubir: "Take or choose a photo", iaDonde: "Where would you put it? (optional)", iaDondeEj: "E.g. next to the window, beside the sofa",
    iaConsent: "There are no people in the photo and I agree to it being processed by AI (Google) only to create this image.",
    iaGenerar: "Place the piece", iaVersion: "Generate another version", iaTocar: "Tap the photo where you want the piece (optional).", iaAqui: "Here", iaCambiarFoto: "Change photo", iaQuitarPunto: "Remove spot", iaMover: "Move it elsewhere", iaMoverTexto: "Tap or drag the spot where you want the piece.", iaColocarAqui: "Place it here", iaCancelar: "Cancel", iaFaltaPunto: "First tap the photo to choose the spot.", iaNuevaLista: "New version ready!", iaVersionDe: "Version {n} of {t}", iaDescargar: "Download", iaOtra: "Try another photo",
    iaAntes: "Show before", iaDespues: "Show after",
    iaNota: "Illustrative AI-generated image. To check exact dimensions, use “View in my home”.",
    iaSimulada: "Test mode: the AI is not connected, your original photo is shown.",
    iaFaltaFoto: "Choose a photo first.", iaFaltaConsent: "Tick the box to continue.", iaFalloRed: "Could not connect. Please try again.",
    iaCargando: ["Analysing your room…", "Placing the piece…", "Matching light and shadows…", "Checking the quality…", "Final touches…"],
    iaMejorando: ["Trying another placement…", "Matching light and shadows…", "Checking the quality…", "Almost ready…"],
    showroom: "3D Showroom", pedirCita: "Book a visit", cargando: "Preparing your piece…",
    pista: "Drag to rotate · Scroll or pinch to zoom",
    medidas: "Dimensions", girar: "Rotate", dia: "Day", calido: "Warm", noche: "Night",
    desde: "From", acabado: "Finish", medidasTitulo: "Dimensions", ancho: "Width", alto: "Height", fondo: "Depth",
    v1: "Professional delivery and assembly", v2: "Advice from our interior designers", v3: "Custom sizes, finishes and fabrics",
    verEnCasa: "View in my home", presupuesto: "Request a quote",
    coleccion: "Our collection in 3D", todo: "All",
    sofas: "Sofas", sillones: "Armchairs & ottomans", mesas: "Tables", almacenaje: "Sideboards", sillas: "Chairs",
    unAcabado: "More finishes and fabrics available in our showroom.",
    pieLema: "Furniture with a Mediterranean soul.", visitanos: "3D Showroom", horario: "About",
    pieTexto: "Rotate every piece, compare finishes and see it in your home before you buy.",
    horarioTexto: "Casa Nogal is a fictional store created to show how a 3D showroom works.",
    aviso: "Demo: 3D models and prices are examples. Models by Poly Haven (CC0).",
    arTitulo: "See it in your living room",
    arTexto: "Scan the code with your phone camera, tap “View in my home” and point at the floor: the piece will appear at real size.",
    qrLocal: "Preview: once the demo is online, this code will open the piece on any phone.",
    tituloPresupuesto: "Request your quote", tituloCita: "Book your visit",
    fNombre: "Name", fTelefono: "Phone", fInteres: "I'm interested in", fMensaje: "Message (optional)",
    oPresupuesto: "A quote for this piece", oVisita: "Visiting the showroom", oInteriorismo: "An interior design project",
    fError: "Please fill in your name, phone and a valid email.", fErrorEnvio: "Could not send. Please try again or call us.", enviar: "Send request",
    gracias: "Thank you!", cerrar: "Close",
    exito: (n) => `${n}, we have received your request. A Casa Nogal advisor will contact you within 24 hours.`,
    notaDemo: "Demo: in the final version this request goes straight to the store's inbox.",
    acabadoDe: "Finish",
  },
  de: {
    iaCard: "Mit KI in Ihrem Wohnzimmer testen", iaCardSub: "Foto hochladen – wir zeigen es Ihnen platziert",
    iaTitulo: "In Ihrem Wohnzimmer testen", iaTexto: "Laden Sie ein Foto Ihres Wohnzimmers hoch und unsere KI platziert dieses Möbel mit dem Licht und den Schatten Ihres Zuhauses.",
    iaSubir: "Foto aufnehmen oder auswählen", iaDonde: "Wo würden Sie es hinstellen? (optional)", iaDondeEj: "Z. B. neben dem Fenster, neben dem Sofa",
    iaConsent: "Auf dem Foto sind keine Personen zu sehen und ich bin einverstanden, dass es nur für dieses Bild per KI (Google) verarbeitet wird.",
    iaGenerar: "Möbel platzieren", iaVersion: "Weitere Version erstellen", iaTocar: "Tippen Sie auf das Foto, wo das Möbel stehen soll (optional).", iaAqui: "Hier", iaCambiarFoto: "Foto ändern", iaQuitarPunto: "Punkt entfernen", iaMover: "An anderen Platz stellen", iaMoverTexto: "Tippen oder ziehen Sie den Punkt an die gewünschte Stelle.", iaColocarAqui: "Hier platzieren", iaCancelar: "Abbrechen", iaFaltaPunto: "Tippen Sie zuerst auf das Foto, um den Platz zu wählen.", iaNuevaLista: "Neue Version fertig!", iaVersionDe: "Version {n} von {t}", iaDescargar: "Herunterladen", iaOtra: "Anderes Foto",
    iaAntes: "Vorher zeigen", iaDespues: "Nachher zeigen",
    iaNota: "KI-generiertes Beispielbild. Für die genauen Maße nutzen Sie „Bei mir zu Hause ansehen“.",
    iaSimulada: "Testmodus: Die KI ist nicht verbunden, es wird Ihr Originalfoto gezeigt.",
    iaFaltaFoto: "Bitte zuerst ein Foto auswählen.", iaFaltaConsent: "Bitte das Kästchen ankreuzen.", iaFalloRed: "Keine Verbindung. Bitte erneut versuchen.",
    iaCargando: ["Ihr Wohnzimmer wird analysiert…", "Das Möbel wird platziert…", "Licht und Schatten werden angepasst…", "Qualität wird geprüft…", "Letzte Feinheiten…"],
    iaMejorando: ["Andere Platzierung wird gesucht…", "Licht und Schatten werden angepasst…", "Qualität wird geprüft…", "Fast fertig…"],
    showroom: "3D-Showroom", pedirCita: "Termin buchen", cargando: "Möbelstück wird geladen…",
    pista: "Ziehen zum Drehen · Scrollen oder Zoomen mit zwei Fingern",
    medidas: "Maße", girar: "Drehen", dia: "Tag", calido: "Warm", noche: "Nacht",
    desde: "Ab", acabado: "Ausführung", medidasTitulo: "Maße", ancho: "Breite", alto: "Höhe", fondo: "Tiefe",
    v1: "Professionelle Lieferung und Montage", v2: "Beratung durch unsere Innenarchitekten", v3: "Maße, Ausführungen und Stoffe nach Wunsch",
    verEnCasa: "Bei mir zu Hause ansehen", presupuesto: "Angebot anfordern",
    coleccion: "Unsere Kollektion in 3D", todo: "Alle",
    sofas: "Sofas", sillones: "Sessel & Hocker", mesas: "Tische", almacenaje: "Sideboards", sillas: "Stühle",
    unAcabado: "Weitere Ausführungen und Stoffe in unserem Showroom.",
    pieLema: "Möbel mit mediterraner Seele.", visitanos: "3D-Showroom", horario: "Projekt",
    pieTexto: "Drehen Sie jedes Möbelstück, vergleichen Sie Ausführungen und sehen Sie es vor dem Kauf bei sich zu Hause.",
    horarioTexto: "Casa Nogal ist ein fiktives Geschäft, das zeigt, wie ein 3D-Showroom funktioniert.",
    aviso: "Demo: 3D-Modelle und Preise sind Beispiele. Modelle von Poly Haven (CC0).",
    arTitulo: "In Ihrem Wohnzimmer ansehen",
    arTexto: "Scannen Sie den Code mit der Handykamera, tippen Sie auf „Bei mir zu Hause ansehen“ und richten Sie die Kamera auf den Boden: Das Möbel erscheint in Originalgröße.",
    qrLocal: "Vorschau: Sobald die Demo online ist, öffnet dieser Code das Möbelstück auf jedem Handy.",
    tituloPresupuesto: "Angebot anfordern", tituloCita: "Besuch vereinbaren",
    fNombre: "Name", fTelefono: "Telefon", fInteres: "Ich interessiere mich für", fMensaje: "Nachricht (optional)",
    oPresupuesto: "Ein Angebot für dieses Möbel", oVisita: "Einen Showroom-Besuch", oInteriorismo: "Ein Einrichtungsprojekt",
    fError: "Bitte Name, Telefon und eine gültige E-Mail angeben.", fErrorEnvio: "Senden fehlgeschlagen. Bitte erneut versuchen oder anrufen.", enviar: "Anfrage senden",
    gracias: "Vielen Dank!", cerrar: "Schließen",
    exito: (n) => `${n}, wir haben Ihre Anfrage erhalten. Ein Casa-Nogal-Berater meldet sich innerhalb von 24 Stunden.`,
    notaDemo: "Demo: In der finalen Version geht diese Anfrage direkt an die E-Mail des Geschäfts.",
    acabadoDe: "Ausführung",
  },
};

// Ambientes de luz: fondo del "salón", iluminación y exposición
const AMBIENTES = {
  dia: { luz: "luz/estudio.hdr", exposicion: 1.0 },
  calido: { luz: "luz/calido.hdr", exposicion: 1.05 },
  noche: { luz: "luz/calido.hdr", exposicion: 0.8 },
};
const CAMARA = "-28deg 76deg 105%";
const TIENDA = "Casa Nogal";

// =========================================================
// 3) FUNCIONAMIENTO
// =========================================================
const $ = (sel) => document.querySelector(sel);
const visor = $("#visor");
const escenario = $("#escenario");
const reducirMovimiento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

let idioma = elegirIdiomaInicial();
let actual = null;
let filtro = "todo";
let acabadoActual = null;

function elegirIdiomaInicial() {
  const enUrl = new URLSearchParams(location.search).get("lang");
  const guardado = localStorage.getItem("idioma");
  const navegador = (navigator.language || "es").slice(0, 2);
  return [enUrl, guardado, navegador].find((i) => i in TEXTOS) || "es";
}
const t = (clave) => TEXTOS[idioma][clave] ?? TEXTOS.es[clave] ?? clave;
const precio = (n) => new Intl.NumberFormat({ es: "es-ES", en: "en-GB", de: "de-DE" }[idioma], { style: "currency", currency: "EUR", maximumFractionDigits: 0, useGrouping: "always" }).format(n);

// ---------- Idioma ----------
function aplicarIdioma() {
  document.documentElement.lang = idioma;
  document.querySelectorAll("[data-t]").forEach((el) => {
    const valor = t(el.dataset.t);
    if (typeof valor === "string") el.innerHTML = valor;
  });
  document.querySelectorAll("[data-t-placeholder]").forEach((el) => (el.placeholder = t(el.dataset.tPlaceholder)));
  document.querySelectorAll("[data-idioma]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.idioma === idioma)));
  pintarFiltros();
  pintarCatalogo();
  if (actual) pintarFicha();
}
document.querySelectorAll("[data-idioma]").forEach((b) =>
  b.addEventListener("click", () => {
    idioma = b.dataset.idioma;
    localStorage.setItem("idioma", idioma);
    aplicarIdioma();
  })
);

// ---------- Catálogo ----------
function pintarFiltros() {
  const categorias = ["todo", ...new Set(CATALOGO.map((m) => m.categoria))];
  const caja = $("#filtros");
  caja.innerHTML = "";
  for (const c of categorias) {
    const b = document.createElement("button");
    b.textContent = t(c);
    b.setAttribute("aria-pressed", String(c === filtro));
    b.addEventListener("click", () => { filtro = c; pintarFiltros(); pintarCatalogo(); });
    caja.appendChild(b);
  }
}

function pintarCatalogo() {
  const lista = $("#tarjetas");
  lista.innerHTML = "";
  for (const m of CATALOGO.filter((m) => filtro === "todo" || m.categoria === filtro)) {
    const li = document.createElement("li");
    li.innerHTML = `
      <button class="tarjeta" aria-current="${m === actual}">
        <div class="tarjeta-foto"><img src="img/miniaturas/${m.id}.jpg" alt="" loading="lazy" onerror="this.remove()"></div>
        <div class="tarjeta-texto"><small>${t(m.categoria)}</small><strong>${m.nombre}</strong><span>${t("desde")} ${precio(m.precio)}</span></div>
      </button>`;
    li.querySelector("button").addEventListener("click", () => {
      mostrarMueble(m);
      if (window.innerWidth <= 760) escenario.scrollIntoView({ behavior: reducirMovimiento ? "auto" : "smooth" });
    });
    lista.appendChild(li);
  }
}

// ---------- Ficha ----------
function pintarFicha() {
  $("#categoria").textContent = t(actual.categoria);
  $("#nombre").textContent = actual.nombre;
  $("#descripcion").textContent = actual.texto[idioma];
  $("#precio").textContent = precio(actual.precio);
  pintarAcabados();
}

function mostrarMueble(m) {
  if (m === actual) return;
  actual = m;
  acabadoActual = null;
  $("#cargando").classList.remove("listo");
  visor.alt = m.nombre;
  visor.variantName = null;
  visor.src = m.modelo;
  pintarFicha();
  pintarCatalogo();
  const url = new URL(location.href);
  url.searchParams.set("mueble", m.id);
  history.replaceState(null, "", url);
}

visor.addEventListener("progress", (e) => {
  $("#cargando-progreso").style.width = `${Math.round(e.detail.totalProgress * 100)}%`;
});

visor.addEventListener("load", () => {
  $("#cargando").classList.add("listo");
  visor.cameraOrbit = CAMARA;
  visor.cameraTarget = "auto auto auto";
  visor.jumpCameraToGoal();
  pintarAcabados();
  colocarMedidas();
});

function pintarAcabados() {
  const caja = $("#acabados");
  caja.innerHTML = "";
  const variantes = visor.loaded ? visor.availableVariants || [] : [];
  const conocidas = variantes.filter((v) => actual.acabados[v]);

  if (conocidas.length === 0) {
    $("#acabado-elegido").textContent = "";
    caja.innerHTML = `<p class="sin-acabados">${t("unAcabado")}</p>`;
    return;
  }
  if (!conocidas.includes(acabadoActual)) acabadoActual = conocidas[0];
  visor.variantName = acabadoActual;
  $("#acabado-elegido").textContent = actual.acabados[acabadoActual][idioma];
  caja.setAttribute("aria-label", t("acabado"));

  for (const v of conocidas) {
    const info = actual.acabados[v];
    const b = document.createElement("button");
    b.className = "acabado";
    b.setAttribute("role", "radio");
    b.setAttribute("aria-checked", String(v === acabadoActual));
    b.setAttribute("aria-label", info[idioma]);
    b.title = info[idioma];
    b.innerHTML = `<span style="background:${info.color}"></span>`;
    b.addEventListener("click", () => { acabadoActual = v; pintarAcabados(); });
    caja.appendChild(b);
  }
}

// ---------- Medidas: cotas y líneas sobre el mueble ----------
const cm = (metros) => `${Math.round(metros * 100)} cm`;

function colocarMedidas() {
  const tam = visor.getDimensions();
  const c = visor.getBoundingBoxCenter();
  const x0 = c.x - tam.x / 2, x1 = c.x + tam.x / 2;
  const y0 = c.y - tam.y / 2, y1 = c.y + tam.y / 2;
  const z0 = c.z - tam.z / 2, z1 = c.z + tam.z / 2;
  const sep = 0.06; // separación de las etiquetas respecto al mueble (6 cm)

  const poner = (nombre, x, y, z) => visor.updateHotspot({ name: nombre, position: `${x} ${y} ${z}` });
  poner("hotspot-a", x0, y1, z1);
  poner("hotspot-b", x1, y1, z1);
  poner("hotspot-c", x1, y0, z1);
  poner("hotspot-d", x1, y0, z0);
  poner("hotspot-ancho", c.x, y1 + sep, z1);
  poner("hotspot-alto", x1 + sep, c.y, z1);
  poner("hotspot-fondo", x1 + sep, y0, c.z);

  const [ancho, alto, fondo] = document.querySelectorAll("#dimensiones dd");
  ancho.textContent = cm(tam.x);
  alto.textContent = cm(tam.y);
  fondo.textContent = cm(tam.z);
  visor.querySelector('[slot="hotspot-ancho"]').textContent = cm(tam.x);
  visor.querySelector('[slot="hotspot-alto"]').textContent = cm(tam.y);
  visor.querySelector('[slot="hotspot-fondo"]').textContent = cm(tam.z);
  requestAnimationFrame(dibujarLineas);
}

function dibujarLineas() {
  const lineas = visor.querySelectorAll(".lineas line");
  const tramos = [["hotspot-a", "hotspot-b"], ["hotspot-b", "hotspot-c"], ["hotspot-c", "hotspot-d"]];
  tramos.forEach(([p1, p2], i) => {
    const a = visor.queryHotspot(p1), b = visor.queryHotspot(p2);
    if (!a || !b) return;
    lineas[i].setAttribute("x1", a.canvasPosition.x);
    lineas[i].setAttribute("y1", a.canvasPosition.y);
    lineas[i].setAttribute("x2", b.canvasPosition.x);
    lineas[i].setAttribute("y2", b.canvasPosition.y);
  });
}
visor.addEventListener("camera-change", (e) => {
  if (visor.classList.contains("con-medidas")) dibujarLineas();
  if (e.detail.source === "user-interaction") $("#pista").classList.add("oculta");
});

const btnMedidas = $("#btn-medidas");
btnMedidas.addEventListener("click", () => {
  const activo = btnMedidas.getAttribute("aria-pressed") !== "true";
  btnMedidas.setAttribute("aria-pressed", String(activo));
  visor.classList.toggle("con-medidas", activo);
  if (activo) {
    ponerGiro(false);
    dibujarLineas();
  }
});

// ---------- Giro automático ----------
const btnGirar = $("#btn-girar");
function ponerGiro(activo) {
  visor.autoRotate = activo;
  btnGirar.setAttribute("aria-pressed", String(activo));
}
btnGirar.addEventListener("click", () => ponerGiro(btnGirar.getAttribute("aria-pressed") !== "true"));
ponerGiro(!reducirMovimiento);

// ---------- Ambientes de luz ----------
document.querySelectorAll(".ambiente").forEach((b) =>
  b.addEventListener("click", () => {
    const a = b.dataset.ambiente;
    escenario.dataset.ambiente = a;
    visor.environmentImage = AMBIENTES[a].luz;
    visor.exposure = AMBIENTES[a].exposicion;
    document.querySelectorAll(".ambiente").forEach((x) => x.setAttribute("aria-checked", String(x === b)));
  })
);

// ---------- Pantalla completa ----------
$("#btn-pantalla").addEventListener("click", () => {
  if (document.fullscreenElement) document.exitFullscreen();
  else escenario.requestFullscreen?.();
});

// ---------- Ver en mi casa (realidad aumentada) ----------
function verEnCasa() {
  if (visor.canActivateAR) {
    visor.activateAR();
    return;
  }
  // En el ordenador: enseñamos un QR para abrir este mismo mueble en el móvil
  const url = new URL(location.href);
  url.searchParams.set("mueble", actual.id);
  url.searchParams.set("lang", idioma);
  const qr = qrcode(0, "M");
  qr.addData(url.href);
  qr.make();
  $("#qr").innerHTML = qr.createSvgTag({ cellSize: 5, margin: 0, scalable: true });
  const local = ["localhost", "127.0.0.1"].includes(location.hostname) || location.protocol === "file:";
  $("#qr-nota").textContent = local ? t("qrLocal") : "";
  $("#ventana-ar").showModal();
}
$("#btn-ar").addEventListener("click", verEnCasa);
$("#btn-ar-movil").addEventListener("click", verEnCasa);

// ---------- Formulario de presupuesto / cita ----------
const ventanaForm = $("#ventana-form");
const formulario = $("#formulario");

document.querySelectorAll("[data-abrir]").forEach((b) =>
  b.addEventListener("click", () => {
    const esCita = b.dataset.abrir === "cita";
    $("#form-titulo").textContent = t(esCita ? "tituloCita" : "tituloPresupuesto");
    const acabado = acabadoActual ? ` · ${actual.acabados[acabadoActual][idioma]}` : "";
    $("#form-producto").textContent = esCita ? "" : `${actual.nombre}${acabado} · ${t("desde")} ${precio(actual.precio)}`;
    $("#form-interes").value = esCita ? "visita" : "presupuesto";
    $("#form-error").hidden = true;
    $("#form-error").textContent = t("fError");
    formulario.hidden = false;
    $("#exito").hidden = true;
    ventanaForm.showModal();
  })
);

formulario.addEventListener("submit", async (e) => {
  e.preventDefault();
  const datos = new FormData(formulario);
  const emailValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(datos.get("email"));
  if (!datos.get("nombre").trim() || !datos.get("telefono").trim() || !emailValido) {
    $("#form-error").hidden = false;
    return;
  }
  // Enviamos la solicitud a nuestro servidor, que la pasa al flujo de n8n
  // (email a la tienda con un borrador de respuesta hecho por Claude + confirmación al cliente).
  const boton = formulario.querySelector('button[type="submit"]');
  boton.disabled = true;
  let enviada = false;
  try {
    const r = await fetch("api/presupuesto", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        tienda: TIENDA, idioma,
        nombre: datos.get("nombre").trim(), telefono: datos.get("telefono").trim(), email: datos.get("email").trim(),
        interes: datos.get("interes"), mensaje: datos.get("mensaje").trim(),
        mueble: actual.nombre, acabado: acabadoActual ? actual.acabados[acabadoActual].es : "", precio: precio(actual.precio),
      }),
    });
    if (r.status === 404) enviada = null; // web pública sin servidor: modo demostración
    else if (!r.ok) throw new Error();
    else enviada = true;
  } catch {
    $("#form-error").textContent = t("fErrorEnvio");
    $("#form-error").hidden = false;
    boton.disabled = false;
    return;
  }
  boton.disabled = false;
  $("#exito").querySelector('[data-t="notaDemo"]').hidden = enviada === true;
  const nombre = datos.get("nombre").trim().split(" ")[0];
  $("#exito-texto").textContent = TEXTOS[idioma].exito(nombre);
  formulario.hidden = true;
  $("#exito").hidden = false;
  formulario.reset();
});

document.querySelectorAll("dialog").forEach((d) => {
  d.addEventListener("click", (e) => {
    // Se cierra al pulsar la X, "Cerrar" o fuera de la ventana
    const r = d.getBoundingClientRect();
    const fuera = e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    if ((e.target === d && fuera) || e.target.closest("[data-cerrar]")) d.close();
  });
});

// ---------- Pruébalo en tu salón con IA ----------
// La web prepara la foto y la envía a nuestro servidor (server.js),
// que es quien habla con la IA de Google guardando la llave en secreto.
const ia = { foto: null, ancho: 0, alto: 0, resultado: null, viendoAntes: false, temporizador: null, versiones: [], indice: 0, punto: null };

// ---------- Elegir el sitio tocando o arrastrando sobre la foto ----------
function crearLienzo(caja, alCambiar) {
  const img = caja.querySelector("img"), marca = caja.querySelector(".ia-punto");
  let punto = null, arrastrando = false;
  const pintar = () => {
    marca.hidden = !punto;
    if (punto) { marca.style.left = punto.x * 100 + "%"; marca.style.top = punto.y * 100 + "%"; }
    alCambiar?.(punto);
  };
  const desdeDedo = (e) => {
    const r = img.getBoundingClientRect();
    punto = { x: Math.min(1, Math.max(0, (e.clientX - r.left) / r.width)), y: Math.min(1, Math.max(0, (e.clientY - r.top) / r.height)) };
    pintar();
  };
  caja.addEventListener("pointerdown", (e) => { e.preventDefault(); arrastrando = true; caja.setPointerCapture(e.pointerId); desdeDedo(e); });
  caja.addEventListener("pointermove", (e) => { if (arrastrando) desdeDedo(e); });
  for (const fin of ["pointerup", "pointercancel"]) caja.addEventListener(fin, () => { arrastrando = false; });
  return {
    get punto() { return punto; },
    poner(src, p = null) { img.src = src; punto = p; pintar(); },
    quitar() { punto = null; pintar(); },
  };
}

// Copia de la foto con un círculo rojo en el sitio elegido (solo para guiar a la IA)
function crearGuia(fotoDatos, p) {
  return new Promise((ok, mal) => {
    const img = new Image();
    img.onload = () => {
      const lienzo = document.createElement("canvas");
      lienzo.width = img.width; lienzo.height = img.height;
      const c = lienzo.getContext("2d");
      c.drawImage(img, 0, 0);
      const r = Math.max(img.width, img.height) * 0.035;
      c.beginPath(); c.arc(p.x * img.width, p.y * img.height, r, 0, Math.PI * 2);
      c.fillStyle = "rgba(255, 0, 0, 0.35)"; c.fill();
      c.lineWidth = r * 0.3; c.strokeStyle = "#ff0000"; c.stroke();
      ok(lienzo.toDataURL("image/jpeg", 0.85));
    };
    img.onerror = mal;
    img.src = fotoDatos;
  });
}

const lienzoSubir = crearLienzo($("#ia-lienzo-subir"), (p) => { $("#ia-quitar-punto").hidden = !p; });
const lienzoMover = crearLienzo($("#ia-lienzo-mover"), (p) => { if (p) $("#ia-error-mover").hidden = true; });
const ventanaIA = $("#ventana-ia");

function pasoIA(nombre) {
  for (const p of ["subir", "cargando", "resultado", "mover"]) $("#ia-paso-" + p).hidden = p !== nombre;
}
function errorIA(texto) {
  $("#ia-error").textContent = texto;
  $("#ia-error").hidden = !texto;
}

// Reduce la foto (máx. 2048 px) y la convierte a JPEG: pesa menos y se borran
// los datos ocultos de la foto, como la ubicación GPS.
function prepararFoto(archivo) {
  return new Promise((ok, mal) => {
    const img = new Image();
    img.onload = () => {
      const escala = Math.min(1, 2048 / Math.max(img.width, img.height));
      const lienzo = document.createElement("canvas");
      lienzo.width = Math.round(img.width * escala);
      lienzo.height = Math.round(img.height * escala);
      lienzo.getContext("2d").drawImage(img, 0, 0, lienzo.width, lienzo.height);
      URL.revokeObjectURL(img.src);
      ok({ datos: lienzo.toDataURL("image/jpeg", 0.88), ancho: lienzo.width, alto: lienzo.height });
    };
    img.onerror = mal;
    img.src = URL.createObjectURL(archivo);
  });
}

$("#ia-archivo").addEventListener("change", async (e) => {
  const archivo = e.target.files[0];
  if (!archivo) return;
  try {
    const f = await prepararFoto(archivo);
    Object.assign(ia, { foto: f.datos, ancho: f.ancho, alto: f.alto });
    $("#zona-foto").hidden = true;
    $("#ia-elegir").hidden = false;
    lienzoSubir.poner(f.datos);
    errorIA("");
  } catch {
    errorIA(t("iaFaltaFoto"));
  }
});

function mensajesCarga(lista) {
  let i = 0;
  $("#ia-mensaje").textContent = lista[0];
  clearInterval(ia.temporizador);
  ia.temporizador = setInterval(() => { i = (i + 1) % lista.length; $("#ia-mensaje").textContent = lista[i]; }, 3500);
}

// Muestra la versión número i (empezando en 0) y actualiza las flechas
function verVersion(i) {
  ia.indice = i;
  ia.resultado = ia.versiones[i];
  ia.viendoAntes = false;
  $("#ia-imagen").src = ia.resultado;
  $("#ia-antes").textContent = t("iaAntes");
  $("#ia-descargar").href = ia.resultado;
  $("#ia-descargar").download = `${actual.id}-en-mi-salon-${i + 1}.jpg`;
  const total = ia.versiones.length;
  $("#ia-versiones").hidden = total < 2;
  $("#ia-contador").textContent = t("iaVersionDe").replace("{n}", i + 1).replace("{t}", total);
  $("#ia-anterior").disabled = i === 0;
  $("#ia-siguiente").disabled = i === total - 1;
}

// Mensaje verde que aparece unos segundos encima de la imagen
function avisoIA(texto, esError = false) {
  const aviso = $("#ia-aviso");
  aviso.textContent = texto;
  aviso.classList.toggle("error", esError);
  aviso.hidden = false;
  clearTimeout(ia.temporizadorAviso);
  ia.temporizadorAviso = setTimeout(() => { aviso.hidden = true; }, 3000);
}

async function pedirIA(ruta, cuerpo, mensajes) {
  pasoIA("cargando");
  mensajesCarga(mensajes);
  try {
    const r = await fetch(ruta, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(cuerpo) });
    const datos = await r.json().catch(() => ({}));
    if (!r.ok || !datos.imagen) throw new Error(datos.error || t("iaFalloRed"));
    ia.versiones.push("data:image/jpeg;base64," + datos.imagen);
    $("#ia-simulada").hidden = !datos.simulada;
    pasoIA("resultado");
    verVersion(ia.versiones.length - 1);
    if (ia.versiones.length > 1) avisoIA(t("iaNuevaLista"));
  } catch (e) {
    const mensaje = e.message === "Failed to fetch" ? t("iaFalloRed") : e.message;
    if (ia.versiones.length) { pasoIA("resultado"); avisoIA(mensaje, true); }
    else { pasoIA("subir"); errorIA(mensaje); }
  } finally {
    clearInterval(ia.temporizador);
  }
}

$("#ia-acepto").addEventListener("change", () => errorIA(""));

$("#ia-generar").addEventListener("click", () => {
  if (!ia.foto) return errorIA(t("iaFaltaFoto"));
  if (!$("#ia-acepto").checked) return errorIA(t("iaFaltaConsent"));
  errorIA("");
  ia.versiones = [];
  ia.punto = lienzoSubir.punto;
  colocarMueble(TEXTOS[idioma].iaCargando);
});

async function colocarMueble(mensajes) {
  const d = visor.getDimensions();
  const sitio = ia.punto ? { punto: ia.punto, guia: await crearGuia(ia.foto, ia.punto) } : {};
  pedirIA("api/ia/colocar", {
    ...sitio,
    foto: ia.foto, ancho: ia.ancho, alto: ia.alto,
    mueble: actual.id, nombre: actual.nombre, descripcion: actual.texto.en,
    medidas: [d.x, d.y, d.z].map((m) => Math.round(m * 100)),
    indicaciones: $("#ia-donde").value.trim(),
  }, mensajes);
}

$("#ia-version").addEventListener("click", () => colocarMueble(TEXTOS[idioma].iaMejorando));

// Mover: se ve la imagen actual, se elige otro sitio y se vuelve a generar desde la foto original
$("#ia-mover").addEventListener("click", () => {
  lienzoMover.poner(ia.resultado);
  $("#ia-error-mover").hidden = true;
  pasoIA("mover");
});
$("#ia-colocar-aqui").addEventListener("click", () => {
  if (!lienzoMover.punto) { $("#ia-error-mover").textContent = t("iaFaltaPunto"); $("#ia-error-mover").hidden = false; return; }
  ia.punto = lienzoMover.punto;
  colocarMueble(TEXTOS[idioma].iaCargando);
});
$("#ia-cancelar-mover").addEventListener("click", () => pasoIA("resultado"));
$("#ia-cambiar").addEventListener("click", () => $("#ia-archivo").click());
$("#ia-quitar-punto").addEventListener("click", () => lienzoSubir.quitar());
$("#ia-anterior").addEventListener("click", () => verVersion(Math.max(0, ia.indice - 1)));
$("#ia-siguiente").addEventListener("click", () => verVersion(Math.min(ia.versiones.length - 1, ia.indice + 1)));

$("#ia-antes").addEventListener("click", () => {
  ia.viendoAntes = !ia.viendoAntes;
  $("#ia-imagen").src = ia.viendoAntes ? ia.foto : ia.resultado;
  $("#ia-antes").textContent = t(ia.viendoAntes ? "iaDespues" : "iaAntes");
});

$("#ia-otra").addEventListener("click", () => {
  Object.assign(ia, { foto: null, resultado: null, versiones: [], punto: null });
  $("#ia-archivo").value = "";
  $("#zona-foto").hidden = false;
  $("#ia-elegir").hidden = true;
  pasoIA("subir");
});

$("#btn-ia").addEventListener("click", () => {
  $("#ia-producto").textContent = actual.nombre;
  errorIA("");
  pasoIA(ia.resultado ? "resultado" : "subir");
  ventanaIA.showModal();
});

// Solo enseñamos el botón si el servidor tiene la IA conectada
fetch("api/ia/estado")
  .then((r) => (r.ok ? r.json() : null))
  .then((estado) => { if (estado?.activa) $("#btn-ia").hidden = false; })
  .catch(() => {});

// Si se cambia de mueble, el resultado anterior ya no vale
visor.addEventListener("load", () => { ia.resultado = null; ia.versiones = []; });

// ---------- Arranque ----------
const pedido = new URLSearchParams(location.search).get("mueble");
aplicarIdioma();
mostrarMueble(CATALOGO.find((m) => m.id === pedido) || CATALOGO[0]);
