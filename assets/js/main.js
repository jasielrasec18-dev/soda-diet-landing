/* =========================================================
   Soda — scripts compartilhados por todas as páginas
   ========================================================= */
(function () {
    const ASSETS = window.SODA_ASSETS;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    /* ---------- Menu mobile ---------- */
    const header = document.querySelector('.header');
    const toggle = document.querySelector('.menu-toggle');

    if (header && toggle) {
        toggle.addEventListener('click', () => {
            const open = header.classList.toggle('menu-open');
            toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
        });

        header.querySelectorAll('.nav-item').forEach(link => {
            link.addEventListener('click', () => {
                header.classList.remove('menu-open');
                toggle.setAttribute('aria-expanded', 'false');
            });
        });

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                header.classList.remove('menu-open');
                toggle.setAttribute('aria-expanded', 'false');
            }
        });

        window.addEventListener('resize', () => {
            if (window.innerWidth > 960) header.classList.remove('menu-open');
        });
    }

    /* ---------- Header com fundo ao rolar (páginas internas) ---------- */
    if (header) {
        const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 30);
        onScroll();
        window.addEventListener('scroll', onScroll, { passive: true });
    }

    /* ---------- Bolhas ---------- */
    const bubblesContainer = document.getElementById('bubbles-container');

    function createBubble() {
        if (!bubblesContainer || document.hidden) return;
        const bubble = document.createElement('img');
        bubble.src = ASSETS + '/bubble.png';
        bubble.alt = '';
        bubble.className = 'bubble-img';
        const size = Math.random() * 20 + 10 + 'px';
        bubble.style.width = size;
        bubble.style.height = 'auto';
        bubble.style.left = Math.random() * 100 + '%';
        bubble.style.bottom = '-50px';
        bubble.style.opacity = Math.random() * 0.4 + 0.2;

        const duration = Math.random() * 6 + 4;
        bubble.style.animation = `floatUpImg ${duration}s linear forwards`;

        bubblesContainer.appendChild(bubble);
        setTimeout(() => bubble.remove(), duration * 1000);
    }

    if (!reduceMotion) setInterval(createBubble, 400);

    /* ---------- Imagens: tenta de novo uma vez e esconde se falhar ---------- */
    document.querySelectorAll('img[data-retry]').forEach(img => {
        img.addEventListener('error', () => {
            if (!img.dataset.retried) {
                img.dataset.retried = '1';
                img.src = img.src.split('?')[0] + '?retry=' + Date.now();
            } else {
                img.style.visibility = 'hidden';
            }
        });
    });

    /* ---------- Revelar elementos ao rolar ---------- */
    const revealItems = document.querySelectorAll('.reveal');
    if ('IntersectionObserver' in window && revealItems.length) {
        const revealObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('in-view');
                    revealObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.15 });
        revealItems.forEach(el => revealObserver.observe(el));
    } else {
        revealItems.forEach(el => el.classList.add('in-view'));
    }

    /* ---------- Modelos decorativos: parallax + flutuação ---------- */
    const decos = document.querySelectorAll('.deco');
    if (decos.length) {
        const mouse = { x: 0, y: 0 };
        const current = { x: 0, y: 0 };

        window.addEventListener('pointermove', (e) => {
            mouse.x = (e.clientX / window.innerWidth) - 0.5;
            mouse.y = (e.clientY / window.innerHeight) - 0.5;
        });

        function animateDecos() {
            const time = Date.now() * 0.001;
            current.x += (mouse.x - current.x) * 0.05;
            current.y += (mouse.y - current.y) * 0.05;
            const scrollShift = window.scrollY;

            decos.forEach((el, i) => {
                const depth = parseFloat(el.dataset.depth) || 40;
                const dur = [7, 9, 6, 11, 8, 10][i % 6];
                const phase = (time + i * 0.9) * (Math.PI * 2 / dur);
                const floatY = reduceMotion ? 0 : Math.sin(phase) * 15;
                const angle = reduceMotion ? 0 : Math.cos(phase) * 8 + time * 6 * (i % 2 ? 1 : -1);
                const x = current.x * depth;
                const y = current.y * depth + floatY - scrollShift * (depth / 400);
                el.style.transform = `translate(${x}px, ${y}px) rotate(${angle}deg)`;
            });

            requestAnimationFrame(animateDecos);
        }
        animateDecos();
    }

    /* ---------- Ano no rodapé ---------- */
    document.querySelectorAll('[data-year]').forEach(el => {
        el.textContent = new Date().getFullYear();
    });
})();
