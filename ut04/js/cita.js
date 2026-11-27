const formulario = document.getElementById("formCita");
const fecha = document.getElementById("fecha");
const clave = document.getElementById("clave");
const confirmar = document.getElementById("confirmar");
const crearCuenta = document.getElementById("crearCuenta");
const cuenta = document.getElementById("cuenta");
const averia = document.getElementById("averia");
const contador = document.getElementById("contador");
const dni = document.getElementById("dni");
const mensaje = document.getElementById("mensaje");
const website = document.getElementById("website");

// 1. Establecer mañana como fecha mínima
const manana = new Date();
manana.setDate(manana.getDate() + 1);

const anio = manana.getFullYear();
const mes = String(manana.getMonth() + 1).padStart(2, "0");
const dia = String(manana.getDate()).padStart(2, "0");

fecha.min = `${anio}-${mes}-${dia}`;

// 2. Impedir las citas en domingo
function comprobarFecha() {
  fecha.setCustomValidity("");

  if (fecha.value) {
    const [a, m, d] = fecha.value.split("-").map(Number);
    const seleccionada = new Date(a, m - 1, d);

    if (seleccionada.getDay() === 0) {
      fecha.setCustomValidity("El taller cierra los domingos.");
    }
  }
}

fecha.addEventListener("input", comprobarFecha);
fecha.addEventListener("change", comprobarFecha);

// 3. Habilitar la cuenta solo cuando se solicita
function actualizarCuenta() {
  cuenta.disabled = !crearCuenta.checked;

  if (crearCuenta.checked) {
    comprobarClaves();
    clave.focus();
  } else {
    clave.value = "";
    confirmar.value = "";
    confirmar.setCustomValidity("");
  }
}

crearCuenta.addEventListener("change", actualizarCuenta);

// 4. Comprobar que las contraseñas coinciden
function comprobarClaves() {
  confirmar.setCustomValidity("");

  if (
    crearCuenta.checked &&
    confirmar.value &&
    clave.value !== confirmar.value
  ) {
    confirmar.setCustomValidity("Las contraseñas no coinciden.");
  }
}

clave.addEventListener("input", comprobarClaves);
confirmar.addEventListener("input", comprobarClaves);

// Contador de caracteres de la avería
function actualizarContador() {
  contador.textContent = `${averia.value.length} / 500 caracteres`;
}

averia.addEventListener("input", actualizarContador);

// Ampliación 1: comprobar la letra del DNI
function comprobarDNI() {
  dni.setCustomValidity("");

  const valor = dni.value.toUpperCase();

  if (!/^[0-9]{8}[A-Z]$/.test(valor)) {
    return;
  }

  const letras = "TRWAGMYFPDXBNJZSQVHLCKE";
  const numero = Number(valor.slice(0, 8));
  const letraCorrecta = letras[numero % 23];

  if (valor.charAt(8) !== letraCorrecta) {
    dni.setCustomValidity("La letra del DNI no es correcta.");
  }
}

dni.addEventListener("input", comprobarDNI);

// Comprobaciones antes del envío
formulario.addEventListener("submit", function (evento) {
  comprobarFecha();
  comprobarClaves();
  comprobarDNI();

  mensaje.textContent = "";

  // Ampliación 2: campo trampa antispam
  if (website.value.trim() !== "") {
    evento.preventDefault();
    mensaje.textContent = "Envío bloqueado.";
    return;
  }

  if (!formulario.checkValidity()) {
    evento.preventDefault();
    formulario.reportValidity();
  }
});

// Restablecer las validaciones y el contador
formulario.addEventListener("reset", function () {
  fecha.setCustomValidity("");
  dni.setCustomValidity("");
  confirmar.setCustomValidity("");
  mensaje.textContent = "";

  setTimeout(function () {
    cuenta.disabled = !crearCuenta.checked;
    actualizarContador();
  }, 0);
});

// Estado inicial del formulario
cuenta.disabled = !crearCuenta.checked;
actualizarContador();
