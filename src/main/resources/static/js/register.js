// Validación y Submit Mock para Registro
document.addEventListener('DOMContentLoaded', () => {
    const form = document.querySelector('form');
    const btnRegister = document.querySelector('.btn-register');
    const nombre = document.querySelector('#nombre');
    const email = document.querySelector('#email');
    const usuario = document.querySelector('#usuario');
    const password = document.querySelector('#password');
    const confirmPassword = document.querySelector('#confirmPassword');
    const terms = document.querySelector('#terms');
    const cvFile = document.querySelector('#cvFile');

    form.addEventListener('submit', (e) => {
        let isValid = true;
        let errorMsg = '';

        // Chequea vacíos
        if (!nombre.value.trim()) { isValid = false; errorMsg += 'Nombre requerido.\n'; }
        if (!email.value.trim()) { isValid = false; errorMsg += 'Email requerido.\n'; }
        if (!usuario.value.trim()) { isValid = false; errorMsg += 'Usuario requerido.\n'; }
        if (!password.value.trim()) { isValid = false; errorMsg += 'Contraseña requerida.\n'; }
        if (!confirmPassword.value.trim()) { isValid = false; errorMsg += 'Confirma contraseña.\n'; }
        if (!terms.checked) { isValid = false; errorMsg += 'Acepta términos.\n'; }

        // Email regex simple
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (email.value && !emailRegex.test(email.value)) {
            isValid = false;
            errorMsg += 'Email inválido.\n';
            email.focus();
        }

        // Password match y strength (min 8 chars)
        if (password.value && confirmPassword.value) {
            if (password.value !== confirmPassword.value) {
                isValid = false;
                errorMsg += 'Contraseñas no coinciden.\n';
                confirmPassword.focus();
            } else if (password.value.length < 8) {
                isValid = false;
                errorMsg += 'Contraseña min 8 caracteres.\n';
                password.focus();
            }
        }

        if (!isValid) {
            e.preventDefault();
            alert('Errores:\n' + errorMsg);
            return false;
        }

        // Mock Loading
        btnRegister.innerHTML = '<i class="fas fa-spinner fa-spin me-2"></i>Registrando...';
        btnRegister.disabled = true;

        // Simula delay (backend real: POST a /register)
        setTimeout(() => {
            alert('¡Registro exitoso! Redirigiendo... (Mock)');  // Remover en real
            // En real: Deja POST redirigir
        }, 2000);
    });

    // Focus auto en nombre
    nombre.focus();
});