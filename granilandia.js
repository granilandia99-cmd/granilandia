const slides = document.getElementById('slides');
const prevBtn = document.querySelector('.prev');
const nextBtn = document.querySelector('.next');
const indicatorsContainer = document.getElementById('indicators');

let index = 0;
const totalSlides = document.querySelectorAll('.slide').length;

// Crear bolitas dinámicamente
for (let i = 0; i < totalSlides; i++) {
    const dot = document.createElement('div');
    dot.classList.add('dot');
    if (i === 0) dot.classList.add('active');
    dot.addEventListener('click', () => {
        index = i;
        showSlide(index);
    });
    indicatorsContainer.appendChild(dot);
}

const dots = document.querySelectorAll('.dot');

function updateIndicators() {
    dots.forEach(dot => dot.classList.remove('active'));
    dots[index].classList.add('active');
}

function showSlide(i) {
    if (i < 0) {
        index = totalSlides - 1;
    } else if (i >= totalSlides) {
        index = 0;
    }
    slides.style.transform = `translateX(${-index * 100}%)`;
    updateIndicators();
}

prevBtn.addEventListener('click', () => {
    index--;
    showSlide(index);
});

nextBtn.addEventListener('click', () => {
    index++;
    showSlide(index);
});

// Auto-play cada 5 segundos
setInterval(() => {
    index++;
    showSlide(index);
}, 5000);

// Preloader
window.addEventListener("load", () => {
  const preloader = document.getElementById("preloader");
  setTimeout(() => {
    preloader.classList.add("hidden");
  }, 2000); // 2 segundos de pantalla de carga
});
