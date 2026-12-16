const accordions = document.querySelectorAll("[data-category-accordion]");

accordions.forEach((accordion) => {
  const items = accordion.querySelectorAll("[data-category-item]");

  const setActive = (target) => {
    items.forEach((item) => {
      item.dataset.active = item === target ? "true" : "false";
    });
  };

  items.forEach((item) => {
    item.addEventListener("mouseenter", () => setActive(item));
    item.addEventListener("focus", () => setActive(item));
    item.addEventListener("click", (e) => {
      if (
        window.matchMedia("(hover: none)").matches &&
        item.dataset.active !== "true"
      ) {
        e.preventDefault();
        setActive(item);
      }
    });
  });
});
