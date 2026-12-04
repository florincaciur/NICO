const header = document.querySelector(".site-header");
const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".main-nav");

const setHeaderState = () => {
  header?.classList.toggle("is-scrolled", window.scrollY > 12);
};

setHeaderState();
window.addEventListener("scroll", setHeaderState, { passive: true });

if (menuButton && navigation) {
  const mobile = window.matchMedia("(max-width: 1120px)");
  const setMenuOpen = (open) => {
    menuButton.setAttribute("aria-expanded", String(open));
    menuButton.setAttribute("aria-label", open ? "Închide meniul" : "Deschide meniul");
    navigation.classList.toggle("is-open", open);
    document.body.classList.toggle("menu-open", open);
    if (open) navigation.scrollTop = 0;
  };

  menuButton.addEventListener("click", () => setMenuOpen(!navigation.classList.contains("is-open")));
  navigation.addEventListener("click", (event) => {
    if (event.target.closest("a")) setMenuOpen(false);
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && navigation.classList.contains("is-open")) {
      setMenuOpen(false);
      menuButton.focus();
    }
  });
  document.addEventListener("focusin", (event) => {
    if (navigation.classList.contains("is-open") && !header.contains(event.target)) {
      setMenuOpen(false);
    }
  });
  mobile.addEventListener("change", () => setMenuOpen(false));
}

document.querySelectorAll(".faq-question").forEach((question) => {
  question.addEventListener("click", () => {
    const isExpanded = question.getAttribute("aria-expanded") === "true";
    const answerId = question.getAttribute("aria-controls");
    const answer = document.getElementById(answerId);
    question.setAttribute("aria-expanded", String(!isExpanded));
    if (answer) answer.hidden = isExpanded;
  });
});

const mapPreview = document.querySelector("[data-map-preview]");
const mapLoadButton = mapPreview?.querySelector("[data-map-load]");

mapLoadButton?.addEventListener("click", () => {
  const iframe = document.createElement("iframe");
  iframe.className = "map-iframe";
  iframe.title = "Hartă Google Maps pentru cabinetul de pe Strada Victor Babeș, Suceava";
  iframe.src = mapPreview.dataset.mapSrc;
  iframe.loading = "eager";
  iframe.referrerPolicy = "no-referrer-when-downgrade";
  iframe.allowFullscreen = true;
  mapPreview.replaceChildren(iframe);
});

document.querySelectorAll("[data-year]").forEach((element) => {
  element.textContent = new Date().getFullYear();
});

document.documentElement.classList.add("interactive");
