# Content Management Guide

This portfolio website is fully data-driven. All content is stored in JSON files in the `/data` folder. To update the website, simply edit the appropriate JSON file - no HTML or CSS changes needed.

## JSON Files Overview

### `data/profile.json`
Contains personal information, bio, hero stats, experience, and contact details.

**Key sections:**
- `name`, `role`, `tagline`, `bio` - Basic profile info
- `heroStats` - Array of stats shown on home page
- `heroCard` - Hero card content for home page
- `highlights` - Key selling points for about page
- `values` - Work philosophy for about page
- `experience` - Career timeline
- `socials` - Social media links
- `cta` - Call-to-action section on home page
- `homeSections` - Section headings for home page (hero snapshot, featured work, core skills)

### `data/projects-page.json`
Contains page-specific content for the projects page.

**Sections:**
- `pageTitle` - Browser tab title
- `eyebrow`, `title`, `subtitle` - Main intro content
- `summaryText` - Dynamic project count text

### `data/skills-page.json`
Contains page-specific content for the skills page.

**Sections:**
- `pageTitle` - Browser tab title
- `eyebrow`, `title`, `subtitle` - Main intro content
- `featuredSection` - Object with `eyebrow` and `title` for featured skills section
- `categoriesSection` - Object with `eyebrow` and `title` for skill categories section

### `data/contact-page.json`
Contains page-specific content for the contact page.

**Sections:**
- `pageTitle` - Browser tab title
- `eyebrow`, `title`, `subtitle` - Main intro content
- `contactDetailsTitle` - Title for the contact details card

### `data/projects.json`
Array of project objects with details, technologies, and links.

**Project properties:**
- `title`, `summary`, `description`
- `stack` - Array of technologies used
- `category`, `year`
- `featured` - Boolean for home page display
- `liveUrl`, `repoUrl` - Links to live site and code

### `data/skills.json`
Technical skills organized by categories.

**Structure:**
- `featured` - Array of most-used skills
- `categories` - Array of skill groups with items

### `data/navigation.json`
Site navigation menu and branding.

**Sections:**
- `brand` - Site name and role
- `menu` - Navigation links array
- `theme` - Dark/light mode labels

### `data/contact.json`
Contact page content and form configuration.

**Sections:**
- Contact information and messaging
- `socials` - Social links (duplicated from profile)
- `form` - Form field labels and messages

### `data/footer.json`
Footer content and links.

**Sections:**
- `brand` - Object with `eyebrow`, `name`, and `description` for footer branding
- `links` - Array of link sections with titles and items

**Sections:**
- `brand` - Footer branding
- `links` - Footer navigation sections
- `contact` - Footer contact info
- `copyright` - Copyright text

## How to Update Content

1. **Open the relevant JSON file** in your code editor
2. **Edit the content** following the existing structure
3. **Save the file** - changes appear immediately when you refresh the browser
4. **Test the changes** by viewing the affected pages

## Adding New Content

### New Project
Add a new object to the `projects.json` array:
```json
{
  "title": "New Project",
  "summary": "Brief description",
  "description": "Detailed description",
  "stack": ["Tech1", "Tech2"],
  "category": "Category",
  "year": "2024",
  "featured": true,
  "liveUrl": "#",
  "repoUrl": "#"
}
```

### New Skill Category
Add to `skills.json` categories array:
```json
{
  "name": "New Category",
  "items": ["Skill 1", "Skill 2", "Skill 3"]
}
```

### New Navigation Link
Add to `navigation.json` menu array:
```json
{
  "label": "New Page",
  "url": "newpage.html",
  "current": false
}
```

## Important Notes

- **Image paths** in `profile.json` should be relative to the site root
- **URLs** can be relative (`page.html`) or absolute (`https://example.com`)
- **Arrays** maintain the display order
- **Boolean values** control visibility (featured projects, etc.)
- **HTML content** is not supported - use plain text only
- **File structure** must be preserved for the site to work

## Development

The website uses vanilla JavaScript with ES modules. Content is loaded asynchronously and rendered dynamically. All styling and layout remains unchanged when updating JSON files.

For technical changes to functionality or styling, edit the appropriate JavaScript or CSS files as needed.