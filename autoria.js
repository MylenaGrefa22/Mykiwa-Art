const OBRAS_AUTORIA = [
    {
        id: 1,
        nombre: "People and Places",
        precio: 64,
        nuevo: true,
        img: "css/autoria1.jpg",
        galeria: ["css/autoria1.jpg", "css/imagen1.jpg", "css/imagen2.jpg"],
        descripcion: "Obra pintada a mano por Mylena Grefa. Incluye certificado de autoría firmado."
    },
    {
        id: 2,
        nombre: "See You Always",
        precio: 64,
        nuevo: true,
        img: "css/imagen3.jpg",
        galeria: ["css/imagen3.jpg", "css/imagen4.jpg", "css/autoria1.jpg"],
        descripcion: "Pintura original de autoría sobre soporte de alta calidad."
    },
    {
        id: 3,
        nombre: "Never Alone",
        precio: 64,
        nuevo: false,
        img: "css/imagen5.jpg",
        galeria: ["css/imagen5.jpg", "css/imagen6.jpg", "css/imagen7.jpg"],
        descripcion: "Pieza única inspirada en la conexión humana y el silencio."
    },
    {
        id: 4,
        nombre: "Blue Riley",
        precio: 64,
        nuevo: false,
        img: "css/imagen7.jpg",
        galeria: ["css/imagen7.jpg", "css/imagen8.jpg", "css/imagen9.jpg"],
        descripcion: "Obra original pintada a mano, lista para enmarcar."
    },
    {
        id: 5,
        nombre: "Espíritu Amazónico",
        precio: 75,
        nuevo: false,
        img: "css/imagen9.jpg",
        galeria: ["css/imagen9.jpg", "css/imagen10.jpg"],
        descripcion: "Obra original de la colección de autoría MyKiwa."
    },
    {
        id: 6,
        nombre: "Luz de Selva",
        precio: 80,
        nuevo: false,
        img: "css/imagen11.jpg",
        galeria: ["css/imagen11.jpg", "css/imagen12.jpg"],
        descripcion: "Obra original de la colección de autoría MyKiwa."
    },
    {
        id: 7,
        nombre: "Trazos de Memoria",
        precio: 68,
        nuevo: false,
        img: "css/imagen13.jpg",
        galeria: ["css/imagen13.jpg", "css/imagen14.jpg"],
        descripcion: "Obra original de la colección de autoría MyKiwa."
    },
    {
        id: 8,
        nombre: "Canto de Agua",
        precio: 72,
        nuevo: false,
        img: "css/imagen15.jpg",
        galeria: ["css/imagen15.jpg", "css/imagen16.jpg"],
        descripcion: "Obra original de la colección de autoría MyKiwa."
    }, 
    {
        id: 6,
        nombre: "Luz de Selva",
        precio: 80,
        nuevo: false,
        img: "css/imagen11.jpg",
        galeria: ["css/imagen11.jpg", "css/imagen12.jpg"],
        descripcion: "Obra original de la colección de autoría MyKiwa."
    },
    {
        id: 7,
        nombre: "Trazos de Memoria",
        precio: 68,
        nuevo: false,
        img: "css/imagen13.jpg",
        galeria: ["css/imagen13.jpg", "css/imagen14.jpg"],
        descripcion: "Obra original de la colección de autoría MyKiwa."
    },
    {
        id: 8,
        nombre: "Canto de Agua",
        precio: 72,
        nuevo: false,
        img: "css/imagen15.jpg",
        galeria: ["css/imagen15.jpg", "css/imagen16.jpg"],
        descripcion: "Obra original de la colección de autoría MyKiwa."
      }, 
    {
        id: 6,
        nombre: "Luz de Selva",
        precio: 80,
        nuevo: false,
        img: "css/imagen11.jpg",
        galeria: ["css/imagen11.jpg", "css/imagen12.jpg"],
        descripcion: "Obra original de la colección de autoría MyKiwa."
    },
    {
        id: 7,
        nombre: "Trazos de Memoria",
        precio: 68,
        nuevo: false,
        img: "css/imagen13.jpg",
        galeria: ["css/imagen13.jpg", "css/imagen14.jpg"],
        descripcion: "Obra original de la colección de autoría MyKiwa."
    },
    {
        id: 8,
        nombre: "Canto de Agua",
        precio: 72,
        nuevo: false,
        img: "css/imagen15.jpg",
        galeria: ["css/imagen15.jpg", "css/imagen16.jpg"],
        descripcion: "Obra original de la colección de autoría MyKiwa."
    }





];

