const offerEndsAt = Date.parse("2027-01-31T23:59:00Z"); // 23:59 UK time; UK is on GMT in January
if (Date.now() > offerEndsAt) {
  document.querySelectorAll("[data-veganuary-offer]").forEach((el) => {
    el.hidden = true;
  });
}

const toggle = document.querySelector(".nav-toggle");
const nav = document.querySelector(".nav");

if (toggle && nav) {
  toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(open));
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      nav.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
    });
  });
}
