// Escribe el número de MIRUS con código de país, sin +, espacios ni guiones.
// Si queda vacío, WhatsApp permite elegir el chat de MIRUS manualmente.
const NUMERO_WHATSAPP = 593978818784"";
const formulario = document.querySelector("#request");
const video = document.querySelector("#video");
const fecha = document.querySelector("#date");
const boton = formulario.querySelector("button");
const nombre = document.querySelector("#file-name");
const errorVideo = document.querySelector("#file-error");
const errorFecha = document.querySelector("#date-error");

// Usamos el día de Quito porque allí está la pantalla.
const calendarioQuito = new Intl.DateTimeFormat("en-CA", {
  timeZone: "America/Guayaquil", year: "numeric", month: "2-digit", day: "2-digit"
});
const fechaLegible = new Intl.DateTimeFormat("es-EC", {
  timeZone: "UTC", day: "numeric", month: "long", year: "numeric"
});

function actualizarFormulario() {
  fecha.min = calendarioQuito.format(new Date());
  const archivo = video.files[0];
  const mp4 = archivo && /\.mp4$/i.test(archivo.name) &&
    (!archivo.type || ["video/mp4", "application/mp4", "application/octet-stream"].includes(archivo.type));
  nombre.textContent = archivo ? archivo.name : "Seleccionar video";
  errorVideo.textContent = archivo && !mp4 ? "Selecciona un video en formato MP4." : "";
  video.setCustomValidity(errorVideo.textContent);
  errorFecha.textContent = fecha.validity.rangeUnderflow ? "Elige hoy o una fecha posterior." : "";
  boton.disabled = !(mp4 && fecha.value && fecha.validity.valid);
}

video.addEventListener("change", actualizarFormulario);
fecha.addEventListener("input", actualizarFormulario);
window.addEventListener("pageshow", actualizarFormulario);
window.addEventListener("focus", actualizarFormulario);
actualizarFormulario();

formulario.addEventListener("submit", (evento) => {
  evento.preventDefault();
  actualizarFormulario();
  if (boton.disabled) return;

  // Solo el nombre del archivo se incluye en el mensaje.
  const mensaje = [
    "Hola, MIRUS OOH. Solicito cambiar mi video publicitario.",
    "Archivo: " + video.files[0].name,
    "Fecha solicitada: " + fechaLegible.format(fecha.valueAsDate),
    "Pantalla LED de 4 × 3 metros: San José de Morán, Calderón, Quito."
  ].join("\n");
  window.open("https://wa.me/" + NUMERO_WHATSAPP + "?text=" + encodeURIComponent(mensaje),
    "_blank", "noopener,noreferrer");
});
