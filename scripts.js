document.addEventListener('DOMContentLoaded', () => {
    
    const reveals = document.querySelectorAll('.reveal');
    
    const revealOnScroll = () => {
        const windowHeight = window.innerHeight;
        const elementVisible = 150;

        reveals.forEach((reveal) => {
            const elementTop = reveal.getBoundingClientRect().top;
            if (elementTop < windowHeight - elementVisible) {
                reveal.classList.add('active');
            }
        });
    };

    window.addEventListener('scroll', revealOnScroll);
    revealOnScroll(); 

    const toggleBtn = document.getElementById('darkModeBtn');
    const currentTheme = localStorage.getItem('theme');

    if (currentTheme === 'dark') {
        document.body.classList.add('dark-mode');
        if(toggleBtn) updateBtnStyle(true);
    }

    if (toggleBtn) {
        toggleBtn.addEventListener('click', () => {
            document.body.classList.toggle('dark-mode');
            const isDark = document.body.classList.contains('dark-mode');
            localStorage.setItem('theme', isDark ? 'dark' : 'light');
            updateBtnStyle(isDark);
        });
    }

    function updateBtnStyle(isDark) {
        toggleBtn.innerHTML = isDark ? '☀️' : '🌙';
        toggleBtn.className = isDark ? 'btn btn-outline-warning btn-sm' : 'btn btn-outline-dark btn-sm';
    }

    const btnCalcular = document.querySelector('#btnCalcularCotizacion');
    if (btnCalcular) {
        btnCalcular.addEventListener('click', () => {
            const precioUnitario = 99;
            const cantidad = parseInt(document.getElementById('cantidad').value) || 0;
            const envioSelect = document.getElementById('envio');
            const costoEnvio = parseInt(envioSelect.value) || 0;

            if (cantidad < 1) {
                alert("Por favor, selecciona al menos 1 dispositivo.");
                return;
            }

            const total = (cantidad * precioUnitario) + costoEnvio;
            const resultadoEl = document.getElementById('resultado');
            let currentVal = 0;
            const step = Math.ceil(total / 20);
            
            const timer = setInterval(() => {
                currentVal += step;
                if (currentVal >= total) {
                    currentVal = total;
                    clearInterval(timer);
                }
                resultadoEl.innerText = "$" + currentVal;
            }, 20);
        });
    }

    const forms = document.querySelectorAll('form');
    forms.forEach(form => {
        if(form.id !== 'cotizadorForm') {
            form.addEventListener('submit', (e) => {
                e.preventDefault();
                const btn = form.querySelector('button[type="submit"]');
                const originalText = btn.innerText;
                
                btn.disabled = true;
                btn.innerText = "Enviando...";
                
                setTimeout(() => {
                    if (form.id === 'reviewForm') {
                        const autor = document.getElementById('autorInput').value;
                        const texto = document.getElementById('textoInput').value;
                        const lista = document.getElementById('listaResenas');
                        const nuevaResena = document.createElement('div');
                        nuevaResena.className = 'card mb-3 reveal active';
                        nuevaResena.innerHTML = `<div class="card-body"><h5 class="card-title text-success">${autor}</h5><p class="card-text">"${texto}"</p></div>`;
                        lista.insertBefore(nuevaResena, lista.firstChild);
                    } else {
                        alert("¡Recibido! Nuestros gatos están procesando tu solicitud.");
                    }
                    
                    form.reset();
                    btn.disabled = false;
                    btn.innerText = originalText;
                    
                    const modalEl = document.getElementById('contactoModal');
                    if(modalEl) {
                        const modal = bootstrap.Modal.getInstance(modalEl);
                        if(modal) modal.hide();
                    }
                }, 1000);
            });
        }
    });
});