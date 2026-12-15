const OBRAS_OLEO = [
    {
        id: 1,
        nombre: "Manic Pen Knows Truth",
        precio: 635,
        size: "A3",
        nuevo: false,
        disponible: true,
        imgDefault: "css/arte1.jpg",
        imgHover: "css/imagen2.jpg",
        galeria: ["css/arte1.jpg", "css/imagen2.jpg"],
        specs: ["Óleo sobre lienzo", "Tamaño 29.7 x 42 cm", "1/1 firmado"],
        details: "Obra original pintada a mano al óleo con certificado de autenticidad.",
        about: "Pieza única inspirada en los trazos libres y la memoria visual."
    },
    {
        id: 2,
        nombre: "Flowy and Free",
        precio: 575,
        size: "A4",
        nuevo: true,
        disponible: false, // false = muestra OUT OF STOCK
        imgDefault: "css/imagen3.jpg",
        imgHover: "css/imagen4.jpg",
        galeria: ["css/imagen3.jpg", "css/imagen4.jpg"],
        specs: ["Óleo y técnica mixta sobre papel", "Tamaño 21 x 29 cm", "1/1 firmado"],
        details: "Obra original enmarcada con vidrio antirreflejo.",
        about: "Explora el movimiento orgánico y la libertad del color."
    },
    {
        id: 3,
        nombre: "Talk to Me",
        precio: 590,
        size: "A5",
        nuevo: false,
        disponible: false,
        imgDefault: "css/imagen5.jpg",
        imgHover: "css/imagen6.jpg",
        galeria: ["css/imagen5.jpg", "css/imagen6.jpg"],
        specs: ["Óleo sobre papel algodón", "Tamaño 14.8 x 21 cm", "1/1 firmado"],
        details: "Incluye certificado firmado por la artista.",
        about: "Diálogo silencioso entre dos miradas."
    },
    {
        id: 4,
        nombre: "All Sorts of People",
        precio: 575,
        size: "70 x 100 CM",
        nuevo: false,
        disponible: true,
        imgDefault: "css/imagen7.jpg",
        imgHover: "css/imagen8.jpg",
        galeria: ["css/imagen7.jpg", "css/imagen8.jpg"],
        specs: ["Óleo sobre lienzo", "Tamaño 70 x 100 cm", "1/1 firmado"],
        details: "Listo para colgar o enviar enrollado en tubo protector.",
        about: "Retrato colectivo de identidades conectadas."
    },
    {
        id: 5,
        nombre: "Raíz Profunda",
        precio: 610,
        size: "A3",
        nuevo: true,
        disponible: true,
        imgDefault: "css/imagen9.jpg",
        imgHover: "css/imagen10.jpg",
        galeria: ["css/imagen9.jpg", "css/imagen10.jpg"],
        specs: ["Óleo sobre lienzo", "Tamaño 29.7 x 42 cm", "1/1 firmado"],
        details: "Obra original única.",
        about: "Inspirada en la selva amazónica y sus colores."
    },
    {
        id: 6,
        nombre: "Susurro del Río",
        precio: 540,
        size: "A4",
        nuevo: false,
        disponible: true,
        imgDefault: "css/imagen11.jpg",
        imgHover: "css/imagen12.jpg",
        galeria: ["css/imagen11.jpg", "css/imagen12.jpg"],
        specs: ["Óleo sobre lienzo", "Tamaño 21 x 29 cm", "1/1 firmado"],
        details: "Obra original única.",
        about: "Reflejos de agua y memoria ancestral."
    },
    {
        id: 7,
        nombre: "Mirada Viva",
        precio: 680,
        size: "70 x 100 CM",
        nuevo: false,
        disponible: true,
        imgDefault: "css/imagen13.jpg",
        imgHover: "css/imagen14.jpg",
        galeria: ["css/imagen13.jpg", "css/imagen14.jpg"],
        specs: ["Óleo sobre lienzo", "Tamaño 70 x 100 cm", "1/1 firmado"],
        details: "Obra original de gran formato.",
        about: "Representación de la fuerza interior."
    },
    {
        id: 8,
        nombre: "Tierra y Cielo",
        precio: 520,
        size: "A5",
        nuevo: false,
        disponible: false,
        imgDefault: "css/imagen15.jpg",
        imgHover: "css/imagen16.jpg",
        galeria: ["css/imagen15.jpg", "css/imagen16.jpg"],
        specs: ["Óleo sobre papel", "Tamaño 14.8 x 21 cm", "1/1 firmado"],
        details: "Obra original única.",
        about: "Equilibrio entre lo terrenal y lo espiritual."
    }
];

