import { SITE_CONFIG } from "../core/config.js";

const fallbackContactPage = {
  pageTitle: "Contact | Alex Morgan Portfolio",
  eyebrow: "Contact",
  title: "Let's build something thoughtful together.",
  subtitle: "Share a quick message about your project, role, or collaboration idea.",
  contactDetailsTitle: "Contact Details"
};

export async function fetchContactPageData() {
  try {
    const response = await fetch(SITE_CONFIG.dataPaths.contactPage);

    if (!response.ok) {
      throw new Error("Could not load contact page data.");
    }

    return response.json();
  } catch (error) {
    console.error(error);
    return fallbackContactPage;
  }
}

export function renderContactPageContent(contactPage) {
  // Update page title
  document.title = contactPage.pageTitle;

  // Update intro section
  const eyebrowElement = document.querySelector(".js-contact-page-eyebrow");
  if (eyebrowElement) eyebrowElement.textContent = contactPage.eyebrow;

  const titleElement = document.querySelector(".js-contact-page-title");
  if (titleElement) titleElement.textContent = contactPage.title;

  const subtitleElement = document.querySelector(".js-contact-page-subtitle");
  if (subtitleElement) subtitleElement.textContent = contactPage.subtitle;

  // Update contact details title
  const contactDetailsTitle = document.querySelector(".js-contact-details-title");
  if (contactDetailsTitle) contactDetailsTitle.textContent = contactPage.contactDetailsTitle;
}