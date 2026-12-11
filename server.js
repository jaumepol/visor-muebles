// =========================================================
// Servidor de la demo: muestra la web y conecta con la IA de imágenes.
// Arráncalo con:  node server.js   (o doble clic en abrir-demo.bat)
//
// La "llave" de la IA va en un archivo llamado .env (en esta misma carpeta),
// que NUNCA se sube a GitHub. Copia .env.ejemplo, renómbralo a .env y rellénalo.
// =========================================================
const http = require("http");
const fs = require("fs");
const path = require("path");
const Anthropic = require("@anthropic-ai/sdk").default;

// ---------- Configuración (archivo .env) ----------
function leerEnv() {
  const archivo = path.join(__dirname, ".env");
  if (!fs.existsSync(archivo)) return {};
  const datos = {};
  for (const linea of fs.readFileSync(archivo, "utf8").split(/\r?\n/)) {
    const m = linea.match(/^\s*([A-Z_]+)\s*=\s*(.*?)\s*$/);
    if (m) datos[m[1]] = m[2].replace(/^["']|["']$/g, "");
  }
  return datos;
}
const ENV = { ...leerEnv(), ...process.env };
const PUERTO = Number(ENV.PUERTO) || 5174;
const CLAVE = ENV.GEMINI_API_KEY || "";
const MODELO = ENV.IA_MODELO || "gemini-nano-banana-3";
const TAMANO = ENV.IA_TAMANO || "1K";               // 1K ≈ 0,034 $ por imagen
const MAX_DIA = Number(ENV.IA_MAX_DIA) || 30;        // límite de imágenes al día (control de gasto)
const MAX_TOTAL = Number(ENV.IA_MAX_TOTAL) || 100;   // límite TOTAL de imágenes (freno de gasto: 100 ≈ 3 €)
const SIMULAR = ENV.IA_SIMULAR === "1";              // modo prueba: no llama a la IA ni gasta
// Revisor de calidad: Claude mira cada imagen y, si está mal, se repite (máximo IA_REINTENTOS veces)
const CLAVE_CLAUDE = ENV.ANTHROPIC_API_KEY || "";
const REVISAR = ENV.IA_REVISAR !== "0" && CLAVE_CLAUDE !== "";
const REINTENTOS = Math.max(0, Math.min(2, Number(ENV.IA_REINTENTOS ?? 1) || 0));
const NOTA_MINIMA = 7;
const claude = REVISAR ? new Anthropic({ apiKey: CLAVE_CLAUDE }) : null;
const N8N_URL = ENV.N8N_PRESUPUESTO_URL || "http://localhost:5678/webhook/presupuesto-muebles";

// ---------- Contador diario (para no gastar de más) ----------
const ARCHIVO_CONTADOR = path.join(__dirname, ".contador-ia.json");
function leerContador() {
  const hoy = new Date().toISOString().slice(0, 10);
  let c = {};
  try { c = JSON.parse(fs.readFileSync(ARCHIVO_CONTADOR, "utf8")); } catch {}
  const total = Number(c.total) || 0;
  return c.dia === hoy ? { dia: hoy, usadas: c.usadas || 0, total } : { dia: hoy, usadas: 0, total };
}
function sumarUna() {
  const c = leerContador();
  c.usadas++;
  c.total++;
  fs.writeFileSync(ARCHIVO_CONTADOR, JSON.stringify(c));
  return c;
}

// ---------- Instrucciones para la IA ----------
const ASPECTOS = { "1:1": 1, "4:3": 4 / 3, "3:4": 3 / 4, "3:2": 3 / 2, "2:3": 2 / 3, "16:9": 16 / 9, "9:16": 9 / 16, "5:4": 5 / 4, "4:5": 4 / 5 };
function aspectoMasCercano(ancho, alto) {
  const r = ancho / alto;
  return Object.entries(ASPECTOS).sort((a, b) => Math.abs(a[1] - r) - Math.abs(b[1] - r))[0][0];
}

function instruccionColocar({ nombre, descripcion, medidas, indicaciones, punto }) {
  const [an, al, fo] = medidas;
  const refs = punto ? "Images 3, 4 and 5" : "Images 2, 3 and 4";
  const donde = punto
    ? `Image 2 is the same room photo with a red circle that marks the exact spot chosen by the customer (about ${Math.round(punto.x * 100)}% from the left edge and ${Math.round(punto.y * 100)}% from the top edge of the photo). Place the product standing on the floor so that the center of its base is on that spot; if the spot is on a wall, put the product on the floor right in front of that point. Orient it naturally for that position. The red circle is only a guide: it must NOT appear in the result, which must be based on image 1.${indicaciones ? ` Customer note: "${indicaciones}".` : ""}`
    : indicaciones
    ? `Place it where the customer asked: "${indicaciones}". If that spot is not possible, use the most natural free area of the floor.`
    : "Place it where an interior designer would really put this type of furniture in this room (next to the sofa, against a free wall, or in a logical spot related to the other furniture), never alone in the middle of a walkway or in front of a door.";
  return [
    "Image 1 is a photo of a customer's room.",
    "Before editing, study image 1 carefully: where the light comes from (windows, lamps), its color temperature, the camera height and lens perspective, the floor material, and which objects are in the foreground.",
    `${refs} show the same furniture product from different angles: "${nombre}" — ${descripcion}`,
    "Those reference images are 3D renders: use them ONLY for the shape, proportions, design details and color. Do NOT copy their computer-graphics look (plastic shine, fake wrinkles, low-resolution textures). Render the product as the real, high-quality physical piece would look in a photograph, with natural real materials (real leather has a soft, subtle sheen; real wood has fine natural grain; real fabric has visible weave).",
    `Its real size is about ${an} cm wide, ${al} cm high and ${fo} cm deep.`,
    "Use real-world references in the photo to get the scale right: interior doors are about 203 cm high and 80 cm wide, sofa seats are about 45 cm high, wall sockets are about 30 cm above the floor, coffee tables are about 40-45 cm high.",
    `Insert exactly this product into the room photo, standing on the floor. ${donde}`,
    "Keep its exact design, shape, colors and proportions. Scale it correctly relative to the room, the doors and the furniture around it.",
    "Match the room's perspective, lens distortion, lighting direction, color temperature, brightness, noise and sharpness so it looks like it was photographed in the room.",
    "Add a dark, soft contact shadow directly under the base or legs, a soft cast shadow consistent with the light sources, and a subtle blurred reflection if the floor is glossy.",
    "Its base must sit exactly on the floor plane, following the same vanishing points as the floor and walls. If any object in the room is closer to the camera than the product, that object must partly cover the product (correct occlusion).",
    "Do not change anything else in the room. Do not add, remove or move any other object. Output a photorealistic photograph.",
  ].join("\n");
}

const INSTRUCCION_MEJORAR = [
  "Image 1 shows a furniture piece that was added to a real room. Image 2 (if present) is the original room photo before the furniture was added, and the remaining images show the real product.",
  "Retouch ONLY that furniture piece in image 1 so it is indistinguishable from a real photograph, keeping exactly the same position, size and design:",
  "- Darken the floor right under its base and each leg (contact occlusion) and add a soft, elongated cast shadow away from the main light source.",
  "- Add a faint, blurred reflection of the piece on the floor if the floor is glossy, like the other furniture has.",
  "- Light the side of the piece that faces the main light a little more and keep the opposite side darker.",
  "- Match its grain, noise, sharpness and color temperature to the rest of the photo.",
  "- Make its materials look like the real thing (no plastic or computer-graphics shine).",
  "Do not change its design or anything else in the room. Keep the rest of the photo exactly identical: same sharpness, same colors and white balance, no extra blur, no yellow tint.",
].join("\n");

// ---------- Llamada a la IA de Google (Gemini, API "Interactions") ----------
function buscarImagen(obj) {
  // Busca dentro de la respuesta el primer bloque {type:"image", data:"..."}
  if (!obj || typeof obj !== "object") return null;
  if (obj.output_image?.data) return obj.output_image;
  if (obj.type === "image" && typeof obj.data === "string" && obj.data.length > 100) return obj;
  for (const v of Object.values(obj)) {
    const r = buscarImagen(v);
    if (r) return r;
  }
  return null;
}

async function llamarIA(imagenes, texto, aspecto) {
  const cuerpo = {
    model: MODELO,
    input: [...imagenes.map((img) => ({ type: "image", mime_type: "image/jpeg", data: img })), { type: "text", text: texto }],
    response_format: { type: "image", mime_type: "image/jpeg", aspect_ratio: aspecto, image_size: TAMANO },
  };
  const r = await fetch("https://generativelanguage.googleapis.com/v1beta/interactions", {
    method: "POST",
    headers: { "Content-Type": "application/json", "x-goog-api-key": CLAVE, "Api-Revision": "2026-05-20" },
    body: JSON.stringify(cuerpo),
  });
  const respuesta = await r.json().catch(() => ({}));
  if (!r.ok) {
    const msg = respuesta?.error?.message || `Error ${r.status}`;
    throw new Error(msg);
  }
  const img = buscarImagen(respuesta);
  if (!img) throw new Error("La IA no ha devuelto ninguna imagen. Prueba con otra foto o con otras indicaciones.");
  return img.data;
}

// ---------- Control de calidad con Claude ----------
const ESQUEMA_REVISION = {
  type: "object",
  properties: {
    puntuacion: { type: "integer", description: "Nota de 1 a 10" },
    problemas: { type: "string", description: "Short, actionable instructions in English to fix the problems, or empty if none" },
    resumen: { type: "string", description: "Una frase en español explicando la nota" },
  },
  required: ["puntuacion", "problemas", "resumen"],
  additionalProperties: false,
};

async function revisarImagen({ original, resultado, referencia, nombre, medidas, punto }) {
  const imagen = (data) => ({ type: "image", source: { type: "base64", media_type: "image/jpeg", data } });
  const [an, al, fo] = medidas;
  const sitio = punto
    ? `The customer chose a spot at about ${Math.round(punto.x * 100)}% from the left and ${Math.round(punto.y * 100)}% from the top of the photo: the product must be standing there.`
    : "No spot was chosen: the product must be in a sensible place (not blocking a door or walkway, not floating in the middle of nowhere).";
  const respuesta = await claude.beta.messages.create({
    model: "claude-opus-5-5",
    max_tokens: 4000,
    betas: ["server-side-fallback-2026-07-01"],
    fallbacks: "default",
    output_config: { effort: "low", format: { type: "json_schema", schema: ESQUEMA_REVISION } },
    system: "You are a strict quality inspector for a furniture store. An AI inserted a product into a customer's room photo. Judge whether the result could be shown to a customer as a believable photograph. Score 1-10. Serious problems (score 6 or less): product floating or sinking into the floor, clearly wrong size, wrong product design or color, product in the wrong spot, product overlapping or merging with other furniture, room objects added/removed/deformed, visible red circle or marks, obvious computer-graphics look. Minor issues only (score 7-10).",
    messages: [{
      role: "user",
      content: [
        { type: "text", text: "Image A: the original room photo." }, imagen(original),
        { type: "text", text: "Image B: the AI result with the product inserted." }, imagen(resultado),
        { type: "text", text: "Image C: the real product." }, imagen(referencia),
        { type: "text", text: `Product: "${nombre}", about ${an} cm wide, ${al} cm high, ${fo} cm deep. ${sitio}` },
      ],
    }],
  });
  const u = respuesta.usage;
  console.log(`Revisor: ${u.input_tokens} tokens leídos, ${u.output_tokens} escritos`);
  if (respuesta.stop_reason === "refusal") throw new Error("el revisor no ha querido responder");
  const bloque = respuesta.content.find((b) => b.type === "text");
  return JSON.parse(bloque.text);
}

function referencias(id) {
  const dir = path.join(__dirname, "img", "referencias");
  return [1, 2, 3]
    .map((n) => path.join(dir, `${id}-${n}.jpg`))
    .filter((f) => fs.existsSync(f))
    .map((f) => fs.readFileSync(f).toString("base64"));
}

// ---------- API de la web ----------
async function api(req, res, ruta) {
  const responder = (codigo, datos) => {
    res.writeHead(codigo, { "Content-Type": "application/json; charset=utf-8" });
    res.end(JSON.stringify(datos));
  };

  if (ruta === "/api/presupuesto" && req.method === "POST") {
    const trozos = [];
    let tamano = 0;
    for await (const trozo of req) {
      trozos.push(trozo);
      tamano += trozo.length;
      if (tamano > 20000) return responder(413, { error: "Solicitud demasiado grande." });
    }
    const cuerpo = Buffer.concat(trozos).toString("utf8");
    try {
      const r = await fetch(N8N_URL, { method: "POST", headers: { "Content-Type": "application/json" }, body: cuerpo });
      if (!r.ok) throw new Error("n8n respondió " + r.status);
      console.log("Presupuesto: solicitud enviada a n8n");
      return responder(200, { ok: true });
    } catch (e) {
      console.error("Presupuesto: no se pudo enviar →", e.message);
      return responder(502, { error: "No se ha podido enviar la solicitud." });
    }
  }

  if (ruta === "/api/ia/estado") {
    const c = leerContador();
    return responder(200, { activa: Boolean(CLAVE) || SIMULAR, simulada: SIMULAR && !CLAVE, quedanHoy: Math.max(0, MAX_DIA - c.usadas) });
  }
  if (req.method !== "POST" || !["/api/ia/colocar", "/api/ia/mejorar"].includes(ruta)) {
    return responder(404, { error: "No encontrado" });
  }

  // Leemos la petición (máximo 20 MB)
  let cuerpo = "";
  for await (const trozo of req) {
    cuerpo += trozo;
    if (cuerpo.length > 20e6) return responder(413, { error: "La foto es demasiado grande." });
  }
  let datos;
  try { datos = JSON.parse(cuerpo); } catch { return responder(400, { error: "Petición no válida." }); }

  const foto = String(datos.foto || "").replace(/^data:image\/\w+;base64,/, "");
  if (foto.length < 1000) return responder(400, { error: "Falta la foto." });
  const ancho = Number(datos.ancho) || 4, alto = Number(datos.alto) || 3;
  const aspecto = aspectoMasCercano(ancho, alto);

  const contador = leerContador();
  if (contador.usadas >= MAX_DIA) {
    return responder(429, { error: "Se ha alcanzado el límite de imágenes de hoy. Vuelve a intentarlo mañana." });
  }
  if (contador.total >= MAX_TOTAL) {
    return responder(429, { error: "Se ha alcanzado el límite total de imágenes de la demo." });
  }

  // Modo prueba: devolvemos la misma foto sin llamar a la IA (no gasta nada)
  if (SIMULAR && !CLAVE) {
    await new Promise((r) => setTimeout(r, 2500));
    return responder(200, { imagen: foto, simulada: true });
  }
  if (!CLAVE) return responder(503, { error: "La IA no está configurada (falta GEMINI_API_KEY en el archivo .env)." });

  try {
    let imagen;
    if (ruta === "/api/ia/colocar") {
      const refs = referencias(String(datos.mueble || "").replace(/[^a-z0-9-]/g, ""));
      if (refs.length === 0) return responder(400, { error: "Mueble desconocido." });
      // Sitio elegido por el cliente tocando la foto (opcional): posición (0 a 1) + copia de la foto con un círculo
      const px = Number(datos.punto?.x), py = Number(datos.punto?.y);
      const punto = px >= 0 && px <= 1 && py >= 0 && py <= 1 ? { x: px, y: py } : null;
      const guia = punto ? String(datos.guia || "").replace(/^data:image\/\w+;base64,/, "") : "";
      if (punto && guia.length < 1000) return responder(400, { error: "Falta la foto guía del sitio elegido." });
      const leidas = (datos.medidas || []).slice(0, 3).map((n) => Math.max(1, Math.min(999, Math.round(Number(n) || 0))));
      const medidas = leidas.length === 3 ? leidas : [100, 80, 80];
      const nombre = String(datos.nombre || "").slice(0, 80);
      const texto = instruccionColocar({
        nombre,
        descripcion: String(datos.descripcion || "").slice(0, 300),
        medidas,
        indicaciones: String(datos.indicaciones || "").slice(0, 200).replace(/["\n]/g, " ").trim(),
        punto: guia ? punto : null,
      });
      const entradas = guia ? [foto, guia, ...refs] : [foto, ...refs];
      imagen = await llamarIA(entradas, texto, aspecto);

      // Control de calidad: Claude revisa; si la nota es baja, se repite diciendo qué falló
      if (REVISAR) {
        let mejor = { imagen, nota: 0 };
        for (let intento = 0; intento <= REINTENTOS; intento++) {
          let rev;
          try {
            rev = await revisarImagen({ original: foto, resultado: imagen, referencia: refs[0], nombre, medidas, punto: guia ? punto : null });
          } catch (e) {
            console.error("Revisor: no se pudo revisar →", e.message);
            break; // si el revisor falla, enseñamos la imagen tal cual
          }
          console.log(`Revisor: nota ${rev.puntuacion}/10 · ${rev.resumen}`);
          if (rev.puntuacion > mejor.nota) mejor = { imagen, nota: rev.puntuacion };
          if (rev.puntuacion >= NOTA_MINIMA || intento === REINTENTOS) break;
          const c = leerContador();
          if (c.usadas + 1 >= MAX_DIA || c.total + 1 >= MAX_TOTAL) break; // no pasarse de los límites de gasto
          sumarUna();
          console.log("Revisor: la imagen no llega al mínimo, se repite…");
          imagen = await llamarIA(entradas, texto + "\nA previous attempt was rejected by quality control. Fix these problems: " + rev.problemas, aspecto);
        }
        imagen = mejor.nota > 0 ? mejor.imagen : imagen;
      }
    } else {
      // Le damos también la foto original y las fotos del mueble para que no pierda detalle
      const original = String(datos.original || "").replace(/^data:image\/\w+;base64,/, "");
      const refs = referencias(String(datos.mueble || "").replace(/[^a-z0-9-]/g, ""));
      const extra = (original.length > 1000 ? [original] : []).concat(refs);
      imagen = await llamarIA([foto, ...extra], INSTRUCCION_MEJORAR, aspecto);
    }
    const c = sumarUna();
    console.log(`IA: imagen generada (${c.usadas}/${MAX_DIA} hoy, ${c.total}/${MAX_TOTAL} en total)`);
    responder(200, { imagen, quedanHoy: Math.max(0, MAX_DIA - c.usadas) });
  } catch (e) {
    console.error("IA: error →", e.message);
    responder(502, { error: "La IA no ha podido generar la imagen: " + e.message });
  }
}

// ---------- Archivos de la web ----------
const TIPOS = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".glb": "model/gltf-binary",
  ".gltf": "model/gltf+json",
  ".bin": "application/octet-stream",
  ".hdr": "application/octet-stream",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".webp": "image/webp",
  ".svg": "image/svg+xml",
};

http
  .createServer((req, res) => {
    const ruta = decodeURIComponent(req.url.split("?")[0]);
    if (ruta.startsWith("/api/")) {
      api(req, res, ruta).catch((e) => { res.writeHead(500).end(); console.error(e); });
      return;
    }
    const archivo = path.join(__dirname, ruta === "/" ? "index.html" : ruta);
    // Nunca servimos archivos ocultos (.env, .git, contador…)
    if (!archivo.startsWith(__dirname) || ruta.split("/").some((p) => p.startsWith("."))) {
      res.writeHead(403).end();
      return;
    }
    fs.readFile(archivo, (err, datos) => {
      if (err) {
        res.writeHead(404).end("No encontrado");
        return;
      }
      res.writeHead(200, { "Content-Type": TIPOS[path.extname(archivo).toLowerCase()] || "application/octet-stream" });
      res.end(datos);
    });
  })
  .listen(PUERTO, () => {
    console.log(`Demo lista en http://localhost:${PUERTO}  (cierra esta ventana para apagarla)`);
    console.log(CLAVE ? `IA activada (${MODELO}, máx. ${MAX_DIA} imágenes/día)` : SIMULAR ? "IA en MODO PRUEBA (no gasta nada)" : "IA desactivada (falta la llave en .env)");
    if (CLAVE) console.log(REVISAR ? `Control de calidad con Claude ACTIVADO (nota mínima ${NOTA_MINIMA}, hasta ${REINTENTOS} repetición)` : "Control de calidad desactivado (falta ANTHROPIC_API_KEY en .env)");
  });
