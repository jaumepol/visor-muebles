// =========================================================
// CATÁLOGO DE MUEBLES
// Para añadir un mueble nuevo, copia uno de estos bloques y cambia los datos.
// "modelo" es el archivo 3D (.glb). Puede ser una dirección web o un archivo
// de la carpeta, por ejemplo "modelos/sofa-lino.glb".
// Los modelos de ejemplo son modelos de prueba públicos de Khronos (glTF).
// =========================================================
const BASE = "https://raw.githubusercontent.com/KhronosGroup/glTF-Sample-Assets/main/Models/";

const CATALOGO = [
  {
    id: "sofa-glam",
    nombre: "Sofá Glam",
    descripcion: "Sofá de tres plazas tapizado en terciopelo, con patas de metal.",
    precio: 1290,
    modelo: BASE + "GlamVelvetSofa/glTF-Binary/GlamVelvetSofa.glb",
    // Nombre del acabado dentro del archivo 3D → cómo lo ve el cliente
    acabados: {
      "Champagne": { nombre: "Champán", color: "#D8C3A0" },
      "Navy": { nombre: "Azul marino", color: "#27324F" },
      "Gray": { nombre: "Gris", color: "#8C8C8A" },
      "Black": { nombre: "Negro", color: "#222222" },
      "Pale Pink": { nombre: "Rosa palo", color: "#E3B9B4" },
    },
  },
  {
    id: "silla-sheen",
    nombre: "Silla Sheen",
    descripcion: "Silla tapizada en terciopelo con estructura de madera.",
    precio: 249,
    modelo: BASE + "SheenChair/glTF-Binary/SheenChair.glb",
    acabados: {
      "Mango Velvet": { nombre: "Mango", color: "#EC5A32" },
      "Peacock Velvet": { nombre: "Pavo real", color: "#1F5E6B" },
    },
  },
  {
    id: "sofa-cuero",
    nombre: "Sofá Cuero y Madera",
    descripcion: "Sofá de cuero con estructura de madera maciza.",
    precio: 1890,
    modelo: BASE + "SheenWoodLeatherSofa/glTF-Binary/SheenWoodLeatherSofa.glb",
    acabados: {},
  },
  {
    id: "silla-damasco",
    nombre: "Silla Damasco",
    descripcion: "Silla clásica tapizada en damasco morado y dorado.",
    precio: 320,
    modelo: BASE + "ChairDamaskPurplegold/glTF-Binary/ChairDamaskPurplegold.glb",
    acabados: {},
  },
];

// =========================================================
// A partir de aquí: el funcionamiento del visor
// =========================================================
const visor = document.getElementById("visor");
const $ = (id) => document.getElementById(id);
const euros = new Intl.NumberFormat("es-ES", { style: "currency", currency: "EUR", maximumFractionDigits: 0 });
const reducirMovimiento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

let actual = null;

// Dibuja la lista de muebles de abajo
function pintarCatalogo() {
  const lista = $("lista-catalogo");
  lista.innerHTML = "";
  for (const mueble of CATALOGO) {
    const li = document.createElement("li");
    const boton = document.createElement("button");
    boton.className = "item";
    boton.innerHTML = `<strong>${mueble.nombre}</strong><span>${euros.format(mueble.precio)}</span>`;
    boton.setAttribute("aria-current", String(mueble === actual));
    boton.addEventListener("click", () => mostrarMueble(mueble));
    li.appendChild(boton);
    lista.appendChild(li);
  }
}

// Carga un mueble en el visor y rellena la ficha
function mostrarMueble(mueble) {
  actual = mueble;
  $("nombre").textContent = mueble.nombre;
  $("descripcion").textContent = mueble.descripcion;
  $("precio").textContent = euros.format(mueble.precio);
  $("acabados").innerHTML = "";
  $("cargando").classList.remove("listo");
  $("btn-presupuesto").href = `mailto:?subject=${encodeURIComponent("Presupuesto: " + mueble.nombre)}`;
  visor.alt = `Modelo 3D de ${mueble.nombre}`;
  visor.variantName = null;
  visor.src = mueble.modelo;
  pintarCatalogo();
}

