// Smooth fade-in animation for hero section
document.addEventListener("DOMContentLoaded", () => {
  const hero = document.querySelector(".hero-content");
  hero.style.opacity = 0;
  hero.style.transform = "translateY(30px)";
  setTimeout(() => {
    hero.style.transition = "all 1s ease";
    hero.style.opacity = 1;
    hero.style.transform = "translateY(0)";
  }, 300);
});

// Scroll reveal animation for any section with class="reveal"
const revealElements = document.querySelectorAll(".reveal");

function revealOnScroll() {
  const triggerBottom = window.innerHeight * 0.85;

  revealElements.forEach(el => {
    const elTop = el.getBoundingClientRect().top;
    if (elTop < triggerBottom) {
      el.classList.add("show");
    }
  });
}

window.addEventListener("scroll", revealOnScroll);

// Navbar background change on scroll
window.addEventListener("scroll", () => {
  const header = document.querySelector(".nav-header");
  if (window.scrollY > 30) {
    header.style.background = "#1e293b";
    header.style.boxShadow = "0 2px 10px rgba(0,0,0,0.1)";
  } else {
    header.style.background = "#0f172a";
    header.style.boxShadow = "none";
  }
});
