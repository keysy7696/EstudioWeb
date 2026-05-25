// selección de elementos del DOM por su id//
const formulario = document.getElementById("formularioContacto");
const mensajeAlerta = document.getElementById("mensajeAlerta");

const inputNombre = document.getElementById("nombreCompleto");
const inputTelefono = document.getElementById("telefono");
const inputDocumento = document.getElementById("documento");
const inputCorreo = document.getElementById("correo");
const inputServicio = document.getElementById("servicio");
const inputMensaje = document.getElementById("mensaje");

//  envío //
formulario.addEventListener("submit", function(event) {
  
  // recargue//
  event.preventDefault();

  // validación //
  if (inputNombre.value === "" || inputTelefono.value === "" || inputDocumento.value === "" || inputCorreo.value === "" || inputServicio.value === "") {
    
   // alerta de error //
  mensajeAlerta.innerHTML = "<p class='alerta-mensaje error'>¡ Por favor, rellene todos los campos obligatorios!.</p>";
    
} else {
    
  // mensaje de éxito //
  mensajeAlerta.innerHTML = "<p class='alerta-mensaje exito'> ¡Solicitud enviada con éxito! Nos comunicaremos a la brevedad.</p>";

    // limpieza //
    inputNombre.value = "";
    inputTelefono.value = "";
    inputDocumento.value = "";
    inputCorreo.value = "";
    inputServicio.value = "";
    inputMensaje.value = "";
  }
});
