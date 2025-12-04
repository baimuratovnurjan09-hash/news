let currentSlide = 0;

function initCarousel() {
  const carousel = document.getElementById('newsCarousel');
  const cards = carousel.querySelectorAll('.news-card');
  const dotsContainer = document.getElementById('carouselDots');
  
  // Создаем точки для индикации
  const totalSlides = Math.ceil(cards.length / getVisibleCards());
  dotsContainer.innerHTML = '';
  for (let i = 0; i < totalSlides; i++) {
    const dot = document.createElement('span');
    dot.className = 'dot';
    if (i === 0) dot.classList.add('active');
    dot.onclick = () => goToSlide(i);
    dotsContainer.appendChild(dot);
  }
  
  updateCarousel();
}

function getVisibleCards() {
  const width = window.innerWidth;
  if (width >= 1200) return 4;
  if (width >= 768) return 3;
  if (width >= 480) return 2;
  return 1;
}

function slideCarousel(direction) {
  const carousel = document.getElementById('newsCarousel');
  const cards = carousel.querySelectorAll('.news-card');
  const visibleCards = getVisibleCards();
  const totalSlides = Math.ceil(cards.length / visibleCards);
  
  currentSlide += direction;
  
  if (currentSlide < 0) {
    currentSlide = totalSlides - 1;
  } else if (currentSlide >= totalSlides) {
    currentSlide = 0;
  }
  
  updateCarousel();
}

function goToSlide(index) {
  currentSlide = index;
  updateCarousel();
}

function updateCarousel() {
  const carousel = document.getElementById('newsCarousel');
  const visibleCards = getVisibleCards();
  const translateX = -(currentSlide * 100);
  
  carousel.style.transform = `translateX(${translateX}%)`;
  
  // Обновляем точки
  const dots = document.querySelectorAll('.dot');
  dots.forEach((dot, index) => {
    dot.classList.toggle('active', index === currentSlide);
  });
}

// Инициализация при загрузке страницы
document.addEventListener('DOMContentLoaded', initCarousel);

// Обновление при изменении размера окна
window.addEventListener('resize', () => {
  updateCarousel();
});