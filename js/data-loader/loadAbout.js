import { SITE_CONFIG } from "../core/config.js";

const fallbackAbout = {
  pageTitle: "About | Dal Zo Mung Portfolio",
  eyebrow: "About Me",
  title: "Engineering Robust Backend Solutions with a Design-Minded Core",
  subtitle: "I enjoy transforming complex ideas into polished, accessible, and maintainable web experiences.",
  highlights: {
    eyebrow: "Highlights",
    title: "What I bring to projects"
  },
  experience: {
    eyebrow: "Experience",
    title: "Career timeline"
  },
  values: {
    eyebrow: "Values",
    title: "How I like to work"
  }
};

export async function fetchAboutData() {
  try {
    const response = await fetch(SITE_CONFIG.dataPaths.about);

    if (!response.ok) {
      throw new Error("Could not load about data.");
    }

    return response.json();
  } catch (error) {
    console.error(error);
    return fallbackAbout;
  }
}

export function renderAboutPage(about) {
  // Update page title
  document.title = about.pageTitle;

  // Update intro section
  const introSection = document.querySelector(".page-intro-section");
  if (introSection) {
    const eyebrow = introSection.querySelector(".eyebrow");
    if (eyebrow) eyebrow.textContent = about.eyebrow;

    const title = introSection.querySelector("h1");
    if (title) title.textContent = about.title;

    const subtitle = introSection.querySelector(".lead");
    if (subtitle) subtitle.textContent = about.subtitle;
  }

  // Update highlights section
  const highlightsSection = document.querySelector("#highlight-list").closest(".section");
  if (highlightsSection) {
    const eyebrow = highlightsSection.querySelector(".eyebrow");
    if (eyebrow) eyebrow.textContent = about.highlights.eyebrow;

    const title = highlightsSection.querySelector("h2");
    if (title) title.textContent = about.highlights.title;
  }

  // Update experience section
  const experienceSection = document.querySelector("#experience-list").closest(".section");
  if (experienceSection) {
    const eyebrow = experienceSection.querySelector(".eyebrow");
    if (eyebrow) eyebrow.textContent = about.experience.eyebrow;

    const title = experienceSection.querySelector("h2");
    if (title) title.textContent = about.experience.title;
  }

  // Update values section
  const valuesSection = document.querySelector("#value-list").closest(".section");
  if (valuesSection) {
    const eyebrow = valuesSection.querySelector(".eyebrow");
    if (eyebrow) eyebrow.textContent = about.values.eyebrow;

    const title = valuesSection.querySelector("h2");
    if (title) title.textContent = about.values.title;
  }
}