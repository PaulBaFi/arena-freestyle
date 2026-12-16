const nav = document.getElementById("main-nav");
const drawer = document.getElementById("mobile-drawer");
const openBtn = document.getElementById("mobile-menu-open");
const closeBtn = document.getElementById("mobile-menu-close");
const searchToggle = document.getElementById("mobile-search-toggle");
const searchPanel = document.getElementById("mobile-search-panel");

const updateNavScroll = () => {
  if (!nav) return;
  nav.classList.toggle("is-scrolled", window.scrollY > 8);
};

const setDrawerOpen = (isOpen) => {
  if (!drawer || !openBtn) return;
  drawer.classList.toggle("hidden", !isOpen);
  drawer.classList.toggle("flex", isOpen);
  drawer.setAttribute("aria-hidden", String(!isOpen));
  openBtn.setAttribute("aria-expanded", String(isOpen));
  document.body.classList.toggle("overflow-hidden", isOpen);
};

updateNavScroll();
window.addEventListener("scroll", updateNavScroll, { passive: true });

openBtn?.addEventListener("click", () => setDrawerOpen(true));
closeBtn?.addEventListener("click", () => setDrawerOpen(false));

drawer?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => setDrawerOpen(false));
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && drawer && !drawer.classList.contains("hidden")) {
    setDrawerOpen(false);
  }
});

searchToggle?.addEventListener("click", () => {
  if (!searchPanel || !searchToggle) return;
  const isHidden = searchPanel.classList.toggle("hidden");
  searchToggle.setAttribute("aria-expanded", String(!isHidden));
  if (!isHidden) {
    searchPanel.querySelector("input")?.focus();
  }
});

document.querySelectorAll(".mobile-accordion__trigger").forEach((trigger) => {
  trigger.addEventListener("click", () => {
    const expanded = trigger.getAttribute("aria-expanded") === "true";
    trigger.setAttribute("aria-expanded", String(!expanded));
    const panel = trigger.nextElementSibling;
    panel?.classList.toggle("hidden", expanded);
  });
});
