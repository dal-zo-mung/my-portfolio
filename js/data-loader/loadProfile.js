import { SITE_CONFIG } from "../core/config.js";

const fallbackProfile = {
  name: "Dal Zo Mung",
  shortName: "Alex",
  role: "Frontend Developer & UI Designer",
  tagline: "Building thoughtful digital experiences with clean code and accessible design.",
  bio: "I create responsive, human-centered websites with clean semantics and maintainable structure.",
  about: "I enjoy translating ideas into polished interfaces that feel clear, accessible, and easy to maintain.",
  location: "Yangon, Myanmar",
  availability: "Available for freelance, contract, and full-time opportunities.",
  email: "dalzomung.mung@gmail.com",
  phone: "+95 9 123 456 789",
  profileImage: "assets/images/profile.jpg",
  imageAlt: "Portrait of Dal Zo Mung",
  heroStats: [],
  highlights: [],
  values: [],
  experience: [],
  socials: []
};

async function fetchProfileData() {
  try {
    const response = await fetch(SITE_CONFIG.dataPaths.profile);

    if (!response.ok) {
      throw new Error("Could not load profile data.");
    }

    return response.json();
  } catch (error) {
    console.error(error);
    return fallbackProfile;
  }
}

function setText(selector, value) {
  document.querySelectorAll(selector).forEach((element) => {
    element.textContent = value;
  });
}

function setImage(profile) {
  document.querySelectorAll(".js-profile-image").forEach((image) => {
    image.src = profile.profileImage;
    image.alt = profile.imageAlt;
  });
}

function renderHeroCard(profile) {
  if (profile.heroCard) {
    document.querySelectorAll(".js-hero-card-label").forEach((element) => {
      element.textContent = profile.heroCard.label;
    });
    document.querySelectorAll(".js-hero-card-title").forEach((element) => {
      element.textContent = profile.heroCard.title;
    });
    document.querySelectorAll(".js-hero-card-text").forEach((element) => {
      element.textContent = profile.heroCard.text;
    });
  }
}

function setEmailLinks(email) {
  const mailTo = `mailto:${email}`;

  document.querySelectorAll(".js-email-link").forEach((link) => {
    link.setAttribute("href", mailTo);

    if (link.dataset.emailText === "true") {
      link.textContent = email;
    }
  });
}

function renderSocialLinks(selector, socials) {
  const container = document.querySelector(selector);

  if (!container) {
    return;
  }

  container.innerHTML = "";

  socials.forEach((social) => {
    const link = document.createElement("a");
    link.className = "social-pill";
    link.href = social.url;
    link.target = "_blank";
    link.rel = "noreferrer";
    link.textContent = social.label;
    container.append(link);
  });
}

function renderCollection(selector, items, className) {
  const container = document.querySelector(selector);

  if (!container) {
    return;
  }

  if (!items.length) {
    container.innerHTML = '<p class="empty-state">Add content in data/profile.json to populate this section.</p>';
    return;
  }

  container.innerHTML = "";

  items.forEach((item) => {
    const article = document.createElement("article");
    article.className = `card ${className}`;
    article.setAttribute("data-reveal", "");
    article.innerHTML = `
      <p class="card-label">${item.title}</p>
      <p>${item.description}</p>
    `;
    container.append(article);
  });
}

function renderExperience(experience) {
  const container = document.querySelector("#experience-list");

  if (!container) {
    return;
  }

  if (!experience.length) {
    container.innerHTML = '<p class="empty-state">Add experience items in data/profile.json to populate this timeline.</p>';
    return;
  }

  container.innerHTML = "";

  experience.forEach((item) => {
    const article = document.createElement("article");
    article.className = "card timeline-item";
    article.setAttribute("data-reveal", "");
    article.innerHTML = `
      <h3 class="timeline-role">${item.role}</h3>
      <p class="timeline-meta">${item.company} | ${item.period}</p>
      <p>${item.summary}</p>
    `;
    container.append(article);
  });
}

function formatPublicLink(url) {
  try {
    const parsedUrl = new URL(url);
    return `${parsedUrl.host}${parsedUrl.pathname}`.replace(/\/$/, "");
  } catch (error) {
    return url;
  }
}

export async function loadProfile() {
  return fetchProfileData();
}

export function applySharedProfile(profile) {
  setText(".js-profile-name", profile.name);
  setText(".js-site-name", profile.name);
  setText(".js-site-role", profile.role);
  setText(".js-profile-role", profile.role);
  setText(".js-profile-tagline", profile.tagline);
  setText(".js-profile-bio", profile.bio);
  setText(".js-profile-about", profile.about);
  setText(".js-profile-location", profile.location);
  setText(".js-profile-availability", profile.availability);
  setText(".js-current-year", String(new Date().getFullYear()));
  setImage(profile);
  setEmailLinks(profile.email);
  renderSocialLinks("#footer-social-links", profile.socials);
  renderHeroCard(profile);
}

