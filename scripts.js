const toggleBtn = document.getElementById('darkModeBtn');
        const heroSection = document.getElementById('hero');
        
        toggleBtn.addEventListener('click', () => {
            document.body.classList.toggle('dark-mode');
            
           
            if (document.body.classList.contains('dark-mode')) {
                heroSection.classList.remove('bg-light');
                heroSection.classList.add('bg-dark');
                toggleBtn.textContent = '☀️ Modo Claro';
                toggleBtn.classList.replace('btn-outline-light', 'btn-outline-warning');
            } else {
                heroSection.classList.remove('bg-dark');
                heroSection.classList.add('bg-light');
                toggleBtn.textContent = '🌙 Modo Oscuro';
                toggleBtn.classList.replace('btn-outline-warning', 'btn-outline-light');
            }
        });

        const form = document.getElementById('contactForm');
        
        form.addEventListener('submit', (e) => {
            e.preventDefault(); 
            
            const catName = document.getElementById('catName').value;
            
            const modalElement = document.getElementById('contactoModal');
            const modalInstance = bootstrap.Modal.getInstance(modalElement);
            modalInstance.hide();

            alert(`¡Genial! Hemos anotado el pedido para ${catName}.`);
            form.reset();
        });
        document.getElementById('reviewForm').addEventListener('submit', function(e) {
            e.preventDefault();

            
            const autor = document.getElementById('autorInput').value;
            const texto = document.getElementById('textoInput').value;

            
            const nuevaResena = document.createElement('div');
            nuevaResena.className = 'card mb-3 border-success'; 
            nuevaResena.innerHTML = `
                <div class="card-body">
                    <h5 class="card-title text-success">${autor} (Reciente)</h5>
                    <p class="card-text">${texto}</p>
                </div>
            `;

         
            document.getElementById('listaResenas').prepend(nuevaResena);

         
            document.getElementById('reviewForm').reset();
        });
          function calcularTotal() {
            const precioUnitario = 99;
          
            const cantidad = parseInt(document.getElementById('cantidad').value) || 0;
            const costoEnvio = parseInt(document.getElementById('envio').value) || 0;

            const subtotal = cantidad * precioUnitario;
            const total = subtotal + costoEnvio;

            document.getElementById('resultado').innerText = "$" + total;
        }
        const images = document.querySelectorAll('.img-hover-zoom');

        images.forEach(img => {
            img.addEventListener('mouseover', () => {
                img.style.transform = "scale(1.1)"; 
            });
            img.addEventListener('mouseout', () => {
                img.style.transform = "scale(1)"; 
            });
        });