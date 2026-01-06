// MODALES DE PAGO
function abrirPago(metodo) {
    const modal = document.getElementById("miModalPago");
    const titulo = document.getElementById("titulo-pago");
    const imagen = document.getElementById("imagen-pago");
    const instruccion = document.getElementById("instruccion-pago");

    if (metodo === 'Yape') {
        titulo.innerText = "Paga con Yape";
        imagen.src = "imagen/qr-yape.jpg"; // Asegúrate de que esta ruta sea correcta
        imagen.style.display = "block";
        instruccion.innerText = "Escanea el QR y envíanos la captura.";
    } else {
        titulo.innerText = "Pago Físico";
        imagen.style.display = "none";
        instruccion.innerText = "Paga en efectivo al recoger en tienda.";
    }
    modal.style.display = "block";
}

function cerrarPago() {
    document.getElementById("miModalPago").style.display = "none";
}

// Cerrar el modal si el usuario hace clic fuera de la caja blanca
window.onclick = function(event) {
    const modal = document.getElementById("miModalPago");
    if (event.target == modal) {
        modal.style.display = "none";
    }
}