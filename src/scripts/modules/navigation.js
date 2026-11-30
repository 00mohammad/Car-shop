const toggleNavigation = (headerLinks, hamburger) => {
  const menuOpen = headerLinks.classList.toggle("is-open");
  hamburger.setAttribute("aria-expanded", String(menuOpen));
  return menuOpen;
};

export function initNavigation() {
  const hamburger = document.querySelector(".hamburger");
  const headerLinks = document.querySelector(".header-links");

  if (!(hamburger instanceof HTMLButtonElement) || !(headerLinks instanceof HTMLUListElement)) {
    return;
  }

  const mobileNavigation = window.matchMedia("(max-width: 768px)");
  let lastScrollY = window.scrollY;

  const closeNavigation = () => {
    headerLinks.classList.remove("is-open");
    hamburger.setAttribute("aria-expanded", "false");
  };

  hamburger.addEventListener("click", () => {
    toggleNavigation(headerLinks, hamburger);
    lastScrollY = window.scrollY; // Start measuring scroll distance from the moment the menu opens
  });

  // Close the menu when any link inside it is clicked
  headerLinks.addEventListener("click", (event) => {
    if (event.target instanceof Element && event.target.closest("a")) {
      closeNavigation();
    }
  });

  // Close the menu with the Escape key and return focus to the hamburger button
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && headerLinks.classList.contains("is-open")) {
      closeNavigation();
      hamburger.focus();
    }
  });

  // Close the menu on scroll (only if the page scrolls more than 30px)
  window.addEventListener(
    "scroll",
    () => {
      if (
        headerLinks.classList.contains("is-open") &&
        Math.abs(window.scrollY - lastScrollY) > 30
      ) {
        closeNavigation();
      }
      lastScrollY = window.scrollY;
    },
    { passive: true }
  );

  // Close the menu automatically when the viewport grows beyond the mobile breakpoint
  mobileNavigation.addEventListener("change", (event) => {
    if (!event.matches) {
      closeNavigation();
    }
  });
}