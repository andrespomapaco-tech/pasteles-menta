// js/personalizar.js
(function() {
    'use strict';

    const PRECIO_BASE = 16990;

    // Estado de selección
    const state = {
        size: null,
        sizePrice: 0,
        flavor: null,
        flavorPrice: 0,
        topping: null,
        toppingPrice: 0,
        message: '',
        extras: {
            velitas: false,
            tarjeta: false,
            globo: false
        },
        extrasPrice: 0
    };

    // Referencias
    const resumenTamano = document.getElementById('resumenTamano');
    const resumenSabor = document.getElementById('resumenSabor');
    const resumenTopping = document.getElementById('resumenTopping');
    const resumenMensaje = document.getElementById('resumenMensaje');
    const extrasResumen = document.getElementById('extrasResumen');
    const precioTotal = document.getElementById('precioTotal');
    const mensajeInput = document.getElementById('mensajePastel');
    const charCount = document.getElementById('charCount');

    // Contador de caracteres
    mensajeInput.addEventListener('input', () => {
        charCount.textContent = mensajeInput.value.length;
        state.message = mensajeInput.value;
        if (mensajeInput.value.length > 0) {
            resumenMensaje.style.display = 'flex !important';
        }
        document.getElementById('txtMensaje').textContent = mensajeInput.value || '-';
        calcularTotal();
    });

    // Selección de tamaño
    document.querySelectorAll('.size-option').forEach(option => {
        option.addEventListener('click', function() {
            document.querySelectorAll('.size-option').forEach(o => o.classList.remove('selected'));
            this.classList.add('selected');
            state.size = this.dataset.size;
            state.sizePrice = parseInt(this.dataset.price);

            resumenTamano.style.display = 'flex !important';
            resumenTamano.style.setProperty('display', 'flex', 'important');
            document.getElementById('txtTamano').textContent = this.dataset.size;
            document.getElementById('precioTamano').textContent = '$' + state.sizePrice.toLocaleString();
            calcularTotal();
        });
    });

    // Selección de sabor
    document.querySelectorAll('.flavor-option').forEach(option => {
        option.addEventListener('click', function() {
            document.querySelectorAll('.flavor-option').forEach(o => o.classList.remove('selected'));
            this.classList.add('selected');
            state.flavor = this.dataset.flavor;
            state.flavorPrice = parseInt(this.dataset.price);

            resumenSabor.style.display = 'flex !important';
            resumenSabor.style.setProperty('display', 'flex', 'important');
            document.getElementById('txtSabor').textContent = this.dataset.flavor;
            document.getElementById('precioSabor').textContent = '$' + state.flavorPrice.toLocaleString();
            calcularTotal();
        });
    });

    // Selección de cobertura
    document.querySelectorAll('.topping-option').forEach(option => {
        option.addEventListener('click', function() {
            document.querySelectorAll('.topping-option').forEach(o => o.classList.remove('selected'));
            this.classList.add('selected');
            state.topping = this.dataset.topping;
            state.toppingPrice = parseInt(this.dataset.price);

            resumenTopping.style.display = 'flex !important';
            resumenTopping.style.setProperty('display', 'flex', 'important');
            document.getElementById('txtTopping').textContent = this.dataset.topping;
            document.getElementById('precioTopping').textContent = '$' + state.toppingPrice.toLocaleString();
            calcularTotal();
        });
    });

    // Extras
    document.getElementById('velitas').addEventListener('change', function() {
        state.extras.velitas = this.checked;
        actualizarExtras();
        calcularTotal();
    });

    document.getElementById('tarjeta').addEventListener('change', function() {
        state.extras.tarjeta = this.checked;
        actualizarExtras();
        calcularTotal();
    });

    document.getElementById('globo').addEventListener('change', function() {
        state.extras.globo = this.checked;
        actualizarExtras();
        calcularTotal();
    });

    function actualizarExtras() {
        let html = '';
        state.extrasPrice = 0;

        if (state.extras.velitas) {
            html += '<div class="d-flex justify-content-between mb-2"><span>Velitas mágicas</span><span>$2.000</span></div>';
            state.extrasPrice += 2000;
        }
        if (state.extras.tarjeta) {
            html += '<div class="d-flex justify-content-between mb-2"><span>Tarjeta de felicitación</span><span>$1.500</span></div>';
            state.extrasPrice += 1500;
        }
        if (state.extras.globo) {
            html += '<div class="d-flex justify-content-between mb-2"><span>Globo decorativo</span><span>$3.000</span></div>';
            state.extrasPrice += 3000;
        }

        extrasResumen.innerHTML = html;
    }

    function calcularTotal() {
        const total = PRECIO_BASE + state.sizePrice + state.flavorPrice + state.toppingPrice + state.extrasPrice;
        precioTotal.textContent = '$' + total.toLocaleString();
    }

    // Botón de WhatsApp
    document.getElementById('btnPedirPersonalizado').addEventListener('click', () => {
        const total = PRECIO_BASE + state.sizePrice + state.flavorPrice + state.toppingPrice + state.extrasPrice;

        let mensaje = `🌸 *PEDIDO PERSONALIZADO - Pasteles Menta* 🌸\n\n`;
        mensaje += `📏 *Tamaño:* ${state.size || 'No seleccionado'}\n`;
        mensaje += `🍰 *Sabor:* ${state.flavor || 'No seleccionado'}\n`;
        mensaje += `🎨 *Cobertura:* ${state.topping || 'No seleccionada'}\n`;

        if (state.message) {
            mensaje += `✍️ *Mensaje:* "${state.message}"\n`;
        }

        if (state.extras.velitas || state.extras.tarjeta || state.extras.globo) {
            mensaje += `🎁 *Extras:*\n`;
            if (state.extras.velitas) mensaje += `  - Velitas mágicas\n`;
            if (state.extras.tarjeta) mensaje += `  - Tarjeta de felicitación\n`;
            if (state.extras.globo) mensaje += `  - Globo decorativo\n`;
        }

        mensaje += `\n💰 *TOTAL: $${total.toLocaleString()}*\n\n`;
        mensaje += `¡Quiero hacer este pedido! 😊`;

        const url = `https://wa.me/75884984?text=${encodeURIComponent(mensaje)}`;
        window.open(url, '_blank');
    });

    // Inicializar
    calcularTotal();
})();