export function renderHomeProfile(profile) {
  const container = document.querySelector("#hero-stats");

  if (!container) {
    return;
  }

  if (!profile.heroStats.length) {
    container.innerHTML = '<p class="empty-state">Add hero stats in data/profile.json to populate this section.</p>';
    return;
  }

  container.innerHTML = "";

  profile.heroStats.forEach((item) => {
    const article = document.createElement("article");
    article.className = "card stat-card";
    article.setAttribute("data-reveal", "");
    article.innerHTML = `
      <p class="stat-value">${item.value}</p>
      <p class="stat-label">${item.label}</p>
    `;
    container.append(article);
  });

  // Render home section headings
  if (profile.homeSections) {
    const heroSnapshotEyebrow = document.querySelector(".js-home-hero-snapshot-eyebrow");
    if (heroSnapshotEyebrow) heroSnapshotEyebrow.textContent = profile.homeSections.heroSnapshot.eyebrow;

    const heroSnapshotTitle = document.querySelector(".js-home-hero-snapshot-title");
    if (heroSnapshotTitle) heroSnapshotTitle.textContent = profile.homeSections.heroSnapshot.title;

    const featuredWorkEyebrow = document.querySelector(".js-home-featured-work-eyebrow");
    if (featuredWorkEyebrow) featuredWorkEyebrow.textContent = profile.homeSections.featuredWork.eyebrow;

    const featuredWorkTitle = document.querySelector(".js-home-featured-work-title");
    if (featuredWorkTitle) featuredWorkTitle.textContent = profile.homeSections.featuredWork.title;

    const coreSkillsEyebrow = document.querySelector(".js-home-core-skills-eyebrow");
    if (coreSkillsEyebrow) coreSkillsEyebrow.textContent = profile.homeSections.coreSkills.eyebrow;

    const coreSkillsTitle = document.querySelector(".js-home-core-skills-title");
    if (coreSkillsTitle) coreSkillsTitle.textContent = profile.homeSections.coreSkills.title;
  }

  // Render CTA section
  const ctaCard = document.querySelector(".cta-card");
  if (ctaCard && profile.cta) {
    ctaCard.innerHTML = `
      <p class="eyebrow">${profile.cta.eyebrow}</p>
      <h2>${profile.cta.title}</h2>
      <p class="section-text">${profile.cta.description}</p>
      <div class="cluster center-cluster">
        <a class="button button-primary js-email-link" href="${profile.cta.primaryButton.url}">${profile.cta.primaryButton.text}</a>
        <a class="button button-ghost" href="${profile.cta.secondaryButton.url}">${profile.cta.secondaryButton.text}</a>
      </div>
    `;
  }
}

export function renderAboutProfile(profile) {
  renderCollection("#highlight-list", profile.highlights, "info-card");
  renderCollection("#value-list", profile.values, "info-card");
  renderExperience(profile.experience);
}

export function renderContactProfile(profile, contact = {}) {
  const details = document.querySelector("#contact-details");
  const email = contact.email || profile.email || "dalzomung.mung@gmail.com";
  const phone = contact.phone || profile.phone || "+95 9 123 456 789";

  if (details) {
    const linkedin = (contact.socials || profile.socials).find((social) => social.label === "LinkedIn");
    const github = (contact.socials || profile.socials).find((social) => social.label === "GitHub");

    details.innerHTML = `
      <div class="contact-detail-item">
        <p class="contact-detail-label">Email</p>
        <a class="contact-detail-link" href="mailto:${email}">${email}</a>
      </div>
      <div class="contact-detail-item">
        <p class="contact-detail-label">Phone</p>
        <p class="contact-detail-value">${profile.phone}</p>
      </div>
      ${
        linkedin
          ? `<div class="contact-detail-item">
              <p class="contact-detail-label">LinkedIn</p>
              <a class="contact-detail-link" href="${linkedin.url}" target="_blank" rel="noreferrer">${formatPublicLink(linkedin.url)}</a>
            </div>`
          : ""
      }
      ${
        github
          ? `<div class="contact-detail-item">
              <p class="contact-detail-label">GitHub</p>
              <a class="contact-detail-link" href="${github.url}" target="_blank" rel="noreferrer">${formatPublicLink(github.url)}</a>
            </div>`
          : ""
      }
      <p class="contact-detail-note">
        Feel free to reach out for collaborations or just a friendly chat about technology.
      </p>
    `;
  }
}
