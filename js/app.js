// Menú móvil
(function () {
    var btn = document.getElementById('navToggle');
    var lista = document.getElementById('navLista');
    if (!btn || !lista) return;
    btn.addEventListener('click', function () {
        var abierto = lista.classList.toggle('abierto');
        btn.setAttribute('aria-expanded', abierto ? 'true' : 'false');
    });
})();

// Animación de aparición al hacer scroll
(function () {
    var items = document.querySelectorAll('.revelar');
    if (!('IntersectionObserver' in window)) { items.forEach(function (i) { i.classList.add('visible'); }); return; }
    var obs = new IntersectionObserver(function (entradas) {
        entradas.forEach(function (en) {
            if (en.isIntersecting) { en.target.classList.add('visible'); obs.unobserve(en.target); }
        });
    }, { threshold: 0.12 });
    items.forEach(function (i) { obs.observe(i); });
})();

// Visor de capturas (clic para ampliar)
(function () {
    var enlaces = document.querySelectorAll('a.zoom');
    if (!enlaces.length) return;
    var visor = document.createElement('div');
    visor.className = 'visor';
    visor.innerHTML = '<button class="visor__cerrar" aria-label="Cerrar">×</button><img alt=""><p></p>';
    document.body.appendChild(visor);
    var img = visor.querySelector('img'), pie = visor.querySelector('p');
    function cerrar() { visor.classList.remove('abierto'); }
    enlaces.forEach(function (a) {
        a.addEventListener('click', function (e) {
            e.preventDefault();
            img.src = a.getAttribute('href');
            pie.textContent = a.getAttribute('data-pie') || '';
            visor.classList.add('abierto');
        });
    });
    visor.addEventListener('click', cerrar);
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') cerrar(); });
})();
