// Configuración para el observador de intersección
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

// Crear observador para animaciones al hacer scroll
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observar todas las tarjetas de actividades
document.querySelectorAll('.activity-card').forEach(card => {
    observer.observe(card);
});

// Animación de los puntos indicadores de fase
const dots = document.querySelectorAll('.phase-dot');
let currentDot = 0;

// Función para animar los puntos indicadores
function animatePhaseDots() {
    dots.forEach((dot, index) => {
        dot.classList.toggle('active', index <= currentDot);
    });
    currentDot = (currentDot + 1) % dots.length;
}

// Ejecutar animación de puntos cada 800ms
setInterval(animatePhaseDots, 800);

// Efectos hover mejorados para las tarjetas
document.querySelectorAll('.activity-card').forEach(card => {
    // Efecto al pasar el mouse por encima
    card.addEventListener('mouseenter', () => {
        card.style.background = 'rgba(255, 255, 255, 1)';
    });
    
    // Efecto al quitar el mouse
    card.addEventListener('mouseleave', () => {
        card.style.background = 'rgba(255, 255, 255, 0.95)';
    });
});

// Función para inicializar animaciones cuando se carga la página
document.addEventListener('DOMContentLoaded', () => {
    // Agregar clase de carga inicial a las tarjetas para animaciones escalonadas
    const cards = document.querySelectorAll('.activity-card');
    cards.forEach((card, index) => {
        card.style.animationDelay = `${index * 0.1}s`;
    });
    
    console.log('Página de Ingeniería de Software cargada correctamente');
    console.log(`Se han inicializado ${cards.length} tarjetas de actividades`);
});

// Función opcional para scroll suave a secciones (por si se agregan enlaces de navegación)
function smoothScrollTo(element) {
    element.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
    });
}

// Agregar efecto de paralaje ligero al header
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const header = document.querySelector('header');
    const rate = scrolled * -0.5;
    
    if (header) {
        header.style.transform = `translateY(${rate}px)`;
    }
});

// Función para detectar cuando todas las tarjetas son visibles
function checkAllCardsVisible() {
    const cards = document.querySelectorAll('.activity-card');
    const visibleCards = Array.from(cards).filter(card => {
        const rect = card.getBoundingClientRect();
        return rect.top < window.innerHeight && rect.bottom > 0;
    });
    
    if (visibleCards.length === cards.length) {
        console.log('Todas las actividades del desarrollo de software están visibles');
    }
}

// Verificar visibilidad de tarjetas al hacer scroll
window.addEventListener('scroll', checkAllCardsVisible);

// Función para resetear animaciones (útil para debugging)
function resetAnimations() {
    document.querySelectorAll('.activity-card').forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(50px)';
    });
    
    // Re-observar elementos
    document.querySelectorAll('.activity-card').forEach(card => {
        observer.observe(card);
    });
}

// Hacer la función de reset disponible globalmente para debugging
window.resetAnimations = resetAnimations;