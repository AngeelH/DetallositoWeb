window.addEventListener("scroll", ()=>{
    let nav = document.querySelector("nav");
    nav.classList.toggle("scrolling", window.scrollY > 0);
});

// menú hamburguesa
const hamburgerMenu = document.getElementById('hamburger-menu');
const navLinks = document.getElementById('nav-links');

if (hamburgerMenu && navLinks) {
    hamburgerMenu.addEventListener('click', () => {
        navLinks.classList.toggle('active');
    });
}
const productStocks = {
    "cuadro-amor": 5,
    "cuadro-amistad": 3,
    "cuadro-familia": 7,
    "cuadro-mascota": 4,
    "Ramo-de-Girasoles": 10,
    "Ramo-de-Tulipanes": 6,
    "mix-floral": 8,
    "box-aniversario-clasico": 2,
    "box-aniversario-premium": 3
};

// Lógica para los modales de información de productos
document.addEventListener('DOMContentLoaded', () => {
    const openModalButtons = document.querySelectorAll('.open-modal-btn');
    
    const closeButtons = document.querySelectorAll('.modal .close-button');
    const modals = document.querySelectorAll('.modal');

    openModalButtons.forEach(button => {
        button.addEventListener('click', () => {
            const modalId = button.dataset.modal;
            const modal = document.getElementById(modalId);
            if (modal) {
                modal.style.display = 'flex';
            }
        });
    });

    closeButtons.forEach(button => {
        button.addEventListener('click', () => {
            const modal = button.closest('.modal');
            if (modal) {
                modal.style.display = 'none';
            }
        });
    });

    modals.forEach(modal => {
        window.addEventListener('click', (event) => {
            if (event.target == modal) {
                modal.style.display = 'none';
            }
        });
    });

    // Lógica para el botón "Solicitar Información Rápida"
    const solicitarInfoBtn = document.getElementById('solicitarInfoBtn');

    if (solicitarInfoBtn) {
        solicitarInfoBtn.addEventListener('click', () => {
            const quiereInfo = confirm('¿Te gustaría obtener información rápida sobre nuestros productos?');

            if (quiereInfo) {
                const nombre = prompt('¡Excelente! Por favor, dinos tu nombre:');

                if (nombre) {
                    alert(`Hola ${nombre}! Te enviaremos información a tu correo detallositochiclayo@gmail.com.`);

                    const infoDiv = document.getElementById('info');
                    if (infoDiv) {
                        const mensajeConfirmacion = document.createElement('p');
                        mensajeConfirmacion.textContent = `¡Gracias, ${nombre}! Pronto recibirás un correo con la información.`;
                        mensajeConfirmacion.style.fontWeight = 'bold';
                        mensajeConfirmacion.style.color = '#e27b97';
                        infoDiv.appendChild(mensajeConfirmacion);
                    }

                } else {
                    alert('Entendido, ¡quizás en otro momento!');
                }
            } else {
                alert('No hay problema. ¡Gracias por visitar Detallosito!');
            }
        });
    }

    // Logica carrito
    const cartIcon = document.getElementById('cart-icon');
    const cartCountSpan = document.getElementById('cart-count');
    const shoppingCartModal = document.getElementById('shoppingCartModal');
    const cartItemsList = document.getElementById('cart-items');
    const cartTotalSpan = document.getElementById('cart-total');
    const addProductToCartButtons = document.querySelectorAll('.add-to-cart-btn');
    const incrementButtons = document.querySelectorAll('.increment-btn');
    const decrementButtons = document.querySelectorAll('.decrement-btn');
    const quantityDisplays = document.querySelectorAll('.quantity-display');
    const checkoutButton = document.getElementById('checkout-button'); 

    let cart = JSON.parse(localStorage.getItem('shoppingCart')) || [];

    function updateCartCount() {
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        cartCountSpan.textContent = totalItems;
    }

    function saveCart() {
        localStorage.setItem('shoppingCart', JSON.stringify(cart));
        updateCartCount();
    }

    function renderCartItems() {
        cartItemsList.innerHTML = ''; 
        let total = 0;

        if (cart.length === 0) {
            cartItemsList.innerHTML = '<li style="text-align: center; color: #888;">El carrito está vacío.</li>';
        } else {
            cart.forEach(item => {
                const listItem = document.createElement('li');
                listItem.innerHTML = `
                    <span>${item.name} (x${item.quantity}) - S/. ${(item.price * item.quantity).toFixed(2)}</span>
                    <button class="remove-from-cart-btn" data-product-id="${item.id}">Quitar</button>
                `;
                cartItemsList.appendChild(listItem);
                total += item.price * item.quantity;
            });
        }
        cartTotalSpan.textContent = total.toFixed(2);

        document.querySelectorAll('.remove-from-cart-btn').forEach(button => {
            button.addEventListener('click', (event) => {
                const productId = event.target.dataset.productId;
                removeFromCart(productId);
            });
        });
    }

    function addToCart(productId, name, price, quantity) {
    const existingItemIndex = cart.findIndex(item => item.id === productId);
    const availableStock = productStocks[productId];

    if (availableStock === undefined) {
        alert('Error: Información de stock no disponible para este producto.');
        return false; 
    }

    let newQuantityInCart = quantity;
    if (existingItemIndex > -1) {
        newQuantityInCart += cart[existingItemIndex].quantity;
    }

    if (newQuantityInCart > availableStock) {
        alert(`No puedes añadir ${quantity} unidades de ${name}. Solo quedan ${availableStock - (existingItemIndex > -1 ? cart[existingItemIndex].quantity : 0)} unidades disponibles.`); //
        return false; 
    }

    if (existingItemIndex > -1) {
        cart[existingItemIndex].quantity += quantity;
    } else {
        cart.push({ id: productId, name, price, quantity });
    }
    saveCart();
    renderCartItems();
    return true; 
}

    function removeFromCart(productId) {
        cart = cart.filter(item => item.id !== productId);
        saveCart();
        renderCartItems();
    }

    if (cartIcon) { 
        cartIcon.addEventListener('click', () => {
            if (shoppingCartModal) {
                shoppingCartModal.style.display = 'flex';
                renderCartItems(); 
            }
        });
    }

    // "Proceder al Pago" button
    if (checkoutButton) {
        checkoutButton.addEventListener('click', () => {
            if (cart.length > 0) {
                alert('¡Gracias por tu compra! Tu pedido ha sido procesado con éxito. Pronto nos pondremos en contacto contigo.');
                cart = []; 
                saveCart();
                renderCartItems();
                if (shoppingCartModal) {
                    shoppingCartModal.style.display = 'none';
                }
            } else {
                alert('Tu carrito está vacío. Por favor, añade algunos productos antes de proceder al pago.');
            }
        });
    }

    // Event listeners for Add to Cart buttons
    addProductToCartButtons.forEach(button => {
    button.addEventListener('click', (event) => {
        const productId = event.target.dataset.productId;
        const productName = event.target.dataset.productName;
        const productPrice = parseFloat(event.target.dataset.productPrice);
        const quantityDisplayElement = document.getElementById(`qty-${productId}`);
        const quantity = parseInt(quantityDisplayElement.textContent);

        if (quantity > 0) {
            const addedSuccessfully = addToCart(productId, productName, productPrice, quantity);
            if (addedSuccessfully) { 
                alert(`${productName} (x${quantity}) ha sido añadido al carrito.`); 
                quantityDisplayElement.textContent = 1; 
            }
        } else {
            alert('Por favor, selecciona al menos 1 producto.');
        }
    });
});

    incrementButtons.forEach(button => {
    button.addEventListener('click', (event) => {
        const productId = event.target.dataset.productId;
        const quantityDisplay = document.getElementById(`qty-${productId}`);
        let currentQuantity = parseInt(quantityDisplay.textContent);
        const availableStock = productStocks[productId]; 

        const itemInCart = cart.find(item => item.id === productId);
        const quantityInCart = itemInCart ? itemInCart.quantity : 0; 

        if (currentQuantity + quantityInCart < availableStock) {
            quantityDisplay.textContent = currentQuantity + 1;
        } else {
            alert(`No hay suficiente stock disponible para añadir más unidades de este producto. Stock disponible: ${availableStock - quantityInCart}`);
        }
    });
});

    decrementButtons.forEach(button => {
        button.addEventListener('click', (event) => {
            const productId = event.target.dataset.productId;
            const quantityDisplay = document.getElementById(`qty-${productId}`);
            let currentQuantity = parseInt(quantityDisplay.textContent);
            if (currentQuantity > 1) { 
                quantityDisplay.textContent = currentQuantity - 1;
            }
        });
    });

    updateCartCount();
    renderCartItems(); 
});