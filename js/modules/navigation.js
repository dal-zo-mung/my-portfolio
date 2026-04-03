async function fetchPartial(path) {
  const response = await fetch(path);

  if (!response.ok) {
    throw new Error(`Could not load component: ${path}`);
  }

  return response.text();
}

export async function mountSharedComponents(componentPaths) {
  const mounts = [...document.querySelectorAll("[data-component]")];

  await Promise.all(
    mounts.map(async (mountPoint) => {
      const componentName = mountPoint.dataset.component;
      const path = componentPaths[componentName];

      if (!path) {
        return;
      }

      try {
        mountPoint.innerHTML = await fetchPartial(path);
      } catch (error) {
        console.error(error);
      }
    })
  );
}

export function initNavigation(currentPage) {
  document.querySelectorAll("[data-nav-link]").forEach((link) => {
    if (link.dataset.navLink === currentPage) {
      link.setAttribute("aria-current", "page");
      return;
    }

    link.removeAttribute("aria-current");
  });

  const nav = document.querySelector(".site-navigation");
  const toggle = document.querySelector(".nav-toggle");

  if (!nav || !toggle) {
    return;
  }

  const closeMenu = () => {
    nav.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", "false");
  };

  toggle.addEventListener("click", () => {
    const isOpen = toggle.getAttribute("aria-expanded") === "true";
    toggle.setAttribute("aria-expanded", String(!isOpen));
    nav.classList.toggle("is-open", !isOpen);
  });

  document.querySelectorAll(".nav-link").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeMenu();
    }
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 860) {
      closeMenu();
    }
  });
}
