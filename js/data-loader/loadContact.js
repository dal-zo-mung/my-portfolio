import { SITE_CONFIG } from "../core/config.js";

const fallbackContact = {
  title: "Let's Work Together",
  subtitle: "Ready to build something together?",
  description: "Reach out by email and I'll get back to you as soon as possible.",
  email: "dalzomung.mung@gmail.com",
  phone: "+95 9 123 456 789",
  location: "Yangon, Myanmar",
  availability: "Available for freelance, contract, and full-time opportunities.",
  socials: [
    {
      label: "GitHub",
      url: "https://github.com/dal-zo-mung",
      handle: "@alexmorgan"
    },
    {
      label: "LinkedIn",
      url: "https://www.linkedin.com/in/alexmorgan",
      handle: "alexmorgan"
    },
    {
      label: "Behance",
      url: "https://www.behance.net/alexmorgan",
      handle: "behance"
    }
  ],
  form: {
    nameLabel: "Name",
    emailLabel: "Email",
    messageLabel: "Message",
    submitLabel: "Send Message",
    successMessage: "Thanks for your message! I'll get back to you soon.",
    errorMessage: "Something went wrong. Please try again."
  }
};

export async function fetchContactData() {
  try {
    const response = await fetch(SITE_CONFIG.dataPaths.contact);

    if (!response.ok) {
      throw new Error("Could not load contact data.");
    }

    return response.json();
  } catch (error) {
    console.error(error);
    return fallbackContact;
  }
}

export function renderContactPage(contact) {
  // Update contact form
  const contactForm = document.querySelector("#contact-form");
  if (contactForm) {
    contactForm.action = "https://formspree.io/f/mdaplndk";
    contactForm.method = "POST";
    contactForm.innerHTML = `
      <div class="form-grid">
        <div class="field">
          <label for="name">${contact.form.nameLabel}</label>
          <input
            class="input"
            id="name"
            name="name"
            type="text"
            required
            placeholder="Your Name"
          />
          <div class="field-error" data-error-for="name"></div>
        </div>
        <div class="field">
          <label for="email">${contact.form.emailLabel}</label>
          <input
            class="input"
            id="email"
            name="email"
            type="email"
            required
            placeholder="Your Email"
          />
          <div class="field-error" data-error-for="email"></div>
        </div>
        <div class="field field-full">
          <label for="message">Message</label>
          <textarea
            class="input textarea"
            id="message"
            name="message"
            required
            placeholder="${contact.form.messageLabel}"
            rows="6"
          ></textarea>
          <div class="field-error" data-error-for="message"></div>
        </div>
      </div>
      <div class="form-actions">
        <button class="button button-primary" type="submit">
          ${contact.form.submitLabel}
        </button>
      </div>
      <div id="form-status" class="form-status" aria-live="polite"></div>
    `;
  }

  // Update social links
  const socialContainer = document.getElementById("footer-social-links");
  if (socialContainer) {
    socialContainer.innerHTML = contact.socials.map(social => `
      <a class="social-pill" href="${social.url}" target="_blank" rel="noopener">
        <span>${social.label}</span>
      </a>
    `).join("");
  }
}