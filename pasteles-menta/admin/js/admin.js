// js/admin.js
(function() {
    'use strict';

    // Login
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const username = document.getElementById('username').value;
            const password = document.getElementById('password').value;

            // Credenciales simples (cambiar en producción)
            if (username === 'admin' && password === 'admin123') {
                localStorage.setItem('adminLogged', 'true');
                window.location.href = 'dashboard.html';
            } else {
                document.getElementById('loginError').classList.remove('d-none');
            }
        });
    }

    // Dashboard - Verificar sesión
    if (window.location.pathname.includes('dashboard.html')) {
        if (localStorage.getItem('adminLogged') !== 'true') {
            window.location.href = 'index.html';
        }

        // Reloj
        function actualizarHora() {
            const ahora = new Date();
            document.getElementById('horaActual').textContent =
            ahora.toLocaleTimeString('es-CL', { hour: '2-digit', minute: '2-digit' });
        }
        actualizarHora();
        setInterval(actualizarHora, 60000);

        // Logout
        document.getElementById('logoutBtn').addEventListener('click', () => {
            localStorage.removeItem('adminLogged');
            window.location.href = 'index.html';
        });

        // Navegación del sidebar
        document.querySelectorAll('.sidebar-link').forEach(link => {
            link.addEventListener('click', function(e) {
                document.querySelectorAll('.sidebar-link').forEach(l => l.classList.remove('active'));
                this.classList.add('active');
            });
        });
    }

})();
