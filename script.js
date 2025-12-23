// Toggle mobile nav
const menuToggle = document.getElementById("menu-toggle");
const nav = document.getElementById("nav");

menuToggle.addEventListener("click", () => {
  nav.classList.toggle("active");
  document.body.classList.toggle("nav-open");
});

// Optional: Close nav when clicking outside
document.addEventListener("click", (e) => {
  if (!nav.contains(e.target) && !menuToggle.contains(e.target)) {
    nav.classList.remove("active");
    document.body.classList.remove("nav-open");
  }
});
