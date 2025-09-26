// Validación y Submit Mock para Login
document.addEventListener('DOMContentLoaded', () => {
    const form = document.querySelector('form');
    const btnLogin = document.querySelector('.btn-login');
    const username = document.querySelector('#username');
    const password = document.querySelector('#password');

    form.addEventListener('submit', (e) => {
        const userValue = username.value.trim();
        const passValue = password.value.trim();

        if (!userValue || !passValue) {
            e.preventDefault();
            alert('Por favor, ingresa tu usuario y contraseña.');  // Mock error
            username.focus();
            return false;
        }

        // Mock Loading
        btnLogin.innerHTML = '<i class="fas fa-spinner fa-spin me-2"></i>Iniciando Sesión...';
        btnLogin.disabled = true;

        // Simula delay (backend real: POST a /login)
        setTimeout(() => {
            alert('¡Login exitoso! Redirigiendo... (Mock)');  // Remover en real
            // En real: No alert, deja que POST redirija
        }, 1500);

        // No preventDefault aquí – deja submit (pero mock alert)
    });

    // Focus auto en username
    username.focus();
});