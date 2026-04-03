/* One place for shared paths and global app settings. */
export const SITE_CONFIG = Object.freeze({
  componentPaths: {
    header: "components/header.html",
    footer: "components/footer.html"
  },
  dataPaths: {
    profile: "data/profile.json",
    projects: "data/projects.json",
    skills: "data/skills.json",
    navigation: "data/navigation.json",
    contact: "data/contact.json",
    footer: "data/footer.json",
    about: "data/about.json",
    projectsPage: "data/projects-page.json",
    skillsPage: "data/skills-page.json",
    contactPage: "data/contact-page.json"
  },
  themeStorageKey: "contact-portfolio-theme"
});

export const CURRENT_PAGE = document.body.dataset.page || "home";
