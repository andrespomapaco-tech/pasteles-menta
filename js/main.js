// js/main.js
(function() {
    'use strict';

    // ---------- REFERENCIAS ----------
    const navLinks = document.querySelectorAll('.navbar-nav .nav-link');
    const navbarCollapse = document.getElementById('navbarPrincipal');
    const bsCollapse = navbarCollapse ? new bootstrap.Collapse(navbarCollapse, { toggle: false }) : null;
    const themeToggle = document.getElementById('themeToggle');
    const body = document.body;

    // ---------- CONTADOR ANIMADO ----------
    function animateCounter(element, target, duration = 2000) {
        let start = 0;
        const increment = target / (duration / 16);

        function updateCounter() {
            start += increment;
            if (start < target) {
                element.textContent = Math.floor(start) + '+';
                requestAnimationFrame(updateCounter);
            } else {
                element.textContent = target + '+';
            }
        }
        updateCounter();
    }

    // ---------- TEMA CLARO/OSCURO ----------
    function setTheme(theme) {
        if (theme === 'dark') {
            body.classList.add('dark-mode');
            themeToggle.innerHTML = '<i class="bi bi-sun"></i><span class="d-md-inline d-none ms-1">Claro</span>';
            localStorage.setItem('pastelesMentaTheme', 'dark');
        } else {
            body.classList.remove('dark-mode');
            themeToggle.innerHTML = '<i class="bi bi-moon-stars"></i><span class="d-md-inline d-none ms-1">Oscuro</span>';
            localStorage.setItem('pastelesMentaTheme', 'light');
        }
    }

    // Inicializar tema guardado
    const savedTheme = localStorage.getItem('pastelesMentaTheme') || 'light';
    setTheme(savedTheme);

    themeToggle.addEventListener('click', () => {
        if (body.classList.contains('dark-mode')) {
            setTheme('light');
        } else {
            setTheme('dark');
        }
    });

    // ---------- SCROLL SUAVE + CIERRE MENÚ ----------
    function smoothScroll(targetElement) {
        if (!targetElement) return;
        const yOffset = -70;
        const y = targetElement.getBoundingClientRect().top + window.pageYOffset + yOffset;
        window.scrollTo({ top: y, behavior: 'smooth' });
    }

    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            if (this.getAttribute('href') === '#') return;
            e.preventDefault();
            const hash = this.getAttribute('href');
            const targetId = hash.substring(1);
            const targetEl = document.getElementById(targetId);

            if (targetEl) {
                smoothScroll(targetEl);
                if (navbarCollapse && navbarCollapse.classList.contains('show')) {
                    bsCollapse.hide();
                }
                navLinks.forEach(l => l.classList.remove('active'));
                this.classList.add('active');
            }
        });
    });

    // activar enlace según scroll
    const sections = document.querySelectorAll('section[id]');
    function activateNavOnScroll() {
        let current = '';
        const scrollPos = window.pageYOffset + 150;
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
                current = section.getAttribute('id');
            }
        });
        navLinks.forEach(link => {
            link.classList.remove('active');
            const href = link.getAttribute('href');
            if (href && href.substring(1) === current) {
                link.classList.add('active');
            }
        });
    }
    window.addEventListener('scroll', activateNavOnScroll);

    // ---------- ANIMACIONES AL SCROLL ----------
    const animatedElements = document.querySelectorAll(
        '#productos .col, #promociones .col-md-6, #testimonios .col-md-4, #quienes-somos .row, .contact-card, .footer, .testimonial-card'
    );
    animatedElements.forEach(el => el.classList.add('fade-in-section'));

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');

                // Activar contadores cuando sean visibles
                const counters = entry.target.querySelectorAll('.counter');
                counters.forEach(counter => {
                    const target = parseInt(counter.getAttribute('data-target'));
                    if (target && !counter.classList.contains('counted')) {
                        animateCounter(counter, target);
                        counter.classList.add('counted');
                    }
                });

                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.15 });

    animatedElements.forEach(el => observer.observe(el));

    const heroText = document.querySelector('.hero-section .container');
    if (heroText) {
        heroText.classList.add('fade-in-section');
        observer.observe(heroText);
    }

    // visible inicial
    setTimeout(() => {
        animatedElements.forEach(el => {
            const rect = el.getBoundingClientRect();
            if (rect.top < window.innerHeight * 0.85 && rect.bottom > 0) {
                el.classList.add('is-visible');
                observer.unobserve(el);
            }
        });
    }, 150);

    // ---------- BOTÓN VOLVER ARRIBA ----------
    const backToTopButton = document.createElement('button');
    backToTopButton.innerHTML = '<i class="bi bi-arrow-up"></i>';
    backToTopButton.className = 'btn btn-mint rounded-circle position-fixed shadow-sm back-to-top';
    backToTopButton.style.cssText = 'width: 50px; height: 50px; display: none; z-index: 999; bottom: 100px; left: 25px;';
    document.body.appendChild(backToTopButton);

    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 300) {
            backToTopButton.style.display = 'block';
        } else {
            backToTopButton.style.display = 'none';
        }
    });

    backToTopButton.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // ---------- TOOLTIPS DE BOOTSTRAP ----------
    const tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
    tooltipTriggerList.map(function (tooltipTriggerEl) {
        return new bootstrap.Tooltip(tooltipTriggerEl);
    });
    // ============ LIGHTBOX ============
    function initLightbox() {
        // Crear overlay del lightbox
        const overlay = document.createElement('div');
        overlay.className = 'lightbox-overlay';
        overlay.innerHTML = `
        <div class="lightbox-content">
        <span class="lightbox-close">&times;</span>
        <button class="lightbox-prev">&lsaquo;</button>
        <img src="" alt="Lightbox">
        <button class="lightbox-next">&rsaquo;</button>
        <div class="lightbox-counter"></div>
        </div>
        `;
        document.body.appendChild(overlay);

        const lightboxImg = overlay.querySelector('img');
        const closeBtn = overlay.querySelector('.lightbox-close');
        const prevBtn = overlay.querySelector('.lightbox-prev');
        const nextBtn = overlay.querySelector('.lightbox-next');
        const counter = overlay.querySelector('.lightbox-counter');

        // Colección de imágenes clickeables
        let images = [];
        let currentIndex = 0;

        // Recolectar todas las imágenes clickeables
        function collectImages() {
            images = Array.from(document.querySelectorAll(
                '.product-card .card-img-top, .instagram-grid img, .hero-cake-img'
            ));
        }

        function openLightbox(index) {
            collectImages();
            currentIndex = index;
            updateLightbox();
            overlay.classList.add('active');
            document.body.style.overflow = 'hidden';
        }

        function closeLightbox() {
            overlay.classList.remove('active');
            document.body.style.overflow = '';
        }

        function updateLightbox() {
            lightboxImg.src = images[currentIndex].src;
            lightboxImg.alt = images[currentIndex].alt;
            counter.textContent = `${currentIndex + 1} / ${images.length}`;

            // Mostrar/ocultar botones según posición
            prevBtn.style.display = currentIndex === 0 ? 'none' : 'flex';
            nextBtn.style.display = currentIndex === images.length - 1 ? 'none' : 'flex';
        }

        function nextImage() {
            if (currentIndex < images.length - 1) {
                currentIndex++;
                updateLightbox();
            }
        }

        function prevImage() {
            if (currentIndex > 0) {
                currentIndex--;
                updateLightbox();
            }
        }

        // Event listeners
        closeBtn.addEventListener('click', closeLightbox);
        overlay.addEventListener('click', (e) => {
            if (e.target === overlay) closeLightbox();
        });
            prevBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                prevImage();
            });
            nextBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                nextImage();
            });

            // Teclado
            document.addEventListener('keydown', (e) => {
                if (!overlay.classList.contains('active')) return;
                if (e.key === 'Escape') closeLightbox();
                if (e.key === 'ArrowRight') nextImage();
                if (e.key === 'ArrowLeft') prevImage();
            });

                // Click en imágenes
                document.addEventListener('click', (e) => {
                    const img = e.target.closest('.product-card .card-img-top, .instagram-grid img, .hero-cake-img');
                    if (img) {
                        collectImages();
                        const index = images.indexOf(img);
                        if (index !== -1) openLightbox(index);
                    }
                });
    }

    // Iniciar lightbox
    initLightbox();
})();
