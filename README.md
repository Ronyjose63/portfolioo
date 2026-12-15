# Rony Jose — Personal Portfolio

A minimalist, monochrome personal portfolio website for **Rony Jose** — B.Tech Information Technology undergraduate at Viswajyothi College of Engineering and Technology, Kerala, India.

Built entirely with **HTML5**, **CSS3**, and **Vanilla JavaScript (ES6+)** — zero frameworks, zero build step, and ready for static hosting on GitHub Pages.

---

## Features

- **Data-Driven Content (`js/data.js`)**: All sections, links, projects, timeline entries, certificates, and gallery items render dynamically from `window.PORTFOLIO_DATA`.
- **Dual Theme Support**: Obsidian dark mode (default) and Alabaster light mode with preference saved to `localStorage`.
- **Interactive UI & Motion**:
  - Animated SVG monogram preloader and top scroll progress indicator
  - Bento-grid layouts with glassmorphic cards and mouse-tracking radial spotlights
  - Desktop precision cursor and subtle magnetic button effects (automatically respects `prefers-reduced-motion`)
  - Responsive header navigation and full-screen mobile drawer
- **Interactive Modals & Filters**:
  - Category filters for **Skills**, **Journey**, and **Personal Gallery**
  - Detailed **Project Modal** displaying problem framing, architecture, key highlights, tech stack, and links
  - Navigable **Lightbox Modal** for certificates and gallery photos
- **Contact Workflow**: One-click email copy button with toast feedback and a client-side validated `mailto:` contact form.

---

## Sections

1. **Home / Hero** — Introduction, rotating role titles, resume download (`assets/resume/Rony_Jose_Resume.pdf`), social links, and portrait card
2. **About Me** — Biography, personal vision, career goals, and core interests
3. **Technical Stack** — Filterable skills across Languages, Web Technologies, AI & Data, Databases, and Tools
4. **Projects & Concepts** — Interactive cards for *College Workshop Hub*, *Student Attendance Management System*, *JAFRI AI Assistant*, *ASTRA HEALTH*, and *One-Tap Ninja*
5. **Entrepreneurial Journey** — Founder perspective and four core product principles
6. **My Journey** — Filterable timeline covering education, technical growth, workshops, and hackathons
7. **Achievements & Certificates** — Certificate grid with lightbox inspection
8. **Personal Gallery** — Filterable visual archive with lightbox navigation
9. **Contact** — Direct channels, copyable email address, and message composer

---

## Project Structure

```text
.
├── index.html                  # Main HTML document and modal markup
├── CUSTOMIZING.md              # Quick guide for editing content and deploying
├── README.md                   # Project documentation
├── css/
│   └── style.css               # Themes, bento grids, glassmorphism, animations
├── js/
│   ├── data.js                 # Portfolio content configuration (window.PORTFOLIO_DATA)
│   └── main.js                 # Rendering, modals, filters, theme, and cursor engine
└── assets/
    ├── certificates/           # Certificate SVG/image assets (cert-01.svg – cert-04.svg)
    ├── gallery/                # Gallery photos and SVG placeholders
    ├── images/                 # Favicon, portrait, and project preview thumbnails
    └── resume/                 # Downloadable PDF resume
```

---

## Getting Started

### Run Locally

Because this is a pure static site, you can open `index.html` directly in your browser or serve the directory locally with any static server:

```bash
# Using Python
python -m http.server 8000

# Or using Node.js
npx serve .
```

Then visit `http://localhost:8000` (or the port shown in your terminal).

### Customize Content

Edit [`js/data.js`](js/data.js) to update personal information, social links, skills, projects, timeline milestones, certificates, or gallery items. See [`CUSTOMIZING.md`](CUSTOMIZING.md) for detailed instructions on replacing media assets and deploying to GitHub Pages.

---

## Deployment

This repository is structured for **GitHub Pages**:

1. Push your changes to the `main` branch on GitHub.
2. Open **Settings → Pages** in your repository.
3. Under **Source**, select **Deploy from a branch** (`main`, `/ (root)`).
4. Save to publish your site.
