const menuBtn = document.querySelector(".imagee");
const menu = document.querySelector(".nav-menu");

menuBtn.addEventListener("click", () => {
  console.log("working");

  menu.classList.toggle("active");
});