// Cuando el archivo 3D termina de cargar
visor.addEventListener("load", () => {
  $("cargando").classList.add("listo");
  // Volvemos a colocar la cámara en su posición inicial
  visor.cameraOrbit = "-20deg 72deg 118%";
  visor.jumpCameraToGoal();
  pintarAcabados();
  calcularMedidas();
});

// Botones con los acabados (colores/telas) que trae el archivo 3D
function pintarAcabados() {
  const contenedor = $("acabados");
  contenedor.innerHTML = "";
  const variantes = visor.availableVariants || [];

  if (variantes.length === 0) {
    contenedor.innerHTML = `<p class="sin-acabados">Disponible en un único acabado.</p>`;
    return;
  }

  // Al cargar un mueble, aplicamos el primer acabado de la lista
  const activa = variantes.includes(visor.variantName) ? visor.variantName : variantes[0];
  visor.variantName = activa;
  for (const v of variantes) {
    const info = actual.acabados[v] || { nombre: v, color: "#bbb" };
    const boton = document.createElement("button");
    boton.className = "acabado";
    boton.setAttribute("role", "radio");
    boton.setAttribute("aria-checked", String(v === activa));
    boton.innerHTML = `<span class="muestra" style="background:${info.color}"></span>${info.nombre}`;
    boton.addEventListener("click", () => {
      visor.variantName = v;
      contenedor.querySelectorAll(".acabado").forEach((b) => b.setAttribute("aria-checked", "false"));
      boton.setAttribute("aria-checked", "true");
    });
    contenedor.appendChild(boton);
  }
}

// Lee el tamaño real del modelo (en metros) y lo muestra en centímetros
function calcularMedidas() {
  const tam = visor.getDimensions();
  const centro = visor.getBoundingBoxCenter();
  const cm = (m) => `${Math.round(m * 100)} cm`;

  const valores = $("dimensiones").querySelectorAll("dd");
  valores[0].textContent = cm(tam.x);
  valores[1].textContent = cm(tam.y);
  valores[2].textContent = cm(tam.z);

  // Coloca las etiquetas sobre el mueble
  const abajo = centro.y - tam.y / 2;
  const arriba = centro.y + tam.y / 2;
  const delante = centro.z + tam.z / 2;
  const derecha = centro.x + tam.x / 2;
  const izquierda = centro.x - tam.x / 2;

  visor.updateHotspot({ name: "hotspot-ancho", position: `${centro.x} ${arriba} ${delante}` });
  visor.updateHotspot({ name: "hotspot-alto", position: `${izquierda} ${centro.y} ${delante}` });
  visor.updateHotspot({ name: "hotspot-fondo", position: `${derecha} ${abajo} ${centro.z}` });
  visor.querySelector('[slot="hotspot-ancho"]').textContent = `Ancho ${cm(tam.x)}`;
  visor.querySelector('[slot="hotspot-alto"]').textContent = `Alto ${cm(tam.y)}`;
  visor.querySelector('[slot="hotspot-fondo"]').textContent = `Fondo ${cm(tam.z)}`;
}

// Botón "Mostrar medidas"
$("btn-medidas").addEventListener("click", (e) => {
  const activo = e.currentTarget.getAttribute("aria-pressed") !== "true";
  e.currentTarget.setAttribute("aria-pressed", String(activo));
  e.currentTarget.textContent = activo ? "Ocultar medidas" : "Mostrar medidas";
  visor.classList.toggle("con-medidas", activo);
});

// Botón "Girar solo"
const btnGirar = $("btn-girar");
function ponerGiro(activo) {
  visor.autoRotate = activo;
  btnGirar.setAttribute("aria-pressed", String(activo));
}
btnGirar.addEventListener("click", () => ponerGiro(btnGirar.getAttribute("aria-pressed") !== "true"));
ponerGiro(!reducirMovimiento);

// Botón "Ver en mi casa" (realidad aumentada, solo en móvil)
$("btn-ar").addEventListener("click", () => {
  if (visor.canActivateAR) {
    visor.activateAR();
  } else {
    $("ayuda-ar").hidden = false;
  }
});

// Empezamos mostrando el primer mueble
mostrarMueble(CATALOGO[0]);
