const NEW_IN_PRODUCTOS = [
    { id: 1, nombre: "Body of Air I", precio: 40, galeria: ["css/imagen1.jpg", "css/imagen2.jpg"], descripcion: "Obra de la colección New In impresa en papel algodón." },
    { id: 2, nombre: "Body of Air II", precio: 40, galeria: ["css/imagen3.jpg", "css/imagen4.jpg"], descripcion: "Obra de la colección New In impresa en papel algodón." },
    { id: 3, nombre: "Body of Air III", precio: 40, galeria: ["css/imagen5.jpg", "css/imagen6.jpg"], descripcion: "Obra de la colección New In impresa en papel algodón." },
    { id: 4, nombre: "Body of Air IV", precio: 40, galeria: ["css/imagen7.jpg", "css/imagen8.jpg"], descripcion: "Obra de la colección New In impresa en papel algodón." },
    { id: 5, nombre: "Body of Air V", precio: 40, galeria: ["css/imagen9.jpg", "css/imagen10.jpg"], descripcion: "Obra de la colección New In impresa en papel algodón." },
    { id: 6, nombre: "Body of Air VI", precio: 40, galeria: ["css/imagen11.jpg", "css/imagen12.jpg"], descripcion: "Obra de la colección New In impresa en papel algodón." },
    { id: 7, nombre: "Body of Air VII", precio: 40, galeria: ["css/imagen13.jpg", "css/imagen14.jpg"], descripcion: "Obra de la colección New In impresa en papel algodón." },
    { id: 8, nombre: "Body of Air VIII", precio: 40, galeria: ["css/imagen15.jpg", "css/imagen16.jpg"], descripcion: "Obra de la colección New In impresa en papel algodón." },
    { id: 9, nombre: "Body of Air IX", precio: 40, galeria: ["css/imagen17.jpg", "css/imagen18.jpg"], descripcion: "Obra de la colección New In impresa en papel algodón." }
];

document.addEventListener("DOMContentLoaded", () => {
    const params = new URLSearchParams(window.location.search);
    const id = parseInt(params.get("id"), 10) || 1;
    const producto = NEW_IN_PRODUCTOS.find(p => p.id === id) || NEW_IN_PRODUCTOS[0];

    let currentImgIndex = 0;

    const mainImg = document.getElementById("p1MainImage");
    const thumbs = document.getElementById("p1Thumbs");
    const lightbox = document.getElementById("p1Lightbox");
    const lbImage = document.getElementById("lbImage");
    const lbDots = document.getElementById("lbDots");

    document.title = `${producto.nombre} | MyKiwa`;
    document.getElementById("p1Title").textContent = producto.nombre;
    document.getElementById("p1Price").textContent = `Desde $${producto.precio.toFixed(2)}`;
    document.getElementById("p1Description").textContent = producto.descripcion;

    function actualizarImagen(idx) {
        currentImgIndex = (idx + producto.galeria.length) % producto.galeria.length;
        mainImg.src = producto.galeria[currentImgIndex];
        lbImage.src = producto.galeria[currentImgIndex];

        thumbs.querySelectorAll("img").forEach((img, i) => {
            img.classList.toggle("active", i === currentImgIndex);
        });
        lbDots.querySelectorAll("span").forEach((dot, i) => {
            dot.classList.toggle("active", i === currentImgIndex);
        });
    }

    // Miniaturas y puntitos del visor
    thumbs.innerHTML = producto.galeria.map((src, i) =>
        `<img src="${src}" data-index="${i}" alt="${producto.nombre}">`
    ).join("");

    lbDots.innerHTML = producto.galeria.map((_, i) =>
        `<span data-index="${i}"></span>`
    ).join("");

    actualizarImagen(0);

    thumbs.addEventListener("click", (e) => {
        if (e.target.tagName !== "IMG") return;
        actualizarImagen(parseInt(e.target.dataset.index, 10));
    });

    // Abrir y cerrar ventana grande (Lightbox)
    document.getElementById("p1OpenLightbox").addEventListener("click", () => {
        lightbox.classList.add("open");
    });

    document.getElementById("lbClose").addEventListener("click", () => {
        lightbox.classList.remove("open");
    });

    lightbox.addEventListener("click", (e) => {
        if (e.target === lightbox) lightbox.classList.remove("open");
    });

    document.getElementById("lbPrev").addEventListener("click", () => {
        actualizarImagen(currentImgIndex - 1);
    });

    document.getElementById("lbNext").addEventListener("click", () => {
        actualizarImagen(currentImgIndex + 1);
    });

    lbDots.addEventListener("click", (e) => {
        if (e.target.tagName !== "SPAN") return;
        actualizarImagen(parseInt(e.target.dataset.index, 10));
    });

    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") lightbox.classList.remove("open");
    });

    // Precio por tamaño
    const sizeSelect = document.getElementById("p1Size");
    sizeSelect.addEventListener("change", () => {
        const val = parseFloat(sizeSelect.value);
        document.getElementById("p1Price").textContent = val
            ? `$${val.toFixed(2)}`
            : `Desde $${producto.precio.toFixed(2)}`;
    });

    // Cantidad
    const qtyInput = document.getElementById("p1Qty");
    document.getElementById("p1Minus").addEventListener("click", () => {
        if (parseInt(qtyInput.value, 10) > 1) qtyInput.value--;
    });
    document.getElementById("p1Plus").addEventListener("click", () => {
        qtyInput.value++;
    });

    // Acordeón DETAILS
    document.getElementById("p1DetailsBtn").addEventListener("click", () => {
        const body = document.getElementById("p1DetailsBody");
        const icon = document.getElementById("p1AccIcon");
        body.classList.toggle("open");
        icon.textContent = body.classList.contains("open") ? "−" : "+";
    });

// --- RELATED PRODUCTS ---
    const relGrid = document.getElementById("p1RelatedGrid");
    if (relGrid) {
        const otros = NEW_IN_PRODUCTOS.filter(p => p.id !== producto.id);
        let relIndex = 0;

        function renderRelated() {
            const visibles = [];
            for (let i = 0; i < Math.min(3, otros.length); i++) {
                visibles.push(otros[(relIndex + i) % otros.length]);
            }

            relGrid.innerHTML = visibles.map(item => `
                <a href="producto1.html?id=${item.id}" class="related-card">
                    <div class="related-img-box">
                        <img src="${item.galeria[0]}" alt="${item.nombre}">
                    </div>
                    <p class="related-name">${item.nombre}</p>
                    <div class="related-line"></div>
                    <p class="related-price">Desde $${item.precio.toFixed(2)}</p>
                </a>
            `).join("");
        }

        document.getElementById("p1RelPrev").addEventListener("click", () => {
            relIndex = (relIndex - 1 + otros.length) % otros.length;
            renderRelated();
        });

        document.getElementById("p1RelNext").addEventListener("click", () => {
            relIndex = (relIndex + 1) % otros.length;
            renderRelated();
        });

        renderRelated();
    }

    // --- SUSCRIPCIÓN DEL FOOTER ---
    const footerForm = document.getElementById("p1FooterNewsletter");
    if (footerForm) {
        footerForm.addEventListener("submit", (e) => {
            e.preventDefault();
            alert("¡Gracias por suscribirte a MyKiwa!");
            footerForm.reset();
        });
    }


});