/* ===== Configuración de Saoko (editar acá) ===== */
const CONFIG = {
  whatsapp: "5491159458100", // número con código de país, sin + ni espacios
  diasMinimos: 3,             // anticipación mínima para ramos personalizados
};

// Preguntas que se agregan al mensaje de WhatsApp para que la clienta las complete.
const PREGUNTAS_RAMO = ["Para cuándo", "Presupuesto", "Retiro o envío (zona)", "Para quién es"];

// Cada producto: id (también es el código de origen #web-id), textos de la tarjeta y del mensaje.
// price: número en pesos para mostrar "desde $X"; null muestra "Precio según presupuesto".
// Precios a validar con Brisa y Martín antes de publicar.
const RAMOS = [
  { id: "clasico", nombre: "Ramo Clásico", img: "img/ig-03.jpg", badge: "El más pedido", price: null,
    desc: "Labiales, gloss, paleta y básicos de makeup en papel rosa con moño." },
  { id: "xxl", nombre: "Ramo XXL", img: "img/ig-00.jpg", badge: "Para regalos grandes", price: null,
    desc: "Paletas grandes, neceser, skincare y todo lo que quieras sumar. Impacto asegurado." },
  { id: "coreano", nombre: "Ramo papel coreano", img: "img/ig-01.jpg", badge: "Nuevo", price: null,
    desc: "Nuestro nuevo modelo con papel coreano, flores y productos de skincare." },
  { id: "tematico", nombre: "Ramo temático", img: "img/ig-11.jpg", badge: "Kuromi · Hello Kitty", price: null,
    desc: "Armado con su personaje favorito: Kuromi, Hello Kitty, cerezas o el que elijas.",
    preguntas: ["Personaje favorito", ...PREGUNTAS_RAMO] },
  { id: "nenas", nombre: "Ramo Nenas", img: "img/ramo-nenas.jpg", badge: "Para las más chicas", price: null,
    desc: "Maquillaje infantil, brillitos, accesorios y colores suaves para nenas.",
    preguntas: ["Edad de la nena", ...PREGUNTAS_RAMO] },
  { id: "quencher", nombre: "Vaso Quencher con makeup", img: "img/vaso-quencher.jpg", badge: "Tendencia", price: null,
    desc: "Un vaso térmico lleno de maquillaje. Elegís el color del vaso y los productos.",
    preguntas: ["Color del vaso", ...PREGUNTAS_RAMO] },
];

const EXTRAS = [
  { id: "pestanas", nombre: "Pestañas Naez", img: "img/ig-06.jpg", desc: "Kits de pestañas por punto con pegamento." },
  { id: "presson", nombre: "Uñas press-on", img: "img/ig-05.jpg", desc: "Modelos cortos y largos, listos para usar." },
  { id: "corporal", nombre: "Cuidado corporal", img: "img/ig-09.jpg", desc: "Exfoliantes y cremas Mely, body splash." },
  { id: "cosmetiqueros", nombre: "Cosmetiqueros", img: "img/ig-10.jpg", desc: "Cosmetiqueros y maletines organizadores." },
];

// Mensajes de los botones que no son de un producto.
const MENSAJES = {
  general: "¡Hola Saoko! 🍒 Vengo de la web y quiero hacer una consulta.",
  mayorista: "¡Hola Saoko! 🍒 Quiero la *lista de precios mayorista*.\n\n*Nombre:* \n*Zona:* \n*¿Ya vendés maquillaje o recién arrancás?:* \n*Cuánto pensás invertir:* ",
};

const PRESUPUESTOS = {
  default: ["Hasta $30.000", "$30.000 a $60.000", "$60.000 a $100.000", "Más de $100.000", "Quiero que me asesoren"],
  "Compra mayorista": ["Hasta $150.000", "$150.000 a $300.000", "Más de $300.000", "Quiero la lista primero"],
  "Productos sueltos": ["Hasta $15.000", "$15.000 a $40.000", "Más de $40.000", "Quiero ver opciones"],
};

/* ===== WhatsApp: links con texto armado y código de origen ===== */
// Si el link de la web trae ?src=ig-navidad (por ejemplo en un anuncio), se suma al código del mensaje.
const ORIGEN = (() => {
  try {
    const p = new URLSearchParams(location.search);
    return (p.get("src") || p.get("utm_campaign") || p.get("utm_source") || "").toLowerCase().replace(/[^a-z0-9-]/g, "").slice(0, 30);
  } catch { return ""; }
})();
const codigo = id => `#web-${id}` + (ORIGEN ? ` #${ORIGEN}` : "");
const conCodigo = (texto, id) => `${texto}\n\n${codigo(id)}`;
const waUrl = (texto, id) => `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(conCodigo(texto, id))}`;

