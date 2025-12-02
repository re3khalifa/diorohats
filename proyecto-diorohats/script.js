document.addEventListener('DOMContentLoaded', () => {
    // 1. LÓGICA PARA AÑADIR PRODUCTOS AL CARRITO
    const addButtons = document.querySelectorAll('.btn-add-to-cart');

    addButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            e.preventDefault(); // Evita que el enlace recargue la página

            const card = e.target.closest('.product-card');
            if (!card) return;

            // Extraer datos del producto de la tarjeta
            const name = card.querySelector('h3').textContent;
            // Aseguramos que el precio se limpie correctamente (remueve '$' y ',' si existen)
            const priceText = card.querySelector('p').textContent.replace('$', '').replace(',', '').trim();
            const price = parseFloat(priceText);

            // Obtener el carrito actual del localStorage
            let cart = JSON.parse(localStorage.getItem('diorohats_cart')) || [];

            // Verificar si el producto ya está en el carrito
            const existingProductIndex = cart.findIndex(item => item.name === name);

            if (existingProductIndex > -1) {
                // Si existe, solo aumentar la cantidad (simulación)
                cart[existingProductIndex].quantity += 1;
            } else {
                // Si no existe, agregarlo
                cart.push({
                    name: name,
                    price: price,
                    quantity: 1
                });
            }

            // Guardar el carrito actualizado
            localStorage.setItem('diorohats_cart', JSON.stringify(cart));

            // Feedback al usuario (simulación)
            alert(`"${name}" añadido al carrito.`);
        });
    });

    // 2. LÓGICA PARA MOSTRAR PRODUCTOS Y CONFIGURAR FILTROS/CARRITO

    // Inicializar renderizado del carrito si estamos en la página del carrito
    if (document.body.id === 'carrito-page') {
        renderCart();
    }
    
    // Inicializar filtros si estamos en la página del catálogo
    if (document.body.id === 'catalogo-page') {
        setupBrandFilter();
    }

    // --- NUEVA LÓGICA PARA SIMULAR EL ENVÍO DEL FORMULARIO DE CONTACTO ---
    const contactForm = document.getElementById('contact-form');
    const contactSection = document.getElementById('contact-section'); 

    if (contactForm && contactSection) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault(); // CLAVE: Detiene el envío real del formulario

            // Pequeño retraso para simular el proceso de envío (mejor UX)
            setTimeout(() => {
                 // 1. Crear el mensaje de éxito
                const successMessage = document.createElement('div');
                successMessage.innerHTML = `
                    <h2 style="color: var(--color-amarillo); margin-top: 30px;">¡Mensaje Enviado con Éxito!</h2>
                    <p style="color: var(--color-gris-claro);">
                        Gracias por contactarnos. Responderemos a tu consulta en breve.
                    </p>
                    <button onclick="window.location.reload()" class="btn-primary" style="margin-top: 20px;">
                        Enviar Nuevo Mensaje
                    </button>
                `;
                successMessage.style.padding = '40px';
                successMessage.style.backgroundColor = 'var(--color-gris-oscuro)';
                successMessage.style.borderRadius = '8px';
                successMessage.style.maxWidth = '600px';
                successMessage.style.margin = '0 auto';

                // 2. Reemplazar el formulario por el mensaje
                
                // Limpiamos y preparamos la sección
                contactSection.innerHTML = '';
                contactSection.style.display = 'flex';
                contactSection.style.flexDirection = 'column';
                contactSection.style.alignItems = 'center';

                // Añadimos el título y luego el mensaje centrado
                const title = document.createElement('h1');
                title.textContent = 'Contáctanos';
                title.style.color = 'var(--color-blanco)';
                title.style.marginBottom = '2rem';
                
                contactSection.appendChild(title);
                contactSection.appendChild(successMessage);
                
            }, 500); // El mensaje aparece después de 0.5 segundos
        });
    }

}); // FIN de DOMContentLoaded

// 3. Funciones de Carrito (Permanecen como funciones globales)

