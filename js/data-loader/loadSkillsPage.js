import { SITE_CONFIG } from "../core/config.js";

const fallbackSkillsPage = {
  pageTitle: "Skills | Dal Zo Mung Portfolio",
  eyebrow: "Skills",
  title: "Technical strengths and collaborative habits",
  subtitle: "A comprehensive overview of my technical skills and professional expertise.",
  featuredSection: {
    eyebrow: "Featured",
    title: "Most-used tools"
  },
  categoriesSection: {
    eyebrow: "Categories",
    title: "How the skill set breaks down"
  }
};

export async function fetchSkillsPageData() {
  try {
    const response = await fetch(SITE_CONFIG.dataPaths.skillsPage);

    if (!response.ok) {
      throw new Error("Could not load skills page data.");
    }

    return response.json();
  } catch (error) {
    console.error(error);
    return fallbackSkillsPage;
  }
}

export function renderSkillsPageContent(skillsPage) {
  // Update page title
  document.title = skillsPage.pageTitle;

  // Update intro section
  const eyebrowElement = document.querySelector(".js-skills-page-eyebrow");
  if (eyebrowElement) eyebrowElement.textContent = skillsPage.eyebrow;

  const titleElement = document.querySelector(".js-skills-page-title");
  if (titleElement) titleElement.textContent = skillsPage.title;

  const subtitleElement = document.querySelector(".js-skills-page-subtitle");
  if (subtitleElement) subtitleElement.textContent = skillsPage.subtitle;

  // Update featured section
  const featuredEyebrow = document.querySelector(".js-skills-featured-eyebrow");
  if (featuredEyebrow) featuredEyebrow.textContent = skillsPage.featuredSection.eyebrow;

  const featuredTitle = document.querySelector(".js-skills-featured-title");
  if (featuredTitle) featuredTitle.textContent = skillsPage.featuredSection.title;

  // Update categories section
  const categoriesEyebrow = document.querySelector(".js-skills-categories-eyebrow");
  if (categoriesEyebrow) categoriesEyebrow.textContent = skillsPage.categoriesSection.eyebrow;

  const categoriesTitle = document.querySelector(".js-skills-categories-title");
  if (categoriesTitle) categoriesTitle.textContent = skillsPage.categoriesSection.title;
}