const preguntas = lista => lista.map(p => `*${p}:* `).join("\n");
const msgRamo = r => `¡Hola Saoko! 🍒 Me interesa el *${r.nombre}*.\n\n${preguntas(r.preguntas || PREGUNTAS_RAMO)}`;
const msgExtra = e => `¡Hola Saoko! 🍒 Quiero consultar por *${e.nombre}*. ¿Qué modelos y precios tienen?\n\n*Retiro o envío (zona):* `;

/* ===== Render ===== */
const $ = (s, el = document) => el.querySelector(s);
const fmt = n => "$" + n.toLocaleString("es-AR");

function renderRamos() {
  $("#ramos-grid").innerHTML = RAMOS.map(r => `
    <article class="card">
      <div class="ph">
        <img src="${r.img}" alt="${r.nombre}" loading="lazy">
        <span class="badge">${r.badge}</span>
      </div>
      <div class="body">
        <h3>${r.nombre}</h3>
        <p>${r.desc}</p>
        <span class="price">${r.price ? "Desde " + fmt(r.price) : "Precio según presupuesto"}</span>
        <div class="card-ctas">
          <a class="btn btn-wa-card" href="${waUrl(msgRamo(r), r.id)}" target="_blank" rel="noopener">Pedir por WhatsApp</a>
          <a class="link-perso" href="#personalizado" data-ramo="${r.id}">o personalizalo a tu medida</a>
        </div>
      </div>
    </article>`).join("");

  $("#extras-grid").innerHTML = EXTRAS.map(e => `
    <article class="card">
      <div class="ph"><img src="${e.img}" alt="${e.nombre}" loading="lazy"></div>
      <div class="body">
        <h3>${e.nombre}</h3><p>${e.desc}</p>
        <a class="btn btn-wa-card btn-mini" href="${waUrl(msgExtra(e), e.id)}" target="_blank" rel="noopener">Consultar</a>
      </div>
    </article>`).join("");

  document.querySelectorAll("[data-wa]").forEach(a => {
    a.href = waUrl(MENSAJES[a.dataset.wa], a.dataset.wa);
  });

  $("#modelo").insertAdjacentHTML("beforeend",
    RAMOS.filter(r => !["nenas", "quencher"].includes(r.id))
      .map(r => `<option value="${r.nombre}">${r.nombre}</option>`).join(""));
}

/* ===== Próxima fecha comercial ===== */
function nthSunday(year, month, n) { // month 0-11
  const d = new Date(year, month, 1);
  const first = (7 - d.getDay()) % 7 + 1;
  return new Date(year, month, first + 7 * (n - 1));
}
function proximaFecha(hoy = new Date()) {
  const y = hoy.getFullYear();
  const lista = [];
  for (const a of [y, y + 1]) {
    lista.push(
      ["Reyes", new Date(a, 0, 6)], ["San Valentín", new Date(a, 1, 14)], ["el Día de la Mujer", new Date(a, 2, 8)],
      ["el Día del Amigo", new Date(a, 6, 20)], ["el Día de la Novia", new Date(a, 7, 1)], ["el Día del Niño", nthSunday(a, 7, 3)],
      ["la Primavera", new Date(a, 8, 21)], ["el Día de la Madre", nthSunday(a, 9, 3)], ["Navidad", new Date(a, 11, 25)]
    );
  }
  const base = new Date(hoy.getFullYear(), hoy.getMonth(), hoy.getDate());
  const prox = lista.filter(([, d]) => d >= base).sort((a, b) => a[1] - b[1])[0];
  const dias = Math.round((prox[1] - base) / 86400000);
  return { nombre: prox[0], dias };
}
function pintarFecha() {
  const { nombre, dias } = proximaFecha();
  const txt = dias === 0 ? `Hoy es ${nombre} 🍒` : `Faltan ${dias} días para ${nombre} · reservá tu fecha`;
  $("#fecha-pico").textContent = txt;
}

/* ===== Armador → WhatsApp ===== */
const form = $("#pedido");
const val = name => (form.querySelector(`[name="${name}"]:checked`) || form.elements[name] || {}).value || "";

