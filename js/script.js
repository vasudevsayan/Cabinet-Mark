const menu = document.querySelector(".menu");
const navbarCollapsed = document.querySelector(".nav-collapse");
let open = false;
menu.addEventListener("click", () => {
  if (open) {
    menu.classList.remove("show");
    navbarCollapsed.style.right = "-100%";
    open = false;
  } else {
    menu.classList.add("show");
    navbarCollapsed.style.right = "0";
    open = true;
  }
});