document.addEventListener("DOMContentLoaded", () => {

    /* --- 1. GALERÍA AUTORIA.HTML --- */
    const autoriaGrid = document.getElementById("autoriaGrid");
    if (autoriaGrid) {
        autoriaGrid.innerHTML = OBRAS_AUTORIA.map(obra => `
            <a href="autoria-detalle.html?id=${obra.id}" class="autoria-card">
                <div class="autoria-img-box">
                    ${obra.nuevo ? '<span class="autoria-badge-new">New</span>' : ''}
                    <img src="${obra.img}" alt="${obra.nombre}">
                </div>
                <p class="autoria-card-title">${obra.nombre}</p>
                <p class="autoria-card-price">Desde $${obra.precio.toFixed(2)}</p>
            </a>
        `).join("");
    }

    /* --- 2. FICHA AUTORIA-DETALLE.HTML --- */
    const mainImg = document.getElementById("autoriaMainImage");
    if (mainImg) {
        const params = new URLSearchParams(window.location.search);
        const id = parseInt(params.get("id"), 10) || OBRAS_AUTORIA[0].id;
        const obra = OBRAS_AUTORIA.find(o => o.id === id) || OBRAS_AUTORIA[0];

        document.title = `${obra.nombre} | MyKiwa`;
        document.getElementById("autoriaPrice").textContent = `Desde $${obra.precio.toFixed(2)}`;
        document.getElementById("autoriaDescription").textContent = obra.descripcion;

        // Imagen principal y miniaturas
        mainImg.src = obra.galeria[0];
        const thumbs = document.getElementById("autoriaThumbs");
        thumbs.innerHTML = obra.galeria.map((src, i) => `
            <img src="${src}" alt="${obra.nombre}" class="${i === 0 ? "active" : ""}">
        `).join("");

        thumbs.addEventListener("click", (e) => {
            if (e.target.tagName !== "IMG") return;
            mainImg.src = e.target.src;
            thumbs.querySelectorAll("img").forEach(img => img.classList.remove("active"));
            e.target.classList.add("active");
        }); // <--- AQUÍ se cierra el clic de las miniaturas

        // Cambiar precio según tamaño
        const sizeSelect = document.getElementById("autoriaSize");
        sizeSelect.addEventListener("change", () => {
            const val = parseFloat(sizeSelect.value);
            document.getElementById("autoriaPrice").textContent = val
                ? `$${val.toFixed(2)}`
                : `Desde $${obra.precio.toFixed(2)}`;
        });

        // Cantidad (- y +)
        const qtyInput = document.getElementById("autoriaQty");
        document.getElementById("autoriaMinus").addEventListener("click", () => {
            if (parseInt(qtyInput.value, 10) > 1) qtyInput.value--;
        });
        document.getElementById("autoriaPlus").addEventListener("click", () => {
            qtyInput.value++;
        });

        // Desplegable DETAILS
        document.getElementById("autoriaDetailsBtn").addEventListener("click", () => {
            const body = document.getElementById("autoriaDetailsBody");
            const icon = document.getElementById("autoriaAccIcon");
            body.classList.toggle("open");
            icon.textContent = body.classList.contains("open") ? "−" : "+";
        });

        // --- RELATED PRODUCTS (afuera de thumbs, para que cargue solo) ---
        const relatedGrid = document.getElementById("relatedGrid");
        if (relatedGrid) {
            const otros = OBRAS_AUTORIA.filter(o => o.id !== obra.id);
            let relIndex = 0;

            function renderRelated() {
                const visibles = [];
                for (let i = 0; i < Math.min(3, otros.length); i++) {
                    visibles.push(otros[(relIndex + i) % otros.length]);
                }

                relatedGrid.innerHTML = visibles.map(item => `
                    <a href="autoria-detalle.html?id=${item.id}" class="related-card">
                        <div class="related-img-box">
                            ${item.nuevo ? '<span class="related-badge">New</span>' : ''}
                            <img src="${item.img}" alt="${item.nombre}">
                        </div>
                        <p class="related-name">${item.nombre}</p>
                        <div class="related-line"></div>
                        <p class="related-price">Desde $${item.precio.toFixed(2)}</p>
                    </a>
                `).join("");
            }

            document.getElementById("relatedPrev").addEventListener("click", () => {
                relIndex = (relIndex - 1 + otros.length) % otros.length;
                renderRelated();
            });

            document.getElementById("relatedNext").addEventListener("click", () => {
                relIndex = (relIndex + 1) % otros.length;
                renderRelated();
            });

            renderRelated();
        }

        // --- SUSCRIPCIÓN DEL FOOTER ---
        const footerForm = document.getElementById("footerNewsletter");
        if (footerForm) {
            footerForm.addEventListener("submit", (e) => {
                e.preventDefault();
                alert("¡Gracias por suscribirte a MyKiwa!");
                footerForm.reset();
            });
        }
    }
});