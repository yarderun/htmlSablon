const hamburger = document.querySelector(".hamburger");
const menu = document.querySelector(".menu-wrapper ul");

hamburger.addEventListener("click", () => {
  hamburger.classList.toggle("active");
  menu.classList.toggle("show");
});
