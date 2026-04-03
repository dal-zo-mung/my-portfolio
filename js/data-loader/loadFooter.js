import { SITE_CONFIG } from "../core/config.js";

const fallbackFooter = {
  brand: {
    name: "Dal Zo Mung",
    description: "I build clean, responsive, and accessible web experiences that are easy to maintain over time."
  },
  links: [
    {
      title: "Quick Links",
      items: [
        {
          label: "Home",
          url: "index.html"
        },
        {
          label: "About",
          url: "about.html"
        },
        {
          label: "Projects",
          url: "projects.html"
        },
        {
          label: "Skills",
          url: "skills.html"
        },
        {
          label: "Contact",
          url: "contact.html"
        }
      ]
    }
  ],
  contact: {
    title: "Contact",
    email: "dalzomung.mung@gmail.com",
    location: "Yangon, Myanmar"
  },
  copyright: "© 2026 Dal Zo Mung. All rights reserved."
};

export async function fetchFooterData() {
  try {
    const response = await fetch(SITE_CONFIG.dataPaths.footer);

    if (!response.ok) {
      throw new Error("Could not load footer data.");
    }

    return response.json();
  } catch (error) {
    console.error(error);
    return fallbackFooter;
  }
}

export function renderFooter(footer) {
  // Update footer brand
  const footerEyebrow = document.querySelector(".js-footer-eyebrow");
  if (footerEyebrow) footerEyebrow.textContent = footer.brand.eyebrow;

  document.querySelectorAll(".js-site-name").forEach((element) => {
    element.textContent = footer.brand.name;
  });

  document.querySelectorAll(".js-profile-bio").forEach((element) => {
    element.textContent = footer.brand.description;
  });

  // Update footer links
  const footerLinks = document.querySelector(".footer-links");
  if (footerLinks) {
    footerLinks.innerHTML = footer.links.map(section => `
      <h3>${section.title}</h3>
      <nav aria-label="Footer navigation">
        <ul class="footer-nav">
          ${section.items.map(item => `<li><a href="${item.url}">${item.label}</a></li>`).join("")}
        </ul>
      </nav>
    `).join("");
  }

  // Update footer contact
  const footerContact = document.querySelector(".footer-contact");
  if (footerContact) {
    footerContact.innerHTML = `
      <h3>${footer.contact.title}</h3>
      <a class="footer-link js-email-link" data-email-text="true" href="mailto:${footer.contact.email}">${footer.contact.email}</a>
      <p class="footer-text js-profile-location">${footer.contact.location}</p>
    `;
  }

  // Update copyright
  const copyrightElement = document.querySelector(".footer-bottom p");
  if (copyrightElement) {
    copyrightElement.innerHTML = footer.copyright.replace("2026", `<span class="js-current-year">${new Date().getFullYear()}</span>`);
  }
}