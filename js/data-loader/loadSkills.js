import { SITE_CONFIG } from "../core/config.js";

const fallbackSkills = {
  featured: [],
  categories: []
};

async function fetchSkillsData() {
  try {
    const response = await fetch(SITE_CONFIG.dataPaths.skills);

    if (!response.ok) {
      throw new Error("Could not load skills data.");
    }

    return response.json();
  } catch (error) {
    console.error(error);
    return fallbackSkills;
  }
}

function renderSkillPills(container, skills) {
  container.innerHTML = skills
    .map((skill) => `<span class="skill-pill">${skill}</span>`)
    .join("");
}

export async function loadSkills() {
  return fetchSkillsData();
}

export function renderSkillsPreview(skillsData) {
  const container = document.querySelector("#skills-preview");

  if (!container) {
    return;
  }

  if (!skillsData.categories.length) {
    container.innerHTML = '<p class="empty-state">Add skill categories in data/skills.json to populate this section.</p>';
    return;
  }

  container.innerHTML = "";

  skillsData.categories.slice(0, 3).forEach((category) => {
    const article = document.createElement("article");
    article.className = "card skill-group-card";
    article.setAttribute("data-reveal", "");
    article.innerHTML = `
      <h3>${category.name}</h3>
      <div class="skill-list">
        ${category.items.map((item) => `<span class="skill-pill">${item}</span>`).join("")}
      </div>
    `;
    container.append(article);
  });
}

export function renderSkillsPage(skillsData) {
  const featuredContainer = document.querySelector("#skills-featured");
  const categoryContainer = document.querySelector("#skills-categories");

  if (featuredContainer) {
    if (skillsData.featured.length) {
      renderSkillPills(featuredContainer, skillsData.featured);
    } else {
      featuredContainer.innerHTML = '<p class="empty-state">Add featured skills in data/skills.json.</p>';
    }
  }

  if (!categoryContainer) {
    return;
  }

  if (!skillsData.categories.length) {
    categoryContainer.innerHTML = '<p class="empty-state">Add skill categories in data/skills.json to populate this page.</p>';
    return;
  }

  categoryContainer.innerHTML = "";

  skillsData.categories.forEach((category) => {
    const article = document.createElement("article");
    article.className = "card skill-category-card";
    article.setAttribute("data-reveal", "");
    article.innerHTML = `
      <h3>${category.name}</h3>
      <div class="skill-list">
        ${category.items.map((item) => `<span class="skill-pill">${item}</span>`).join("")}
      </div>
    `;
    categoryContainer.append(article);
  });
}
