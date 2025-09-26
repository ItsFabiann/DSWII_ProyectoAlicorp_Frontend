// Fade-in Específico para Home
window.addEventListener('load', () => {
    const elements = document.querySelectorAll('.fade-in');
    elements.forEach((el, index) => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        setTimeout(() => {
            el.style.transition = 'opacity 1s ease-in-out, transform 1s ease-in-out';
            el.style.opacity = '1';
            el.style.transform = 'translateY(0)';
        }, index * 200);  // Secuencial: jumbotron primero, cards después
    });
});