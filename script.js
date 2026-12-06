console.log('script.js cargado correctamente');

document.addEventListener('DOMContentLoaded', function () {
  var body = document.body;
  var themeBtn = document.getElementById('theme-toggle');
  var themeIcon = document.getElementById('theme-icon');
  var menu = document.getElementById('menu');
  var menuBtn = document.getElementById('menu-toggle');
  var media = window.matchMedia('(prefers-color-scheme: dark)');

  // ===== 1. MODO OSCURO / CLARO =====
  function applyTheme(isDark) {
    body.classList.toggle('dark', isDark);
    themeIcon.classList.toggle('fa-moon', !isDark);   // luna en modo claro
    themeIcon.classList.toggle('fa-sun', isDark);     // sol en modo oscuro
    themeBtn.setAttribute('aria-pressed', String(isDark));
  }

  function getSaved() {
    try { return localStorage.getItem('theme'); } catch (e) { return null; }
  }

  function save(value) {
    try { localStorage.setItem('theme', value); } catch (e) {}
  }

  // Tema inicial: guardado > preferencia del sistema (prefers-color-scheme)
  var saved = getSaved();
  applyTheme(saved ? saved === 'dark' : media.matches);

  themeBtn.addEventListener('click', function () {
    var isDark = !body.classList.contains('dark');
    applyTheme(isDark);
    save(isDark ? 'dark' : 'light');
  });

  // Si no elegiste manualmente, sigue al sistema
  media.addEventListener('change', function (e) {
    if (!getSaved()) applyTheme(e.matches);
  });

  // ===== 2. MENÚ DESPLEGABLE (no depende de Bootstrap JS) =====
  function setMenu(open) {
    menu.classList.toggle('show', open);
    menuBtn.setAttribute('aria-expanded', String(open));
  }

  menuBtn.addEventListener('click', function () {
    setMenu(!menu.classList.contains('show'));
  });

  // ===== 3. SMOOTH SCROLL + cerrar menú al elegir una sección =====
  document.querySelectorAll('.navbar a[href^="#"]').forEach(function (link) {
    link.addEventListener('click', function (e) {
      var target = document.querySelector(link.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth' });
      setMenu(false);
    });
  });

  // ===== 4. FORMULARIO SIMULADO =====
  var form = document.getElementById('contact-form');
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (!form.checkValidity()) { form.reportValidity(); return; }
    alert('¡Mensaje enviado! 📧');
    form.reset();
  });
});

  // Complemento: Lightbox para imágenes de proyectos
function openLightbox(img) {
    const modalImage = document.getElementById("lightboxImage");
    const modalElement = document.getElementById("imageLightbox");

   modalImage.src = img.src;
   modalImage.alt = img.alt;

    const modal = bootstrap.Modal.getOrCreateInstance(modalElement);
    modal.show();
}



// Reproductor de música
const portfolioAudio = document.getElementById("portfolioAudio");
const musicToggle = document.getElementById("musicToggle");
const musicIcon = document.getElementById("musicIcon");

console.log("Audio:", portfolioAudio);
console.log("Botón:", musicToggle);
console.log("Icono:", musicIcon);

musicToggle.addEventListener("click", async () => {
    if (portfolioAudio.paused) {
        try {
            await portfolioAudio.play();
            musicIcon.className = "fas fa-pause";
            musicToggle.setAttribute("aria-label", "Pausar música");
        } catch (error) {
            console.error("Error al reproducir:", error);
        }
    } else {
        portfolioAudio.pause();
        musicIcon.className = "fas fa-play";
        musicToggle.setAttribute("aria-label", "Reproducir música");
    }
});

portfolioAudio.addEventListener("ended", () => {
    musicIcon.className = "fas fa-play";
    musicToggle.setAttribute("aria-label", "Reproducir música");
});

// Activar plugin AOS
AOS.init({
    duration: 1000,
    once: true
});

// Mostrar los detalles de cada proyecto
document.addEventListener("DOMContentLoaded", function () {

    const projectDetailsModal = document.getElementById("projectDetailsModal");

    if (!projectDetailsModal) {
        console.error("No se encontró la ventana de detalles del proyecto");
        return;
    }

    projectDetailsModal.addEventListener("show.bs.modal", function (event) {

        const button = event.relatedTarget;

        if (!button) {
            console.error("No se encontró el botón del proyecto");
            return;
        }

        const card = button.closest(".card");
        const cardImage = card ? card.querySelector(".card-img-top") : null;

        document.getElementById("projectDetailsTitle").textContent =
            button.dataset.title || "Detalles del proyecto";

        document.getElementById("projectDetailsDate").textContent =
            button.dataset.date || "No especificada";

        document.getElementById("projectDetailsDescription").textContent =
            button.dataset.description || "Descripción no disponible.";

        document.getElementById("projectDetailsPurpose").textContent =
            button.dataset.purpose || "Propósito no especificado.";

        const projectImage = document.getElementById("projectDetailsImage");

        projectImage.src = cardImage
            ? cardImage.src
            : button.dataset.image || "";

        projectImage.alt = button.dataset.title || "Imagen del proyecto";
    });

});
