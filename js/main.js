/**
 * ============================================================================
 * RONY JOSE PORTFOLIO — INTERACTIVE ENGINE (Vanilla ES6+)
 * ============================================================================
 */

(function () {
  "use strict";

  const data = window.PORTFOLIO_DATA;
  if (!data) return;

  /* --------------------------------------------------------------------------
     SVG ICON REGISTRY (Crisp monochrome vector icons)
     -------------------------------------------------------------------------- */
  const ICONS = {
    github: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/></svg>',
    linkedin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>',
    instagram: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1"/></svg>',
    email: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="M22 7l-10 7L2 7"/></svg>',
    arrowUpRight: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M7 17L17 7M8 7h9v9"/></svg>',
    zoom: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.35-4.35M11 8v6M8 11h6"/></svg>',
    code: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M16 18l6-6-6-6M8 6l-6 6 6 6"/></svg>',
    terminal: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 17l6-6-6-6M12 19h8"/></svg>',
    cpu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="6" y="6" width="12" height="12" rx="2"/><path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 14h3M1 9h3M1 14h3"/></svg>',
    layers: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/></svg>',
    layout: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M9 21V9"/></svg>',
    sparkles: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3z"/></svg>',
    globe: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>',
    network: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="5" r="3"/><circle cx="5" cy="19" r="3"/><circle cx="19" cy="19" r="3"/><path d="M10.5 7.5L6.5 16.5M13.5 7.5l4 9"/></svg>',
    brain: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M9.5 2A3.5 3.5 0 0 0 6 5.5v.5A3.5 3.5 0 0 0 3 9.5a3.5 3.5 0 0 0 1.5 2.9A3.5 3.5 0 0 0 6 19a3 3 0 0 0 3 3h1V2h-.5zM14.5 2A3.5 3.5 0 0 1 18 5.5v.5a3.5 3.5 0 0 1 3 3.5 3.5 3.5 0 0 1-1.5 2.9A3.5 3.5 0 0 1 18 19a3 3 0 0 1-3 3h-1V2h.5z"/></svg>',
    bot: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="4" y="8" width="16" height="12" rx="3"/><path d="M12 2v6M9 14h.01M15 14h.01"/></svg>',
    wand: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M15 4l5 5L8 21l-5-5L15 4zM12 7l5 5"/></svg>',
    database: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/></svg>',
    server: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="4" width="18" height="6" rx="2"/><rect x="3" y="14" width="18" height="6" rx="2"/><path d="M7 7h.01M7 17h.01"/></svg>',
    git: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="6" cy="6" r="3"/><circle cx="18" cy="18" r="3"/><circle cx="6" cy="18" r="3"/><path d="M6 9v6M9 6h6a3 3 0 0 1 3 3v6"/></svg>',
    wrench: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>',
    compass: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg>'
  };

  /* --------------------------------------------------------------------------
     HELPERS
     -------------------------------------------------------------------------- */
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  function escapeHTML(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  let toastTimer;
  function showToast(message) {
    const toast = $("#toast");
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove("is-visible");
    }, 2800);
  }

  /* --------------------------------------------------------------------------
     THEME TOGGLE (DARK / LIGHT)
     -------------------------------------------------------------------------- */
  function initTheme() {
    const saved = localStorage.getItem("rj-portfolio-theme");
    const initial = saved === "light" || saved === "dark" ? saved : "dark";
    document.documentElement.setAttribute("data-theme", initial);

    const toggle = $("#themeToggle");
    if (!toggle) return;

    toggle.addEventListener("click", () => {
      const current = document.documentElement.getAttribute("data-theme");
      const next = current === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      localStorage.setItem("rj-portfolio-theme", next);
      showToast(next === "dark" ? "Obsidian Dark Mode" : "Alabaster Light Mode");
    });
  }

  /* --------------------------------------------------------------------------
     ANIMATED LOADING SCREEN (PRELOADER)
     -------------------------------------------------------------------------- */
  function initPreloader() {
    const preloader = $("#preloader");
    const progressEl = $("#preloaderProgress");
    const percentEl = $("#preloaderPercent");

    if (!preloader) {
      document.body.classList.add("hero-ready");
      return;
    }

    document.body.classList.add("is-loading");
    let progress = 0;

    const finish = () => {
      progress = 100;
      if (progressEl) progressEl.style.width = "100%";
      if (percentEl) percentEl.textContent = "100%";
      setTimeout(() => {
        preloader.classList.add("is-done");
        document.body.classList.remove("is-loading");
        document.body.classList.add("hero-ready");
      }, 220);
    };

    const tick = setInterval(() => {
      progress = Math.min(progress + Math.floor(Math.random() * 14) + 10, 96);
      if (progressEl) progressEl.style.width = `${progress}%`;
      if (percentEl) percentEl.textContent = `${String(progress).padStart(2, "0")}%`;

      if (progress >= 96) {
        clearInterval(tick);
        if (document.readyState === "complete") {
          finish();
        } else {
          window.addEventListener("load", finish, { once: true });
          setTimeout(finish, 450);
        }
      }
    }, 65);
  }

  /* --------------------------------------------------------------------------
     RENDER HERO, ABOUT, ENTREPRENEURSHIP, CONTACT & FOOTER FROM DATA
     -------------------------------------------------------------------------- */
  function renderProfileAndSections() {
    const { profile, about, entrepreneurship } = data;

    // Hero
    $("#heroName").textContent = profile.displayName;
    $("#heroTagline").textContent = profile.tagline;
    $("#heroLocationMeta").textContent = `${profile.degree} · ${profile.location}`;
    $("#portraitSub").textContent = profile.college;
    const portrait = $("#heroPortrait");
    portrait.src = profile.portrait;
    portrait.alt = profile.portraitAlt;

    const resumeBtn = $("#resumeDownloadBtn");
    resumeBtn.href = profile.resumePath;
    resumeBtn.setAttribute("download", profile.resumeFilename);

    // Hero Socials & Mobile Drawer Socials
    const socialMarkup = profile.socials
      .map(
        (s) => `
      <a href="${escapeHTML(s.url)}"
         class="social-chip"
         ${s.id !== "email" ? 'target="_blank" rel="noopener noreferrer"' : ""}
         aria-label="${escapeHTML(s.label)}"
         data-cursor="OPEN">
        ${ICONS[s.id] || ""}
        <span>${escapeHTML(s.label)}</span>
      </a>`
      )
      .join("");
    $("#heroSocials").innerHTML = socialMarkup;
    $("#mobileDrawerSocials").innerHTML = socialMarkup;

    // Role Rotator
    const rotator = $("#roleRotator");
    let roleIdx = 0;
    rotator.textContent = profile.roles[0];
    setInterval(() => {
      rotator.classList.add("is-switching");
      setTimeout(() => {
        roleIdx = (roleIdx + 1) % profile.roles.length;
        rotator.textContent = profile.roles[roleIdx];
        rotator.classList.remove("is-switching");
      }, 280);
    }, 2800);

    // About Me
    $("#aboutHeadline").textContent = about.headline;
    $("#aboutLead").textContent = about.lead;
    $("#aboutParagraphs").innerHTML = about.paragraphs
      .map((p) => `<p>${escapeHTML(p)}</p>`)
      .join("");

    $("#aboutFacts").innerHTML = [
      profile.degree,
      profile.college,
      profile.location
    ]
      .map((fact) => `<span class="tag-pill">${escapeHTML(fact)}</span>`)
      .join("");

    $("#aboutVisionTitle").textContent = about.vision.title;
    $("#aboutVisionText").textContent = about.vision.text;
    $("#aboutGoalsTitle").textContent = about.goals.title;
    $("#aboutGoalsText").textContent = about.goals.text;
    $("#aboutInterestsTitle").textContent = about.interests.title;
    $("#aboutInterestsList").innerHTML = about.interests.items
      .map((item) => `<li class="interest-item">${escapeHTML(item)}</li>`)
      .join("");

    // Entrepreneurship
    $("#ventureHeadline").textContent = entrepreneurship.headline;
    $("#ventureIntro").textContent = entrepreneurship.intro;
    $("#ventureNarrative").textContent = entrepreneurship.narrative;
    $("#venturePillars").innerHTML = entrepreneurship.pillars
      .map(
        (pillar) => `
      <article class="pillar-card glass-card spotlight-card reveal-up">
        <span class="mono pillar-card__num">${escapeHTML(pillar.number)}</span>
        <h3 class="pillar-card__title">${escapeHTML(pillar.title)}</h3>
        <p class="pillar-card__desc">${escapeHTML(pillar.description)}</p>
      </article>`
      )
      .join("");

    // Contact & Footer
    $("#contactEmailText").textContent = profile.email;
    $("#contactSocialCards").innerHTML = profile.socials
      .map(
        (s) => `
      <a href="${escapeHTML(s.url)}"
         class="contact-social-card"
         ${s.id !== "email" ? 'target="_blank" rel="noopener noreferrer"' : ""}
         data-cursor="OPEN">
        <div>
          <p class="contact-social-card__title">${escapeHTML(s.label)}</p>
          <p class="contact-social-card__handle">${escapeHTML(s.handle)}</p>
        </div>
        ${ICONS.arrowUpRight}
      </a>`
      )
      .join("");

    $("#footerLinks").innerHTML = profile.socials
      .map(
        (s) => `
      <a href="${escapeHTML(s.url)}" ${s.id !== "email" ? 'target="_blank" rel="noopener noreferrer"' : ""}>
        ${escapeHTML(s.label)}
      </a>`
      )
      .join("");
  }

  /* --------------------------------------------------------------------------
     SKILLS WITH INTERACTIVE CATEGORY FILTERS
     -------------------------------------------------------------------------- */
  function initSkills() {
    const filterRoot = $("#skillFilters");
    const gridRoot = $("#skillsGrid");
    const categories = ["All", ...new Set(data.skills.map((s) => s.category))];
    let activeCat = "All";

    function renderGrid() {
      const list = activeCat === "All"
        ? data.skills
        : data.skills.filter((s) => s.category === activeCat);

      gridRoot.innerHTML = list
        .map(
          (skill) => `
        <article class="skill-card glass-card spotlight-card reveal-up is-visible">
          <div class="skill-card__top">
            <div class="skill-icon">${ICONS[skill.icon] || ICONS.code}</div>
            <span class="mono skill-level">${escapeHTML(skill.level)}</span>
          </div>
          <h3 class="skill-card__name">${escapeHTML(skill.name)}</h3>
          <p class="skill-card__desc">${escapeHTML(skill.description)}</p>
          <span class="mono skill-card__cat">${escapeHTML(skill.category)}</span>
        </article>`
        )
        .join("");
    }

    filterRoot.innerHTML = categories
      .map(
        (cat) => `
      <button type="button"
              class="filter-pill ${cat === activeCat ? "is-active" : ""}"
              data-skill-cat="${escapeHTML(cat)}"
              role="tab"
              aria-selected="${cat === activeCat}">
        ${escapeHTML(cat)}
      </button>`
      )
      .join("");

    filterRoot.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-skill-cat]");
      if (!btn) return;
      activeCat = btn.getAttribute("data-skill-cat");
      $$(".filter-pill", filterRoot).forEach((el) => {
        const match = el === btn;
        el.classList.toggle("is-active", match);
        el.setAttribute("aria-selected", String(match));
      });
      renderGrid();
    });

    renderGrid();
  }

  /* --------------------------------------------------------------------------
     PROJECTS BENTO GRID & DETAIL MODAL
     -------------------------------------------------------------------------- */
  function initProjects() {
    const grid = $("#projectsGrid");
    const modal = $("#projectModal");
    const closeBtn = $("#closeProjectModal");
    let lastTrigger = null;

    grid.innerHTML = data.projects
      .map(
        (p, idx) => `
      <button type="button"
              class="project-card ${idx < 2 ? "project-card--featured" : ""} glass-card spotlight-card reveal-up"
              data-project-id="${escapeHTML(p.id)}"
              data-cursor="VIEW">
        <div class="project-card__thumb">
          <img src="${escapeHTML(p.thumbnail)}" alt="${escapeHTML(p.title)} thumbnail" loading="lazy">
          <span class="project-card__badge mono">${escapeHTML(p.category)}</span>
        </div>
        <div class="project-card__content">
          <div class="project-card__head">
            <h3 class="project-card__title">${escapeHTML(p.title)}</h3>
            <span class="mono project-card__idx">${escapeHTML(p.index)}</span>
          </div>
          <p class="project-card__summary">${escapeHTML(p.summary)}</p>
          <div class="project-card__tech">
            ${p.techStack.slice(0, 4).map((t) => `<span class="tag-pill">${escapeHTML(t)}</span>`).join("")}
          </div>
          <span class="project-card__cta">
            <span>Inspect Details</span>
            ${ICONS.arrowUpRight}
          </span>
        </div>
      </button>`
      )
      .join("");

    function openProjectModal(projectId, trigger) {
      const project = data.projects.find((item) => item.id === projectId);
      if (!project) return;
      lastTrigger = trigger || null;

      $("#modalProjectImg").src = project.thumbnail;
      $("#modalProjectImg").alt = `${project.title} preview`;
      $("#modalProjectMeta").textContent = `${project.index} // ${project.category} · ${project.year}`;
      $("#modalProjectStatus").textContent = project.status;
      $("#modalProjectTitle").textContent = project.title;
      $("#modalProjectSubtitle").textContent = project.subtitle;
      $("#modalProjectSummary").textContent = project.summary;
      $("#modalProjectProblem").textContent = project.problem;
      $("#modalProjectSolution").textContent = project.solution;

      $("#modalProjectFeatures").innerHTML = project.features
        .map((f) => `<li>${escapeHTML(f)}</li>`)
        .join("");

      $("#modalProjectTech").innerHTML = project.techStack
        .map((t) => `<span class="tag-pill">${escapeHTML(t)}</span>`)
        .join("");

      const actions = [];
      if (project.githubUrl) {
        actions.push(`
          <a href="${escapeHTML(project.githubUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary">
            ${ICONS.github}
            <span>Source / GitHub</span>
          </a>`);
      }
      if (project.liveUrl) {
        actions.push(`
          <a href="${escapeHTML(project.liveUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary">
            <span>Live Demo</span>
            ${ICONS.arrowUpRight}
          </a>`);
      }
      if (actions.length === 0) {
        actions.push(`<span class="tag-pill mono">Concept Architecture · Showcase Item</span>`);
      }
      $("#modalProjectActions").innerHTML = actions.join("");

      modal.classList.add("is-open");
      modal.setAttribute("aria-hidden", "false");
      document.body.classList.add("modal-open");
      closeBtn.focus();
    }

    function closeProjectModal() {
      if (!modal.classList.contains("is-open")) return;
      modal.classList.remove("is-open");
      modal.setAttribute("aria-hidden", "true");
      document.body.classList.remove("modal-open");
      if (lastTrigger) lastTrigger.focus();
    }

    grid.addEventListener("click", (e) => {
      const card = e.target.closest("[data-project-id]");
      if (!card) return;
      openProjectModal(card.getAttribute("data-project-id"), card);
    });

    closeBtn.addEventListener("click", closeProjectModal);
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeProjectModal();
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeProjectModal();
    });
  }

  /* --------------------------------------------------------------------------
     MY JOURNEY INTERACTIVE TIMELINE
     -------------------------------------------------------------------------- */
  function initJourney() {
    const filterRoot = $("#journeyFilters");
    const itemsRoot = $("#timelineItems");
    const timeline = $("#journeyTimeline");
    const railFill = $("#timelineRailFill");
    const categories = ["All", ...new Set(data.journey.map((j) => j.category))];
    let activeCat = "All";

    function renderTimeline() {
      const list = activeCat === "All"
        ? data.journey
        : data.journey.filter((j) => j.category === activeCat);

      itemsRoot.innerHTML = list
        .map(
          (item) => `
        <article class="timeline-item glass-card spotlight-card reveal-up is-visible">
          <div class="timeline-item__top">
            <span class="mono timeline-item__period">${escapeHTML(item.period)}</span>
            <span class="tag-pill">${escapeHTML(item.category)}</span>
          </div>
          <h3 class="timeline-item__title">${escapeHTML(item.title)}</h3>
          <p class="timeline-item__org">${escapeHTML(item.organization)}</p>
          <p class="timeline-item__desc">${escapeHTML(item.description)}</p>
        </article>`
        )
        .join("");
    }

    filterRoot.innerHTML = categories
      .map(
        (cat) => `
      <button type="button"
              class="filter-pill ${cat === activeCat ? "is-active" : ""}"
              data-journey-cat="${escapeHTML(cat)}"
              role="tab"
              aria-selected="${cat === activeCat}">
        ${escapeHTML(cat)}
      </button>`
      )
      .join("");

    filterRoot.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-journey-cat]");
      if (!btn) return;
      activeCat = btn.getAttribute("data-journey-cat");
      $$(".filter-pill", filterRoot).forEach((el) => {
        const match = el === btn;
        el.classList.toggle("is-active", match);
        el.setAttribute("aria-selected", String(match));
      });
      renderTimeline();
    });

    // Scroll-linked timeline rail progress
    const updateRail = () => {
      if (!timeline || !railFill) return;
      const rect = timeline.getBoundingClientRect();
      const viewportMid = window.innerHeight * 0.65;
      const progress = Math.max(0, Math.min(1, (viewportMid - rect.top) / Math.max(rect.height, 1)));
      railFill.style.height = `${Math.round(progress * 100)}%`;
    };

    window.addEventListener("scroll", updateRail, { passive: true });
    renderTimeline();
    updateRail();
  }

  /* --------------------------------------------------------------------------
     LIGHTBOX CONTROLLER (Certificates + Gallery)
     -------------------------------------------------------------------------- */
  function createLightbox() {
    const modal = $("#lightboxModal");
    const closeBtn = $("#closeLightboxModal");
    const prevBtn = $("#lightboxPrev");
    const nextBtn = $("#lightboxNext");
    const imgEl = $("#lightboxImg");
    const metaEl = $("#lightboxMeta");
    const titleEl = $("#lightboxTitle");
    const descEl = $("#lightboxDesc");
    const counterEl = $("#lightboxCounter");

    let activeList = [];
    let currentIdx = 0;
    let lastTrigger = null;

    function updateView() {
      const item = activeList[currentIdx];
      if (!item) return;
      imgEl.src = item.image;
      imgEl.alt = item.title;
      metaEl.textContent = item.meta;
      titleEl.textContent = item.title;
      descEl.textContent = item.desc;
      counterEl.textContent = `${String(currentIdx + 1).padStart(2, "0")} / ${String(activeList.length).padStart(2, "0")}`;
    }

    function open(list, index, trigger) {
      activeList = list;
      currentIdx = index;
      lastTrigger = trigger || null;
      updateView();
      modal.classList.add("is-open");
      modal.setAttribute("aria-hidden", "false");
      document.body.classList.add("modal-open");
      closeBtn.focus();
    }

    function close() {
      if (!modal.classList.contains("is-open")) return;
      modal.classList.remove("is-open");
      modal.setAttribute("aria-hidden", "true");
      document.body.classList.remove("modal-open");
      if (lastTrigger) lastTrigger.focus();
    }

    function step(delta) {
      if (!activeList.length) return;
      currentIdx = (currentIdx + delta + activeList.length) % activeList.length;
      updateView();
    }

    closeBtn.addEventListener("click", close);
    prevBtn.addEventListener("click", () => step(-1));
    nextBtn.addEventListener("click", () => step(1));

    modal.addEventListener("click", (e) => {
      if (e.target === modal) close();
    });

    document.addEventListener("keydown", (e) => {
      if (!modal.classList.contains("is-open")) return;
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") step(-1);
      if (e.key === "ArrowRight") step(1);
    });

    return { open };
  }

  function initCertificatesAndGallery() {
    const lightbox = createLightbox();

    // Certificates
    const certGrid = $("#certificatesGrid");
    const certItems = data.certificates.map((c) => ({
      id: c.id,
      image: c.image,
      title: c.title,
      meta: `${c.category} · ${c.date}`,
      desc: `${c.issuer} — ${c.description}`
    }));

    certGrid.innerHTML = data.certificates
      .map(
        (c, idx) => `
      <button type="button"
              class="cert-card glass-card spotlight-card reveal-up"
              data-cert-index="${idx}"
              data-cursor="ZOOM">
        <div class="cert-card__preview">
          <img src="${escapeHTML(c.image)}" alt="${escapeHTML(c.title)}" loading="lazy">
          <span class="cert-card__zoom" aria-hidden="true">${ICONS.zoom}</span>
        </div>
        <div class="cert-card__body">
          <span class="mono cert-card__meta">${escapeHTML(c.category)} · ${escapeHTML(c.date)}</span>
          <h3 class="cert-card__title">${escapeHTML(c.title)}</h3>
          <p class="cert-card__issuer">${escapeHTML(c.issuer)}</p>
        </div>
      </button>`
      )
      .join("");

    certGrid.addEventListener("click", (e) => {
      const card = e.target.closest("[data-cert-index]");
      if (!card) return;
      lightbox.open(certItems, Number(card.getAttribute("data-cert-index")), card);
    });

    // Personal Gallery
    const galleryFilterRoot = $("#galleryFilters");
    const galleryGrid = $("#galleryGrid");
    const galleryCategories = ["All", ...new Set(data.gallery.map((g) => g.category))];
    let activeGalCat = "All";
    let currentFilteredGallery = [];

    function renderGallery() {
      currentFilteredGallery = activeGalCat === "All"
        ? data.gallery
        : data.gallery.filter((g) => g.category === activeGalCat);

      galleryGrid.innerHTML = currentFilteredGallery
        .map(
          (item, idx) => `
        <button type="button"
                class="gallery-card ${item.span === "wide" ? "gallery-card--wide" : ""} glass-card reveal-up is-visible"
                data-gallery-index="${idx}"
                data-cursor="VIEW">
          <img src="${escapeHTML(item.image)}" alt="${escapeHTML(item.title)}" loading="lazy">
          <div class="gallery-card__overlay">
            <span class="mono gallery-card__cat">${escapeHTML(item.category)}</span>
            <h3 class="gallery-card__title">${escapeHTML(item.title)}</h3>
          </div>
        </button>`
        )
        .join("");
    }

    galleryFilterRoot.innerHTML = galleryCategories
      .map(
        (cat) => `
      <button type="button"
              class="filter-pill ${cat === activeGalCat ? "is-active" : ""}"
              data-gallery-cat="${escapeHTML(cat)}"
              role="tab"
              aria-selected="${cat === activeGalCat}">
        ${escapeHTML(cat)}
      </button>`
      )
      .join("");

    galleryFilterRoot.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-gallery-cat]");
      if (!btn) return;
      activeGalCat = btn.getAttribute("data-gallery-cat");
      $$(".filter-pill", galleryFilterRoot).forEach((el) => {
        const match = el === btn;
        el.classList.toggle("is-active", match);
        el.setAttribute("aria-selected", String(match));
      });
      renderGallery();
    });

    galleryGrid.addEventListener("click", (e) => {
      const card = e.target.closest("[data-gallery-index]");
      if (!card) return;
      const items = currentFilteredGallery.map((g) => ({
        id: g.id,
        image: g.image,
        title: g.title,
        meta: `GALLERY // ${g.category}`,
        desc: g.caption
      }));
      lightbox.open(items, Number(card.getAttribute("data-gallery-index")), card);
    });

    renderGallery();
  }

  /* --------------------------------------------------------------------------
     CONTACT FORM VALIDATION + MAILTO & COPY EMAIL
     -------------------------------------------------------------------------- */
  function initContact() {
    const copyBtn = $("#copyEmailBtn");
    const form = $("#contactForm");

    if (copyBtn) {
      copyBtn.addEventListener("click", async () => {
        try {
          await navigator.clipboard.writeText(data.profile.email);
          showToast(`Copied ${data.profile.email}`);
        } catch {
          showToast(`Email: ${data.profile.email}`);
        }
      });
    }

    if (!form) return;

    const fields = {
      name: {
        input: $("#contactName"),
        error: $("#errorName"),
        validate: (val) => val.trim().length >= 2 ? "" : "Please enter your name (at least 2 characters)."
      },
      email: {
        input: $("#contactEmail"),
        error: $("#errorEmail"),
        validate: (val) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(val.trim())
          ? ""
          : "Please enter a valid email address."
      },
      subject: {
        input: $("#contactSubject"),
        error: $("#errorSubject"),
        validate: (val) => val.trim().length >= 3 ? "" : "Please provide a brief subject."
      },
      message: {
        input: $("#contactMessage"),
        error: $("#errorMessage"),
        validate: (val) => val.trim().length >= 10 ? "" : "Please write a message of at least 10 characters."
      }
    };

    const statusEl = $("#formStatus");

    function validateField(key) {
      const f = fields[key];
      const msg = f.validate(f.input.value);
      f.error.textContent = msg;
      f.input.closest(".form-field").classList.toggle("has-error", Boolean(msg));
      return !msg;
    }

    Object.keys(fields).forEach((key) => {
      fields[key].input.addEventListener("input", () => {
        if (fields[key].input.closest(".form-field").classList.contains("has-error")) {
          validateField(key);
        }
      });
    });

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const allValid = Object.keys(fields).map(validateField).every(Boolean);

      if (!allValid) {
        statusEl.textContent = "Please review the highlighted fields above.";
        const firstInvalid = Object.values(fields).find((f) => f.error.textContent);
        if (firstInvalid) firstInvalid.input.focus();
        return;
      }

      const name = fields.name.input.value.trim();
      const email = fields.email.input.value.trim();
      const subject = fields.subject.input.value.trim();
      const message = fields.message.input.value.trim();

      const body = `Hi Rony,\n\n${message}\n\n---\nFrom: ${name}\nReply-to: ${email}`;
      const mailtoUrl = `mailto:${encodeURIComponent(data.profile.email)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

      statusEl.textContent = "Validation passed — launching your email client...";
      showToast("Opening email draft...");
      window.location.href = mailtoUrl;
    });
  }

  /* --------------------------------------------------------------------------
     NAVIGATION, MOBILE DRAWER, SMOOTH TRANSITIONS & SCROLL REVEAL
     -------------------------------------------------------------------------- */
  function initNavigationAndScroll() {
    const menuToggle = $("#menuToggle");
    const mobileDrawer = $("#mobileDrawer");
    const pageTransition = $("#pageTransition");
    const scrollProgress = $("#scrollProgress");
    const backToTop = $("#backToTopBtn");
    const navLinks = $$(".primary-nav .nav-link");

    function setDrawer(open) {
      if (!menuToggle || !mobileDrawer) return;
      menuToggle.setAttribute("aria-expanded", String(open));
      mobileDrawer.classList.toggle("is-open", open);
      mobileDrawer.setAttribute("aria-hidden", String(!open));
      document.body.classList.toggle("drawer-open", open);
    }

    if (menuToggle) {
      menuToggle.addEventListener("click", () => {
        const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
        setDrawer(!isOpen);
      });
    }

    // Smooth section transitions on internal nav links
    document.addEventListener("click", (e) => {
      const link = e.target.closest("[data-nav-link]");
      if (!link) return;
      const href = link.getAttribute("href");
      if (!href || !href.startsWith("#")) return;
      const target = $(href);
      if (!target) return;

      e.preventDefault();
      setDrawer(false);

      if (pageTransition) {
        pageTransition.classList.add("is-active");
        setTimeout(() => pageTransition.classList.remove("is-active"), 260);
      }

      target.scrollIntoView({ behavior: "smooth", block: "start" });
      history.replaceState(null, "", href);
    });

    if (backToTop) {
      backToTop.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }

    // Scroll progress bar
    window.addEventListener(
      "scroll",
      () => {
        if (!scrollProgress) return;
        const max = document.documentElement.scrollHeight - window.innerHeight;
        const pct = max > 0 ? (window.scrollY / max) * 100 : 0;
        scrollProgress.style.width = `${pct}%`;
      },
      { passive: true }
    );

    // Reveal-up IntersectionObserver
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    $$(".reveal-up").forEach((el) => revealObserver.observe(el));

    // Active Nav Highlighting
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.getAttribute("id");
          navLinks.forEach((link) => {
            link.classList.toggle("is-active", link.getAttribute("href") === `#${id}`);
          });
        });
      },
      { rootMargin: "-40% 0px -50% 0px" }
    );

    $$("main section[id]").forEach((sec) => sectionObserver.observe(sec));
  }

  /* --------------------------------------------------------------------------
     DESKTOP CUSTOM CURSOR, MAGNETIC BUTTONS & CARD SPOTLIGHT
     -------------------------------------------------------------------------- */
  function initPointerEffects() {
    // Card mouse-tracking radial spotlight (works for all mouse devices)
    document.addEventListener("mousemove", (e) => {
      const card = e.target.closest(".spotlight-card");
      if (!card) return;
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
      card.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
    });

    const isFinePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!isFinePointer || reducedMotion) return;

    const dot = $("#cursorDot");
    const ring = $("#cursorRing");
    const label = $("#cursorLabel");
    if (!dot || !ring || !label) return;

    document.body.classList.add("has-custom-cursor");

    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;

    window.addEventListener("mousemove", (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      dot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;

      const interactive = e.target.closest("a, button, input, textarea, [data-cursor]");
      if (interactive) {
        const customText = interactive.getAttribute("data-cursor");
        ring.classList.add("is-hover");
        if (customText) {
          label.textContent = customText;
          ring.classList.add("has-label");
          dot.classList.add("is-hidden");
        } else {
          ring.classList.remove("has-label");
          dot.classList.remove("is-hidden");
        }
      } else {
        ring.classList.remove("is-hover", "has-label");
        dot.classList.remove("is-hidden");
      }
    });

    document.addEventListener("mouseleave", () => {
      dot.style.opacity = "0";
      ring.style.opacity = "0";
    });

    document.addEventListener("mouseenter", () => {
      dot.style.opacity = "1";
      ring.style.opacity = "1";
    });

    function animateCursor() {
      ringX += (mouseX - ringX) * 0.16;
      ringY += (mouseY - ringY) * 0.16;
      ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
      requestAnimationFrame(animateCursor);
    }
    requestAnimationFrame(animateCursor);

    // Subtle magnetic pull on CTA buttons
    $$(".magnetic").forEach((el) => {
      el.addEventListener("mousemove", (e) => {
        const rect = el.getBoundingClientRect();
        const dx = (e.clientX - rect.left - rect.width / 2) * 0.18;
        const dy = (e.clientY - rect.top - rect.height / 2) * 0.18;
        el.style.transform = `translate3d(${dx}px, ${dy}px, 0)`;
      });
      el.addEventListener("mouseleave", () => {
        el.style.transform = "";
      });
    });
  }

  /* --------------------------------------------------------------------------
     BOOT
     -------------------------------------------------------------------------- */
  document.addEventListener("DOMContentLoaded", () => {
    initTheme();
    renderProfileAndSections();
    initSkills();
    initProjects();
    initJourney();
    initCertificatesAndGallery();
    initContact();
    initNavigationAndScroll();
    initPointerEffects();
    initPreloader();
  });
})();
