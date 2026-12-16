const COLABORACIONES = [
    {
        id: 1,
        titulo: "LEO GREFA",
        descripcion: "Una colaboración especial fusionando ilustración contemporánea y raíces amazónicas.",
        destacado: { tipo: "imagen", src: "css/artista.jpg" }, // o { tipo: "video", src: "css/mi-video.mp4" }
        fotos: [
            "css/artista.jpg", "css/imagen1.jpg", "css/imagen2.jpg",
            "css/imagen3.jpg", "css/imagen4.jpg", "css/imagen5.jpg"
        ]
    },
    {
        id: 1,
        titulo: "LEO GREFA",
        descripcion: "Una colaboración especial fusionando ilustración contemporánea y raíces amazónicas.",
        destacado: { tipo: "imagen", src: "css/artista.jpg" }, // o { tipo: "video", src: "css/mi-video.mp4" }
        fotos: [
            "css/artista.jpg", "css/imagen1.jpg", "css/imagen2.jpg",
            "css/imagen3.jpg", "css/imagen4.jpg", "css/imagen5.jpg"
        ]
    },
    {
        id: 1,
        titulo: "LEO GREFA",
        descripcion: "Una colaboración especial fusionando ilustración contemporánea y raíces amazónicas.",
        destacado: { tipo: "imagen", src: "css/artista.jpg" }, // o { tipo: "video", src: "css/mi-video.mp4" }
        fotos: [
            "css/artista.jpg", "css/imagen1.jpg", "css/imagen2.jpg",
            "css/imagen3.jpg", "css/imagen4.jpg", "css/imagen5.jpg"
        ]
    },
    {
        id: 1,
        titulo: "LEO GREFA",
        descripcion: "Una colaboración especial fusionando ilustración contemporánea y raíces amazónicas.",
        destacado: { tipo: "imagen", src: "css/artista.jpg" }, // o { tipo: "video", src: "css/mi-video.mp4" }
        fotos: [
            "css/artista.jpg", "css/imagen1.jpg", "css/imagen2.jpg",
            "css/imagen3.jpg", "css/imagen4.jpg", "css/imagen5.jpg"
        ]
    },
    {
        id: 1,
        titulo: "LEO GREFA",
        descripcion: "Una colaboración especial fusionando ilustración contemporánea y raíces amazónicas.",
        destacado: { tipo: "imagen", src: "css/artista.jpg" }, // o { tipo: "video", src: "css/mi-video.mp4" }
        fotos: [
            "css/artista.jpg", "css/imagen1.jpg", "css/imagen2.jpg",
            "css/imagen3.jpg", "css/imagen4.jpg", "css/imagen5.jpg"
        ]
    },
    {
        id: 1,
        titulo: "LEO GREFA",
        descripcion: "Una colaboración especial fusionando ilustración contemporánea y raíces amazónicas.",
        destacado: { tipo: "imagen", src: "css/artista.jpg" }, // o { tipo: "video", src: "css/mi-video.mp4" }
        fotos: [
            "css/artista.jpg", "css/imagen1.jpg", "css/imagen2.jpg",
            "css/imagen3.jpg", "css/imagen4.jpg", "css/imagen5.jpg"
        ]
    }
];

document.addEventListener("DOMContentLoaded", () => {
    const grid = document.getElementById("colabDetailGrid");
    if (!grid) return;

    const params = new URLSearchParams(window.location.search);
    const id = parseInt(params.get("id"), 10) || 1;
    const colab = COLABORACIONES.find(c => c.id === id) || COLABORACIONES[0];

    document.title = `${colab.titulo} | MyKiwa`;
    document.getElementById("colabTitle").textContent = colab.titulo;
    document.getElementById("colabDesc").textContent = colab.descripcion;


    const featuredBox = document.getElementById("colabFeatured");
    if (colab.destacado) {
        featuredBox.classList.remove("hidden");
        featuredBox.innerHTML = colab.destacado.tipo === "video"
            ? `<video src="${colab.destacado.src}" controls></video>`
            : `<img src="${colab.destacado.src}" alt="${colab.titulo}">`;
    } else {
        featuredBox.classList.add("hidden");
    }





    grid.innerHTML = colab.fotos.map((src, i) => `
        <div class="colab-detail-photo" data-index="${i}">
            <img src="${src}" alt="${colab.titulo}">
            <span class="colab-expand-icon"><i class="fas fa-expand-alt"></i></span>
        </div>
    `).join("");

    // Lógica del visor para ampliar fotos
    const lightbox = document.getElementById("colabLightbox");
    const lbImg = document.getElementById("colabLbImg");
    let fotoActual = 0;

    function mostrarFoto(idx) {
        fotoActual = (idx + colab.fotos.length) % colab.fotos.length;
        lbImg.src = colab.fotos[fotoActual];
    }

    grid.addEventListener("click", (e) => {
        const card = e.target.closest(".colab-detail-photo");
        if (!card) return;
        mostrarFoto(parseInt(card.dataset.index, 10));
        lightbox.classList.add("open");
    });

    document.getElementById("colabLbClose").addEventListener("click", () => {
        lightbox.classList.remove("open");
    });

    document.getElementById("colabLbPrev").addEventListener("click", () => {
        mostrarFoto(fotoActual - 1);
    });

    document.getElementById("colabLbNext").addEventListener("click", () => {
        mostrarFoto(fotoActual + 1);
    });

    lightbox.addEventListener("click", (e) => {
        if (e.target === lightbox) lightbox.classList.remove("open");
    });
});