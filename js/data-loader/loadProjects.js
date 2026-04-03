import { SITE_CONFIG } from "../core/config.js";

async function fetchProjectsData() {
  try {
    const response = await fetch(SITE_CONFIG.dataPaths.projects);

    if (!response.ok) {
      throw new Error("Could not load projects data.");
    }

    return response.json();
  } catch (error) {
    console.error(error);
    return [];
  }
}

function renderAction(url, label, variant) {
  if (!url || url === "#") {
    return `<span class="button ${variant} button-disabled" aria-disabled="true">${label}</span>`;
  }

  return `<a class="button ${variant}" href="${url}" target="_blank" rel="noreferrer">${label}</a>`;
}

function renderProjects(selector, projects) {
  const container = document.querySelector(selector);

  if (!container) {
    return;
  }

  if (!projects.length) {
    container.innerHTML = '<p class="empty-state">Add projects in data/projects.json to populate this section.</p>';
    return;
  }

  container.innerHTML = "";

  projects.forEach((project) => {
    const article = document.createElement("article");
    const badge = project.title
      .split(" ")
      .slice(0, 2)
      .map((word) => word[0])
      .join("")
      .toUpperCase();

    article.className = "project-card card";
    article.setAttribute("data-reveal", "");
    article.innerHTML = `
      <div class="project-badge" aria-hidden="true">${badge}</div>
      <div class="project-meta">
        <span>${project.category}</span>
        <span>${project.year}</span>
      </div>
      <h3>${project.title}</h3>
      <p>${project.summary}</p>
      <p>${project.description}</p>
      <div class="tag-list">
        ${project.stack.map((item) => `<span class="tag">${item}</span>`).join("")}
      </div>
      <div class="project-actions">
        ${renderAction(project.liveUrl, "Live Demo", "button-primary")}
        ${renderAction(project.repoUrl, "Source Code", "button-secondary")}
      </div>
    `;
    container.append(article);
  });
}

export async function loadProjects() {
  return fetchProjectsData();
}

export function renderFeaturedProjects(projects) {
  const featuredProjects = projects.filter((project) => project.featured).slice(0, 3);
  renderProjects("#featured-projects", featuredProjects);
}

export function renderProjectsPage(projects) {
  renderProjects("#projects-grid", projects);

  const summary = document.querySelector("#project-summary");

  if (summary) {
    const categoryCount = new Set(projects.map((project) => project.category)).size;
    summary.textContent = `Showing ${projects.length} projects across ${categoryCount} categories.`;
  }
}
