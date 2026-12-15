# Customizing Rony Jose's Portfolio

This portfolio is 100% static (**HTML5 + CSS3 + Vanilla JavaScript**) and ready for **GitHub Pages** deployment.

## 1. Edit Personal Information in One Place

Open [`js/data.js`](js/data.js) and update `window.PORTFOLIO_DATA`:

- **`profile`**: Update `email`, `socials` (GitHub, LinkedIn, Instagram URLs), `portrait`, or `resumePath`.
- **`about`**: Edit your biography, personal vision, interests, and career goals.
- **`skills`**: Add, remove, or recategorize technical skills.
- **`projects`**: Update descriptions, tech stacks, `githubUrl`, and `liveUrl` for each project.
- **`entrepreneurship`**: Customize your founder perspective and pillars.
- **`journey`**: Update milestone dates, organizations, and descriptions.
- **`certificates`**: Replace placeholder SVGs in `assets/certificates/` with your real certificate scans (`.jpg`, `.png`, or `.webp`) and update `certificates` entries.
- **`gallery`**: Replace placeholder images in `assets/gallery/` with your own photos and update `gallery` entries.

## 2. Replace Media & Resume

- **Portrait**: Replace `assets/images/portrait.jpg` with your own photograph (or change `profile.portrait` in `js/data.js`).
- **Resume**: Replace `assets/resume/Rony_Jose_Resume.pdf` with your final PDF resume.

## 3. Deploy to GitHub Pages

1. Push the contents of this folder to a GitHub repository.
2. Go to **Settings → Pages**.
3. Under **Source**, choose **Deploy from a branch** (`main`, `/ (root)`).
4. Save and open your live `https://<username>.github.io/<repo>/` URL.