// Función para renderizar el contenido del carrito
function renderCart() {
    const cartContainer = document.getElementById('cart-items-container');
    const cart = JSON.parse(localStorage.getItem('diorohats_cart')) || [];
    
    // Si el contenedor no existe, salir (no estamos en la página correcta)
    if (!cartContainer) return;

    cartContainer.innerHTML = '';
    let total = 0;

    if (cart.length === 0) {
        cartContainer.innerHTML = '<p style="text-align: center; color: var(--color-gris-claro);">Tu carrito de compras está vacío.</p>';
        document.getElementById('cart-total').textContent = '$ 0.00';
        return;
    }

    cart.forEach((item, index) => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;
        
        // Crear el elemento de la tarjeta del carrito
        const itemElement = document.createElement('article');
        itemElement.className = 'cart-item product-card';
        itemElement.innerHTML = `
            <div>
                <h3 style="color: var(--color-blanco);">${item.name}</h3>
                <p>Precio unitario: <span style="color: var(--color-amarillo);">$ ${item.price.toFixed(2)}</span></p>
                <p>Cantidad: <span style="font-weight: bold;">${item.quantity}</span></p>
                <p>Subtotal: <span style="color: var(--color-amarillo); font-size: 1.1rem;">$ ${itemTotal.toFixed(2)}</span></p>
            </div>
            <button class="btn-primary btn-remove-item" data-index="${index}">Eliminar</button>
        `;
        cartContainer.appendChild(itemElement);
    });

    // Mostrar el total
    document.getElementById('cart-total').textContent = `$ ${total.toFixed(2)}`;
    
    // Asignar eventos a los botones de eliminar
    document.querySelectorAll('.btn-remove-item').forEach(button => {
        button.addEventListener('click', removeItem);
    });
}

// Función para eliminar un producto del carrito
function removeItem(e) {
    const indexToRemove = e.target.dataset.index;
    let cart = JSON.parse(localStorage.getItem('diorohats_cart')) || [];
    
    // Eliminar el producto
    cart.splice(indexToRemove, 1);
    
    // Guardar y renderizar de nuevo
    localStorage.setItem('diorohats_cart', JSON.stringify(cart));
    renderCart();
}

// Función para vaciar completamente el carrito (checkout simulado)
window.simulateCheckout = function() {
    if (confirm('¿Deseas confirmar la compra y vaciar el carrito?')) {
        localStorage.removeItem('diorohats_cart');
        alert('Compra simulada exitosa. El carrito ha sido vaciado.');
        window.location.reload(); // Recargar para mostrar el carrito vacío
    }
}


// --- LÓGICA PARA SIMULACIÓN DE FILTRADO EN CATÁLOGO ---

function setupBrandFilter() {
    const checkboxes = document.querySelectorAll('aside input[type="checkbox"]');
    const products = document.querySelectorAll('.products-grid .product-card');

    checkboxes.forEach(checkbox => {
        checkbox.addEventListener('change', () => {
            applyFilter();
        });
    });

    function applyFilter() {
        const activeBrands = Array.from(checkboxes)
            .filter(cb => cb.checked)
            .map(cb => {
                // Obtiene el texto exacto del label asociado
                return document.querySelector(`label[for="${cb.id}"]`).textContent.trim();
            });

        // Si no hay filtros activos, muestra todos los productos
        if (activeBrands.length === 0) {
            products.forEach(product => {
                product.style.display = 'flex'; // Usamos 'flex' porque product-card usa flex-direction: column
            });
            return;
        }

        // Aplicar el filtro a cada tarjeta de producto
        products.forEach(product => {
            const productBrand = product.getAttribute('data-brand');
            
            // Si la marca del producto está en la lista de marcas activas, se muestra; si no, se oculta.
            if (activeBrands.includes(productBrand)) {
                product.style.display = 'flex';
            } else {
                product.style.display = 'none';
            }
        });
    }

    // Lógica para manejar el filtro al cargar la página (ej. si viene de marcas.html)
    const urlParams = new URLSearchParams(window.location.search);
    const filterParam = urlParams.get('filtro');

    if (filterParam) {
        // En tu caso, las marcas en catalogo.html son DANDY HATS, THE BARBAS HATS, DI'ORO HATS
        let brandToSelect = '';
        
        if (filterParam === 'lujo') {
            brandToSelect = "DI'ORO HATS";
        } else if (filterParam === 'urbana') {
            brandToSelect = "THE BARBAS HATS"; 
        } else if (filterParam === 'deportiva') {
            brandToSelect = "DANDY HATS";
        }
        
        // Simular el clic en el checkbox
        const targetCheckbox = Array.from(checkboxes).find(cb => {
            return document.querySelector(`label[for="${cb.id}"]`).textContent.trim() === brandToSelect;
        });

        if (targetCheckbox) {
            targetCheckbox.checked = true;
            applyFilter();
        }
    }
}