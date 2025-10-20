// Carrusel automático
let current = 0;
const images = document.querySelectorAll('.carousel img');

function showNext() {
  images[current].classList.remove('active');
  current = (current + 1) % images.length;
  images[current].classList.add('active');
}

setInterval(showNext, 3000); // cambia cada 3 segundos
