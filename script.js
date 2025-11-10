// Simple console welcome
console.log("Welcome to Jonathan Divine Akena’s Portfolio Website!");

// Scroll fade-in animation logic
document.addEventListener("scroll", () => {
  const sections = document.querySelectorAll(".fade-section");
  const triggerBottom = window.innerHeight * 0.85;

  sections.forEach(section => {
    const top = section.getBoundingClientRect().top;
    if (top < triggerBottom) {
      section.classList.add("visible");
    }
  });
});

// Smooth scroll for internal links (if needed later)
const navLinks = document.querySelectorAll('.nav-link');
navLinks.forEach(link => {
  link.addEventListener('click', (e) => {
    if (link.hash !== "") {
      e.preventDefault();
      const target = document.querySelector(link.hash);
      if (target) {
        window.scrollTo({
          top: target.offsetTop,
          behavior: "smooth"
        });
      }
    }
  });
});
