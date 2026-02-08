document.addEventListener('DOMContentLoaded', function () {

  // ===== CAROUSEL ELEMENTS =====
  const carousel = document.getElementById('carousel');
  const prevBtn = document.getElementById('prev-btn');
  const nextBtn = document.getElementById('next-btn');
  const indicators = document.querySelectorAll('.indicator');
  const currentSpan = document.getElementById('current');
  const totalSpan = document.getElementById('total');

  let currentAngle = 0;
  const totalCards = 3;
  const anglePerCard = 120; // 360 / 3

  totalSpan.textContent = totalCards;


function updateCarousel() {
  carousel.style.transform = `rotateY(${currentAngle}deg)`;

  const currentCard = Math.abs(currentAngle / anglePerCard) % totalCards;
  currentSpan.textContent = (currentCard === 0 ? totalCards : currentCard);

  indicators.forEach((indicator, index) => {
    indicator.classList.toggle('active', index === currentCard);
  });
}


  // ===== NEXT BUTTON =====
  nextBtn.addEventListener('click', () => {
    currentAngle -= anglePerCard;
    updateCarousel();
    addClickEffect(nextBtn);
  });

  // ===== PREVIOUS BUTTON =====
  prevBtn.addEventListener('click', () => {
    currentAngle += anglePerCard;
    updateCarousel();
    addClickEffect(prevBtn);
  });

  // ===== INDICATOR CLICK =====
  indicators.forEach(indicator => {
    indicator.addEventListener('click', () => {
      const targetIndex = parseInt(indicator.getAttribute('data-index'));
      const currentIndex = Math.abs(currentAngle / anglePerCard) % totalCards;
      const diff = targetIndex - currentIndex;

      if (diff !== 0) {
        currentAngle -= diff * anglePerCard;
        updateCarousel();
        addClickEffect(indicator);
      }
    });
  });

  // ===== KEYBOARD NAVIGATION =====
  document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') {
      currentAngle -= anglePerCard;
      updateCarousel();
      addClickEffect(nextBtn);
    } else if (e.key === 'ArrowLeft') {
      currentAngle += anglePerCard;
      updateCarousel();
      addClickEffect(prevBtn);
    }
  });

  // ===== CLICK EFFECT ANIMATION =====
  function addClickEffect(element) {
    element.style.transform = 'scale(0.9)';
    setTimeout(() => {
      element.style.transform = '';
    }, 300);
  }

  // ===== INITIAL UPDATE =====
  updateCarousel();

  const cards = document.querySelectorAll('.card');
  const githubWrapper = document.querySelector('.github-wrapper');

  if (cards.length && githubWrapper) {
    cards.forEach(card => {
      card.addEventListener('mouseenter', () => {
        githubWrapper.classList.add('hover-move');
      });

      card.addEventListener('mouseleave', () => {
        githubWrapper.classList.remove('hover-move');
      });
    });
  }

});


