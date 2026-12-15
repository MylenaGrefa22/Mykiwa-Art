// Espera a que toda la página HTML termine de cargar antes de ejecutar el código
document.addEventListener("DOMContentLoaded", () => {

    // Nombre clave con el que guardaremos los productos en la memoria del navegador
    const STORAGE_KEY = "mykiwa_carrito";

    // Función para leer el carrito guardado; si no hay nada todavía, devuelve una lista vacía []
    function obtenerCarrito() {
        return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
    }

    // Función para guardar la lista del carrito convertida a texto (JSON) en el navegador
    function guardarCarrito(carrito) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(carrito));
    }

    // Busca el ícono del carrito que ya existe en tu menú superior (.header-right)
    const cartIcon = document.querySelector(".header-right .fa-shopping-cart");
    let countBadge = null; // Aquí guardaremos la referencia al numerito rojo/negro

    // Si encontró el ícono del carrito en esta página...
    if (cartIcon) {
        const wrap = document.createElement("span"); // Crea un contenedor nuevo <span>
        wrap.className = "cart-icon-wrap"; // Le pone la clase CSS para poder ubicar el numerito
        cartIcon.parentNode.insertBefore(wrap, cartIcon); // Coloca el <span> justo antes del ícono
        wrap.appendChild(cartIcon); // Mete el ícono del carrito adentro del <span>

        countBadge = document.createElement("span"); // Crea otro <span> para el numerito
        countBadge.className = "cart-count"; // Le da forma de círculo negro con CSS
        countBadge.textContent = "0"; // Empieza mostrando "0"
        wrap.appendChild(countBadge); // Lo mete junto al ícono

        // Cuando hagas clic en el ícono del carrito, abre el panel lateral
        wrap.addEventListener("click", abrirCarrito);
    }

    // Crea el fondo oscuro de atrás y le asigna su clase CSS
    const overlay = document.createElement("div");
    overlay.className = "cart-overlay";

    // Crea el panel lateral del carrito (<aside>) y escribe su HTML adentro
    const drawer = document.createElement("aside");
    drawer.className = "cart-drawer";
    drawer.innerHTML = `
        <div class="cart-header">
            <h3>TU CARRITO</h3>
            <button type="button" class="cart-close" id="cartClose">&times;</button>
        </div>
        <div class="cart-items" id="cartItems"></div>
        <div class="cart-footer">
            <div class="cart-subtotal">
                <span>Subtotal</span>
                <strong id="cartSubtotal">$0.00</strong>
            </div>
            <button type="button" class="cart-checkout-btn" id="cartCheckout">Finalizar pedido</button>
        </div>
    `;

    // Agrega tanto el fondo oscuro como el panel del carrito al final del <body>
    document.body.appendChild(overlay);
    document.body.appendChild(drawer);

    // Función que abre el carrito añadiendo la clase "open" y actualizando la lista
    function abrirCarrito() {
        overlay.classList.add("open");
        drawer.classList.add("open");
        dibujarCarrito();
    }

    // Función que cierra el carrito quitando la clase "open"
    function cerrarCarrito() {
        overlay.classList.remove("open");
        drawer.classList.remove("open");
    }

    // Cierra el carrito si tocas el fondo oscuro o el botón X
    overlay.addEventListener("click", cerrarCarrito);
    document.getElementById("cartClose").addEventListener("click", cerrarCarrito);

    // Función que lee el carrito guardado y dibuja cada producto en pantalla
    function dibujarCarrito() {
        const carrito = obtenerCarrito(); // Trae los productos guardados
        const contenedor = document.getElementById("cartItems"); // Donde se mostrarán
        const subtotalEl = document.getElementById("cartSubtotal"); // Donde va el total

        // Suma las cantidades de todos los productos para actualizar el numerito del ícono
        const totalCantidad = carrito.reduce((acc, item) => acc + item.cantidad, 0);
        if (countBadge) countBadge.textContent = totalCantidad;

        // Si no hay productos, muestra "Tu carrito está vacío." y pone $0.00
        if (carrito.length === 0) {
            contenedor.innerHTML = `<p class="cart-empty">Tu carrito está vacío.</p>`;
            subtotalEl.textContent = "$0.00";
            return; // Sale de la función aquí
        }

        let subtotal = 0; // Variable para ir sumando el dinero total

        // Recorre cada producto y genera su HTML; además va sumando (precio * cantidad)
        contenedor.innerHTML = carrito.map((item, idx) => {
            subtotal += item.precio * item.cantidad;
            return `
                <div class="cart-item">
                    <img src="${item.imagen}" alt="${item.nombre}">
                    <div class="cart-item-info">
                        <p class="cart-item-title">${item.nombre}</p>
                        <p class="cart-item-meta">${item.tamano} · $${item.precio.toFixed(2)}</p>
                        <div class="cart-item-controls">
                            <div class="cart-qty">
                                <button type="button" data-action="menos" data-index="${idx}">-</button>
                                <span>${item.cantidad}</span>
                                <button type="button" data-action="mas" data-index="${idx}">+</button>
                            </div>
                            <button type="button" class="cart-remove" data-action="eliminar" data-index="${idx}">Eliminar</button>
                        </div>
                    </div>
                </div>
            `;
        }).join(""); // Une todas las tarjetas en un solo bloque de HTML

        // Muestra el subtotal con 2 decimales (ej. $80.00)
        subtotalEl.textContent = `$${subtotal.toFixed(2)}`;
    }

    // Escucha los clics dentro de la lista del carrito para los botones +, - y Eliminar
    document.getElementById("cartItems").addEventListener("click", (e) => {
        const action = e.target.dataset.action; // Revisa si el botón tocado tiene data-action
        if (!action) return; // Si tocaron otra parte que no es botón, no hace nada

        const idx = parseInt(e.target.dataset.index, 10); // Obtiene la posición del producto en la lista
        const carrito = obtenerCarrito(); // Lee el carrito actual

        if (action === "mas") {
            carrito[idx].cantidad++; // Suma 1 a la cantidad
        } else if (action === "menos") {
            if (carrito[idx].cantidad > 1) {
                carrito[idx].cantidad--; // Resta 1 si hay más de 1
            } else {
                carrito.splice(idx, 1); // Si había 1 y restan, lo borra de la lista
            }
        } else if (action === "eliminar") {
            carrito.splice(idx, 1); // Borra el producto directamente
        }

        guardarCarrito(carrito); // Guarda los cambios en el navegador
        dibujarCarrito(); // Vuelve a dibujar el carrito actualizado
    });

    // Qué pasa al hacer clic en "Finalizar pedido"
    document.getElementById("cartCheckout").addEventListener("click", () => {
        const carrito = obtenerCarrito();
        if (carrito.length === 0) return; // Si está vacío, no hace nada

        // Muestra un mensaje de confirmación con el total
        alert("¡Gracias por tu pedido en MyKiwa! Total: " + document.getElementById("cartSubtotal").textContent);
        guardarCarrito([]); // Vacía el carrito
        dibujarCarrito(); // Actualiza la vista a vacío
        cerrarCarrito(); // Cierra el panel lateral
    });

    // Función que agrega un producto nuevo al carrito (o suma la cantidad si ya existía igual)
    function agregarAlCarrito(nuevo) {
        const carrito = obtenerCarrito();
        // Busca si ya existe un producto con el mismo nombre y el mismo tamaño
        const existente = carrito.find(item => item.nombre === nuevo.nombre && item.tamano === nuevo.tamano);

        if (existente) {
            existente.cantidad += nuevo.cantidad; // Si ya existía, solo suma la cantidad
        } else {
            carrito.push(nuevo); // Si no existía, lo agrega a la lista
        }

        guardarCarrito(carrito); // Guarda el carrito actualizado
        dibujarCarrito(); // Actualiza el numerito y la lista
        abrirCarrito(); // Abre el panel lateral para que el cliente vea que se agregó
    }

    // Función auxiliar que saca solo el número de un texto como "Desde $575.00" -> 575
    function extraerPrecio(texto) {
        const match = texto.match(/[\d.]+/);
        return match ? parseFloat(match[0]) : 0;
    }

    // --- CONEXIÓN AUTOMÁTICA CON CADA PÁGINA DE PRODUCTO ---

    // A) Si estamos en producto.html (Impresiones)
    const btnPrints = document.getElementById("addToCartBtn");
    if (btnPrints) {
        btnPrints.addEventListener("click", () => {
            const select = document.getElementById("sizeSelect"); // Toma el menú de tamaños
            if (!select.value) { // Si no eligió tamaño, avisa y detiene
                alert("Por favor selecciona un tamaño.");
                return;
            }
            agregarAlCarrito({
                nombre: document.getElementById("productTitle").textContent, // Nombre del cuadro
                tamano: select.options[select.selectedIndex].text.split(" - ")[0], // Texto del tamaño elegido
                precio: parseFloat(select.value), // Precio numérico del tamaño
                cantidad: parseInt(document.getElementById("qtyInput").value, 10) || 1, // Cantidad elegida
                imagen: document.getElementById("mainImage").src // Foto principal
            });
        });
    }

    // B) Si estamos en producto1.html (NEW IN)
    const btnP1 = document.querySelector(".p1-btn-cart");
    if (btnP1) {
        btnP1.addEventListener("click", () => {
            const select = document.getElementById("p1Size");
            if (!select.value) {
                alert("Por favor selecciona un tamaño.");
                return;
            }
            agregarAlCarrito({
                nombre: document.getElementById("p1Title").textContent,
                tamano: select.options[select.selectedIndex].text.split(" - ")[0],
                precio: parseFloat(select.value),
                cantidad: parseInt(document.getElementById("p1Qty").value, 10) || 1,
                imagen: document.getElementById("p1MainImage").src
            });
        });
    }

    // C) Si estamos en autoria-detalle.html (Autoría)
    const btnAutoria = document.getElementById("autoriaAddCart");
    if (btnAutoria) {
        btnAutoria.addEventListener("click", () => {
            const select = document.getElementById("autoriaSize");
            if (!select.value) {
                alert("Por favor selecciona un tamaño.");
                return;
            }
            agregarAlCarrito({
                nombre: document.title.replace(" | MyKiwa", ""), // Saca el nombre desde el título de la pestaña
                tamano: select.options[select.selectedIndex].text.split(" - ")[0],
                precio: parseFloat(select.value),
                cantidad: parseInt(document.getElementById("autoriaQty").value, 10) || 1,
                imagen: document.getElementById("autoriaMainImage").src
            });
        });
    }

    // D) Si estamos en oleo-detalle.html (Óleo)
    const btnOleo = document.getElementById("oleoActionBtn");
    if (btnOleo) {
        btnOleo.addEventListener("click", () => {
            if (btnOleo.disabled) return; // Si está "Out Of Stock" (desactivado), no hace nada
            agregarAlCarrito({
                nombre: document.getElementById("oleoTitle").textContent,
                tamano: "Obra original", // Como es pieza única, no tiene selector de tamaño
                precio: extraerPrecio(document.getElementById("oleoPrice").textContent),
                cantidad: 1,
                imagen: document.getElementById("oleoMainImage").src
            });
        });
    }

    // Al abrir cualquier página, actualiza de una vez el numerito del carrito con lo que había guardado
    dibujarCarrito();


// --- MOSTRAR EL NOMBRE DEL USUARIO EN EL MENÚ SUPERIOR ---
    // Lee si hay una sesión guardada en el navegador
    const sesionActual = JSON.parse(localStorage.getItem("mykiwa_sesion"));
    // Busca el enlace "Ingresar" en el menú de arriba
    const loginLink = document.querySelector(".header-right .login-link");

    // Si hay alguien logueado y existe el enlace en esta página...
    if (sesionActual && loginLink) {
        // Toma solo el primer nombre (ej. "Mylena Grefa" -> "Mylena")
        const primerNombre = sesionActual.nombre.split(" ")[0];
        // Cambia la palabra "Ingresar" por "Hola, Mylena"
        loginLink.textContent = `Hola, ${primerNombre}`;
    }



});