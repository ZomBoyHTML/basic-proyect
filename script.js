// ==========================================================
// NAVBAR DINÁMICA CON SCROLL
// Arriba es transparente; al bajar se difumina y los enlaces cambian de color.
// ==========================================================
document.addEventListener("DOMContentLoaded", () => {
  const nav = document.getElementById("navbar");

  // Ajustes finos
  const maxScroll = 280; // mientras más alto, más lenta la transición
  const colorStart = 0.6;
  const colorEnd = 0.9;

  window.addEventListener("scroll", () => {
    const opacity = Math.min(window.scrollY / maxScroll, 1);

    // Fondo azul difuminado
    nav.style.background = `
      linear-gradient(
        to bottom,
        rgba(125, 170, 205, ${0.85 * opacity}),
        rgba(125, 170, 205, ${0.55 * opacity}),
        rgba(125, 170, 205, ${0.25 * opacity}),
        rgba(125, 170, 205, 0)
      )`;
    nav.style.backdropFilter = `blur(${10 * opacity}px)`;

    // Transición suave del color de los enlaces (blanco -> azul oscuro)
    let t = 0;
    if (opacity >= colorEnd) t = 1;
    else if (opacity > colorStart) t = (opacity - colorStart) / (colorEnd - colorStart);

    const r = Math.round(255 - (255 - 9) * t);
    const g = Math.round(255 - (255 - 26) * t);
    const b = Math.round(255 - (255 - 52) * t);
    const a = 0.85 + (1 - 0.85) * t;
    const color = `rgba(${r}, ${g}, ${b}, ${a})`;

    nav.style.setProperty("--link-color", color);
    nav.style.setProperty("--link-accent", color);
  });

  // Resalta en el menú la sección que se está viendo
  const enlaces = [...nav.querySelectorAll("ul a")];
  const secciones = enlaces
    .map((a) => document.querySelector(a.getAttribute("href")))
    .filter(Boolean);

  if ("IntersectionObserver" in window) {
    const obs = new IntersectionObserver(
      (entradas) => {
        entradas.forEach((e) => {
          if (!e.isIntersecting) return;
          enlaces.forEach((a) =>
            a.classList.toggle("activo", a.getAttribute("href") === "#" + e.target.id)
          );
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    secciones.forEach((s) => obs.observe(s));
  }
});

// ==========================================================
// GALERÍA DE IMÁGENES CON ZOOM
// ==========================================================
const fotos = document.querySelectorAll(".foto");
const modal = document.getElementById("modal");
const modalImg = document.getElementById("modal-img");
const modalPh = document.getElementById("modal-ph");
const cerrar = document.getElementById("cerrar");

let zoomActivo = false;
const ZOOM = 1.8;

// Abrir imagen (si la foto no tiene data-img, muestra un bloque de relleno)
fotos.forEach((foto) => {
  foto.addEventListener("click", () => {
    const src = foto.dataset.img;
    modal.style.display = "flex";
    resetZoom();

    if (src) {
      modalImg.src = src;
      modalImg.hidden = false;
      modalPh.hidden = true;
    } else {
      modalImg.hidden = true;
      modalPh.hidden = false;
    }
  });
});

// Clic para acercar / alejar desde el mismo punto
modalImg.addEventListener("click", (e) => {
  if ("ontouchstart" in window) return;

  const rect = modalImg.getBoundingClientRect();
  const x = ((e.clientX - rect.left) / rect.width) * 100;
  const y = ((e.clientY - rect.top) / rect.height) * 100;
  modalImg.style.transformOrigin = `${x}% ${y}%`;

  zoomActivo = !zoomActivo;
  modalImg.style.transform = zoomActivo ? `scale(${ZOOM})` : "scale(1)";
  modalImg.classList.toggle("zoom", zoomActivo);
});

// Cerrar
cerrar.addEventListener("click", cerrarModal);
modal.addEventListener("click", (e) => {
  if (e.target === modal) cerrarModal();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") cerrarModal();
});

function resetZoom() {
  zoomActivo = false;
  modalImg.style.transform = "scale(1)";
  modalImg.classList.remove("zoom");
  modalImg.style.transformOrigin = "center center";
}

function cerrarModal() {
  modal.style.display = "none";
  resetZoom();
}
