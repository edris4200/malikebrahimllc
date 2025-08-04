// services.js

// Simple fade-in effect for service cards on scroll
const serviceCards = document.querySelectorAll('.service-card');

const scrollAnimation = () => {
  const triggerBottom = window.innerHeight * 0.85;

  serviceCards.forEach(card => {
    const cardTop = card.getBoundingClientRect().top;

    if (cardTop < triggerBottom) {
      card.style.opacity = '1';
      card.style.transform = 'translateY(0)';
      card.style.transition = 'all 0.7s ease-out';
    }
  });
};

serviceCards.forEach(card => {
  card.style.opacity = '0';
  card.style.transform = 'translateY(30px)';
});

window.addEventListener('scroll', scrollAnimation);
window.addEventListener('load', scrollAnimation);
