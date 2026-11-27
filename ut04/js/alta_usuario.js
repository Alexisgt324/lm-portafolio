const formulario = document.getElementById("formAlta");
const nacimiento = document.getElementById("nacimiento");
const clave = document.getElementById("clave");
const confirmar = document.getElementById("confirmar");

// Comprobar que el usuario tiene al menos 16 años
function comprobarEdad() {
  nacimiento.setCustomValidity("");

  if (!nacimiento.value) return;

  const [a, m, d] = nacimiento.value.split("-").map(Number);
  const hoy = new Date();

  let edad = hoy.getFullYear() - a;

  if (
    hoy.getMonth() + 1 < m ||
    (hoy.getMonth() + 1 === m && hoy.getDate() < d)
  ) {
    edad--;
  }

  if (edad < 16) {
    nacimiento.setCustomValidity("Debes tener al menos 16 años.");
  }
}

// Comprobar que las contraseñas coinciden
function comprobarClaves() {
  confirmar.setCustomValidity("");

  if (confirmar.value && clave.value !== confirmar.value) {
    confirmar.setCustomValidity("Las contraseñas no coinciden.");
  }
}

nacimiento.addEventListener("input", comprobarEdad);
clave.addEventListener("input", comprobarClaves);
confirmar.addEventListener("input", comprobarClaves);

formulario.addEventListener("submit", function (evento) {
  comprobarEdad();
  comprobarClaves();

  if (!formulario.checkValidity()) {
    evento.preventDefault();
    formulario.reportValidity();
  }
});

formulario.addEventListener("reset", function () {
  nacimiento.setCustomValidity("");
  confirmar.setCustomValidity("");
});
