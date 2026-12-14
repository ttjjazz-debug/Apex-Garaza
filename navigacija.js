// Glavni meni na ozkih zaslonih
const menuButton = document.querySelector("#menu-toggle");
const menu = document.querySelector("#meni");

function toggleMenu(open) {
  if (!menuButton || !menu) return;
  menu.classList.toggle("open", open);
  menuButton.setAttribute("aria-expanded", open);
  menuButton.querySelector("use").setAttribute("href", open ? "#close" : "#menu");
}

if (menuButton && menu) {
  menuButton.addEventListener("click", () => toggleMenu(!menu.classList.contains("open")));
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && menu.classList.contains("open")) {
      toggleMenu(false);
      menuButton.focus();
    }
  });
  document.addEventListener("click", event => {
    if (!event.target.closest("#meni, #menu-toggle")) toggleMenu(false);
  });
}