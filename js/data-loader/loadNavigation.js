import { SITE_CONFIG } from "../core/config.js";

const fallbackNavigation = {
  brand: {
    name: "Dal Zo Mung",
    role: "Frontend Developer"
  },
  menu: [
    {
      label: "Home",
      url: "index.html",
      current: false
    },
    {
      label: "About",
      url: "about.html",
      current: false
    },
    {
      label: "Projects",
      url: "projects.html",
      current: false
    },
    {
      label: "Skills",
      url: "skills.html",
      current: false
    },
    {
      label: "Contact",
      url: "contact.html",
      current: false
    }
  ],
  theme: {
    lightLabel: "Light",
    darkLabel: "Dark"
  }
};

export async function fetchNavigationData() {
  try {
    const response = await fetch(SITE_CONFIG.dataPaths.navigation);

    if (!response.ok) {
      throw new Error("Could not load navigation data.");
    }

    return response.json();
  } catch (error) {
    console.error(error);
    return fallbackNavigation;
  }
}

export function renderNavigation(navigation) {
  // Update brand name and role
  document.querySelectorAll(".js-site-name").forEach((element) => {
    element.textContent = navigation.brand.name;
  });

  document.querySelectorAll(".js-site-role").forEach((element) => {
    element.textContent = navigation.brand.role;
  });

  // Update navigation menu
  const navList = document.querySelector(".nav-list");
  if (navList) {
    navList.innerHTML = navigation.menu.map(item => `
      <li><a class="nav-link" data-nav-link="${item.url.replace('.html', '').replace('index', 'home')}" href="${item.url}">${item.label}</a></li>
    `).join("");
  }

  // Update theme toggle labels
  const themeToggle = document.querySelector(".theme-toggle");
  if (themeToggle) {
    const label = themeToggle.querySelector(".theme-toggle-label");
    if (label) {
      label.textContent = navigation.theme.darkLabel;
    }
  }
}