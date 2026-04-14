function iniciarSesion() {
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    
    // Aquí podrías validar que no estén vacíos
    if(email && password) {
        window.location.href = 'panel.html';
    } else {
        alert("Por favor completa los campos");
    }
}

// Escuchar la tecla Enter en el campo de contraseña
document.getElementById('password').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        iniciarSesion();
    }
});