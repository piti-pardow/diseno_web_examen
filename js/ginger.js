document.addEventListener('DOMContentLoaded', function () {
    'use strict';

    var botones = document.querySelectorAll('[data-filtro]');
    var categorias = ['tortas-clasicas', 'galletas', 'pedidos-especiales'];
    var estadoFiltro = document.getElementById('estado-filtro');
    var nombres = {
        todos: 'todas las categorías',
        'tortas-clasicas': 'tortas clásicas',
        galletas: 'galletas',
        'pedidos-especiales': 'pedidos especiales'
    };

    botones.forEach(function (boton) {
        boton.addEventListener('click', function () {
            var seleccion = boton.getAttribute('data-filtro');
            if (!Object.prototype.hasOwnProperty.call(nombres, seleccion)) return;

            categorias.forEach(function (id) {
                var seccion = document.getElementById(id);
                if (seccion) seccion.hidden = (seleccion !== 'todos' && seleccion !== id);
            });

            botones.forEach(function (otroBoton) {
                var activo = (otroBoton === boton);
                otroBoton.classList.toggle('activo', activo);
                otroBoton.setAttribute('aria-pressed', String(activo));
            });

            if (estadoFiltro) estadoFiltro.textContent = 'Mostrando ' + nombres[seleccion] + '.';
        });
    });

    var volverArriba = document.createElement('button');
    volverArriba.type = 'button';
    volverArriba.className = 'volver-arriba';
    volverArriba.setAttribute('aria-label', 'Volver al inicio de la página');
    volverArriba.setAttribute('title', 'Volver arriba');
    volverArriba.textContent = '↑';
    volverArriba.hidden = true;
    document.body.appendChild(volverArriba);

    function actualizarBoton() {
        volverArriba.hidden = window.scrollY < 300;
    }

    window.addEventListener('scroll', actualizarBoton, { passive: true });
    actualizarBoton();

    volverArriba.addEventListener('click', function () {
        var reducirMovimiento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        window.scrollTo({ top: 0, behavior: reducirMovimiento ? 'auto' : 'smooth' });
    });
});