document.addEventListener("DOMContentLoaded", () => {

    /* --- 1. LÓGICA DE OLEO.HTML --- */
    const oleoGrid = document.getElementById("oleoGrid");
    if (oleoGrid) {
        const checkboxes = document.querySelectorAll(".size-checkbox");
        const sizeToggle = document.getElementById("sizeFilterToggle");
        const sizeOptions = document.getElementById("sizeFilterOptions");
        const sizeIcon = document.getElementById("sizeFilterIcon");

        // Abrir / cerrar filtro SIZE
        sizeToggle.addEventListener("click", () => {
            sizeOptions.classList.toggle("hidden");
            sizeIcon.textContent = sizeOptions.classList.contains("hidden") ? "+" : "−";
        });

        // Observador para que los cuadros aparezcan al deslizar hacia abajo
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.1 });

        function renderObras(lista) {
            oleoGrid.innerHTML = lista.map(o => `
                <a href="oleo-detalle.html?id=${o.id}" class="oleo-card">
                    <div class="oleo-img-box">
                        <img src="${o.imgDefault}" alt="${o.nombre}" class="img-default">
                        <img src="${o.imgHover}" alt="${o.nombre}" class="img-hover">
                    </div>
                    ${o.nuevo ? '<span class="oleo-badge-new">New</span>' : ''}
                    <p class="oleo-card-title">${o.nombre}</p>
                    <div class="oleo-card-line"></div>
                    ${o.disponible
                        ? `<p class="oleo-card-price">$${o.precio.toFixed(2)}</p>`
                        : `<p class="oleo-card-price agotado">OUT OF STOCK</p>`
                    }
                </a>
            `).join("");

            // Activa la animación al bajar para cada tarjeta
            document.querySelectorAll(".oleo-card").forEach(card => observer.observe(card));
        }

        function aplicarFiltros() {
            const seleccionados = Array.from(checkboxes)
                .filter(cb => cb.checked)
                .map(cb => cb.value);

            const filtrados = seleccionados.length === 0
                ? OBRAS_OLEO
                : OBRAS_OLEO.filter(o => seleccionados.includes(o.size));

            renderObras(filtrados);
        }

        checkboxes.forEach(cb => cb.addEventListener("change", aplicarFiltros));
        renderObras(OBRAS_OLEO);
    }

    /* --- 2. LÓGICA DE OLEO-DETALLE.HTML --- */
    const oleoMainImage = document.getElementById("oleoMainImage");
    if (oleoMainImage) {
        const params = new URLSearchParams(window.location.search);
        const id = parseInt(params.get("id"), 10) || OBRAS_OLEO[0].id;
        const obra = OBRAS_OLEO.find(o => o.id === id) || OBRAS_OLEO[0];

        document.title = `${obra.nombre} | MyKiwa`;
        document.getElementById("oleoTitle").textContent = obra.nombre;
        document.getElementById("oleoPrice").textContent = `$${obra.precio.toFixed(2)}`;
        document.getElementById("oleoDetailsText").textContent = obra.details;
        document.getElementById("oleoAboutText").textContent = obra.about;

        // Foto principal y miniaturas
        oleoMainImage.src = obra.galeria[0];
        const thumbs = document.getElementById("oleoThumbs");
        thumbs.innerHTML = obra.galeria.map((src, i) => `
            <img src="${src}" alt="${obra.nombre}" class="${i === 0 ? "active" : ""}">
        `).join("");

        thumbs.addEventListener("click", (e) => {
            if (e.target.tagName !== "IMG") return;
            oleoMainImage.src = e.target.src;
            thumbs.querySelectorAll("img").forEach(img => img.classList.remove("active"));
            e.target.classList.add("active");
        });

        // Especificaciones debajo de las miniaturas
        document.getElementById("oleoSpecs").innerHTML = obra.specs
            .map(linea => `<p>${linea}</p>`)
            .join("");

        // Botón disponible o agotado
        const btn = document.getElementById("oleoActionBtn");
        if (obra.disponible) {
            btn.textContent = "Add to cart";
            btn.classList.add("available");
        } else {
            btn.textContent = "Out Of Stock";
            btn.classList.add("out-of-stock");
            btn.disabled = true;
        }

        // Acordeones (Details / About this piece)
        document.querySelectorAll(".oleo-acc-btn").forEach(button => {
            button.addEventListener("click", () => {
                const panel = document.getElementById(button.dataset.target);
                const symbol = button.querySelector(".acc-symbol");
                panel.classList.toggle("open");
                symbol.textContent = panel.classList.contains("open") ? "−" : "+";
            });
        });
    }
});