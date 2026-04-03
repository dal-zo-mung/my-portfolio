# Contact Portfolio

This project is a maintainable multi-page static portfolio built with vanilla HTML, CSS, and JavaScript.

## Structure

- `index.html`, `about.html`, `projects.html`, `skills.html`, `contact.html`: individual pages
- `components/`: reusable header and footer partials
- `css/`: modular styling split by base, layout, components, and page-specific rules
- `js/`: modular scripts for initialization, theme handling, form validation, animation, navigation, and JSON loaders
- `data/`: editable content sources for profile details, projects, and skills
- `assets/`: images, icons, and other static files

## Editing Content

Update these files to change portfolio content without touching layout markup:

- `data/profile.json`
- `data/projects.json`
- `data/skills.json`

## Running Locally

Because the site loads JSON and HTML partials with `fetch`, use a local static server instead of opening files directly in the browser.

Example:

```powershell
python -m http.server 8000
```

Then open `http://localhost:8000`.
