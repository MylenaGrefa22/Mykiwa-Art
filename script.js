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
   MODAL
======================= */

const modal = document.getElementById("followModal");
const closeBtn = document.querySelector(".close");
const modalTitle = document.getElementById("modalTitle");
const modalText = document.getElementById("modalText");
const modalImg1 = document.getElementById("modalImg1");
const modalImg2 = document.getElementById("modalImg2");

//  IMPORTANTE: usar delegación porque hay clones
followSlider.addEventListener("click", function(e){

    const item = e.target.closest(".follow-item");
    if(!item) return;

    modalTitle.textContent = item.dataset.title || "Colección";
    modalText.textContent = item.dataset.text || "Descripción de la colección";
    modalImg1.src = item.dataset.img1 || "css/imagen13.jpg";
    modalImg2.src = item.dataset.img2 || "css/imagen11.jpg";

    modal.style.display = "flex";
});

closeBtn.addEventListener("click", () => {
    modal.style.display = "none";
});

window.addEventListener("click", (e) => {
    if (e.target === modal) {
        modal.style.display = "none";
    }
});
});