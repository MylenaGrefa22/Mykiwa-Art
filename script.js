/*PARA DELIZAR LAS IMAGENES*/

document.addEventListener("DOMContentLoaded", function() {

    /* =======================
       SLIDER PRODUCTOS
    ======================== */

    const slider = document.querySelector('.slider');
    const products = Array.from(slider.children);
    const leftBtn = document.querySelector('.left');
    const rightBtn = document.querySelector('.right');
    const visibleProducts = 5;

    for (let i = 0; i < visibleProducts; i++) {
        const clone = products[i].cloneNode(true);
        slider.appendChild(clone);
    }

    let currentIndex = 0;

    const style = window.getComputedStyle(products[0]);
    const marginRight = parseFloat(style.marginRight);
    const productWidth = products[0].getBoundingClientRect().width + marginRight;
    const totalProducts = products.length;

    function moveSlider() {
        slider.style.transition = 'transform 0.5s ease-in-out';
        slider.style.transform = `translateX(-${currentIndex * productWidth}px)`;
    }

    rightBtn.addEventListener('click', function() {
        currentIndex++;
        moveSlider();

        if (currentIndex === totalProducts) {
            setTimeout(() => {
                slider.style.transition = 'none';
                currentIndex = 0;
                slider.style.transform = `translateX(0px)`;
            }, 500);
        }
    });

    leftBtn.addEventListener('click', function() {
        if (currentIndex === 0) {
            slider.style.transition = 'none';
            currentIndex = totalProducts;
            slider.style.transform = `translateX(-${currentIndex * productWidth}px)`;

            setTimeout(() => {
                slider.style.transition = 'transform 0.5s ease-in-out';
                currentIndex--;
                moveSlider();
            }, 20);
        } else {
            currentIndex--;
            moveSlider();
        }
    });



  

/* =======================
   FOLLOW CIRCULAR SIN SALTOS
======================= */

const followSlider = document.querySelector(".follow-slider");
const followLeft = document.querySelector(".follow-left");
const followRight = document.querySelector(".follow-right");

const getItemWidth = () => {
    const first = followSlider.children[0];
    const style = window.getComputedStyle(first);
    const marginRight = parseFloat(style.marginRight) || 0;
    return first.getBoundingClientRect().width + marginRight;
};

followRight.addEventListener("click", () => {

    const itemWidth = getItemWidth();

   followSlider.style.transition = "transform 0.4s cubic-bezier(0.4, 0, 0.2, 1)";
    followSlider.style.transform = `translateX(-${itemWidth}px)`;

    followSlider.addEventListener("transitionend", function handler() {

        followSlider.style.transition = "none";
        followSlider.appendChild(followSlider.children[0]);
        followSlider.style.transform = "translateX(0)";

        //  Forzamos reflow para evitar salto visual
        followSlider.offsetHeight;

        followSlider.removeEventListener("transitionend", handler);
    });

});

followLeft.addEventListener("click", () => {

    const itemWidth = getItemWidth();

    followSlider.style.transition = "none";

    followSlider.insertBefore(
        followSlider.children[followSlider.children.length - 1],
        followSlider.children[0]
    );

    followSlider.style.transform = `translateX(-${itemWidth}px)`;

    //  Esperamos un frame antes de animar
    requestAnimationFrame(() => {
       followSlider.style.transition = "transform 0.4s cubic-bezier(0.4, 0, 0.2, 1)";
        followSlider.style.transform = "translateX(0)";
    });

});





/* =======================
   MODAL ESTILO INSTAGRAM
======================= */

const modal = document.getElementById("followModal");
const closeBtn = document.querySelector(".close");
const modalImg = document.getElementById("modalImg");
const modalText = document.getElementById("modalText");
const modalDate = document.getElementById("modalDate");
const modalNextBtn = document.getElementById("modalNextBtn");

let currentFollowIndex = 0;

function abrirModalDesdeItem(item) {
    const items = Array.from(followSlider.querySelectorAll(".follow-item"));
    currentFollowIndex = items.indexOf(item);

    const imgDeTarjeta = item.querySelector("img");
    modalImg.src = item.dataset.img || (imgDeTarjeta ? imgDeTarjeta.src : "");
    modalText.textContent = item.dataset.text || "Colección Amazónica — MyKiwa";
    modalDate.textContent = item.dataset.date || "Diciembre 2026";

    modal.style.display = "flex";
}

followSlider.addEventListener("click", function(e) {
    const item = e.target.closest(".follow-item");
    if (!item) return;
    abrirModalDesdeItem(item);
});

if (modalNextBtn) {
    modalNextBtn.addEventListener("click", () => {
        const items = Array.from(followSlider.querySelectorAll(".follow-item"));
        const siguiente = (currentFollowIndex + 1) % items.length;
        abrirModalDesdeItem(items[siguiente]);
    });
}

closeBtn.addEventListener("click", () => {
    modal.style.display = "none";
});

window.addEventListener("click", (e) => {
    if (e.target === modal) {
        modal.style.display = "none";
    }
});



/* =======================
   FORMULARIO DE CONTACTO (PRUEBA LOCAL)
======================= */

// Busca el formulario de contacto en index.html
const contactForm = document.querySelector(".contact-form");

// Si el formulario existe en esta página...
if (contactForm) {
    // Escucha cuando el usuario hace clic en el botón ENVIAR
    contactForm.addEventListener("submit", (e) => {
        e.preventDefault(); // Evita que la página se recargue y se pierda todo

        // Toma el nombre que escribió la persona para saludarla
        const campoNombre = contactForm.querySelector('input[type="text"]');
        const nombre = campoNombre ? campoNombre.value : "";

        // Muestra una ventana de confirmación
        alert(`¡Gracias ${nombre}! Tu mensaje fue enviado a MyKiwa.`);

        // Limpia todos los campos del formulario
        contactForm.reset();
    });
}


});