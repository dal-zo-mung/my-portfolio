import { CURRENT_PAGE, SITE_CONFIG } from "./config.js";
import { initScrollReveal } from "../modules/animation.js";
import { initContactForm } from "../modules/form.js";
import { initNavigation, mountSharedComponents } from "../modules/navigation.js";
import { initTheme } from "../modules/theme.js";
import {
  applySharedProfile,
  loadProfile,
  renderAboutProfile,
  renderContactProfile,
  renderHomeProfile
} from "../data-loader/loadProfile.js";
import { loadProjects, renderFeaturedProjects, renderProjectsPage } from "../data-loader/loadProjects.js";
import { loadSkills, renderSkillsPage, renderSkillsPreview } from "../data-loader/loadSkills.js";
import { fetchNavigationData, renderNavigation } from "../data-loader/loadNavigation.js";
import { fetchFooterData, renderFooter } from "../data-loader/loadFooter.js";
import { fetchContactData, renderContactPage } from "../data-loader/loadContact.js";
import { fetchAboutData, renderAboutPage } from "../data-loader/loadAbout.js";
import { fetchProjectsPageData, renderProjectsPageContent } from "../data-loader/loadProjectsPage.js";
import { fetchSkillsPageData, renderSkillsPageContent } from "../data-loader/loadSkillsPage.js";
import { fetchContactPageData, renderContactPageContent } from "../data-loader/loadContactPage.js";

function renderCurrentPage({ profile, projects, skills, contact, about, projectsPage, skillsPage, contactPage }) {
  switch (CURRENT_PAGE) {
    case "home":
      renderHomeProfile(profile);
      renderFeaturedProjects(projects);
      renderSkillsPreview(skills);
      break;
    case "about":
      renderAboutProfile(profile);
      renderAboutPage(about);
      break;
    case "projects":
      renderProjectsPage(projects);
      renderProjectsPageContent(projectsPage);
      break;
    case "skills":
      renderSkillsPage(skills);
      renderSkillsPageContent(skillsPage);
      break;
    case "contact":
      renderContactProfile(profile, contact);
      renderContactPage(contact);
      renderContactPageContent(contactPage);
      initContactForm(contact); // Initialize form with contact-specific values
      break;
    default:
      break;
  }
}

export async function initApp() {
  /* Load shared markup first so the navigation, footer, and theme button exist. */
  await mountSharedComponents(SITE_CONFIG.componentPaths);

  /* Load navigation and footer data, then render them */
  const [navigation, footer] = await Promise.all([
    fetchNavigationData(),
    fetchFooterData()
  ]);

  renderNavigation(navigation);
  renderFooter(footer);

  initNavigation(CURRENT_PAGE);
  initTheme(SITE_CONFIG.themeStorageKey);

  /* Load all editable content in parallel, then render the active page only. */
  const [profile, projects, skills, contact, about, projectsPage, skillsPage, contactPage] = await Promise.all([
    loadProfile(),
    loadProjects(),
    loadSkills(),
    fetchContactData(),
    fetchAboutData(),
    fetchProjectsPageData(),
    fetchSkillsPageData(),
    fetchContactPageData()
  ]);

  applySharedProfile(profile);
  renderCurrentPage({ profile, projects, skills, contact, about, projectsPage, skillsPage, contactPage });
  initScrollReveal();
}
