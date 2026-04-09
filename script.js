const INSTAGRAM_URL = "https://instagram.com/sahrulrmdln_";
const WHATSAPP_URL = "https://wa.me/6287848418143";

function redirect(url) {
  if (!url || typeof url !== "string") return;
  window.open(url, "_blank", "noopener,noreferrer");
}

function redirInstagram() {
  redirect(INSTAGRAM_URL);
}

function redirWhatsapp() {
  redirect(WHATSAPP_URL);
}

const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector("nav");

if (menuToggle && nav) {
  menuToggle.addEventListener("click", () => {
    nav.classList.toggle("active");

    const isOpen = nav.classList.contains("active");
    menuToggle.setAttribute("aria-expanded", isOpen);
  });

  document.querySelectorAll("nav a, .mobile-follow").forEach((el) => {
    el.addEventListener("click", () => {
      nav.classList.remove("active");
      menuToggle.setAttribute("aria-expanded", false);
    });
  });
}
