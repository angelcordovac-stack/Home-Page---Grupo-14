function showScreen(id) {
    // Desactiva todas las pantallas
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    // Activa la pantalla seleccionada
    const target = document.getElementById('screen-' + id);
    if(target) {
        target.classList.add('active');
        window.scrollTo(0, 0);
    }
}

function openModal(nombre) {
    document.getElementById('nombre-tecnico-modal').innerText = nombre;
    document.getElementById('modal-confirmacion').style.display = 'block';
}

function closeModal() {
    document.getElementById('modal-confirmacion').style.display = 'none';
}

function confirmarAsignacion() {
    closeModal();
    alert("Ticket asignado exitosamente. Se ha notificado al técnico.");
    showScreen('registro');
}

// Cerrar modal al hacer clic fuera
window.onclick = function(event) {
    let modal = document.getElementById('modal-confirmacion');
    if (event.target == modal) closeModal();
}