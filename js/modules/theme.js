function getStoredTheme(storageKey) {
  try {
    return window.localStorage.getItem(storageKey);
  } catch (error) {
    console.error(error);
    return null;
  }
}

function setStoredTheme(storageKey, value) {
  try {
    window.localStorage.setItem(storageKey, value);
  } catch (error) {
    console.error(error);
  }
}

function updateThemeButton(theme) {
  const button = document.querySelector(".theme-toggle");

  if (!button) {
    return;
  }

  const icon = button.querySelector(".theme-toggle-icon");
  const label = button.querySelector(".theme-toggle-label");
  const nextModeLabel = theme === "dark" ? "Light" : "Dark";

  button.setAttribute("aria-pressed", String(theme === "dark"));

  if (icon) {
    icon.textContent = theme === "dark" ? "Sun" : "Moon";
  }

  if (label) {
    label.textContent = nextModeLabel;
  }
}

export function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  updateThemeButton(theme);
}

export function initTheme(storageKey) {
  const storedTheme = getStoredTheme(storageKey);
  const systemTheme = window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
  const initialTheme = storedTheme || systemTheme;

  applyTheme(initialTheme);

  const button = document.querySelector(".theme-toggle");

  if (!button) {
    return;
  }

  button.addEventListener("click", () => {
    const currentTheme = document.documentElement.dataset.theme || "light";
    const nextTheme = currentTheme === "dark" ? "light" : "dark";

    applyTheme(nextTheme);
    setStoredTheme(storageKey, nextTheme);
  });
}