function pintarPresupuestos() {
  const tipo = val("tipo");
  const opciones = PRESUPUESTOS[tipo] || PRESUPUESTOS.default;
  const actual = val("presupuesto");
  $("#presupuestos").innerHTML = opciones.map((o, i) => `
    <label><input type="radio" name="presupuesto" value="${o}" ${o === actual || (!opciones.includes(actual) && i === 0) ? "checked" : ""}><span>${o}</span></label>`).join("");
  const esRamo = ["Ramo de maquillaje"].includes(tipo);
  $("#f-modelo").hidden = !esRamo;
  $("#f-ocasion").hidden = tipo === "Compra mayorista";
  $("#l-presu").textContent = (tipo === "Compra mayorista" ? "4. ¿Cuánto pensás invertir?" : "4. ¿Cuánto querés gastar?");
}

function fechaLegible(iso) {
  if (!iso) return "";
  const [a, m, d] = iso.split("-").map(Number);
  return new Date(a, m - 1, d).toLocaleDateString("es-AR", { weekday: "long", day: "numeric", month: "long" });
}

function armarMensaje() {
  const tipo = val("tipo");
  const lineas = [`¡Hola Saoko! 🍒 Soy ${$("#nombre").value.trim() || "…"} y vengo de la web.`, "", `• *Busco:* ${tipo}`];
  if (!$("#f-modelo").hidden && $("#modelo").value) lineas.push(`• *Modelo:* ${$("#modelo").value}`);
  if (!$("#f-ocasion").hidden) lineas.push(`• *Ocasión:* ${val("ocasion")}`);
  lineas.push(`• *Presupuesto:* ${val("presupuesto")}`);
  if ($("#fecha").value) lineas.push(`• *Para el:* ${fechaLegible($("#fecha").value)}`);
  const entrega = val("entrega");
  lineas.push(`• *Entrega:* ${entrega}${entrega === "Envío" && $("#zona").value.trim() ? " a " + $("#zona").value.trim() : ""}`);
  if ($("#para").value.trim()) lineas.push(`• *Es para:* ${$("#para").value.trim()}`);
  if ($("#notas").value.trim()) lineas.push(`• *Detalles:* ${$("#notas").value.trim()}`);
  return lineas.join("\n");
}

function actualizar() {
  $("#zona").hidden = val("entrega") !== "Envío";
  // Vista previa igual a como se ve en WhatsApp: *texto* en negrita
  const esc = s => s.replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  $("#preview").innerHTML = esc(conCodigo(armarMensaje(), "personalizado")).replace(/\*([^*\n]+)\*/g, "<b>$1</b>");
  // aviso si la fecha está muy cerca
  const f = $("#fecha").value;
  if (f) {
    const [a, m, d] = f.split("-").map(Number);
    const hoy = new Date(); hoy.setHours(0, 0, 0, 0);
    const dias = Math.round((new Date(a, m - 1, d) - hoy) / 86400000);
    $("#fecha-hint").textContent = dias < CONFIG.diasMinimos
      ? "Es muy pronto: escribinos igual y te decimos si llegamos."
      : `Perfecto, tenemos ${dias} días para armarlo.`;
  }
}

function elegir(name, value) {
  const input = form.querySelector(`[name="${name}"][value="${value}"]`);
  if (input) input.checked = true;
}

// "o personalizalo a tu medida": abre Saoko Personalizado con ese producto ya elegido
document.addEventListener("click", e => {
  const ramo = e.target.closest("[data-ramo]");
  if (!ramo) return;
  const r = RAMOS.find(x => x.id === ramo.dataset.ramo);
  if (r.id === "nenas") elegir("tipo", "Ramo Nenas");
  else if (r.id === "quencher") elegir("tipo", "Vaso Quencher con makeup");
  else { elegir("tipo", "Ramo de maquillaje"); $("#modelo").value = r.nombre; }
  pintarPresupuestos();
  actualizar();
});

form.addEventListener("change", e => {
  if (e.target.name === "tipo") pintarPresupuestos();
  actualizar();
});
form.addEventListener("input", actualizar);

form.addEventListener("submit", e => {
  e.preventDefault();
  if (!$("#nombre").value.trim()) {
    $("#error").hidden = false;
    $("#nombre").focus();
    return;
  }
  $("#error").hidden = true;
  window.open(waUrl(armarMensaje(), "personalizado"), "_blank", "noopener");
});

/* ===== Inicio ===== */
renderRamos();
pintarFecha();
$("#anio").textContent = new Date().getFullYear();
const min = new Date(); min.setDate(min.getDate() + 1);
$("#fecha").min = min.toISOString().slice(0, 10);
pintarPresupuestos();
actualizar();
