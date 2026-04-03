import { SITE_CONFIG } from "../core/config.js";

const fallbackProjectsPage = {
  pageTitle: "Projects | Dal Zo Mung Portfolio",
  eyebrow: "Projects",
  title: "Selected work built with clarity and care",
  subtitle: "Explore my portfolio of projects showcasing modern web development techniques.",
  summaryText: "projects found"
};

export async function fetchProjectsPageData() {
  try {
    const response = await fetch(SITE_CONFIG.dataPaths.projectsPage);

    if (!response.ok) {
      throw new Error("Could not load projects page data.");
    }

    return response.json();
  } catch (error) {
    console.error(error);
    return fallbackProjectsPage;
  }
}

export function renderProjectsPageContent(projectsPage) {
  // Update page title
  document.title = projectsPage.pageTitle;

  // Update intro section
  const eyebrowElement = document.querySelector(".js-projects-page-eyebrow");
  if (eyebrowElement) eyebrowElement.textContent = projectsPage.eyebrow;

  const titleElement = document.querySelector(".js-projects-page-title");
  if (titleElement) titleElement.textContent = projectsPage.title;

  const subtitleElement = document.querySelector(".js-projects-page-subtitle");
  if (subtitleElement) subtitleElement.textContent = projectsPage.subtitle;

  const summaryElement = document.querySelector(".js-projects-page-summary");
  if (summaryElement) summaryElement.textContent = projectsPage.summaryText;
}