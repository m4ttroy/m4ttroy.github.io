/*
  Portfolio interactions
  ----------------------
  This file contains small interface behaviours shared by every page:
  1. Update the copyright year.
  2. Open and close the mobile navigation menu.
  3. Reveal page elements as they enter the screen.
  4. Pause other project videos when a new video starts.

  The website still works without this file; these are enhancements only.
*/

// Wait until the HTML has been parsed before looking for page elements.
document.addEventListener("DOMContentLoaded", () => {
  setCurrentYear();
  setupMobileNavigation();
  setupScrollReveal();
  setupVideoPlayback();
});

/** Set every [data-current-year] element to the current year. */
function setCurrentYear() {
  const yearElements = document.querySelectorAll("[data-current-year]");
  const currentYear = new Date().getFullYear();

  yearElements.forEach((element) => {
    element.textContent = currentYear;
  });
}

/** Add accessible open/close behaviour to the mobile navigation. */
function setupMobileNavigation() {
  const menuButton = document.querySelector(".menu-toggle");
  const navigation = document.querySelector(".nav");

  // Some pages may not have a menu. Stop safely if either element is missing.
  if (!menuButton || !navigation) return;

  function closeMenu() {
    navigation.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "Open navigation");
  }

  function openMenu() {
    navigation.classList.add("open");
    menuButton.setAttribute("aria-expanded", "true");
    menuButton.setAttribute("aria-label", "Close navigation");
  }

  menuButton.addEventListener("click", () => {
    const menuIsOpen = menuButton.getAttribute("aria-expanded") === "true";

    if (menuIsOpen) {
      closeMenu();
    } else {
      openMenu();
    }
  });

  // Close the menu after a visitor chooses a navigation link.
  navigation.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  // Allow keyboard users to close the menu with Escape.
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeMenu();
    }
  });

  // If the window is resized back to desktop width, remove the mobile menu state.
  window.addEventListener("resize", () => {
    if (window.innerWidth > 800) {
      closeMenu();
    }
  });
}

/** Fade elements into view when the visitor scrolls to them. */
function setupScrollReveal() {
  const revealElements = document.querySelectorAll(".reveal");

  // Honour the visitor's reduced-motion preference.
  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  // IntersectionObserver is not available in some old browsers.
  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    revealElements.forEach((element) => {
      element.classList.add("visible");
    });
    return;
  }

  const observer = new IntersectionObserver(
    (entries, currentObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          currentObserver.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12,
      rootMargin: "0px 0px -35px 0px"
    }
  );

  revealElements.forEach((element) => {
    observer.observe(element);
  });
}

/** Keep only one project video playing at a time. */
function setupVideoPlayback() {
  const videos = document.querySelectorAll("video");

  videos.forEach((activeVideo) => {
    activeVideo.addEventListener("play", () => {
      videos.forEach((otherVideo) => {
        if (otherVideo !== activeVideo) {
          otherVideo.pause();
        }
      });
    });
  });

  // Pause videos if the visitor changes tabs or minimizes the browser.
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      videos.forEach((video) => video.pause());
    }
  });
}
