// Botón copiar en Dev Notes
document.querySelectorAll('.btn-copiar').forEach(btn => {
    btn.addEventListener('click', () => {
        const codigo = btn.parentElement.querySelector('code').innerText;
        navigator.clipboard.writeText(codigo).then(() => {
            btn.textContent = '¡Copiado!';
            setTimeout(() => btn.textContent = 'Copiar', 1500);
        });
    });
});

// Menú hamburguesa
const botonMenu = document.querySelector('.menu-toggle');
const listaMenu = document.querySelector('.navbar ul');

botonMenu.addEventListener('click', () => {
    const abierto = listaMenu.classList.toggle('abierto');
    botonMenu.setAttribute('aria-expanded', abierto);
});

listaMenu.querySelectorAll('a').forEach(enlace => {
    enlace.addEventListener('click', () => {
        listaMenu.classList.remove('abierto');
        botonMenu.setAttribute('aria-expanded', 'false');
    });
});

// Enlace activo según la sección visible
const secciones = document.querySelectorAll('header[id], section[id]');
const enlaces = document.querySelectorAll('.navbar ul a');

const observadorMenu = new IntersectionObserver(entradas => {
    entradas.forEach(entrada => {
        if (entrada.isIntersecting) {
            enlaces.forEach(a => {
                a.classList.toggle('activo', a.getAttribute('href') === '#' + entrada.target.id);
            });
        }
    });
}, { rootMargin: '-45% 0px -50% 0px' });

secciones.forEach(seccion => observadorMenu.observe(seccion));

// Aparición suave al hacer scroll
const elementos = document.querySelectorAll(
    'section h2, .card, .stat, .timeline-item, .contacto-item, .skills-grupo, .subtitulo'
);

const observadorReveal = new IntersectionObserver((entradas, obs) => {
    entradas.forEach(entrada => {
        if (entrada.isIntersecting) {
            entrada.target.classList.add('visible');
            obs.unobserve(entrada.target);
            // Se quita la clase al terminar para no interferir con los efectos hover
            setTimeout(() => entrada.target.classList.remove('reveal', 'visible'), 800);
        }
    });
}, { threshold: 0.15 });

elementos.forEach(el => {
    el.classList.add('reveal');
    observadorReveal.observe(el);
});

// Botón volver arriba
const botonArriba = document.querySelector('.volver-arriba');

window.addEventListener('scroll', () => {
    botonArriba.classList.toggle('visible', window.scrollY > 500);
});