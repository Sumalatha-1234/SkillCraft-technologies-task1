// NAVBAR BACKGROUND CHANGE ON SCROLL
const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {
  navbar.classList.toggle("scrolled", window.scrollY > 50);
});

// SLIDE-IN ANIMATION ON SCROLL
const sliders = document.querySelectorAll(".slide-in");

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
    }
  });
});

sliders.forEach(el => observer.observe(el));

