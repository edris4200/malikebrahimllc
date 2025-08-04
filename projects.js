// projects.js

const cards = document.querySelectorAll('.project-card');

const animateOnScroll = () => {
  const windowHeight = window.innerHeight;
  cards.forEach(card => {
    const top = card.getBoundingClientRect().top;
    if (top < windowHeight - 100) {
      card.style.opacity = '1';
      card.style.transform = 'translateY(0)';
      card.style.transition = 'all 0.8s ease';
    }
  });
};

cards.forEach(card => {
  card.style.opacity = '0';
  card.style.transform = 'translateY(30px)';
});

window.addEventListener('scroll', animateOnScroll);
window.addEventListener('load', animateOnScroll);
