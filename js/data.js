/**
 * ============================================================================
 * PORTFOLIO DATA CONFIGURATION — RONY JOSE
 * ============================================================================
 * Edit ANY personal detail, link, bio, skill, project, timeline milestone,
 * certificate, or gallery image in this single file.
 * The site renders dynamically from window.PORTFOLIO_DATA.
 */

window.PORTFOLIO_DATA = {
  profile: {
    name: "Rony Jose",
    displayName: "RONY JOSE.",
    monogram: "RJ",
    tagline: "Building Technology. Creating Impact.",
    roles: [
      "Software Developer",
      "AI Enthusiast",
      "Aspiring Entrepreneur"
    ],
    degree: "B.Tech Information Technology",
    college: "Viswajyothi College of Engineering and Technology",
    location: "Kerala, India",
    portrait: "assets/images/portrait.jpg",
    portraitAlt: "Monochrome studio portrait placeholder for Rony Jose",
    resumePath: "assets/resume/Rony_Jose_Resume.pdf",
    resumeFilename: "Rony_Jose_Resume.pdf",
    // EDITABLE: Replace placeholder contact & social links with your real profiles
    email: "ronyjose6364@gmail.com",
    socials: [
      {
        id: "github",
        label: "GitHub",
        handle: "@Ronyjose63",
        url: "https://github.com/Ronyjose63",
        note: "GitHub profile URL"
      },
      {
        id: "linkedin",
        label: "LinkedIn",
        handle: "in/rony-jose",
        url: "https://www.linkedin.com/in/rony-jose-9a04b1333/",
        note: "Update with your LinkedIn profile URL"
      },
      {
        id: "instagram",
        label: "Instagram",
        handle: "@r_.o._.n._.y",
        url: "https://www.instagram.com/r_.o._.n._.y/",
        note: "Instagram profile URL"
      },
      {
        id: "email",
        label: "Email",
        handle: "ronyjose6364@gmail.com",
        url: "mailto:ronyjose6364@gmail.com",
        note: "Direct email address"
      }
    ]
  },

  about: {
    headline: "Engineering thoughtful software with a founder’s lens.",
    lead: "I’m Rony Jose, an Information Technology undergraduate at Viswajyothi College of Engineering and Technology in Kerala, India—driven by software craftsmanship, artificial intelligence, and building technology that solves tangible human problems.",
    paragraphs: [
      "My curiosity sits at the intersection of clean software architecture, applied AI, and product entrepreneurship. Whether designing an everyday campus utility or conceptualizing intelligent health and productivity systems, I focus on turning ambitious ideas into focused, intuitive experiences.",
      "I believe great technology feels effortless. Inspired by minimalist industrial design and modern AI workflows, I constantly explore how systems can become faster, smarter, and more purposeful."
    ],
    vision: {
      title: "Personal Vision",
      text: "To bridge deep technical engineering with human-centered product design—creating scalable software and AI-powered ventures from Kerala for the world."
    },
    interests: {
      title: "Core Interests",
      items: [
        "Full-Stack Web Engineering",
        "Applied Artificial Intelligence",
        "Product Design & Minimalist UI",
        "Startup Strategy & Tech Leadership"
      ]
    },
    goals: {
      title: "Career Goals",
      text: "Grow as a high-impact software developer and AI builder, ship real-world products with measurable utility, and ultimately lead an innovation-driven technology venture."
    }
  },

  skills: [
    // Programming Languages
    {
      name: "Python",
      category: "Languages",
      level: "Core",
      icon: "code",
      description: "Scripting, problem solving, data workflows, and AI/ML prototyping."
    },
    {
      name: "JavaScript (ES6+)",
      category: "Languages",
      level: "Core",
      icon: "terminal",
      description: "Interactive web applications, DOM architecture, and async client logic."
    },
    {
      name: "C Programming",
      category: "Languages",
      level: "Foundational",
      icon: "cpu",
      description: "Memory fundamentals, algorithmic thinking, and structured systems logic."
    },
    {
      name: "Java",
      category: "Languages",
      level: "Academic & OOP",
      icon: "layers",
      description: "Object-oriented design patterns and backend application concepts."
    },

    // Web Technologies
    {
      name: "HTML5 & Semantic Web",
      category: "Web",
      level: "Core",
      icon: "layout",
      description: "Accessible, SEO-ready document structure and modern web standards."
    },
    {
      name: "CSS3 & Motion UI",
      category: "Web",
      level: "Core",
      icon: "sparkles",
      description: "Responsive grids, bento layouts, glassmorphism, and fluid micro-interactions."
    },
    {
      name: "Frontend Architecture",
      category: "Web",
      level: "Builder",
      icon: "globe",
      description: "Zero-dependency vanilla JS web apps, state management, and performance tuning."
    },
    {
      name: "REST APIs & Integration",
      category: "Web",
      level: "Working",
      icon: "network",
      description: "Client-server communication, JSON pipelines, and third-party API consumption."
    },

    // AI & Machine Learning
    {
      name: "Machine Learning Foundations",
      category: "AI & ML",
      level: "Exploring",
      icon: "brain",
      description: "Supervised learning concepts, model evaluation, and practical AI pipelines."
    },
    {
      name: "AI Assistant Systems",
      category: "AI & ML",
      level: "Builder",
      icon: "bot",
      description: "Conversational flows, intent routing, and productivity automation (JAFRI AI)."
    },
    {
      name: "Prompt & LLM Workflows",
      category: "AI & ML",
      level: "Applied",
      icon: "wand",
      description: "Structured prompting, intelligent summarization, and AI-assisted product UX."
    },

    // Databases
    {
      name: "SQL & Relational Modeling",
      category: "Databases",
      level: "Core",
      icon: "database",
      description: "Schema normalization, queries, and attendance/academic record management."
    },
    {
      name: "MySQL / PostgreSQL",
      category: "Databases",
      level: "Working",
      icon: "server",
      description: "Structured data persistence for web and campus management tools."
    },

    // Development Tools
    {
      name: "Git & GitHub",
      category: "Tools",
      level: "Core",
      icon: "git",
      description: "Version control, branching workflows, and static deployment via GitHub Pages."
    },
    {
      name: "VS Code & CLI",
      category: "Tools",
      level: "Daily Driver",
      icon: "wrench",
      description: "Rapid coding, debugging, extensions, and streamlined developer environments."
    },
    {
      name: "UI Prototyping",
      category: "Tools",
      level: "Design Focus",
      icon: "compass",
      description: "Wireframing minimalist layouts, typography systems, and responsive flows."
    }
  ],

  projects: [
    {
      id: "college-workshop-hub",
      index: "01",
      title: "College Workshop Hub",
      subtitle: "Centralized Campus Technical Event & Resource Platform",
      category: "Web Platform",
      status: "Featured Build",
      year: "Campus Utility",
      thumbnail: "assets/images/project-workshop-hub.svg",
      summary: "A unified web hub designed to streamline discovery, registration, scheduling, and resource sharing for college technical workshops.",
      problem: "Students often miss hands-on workshops due to scattered announcements across messaging groups, while coordinators struggle with fragmented registration sheets.",
      solution: "Designed a clean centralized portal where students browse upcoming technical sessions, track schedules, and access post-workshop materials in one organized flow.",
      features: [
        "Unified workshop catalog with domain and date filtering",
        "Structured registration and seat availability workflow",
        "Coordinator-friendly schedule and speaker overview",
        "Responsive minimalist interface tailored for mobile campus access"
      ],
      techStack: ["HTML5", "CSS3", "Vanilla JavaScript", "SQL", "UI Architecture"],
      // EDITABLE: Replace with your real repository or live demo links
      githubUrl: "https://github.com/Ronyjose63",
      liveUrl: ""
    },
    {
      id: "student-attendance-system",
      index: "02",
      title: "Student Attendance Management System",
      subtitle: "Structured Digital Attendance Tracking & Reporting",
      category: "Management System",
      status: "Academic System",
      year: "Systems Build",
      thumbnail: "assets/images/project-attendance.svg",
      summary: "An intuitive attendance management application engineered to replace manual paper registers with fast digital marking and instant percentage insights.",
      problem: "Manual roll calls consume valuable lecture time and make tracking semester-wide attendance thresholds error-prone for faculty and students.",
      solution: "Created a structured interface enabling rapid session marking, automated attendance percentage calculations, and clear subject-wise summaries.",
      features: [
        "Fast student roster attendance marking per class session",
        "Automated percentage calculation and threshold visibility",
        "Subject-wise and date-wise structured records",
        "Clean tabular dashboard designed for zero clutter"
      ],
      techStack: ["HTML5", "CSS3", "JavaScript", "Python", "MySQL"],
      githubUrl: "https://github.com/Ronyjose63",
      liveUrl: ""
    },
    {
      id: "jafri-ai-assistant",
      index: "03",
      title: "JAFRI AI Assistant",
      subtitle: "Intelligent Personal Assistant for Productivity & Automation",
      category: "AI Assistant",
      status: "AI Project",
      year: "AI Exploration",
      thumbnail: "assets/images/project-jafri-ai.svg",
      summary: "An AI assistant project exploring natural conversational workflows, task automation, and responsive voice/text command execution.",
      problem: "Everyday student and developer routines involve repetitive context switching across tools, notes, and quick information lookups.",
      solution: "Architected JAFRI AI as a focused assistant layer combining command parsing, intelligent responses, and modular automation hooks.",
      features: [
        "Conversational command handling with natural language intent",
        "Modular task execution for daily productivity routines",
        "Minimalist interaction interface inspired by futuristic HUDs",
        "Extensible Python-based logic for future AI model upgrades"
      ],
      techStack: ["Python", "AI / NLP Concepts", "JavaScript", "REST APIs", "Prompt Engineering"],
      githubUrl: "https://github.com/Ronyjose63",
      liveUrl: ""
    },
    {
      id: "astra-health",
      index: "04",
      title: "ASTRA HEALTH",
      subtitle: "Next-Generation Proactive Digital Health-Tech Concept",
      category: "Health-Tech Concept",
      status: "Product Concept",
      year: "Venture Concept",
      thumbnail: "assets/images/project-astra-health.svg",
      summary: "A visionary health-technology product concept uniting clean personal health telemetry, AI-assisted wellness insights, and accessible preventative care.",
      problem: "Personal health records and wellness signals are fragmented across clinics and apps, leaving individuals reactive rather than proactive.",
      solution: "Conceptualized ASTRA HEALTH as a calm, high-trust digital companion that translates personal health data into clear, actionable guidance.",
      features: [
        "Unified biometric & wellness overview in an Apple-inspired UI",
        "AI-driven preventative insight & habit tracking concept",
        "Privacy-first digital health record architecture vision",
        "Designed for clarity, accessibility, and low cognitive load"
      ],
      techStack: ["Product Strategy", "AI Health Vision", "UI/UX Design", "HTML5 / CSS3", "Concept Architecture"],
      githubUrl: "",
      liveUrl: ""
    },
    {
      id: "one-tap-ninja",
      index: "05",
      title: "One-Tap Ninja",
      subtitle: "Minimalist Reflex Arcade Game Built on Single-Tap Precision",
      category: "Interactive Game",
      status: "Game Build",
      year: "Creative Coding",
      thumbnail: "assets/images/project-one-tap-ninja.svg",
      summary: "A fast-paced reflex game distilled down to a single input mechanic—testing timing, rhythm, and precision across escalating obstacles.",
      problem: "Mobile and browser arcade games often bury core gameplay beneath bloated menus and complex multi-button controls.",
      solution: "Crafted a sleek, instant-play single-tap experience with crisp collision physics, progressive pacing, and responsive input feedback.",
      features: [
        "Pure one-tap / single-key control mechanic for instant accessibility",
        "Smooth frame-rate loop and progressive difficulty curve",
        "Minimalist high-contrast visual style with crisp feedback",
        "Lightweight browser/mobile-friendly execution"
      ],
      techStack: ["JavaScript", "HTML5 Canvas", "CSS3", "Game Loop Physics"],
      githubUrl: "https://github.com/Ronyjose63",
      liveUrl: ""
    }
  ],

  entrepreneurship: {
    headline: "Thinking beyond code: building products that matter.",
    intro: "As an aspiring entrepreneur, I view software engineering not just as writing syntax, but as the fastest lever to solve overlooked, real-world problems.",
    narrative: "Growing up in Kerala’s vibrant student tech ecosystem, I’ve been drawn to how small, focused teams can turn sharp observations into scalable digital products. From organizing campus workshops to envisioning concepts like ASTRA HEALTH and JAFRI AI, I actively study product strategy, startup execution, and leadership.",
    pillars: [
      {
        number: "01",
        title: "Problem-First Mindset",
        description: "Every compelling venture begins with genuine friction—like simplifying campus workshop discovery or reimagining reactive healthcare."
      },
      {
        number: "02",
        title: "AI-Native Execution",
        description: "Leveraging modern artificial intelligence not as a buzzword, but as an invisible multiplier for speed, personalization, and utility."
      },
      {
        number: "03",
        title: "Leadership & Collaboration",
        description: "Coordinating workshops, rallying peers during hackathons, and learning how clear communication aligns builders toward one goal."
      },
      {
        number: "04",
        title: "Design as Competitive Moat",
        description: "Minimalist, trustworthy interfaces build instant user confidence—proving student-built products can look and feel world-class."
      }
    ]
  },

  // EDITABLE: Update dates/years and details to match your exact academic & event timeline
  journey: [
    {
      id: "btech-it",
      period: "Education",
      category: "Education",
      title: "B.Tech in Information Technology",
      organization: "Viswajyothi College of Engineering and Technology, Kerala",
      description: "Pursuing undergraduate engineering studies in Information Technology—building a strong foundation in algorithms, software systems, databases, and modern computing."
    },
    {
      id: "tech-foundations",
      period: "Technical Growth",
      category: "Technical",
      title: "Software & Web Engineering Foundations",
      organization: "Self-Driven Engineering & Lab Builds",
      description: "Mastered core programming in C, Python, Java, and modern frontend web technologies (HTML5, CSS3, JavaScript) through hands-on experimentation and clean UI design."
    },
    {
      id: "first-builds",
      period: "Project Milestone",
      category: "Projects",
      title: "One-Tap Ninja & Student Attendance System",
      organization: "Independent Builds",
      description: "Translated classroom and creative concepts into working software—combining interactive game loops in One-Tap Ninja with structured data workflows in the Attendance System."
    },
    {
      id: "workshop-coordination",
      period: "Leadership",
      category: "Workshops",
      title: "Workshop Coordination & College Workshop Hub",
      organization: "Campus Tech Community",
      description: "Engaged in coordinating technical workshops and helping peers explore new tools—sparking the development of College Workshop Hub to organize campus learning."
    },
    {
      id: "hackathons",
      period: "Collaboration",
      category: "Hackathons",
      title: "Hackathon Participation & Rapid Prototyping",
      organization: "Inter-College & Community Hackathons",
      description: "Collaborated in high-intensity build sprints to brainstorm, architect, and pitch working prototypes under tight deadlines alongside fellow student builders."
    },
    {
      id: "ai-ventures",
      period: "Current Focus",
      category: "Projects",
      title: "JAFRI AI Assistant & ASTRA HEALTH Concept",
      organization: "AI & Entrepreneurial Exploration",
      description: "Focused on applied AI assistants, health-tech product ideation, and crafting scalable solutions that bridge engineering rigor with entrepreneurial impact."
    }
  ],

  // EDITABLE: Replace placeholder SVG previews with your actual certificate images (JPG/PNG/WebP)
  certificates: [
    {
      id: "cert-01",
      title: "Technical Workshop Coordination",
      issuer: "Viswajyothi College of Engineering & Technology (Placeholder)",
      category: "Workshops",
      date: "Editable Slot 01",
      image: "assets/certificates/cert-01.svg",
      description: "Placeholder slot for workshop coordination or participation credentials. Replace image path and issuer details in js/data.js."
    },
    {
      id: "cert-02",
      title: "Hackathon Participation",
      issuer: "Tech Community / Hackathon Event (Placeholder)",
      category: "Hackathons",
      date: "Editable Slot 02",
      image: "assets/certificates/cert-02.svg",
      description: "Placeholder slot for hackathon participation or prototyping certificates. Replace image path and details in js/data.js."
    },
    {
      id: "cert-03",
      title: "AI & Software Development Foundations",
      issuer: "Online / Academic Coursework (Placeholder)",
      category: "Technical",
      date: "Editable Slot 03",
      image: "assets/certificates/cert-03.svg",
      description: "Placeholder slot for verified programming, web development, or AI coursework certificates."
    },
    {
      id: "cert-04",
      title: "Innovation & Entrepreneurship Activity",
      issuer: "Campus Innovation / IEDC Cell (Placeholder)",
      category: "Leadership",
      date: "Editable Slot 04",
      image: "assets/certificates/cert-04.svg",
      description: "Placeholder slot for startup ideation, leadership, or campus innovation certificates."
    }
  ],

  // EDITABLE: Replace placeholder photos with your real photographs in assets/gallery/
  gallery: [
    {
      id: "gal-1",
      title: "Minimalist Engineering Workspace",
      category: "Workspace",
      caption: "Focused late-night architecture & UI craft (Placeholder visual)",
      image: "assets/gallery/workspace.jpg",
      span: "wide"
    },
    {
      id: "gal-2",
      title: "Technical Workshop Stage",
      category: "Workshops",
      caption: "Sharing ideas and coordinating campus technical sessions (Placeholder visual)",
      image: "assets/gallery/workshop.jpg",
      span: "normal"
    },
    {
      id: "gal-3",
      title: "Hackathon Build Sprint",
      category: "Hackathons",
      caption: "Rapid prototyping and team collaboration under pressure (Placeholder visual)",
      image: "assets/gallery/hackathon.jpg",
      span: "normal"
    },
    {
      id: "gal-4",
      title: "Campus & Tech Events",
      category: "Campus & Events",
      caption: "Placeholder frame for college event & community photographs",
      image: "assets/gallery/campus-event.svg",
      span: "normal"
    },
    {
      id: "gal-5",
      title: "AI & Prototype Lab",
      category: "Workspace",
      caption: "Placeholder frame for JAFRI AI & software experiment snapshots",
      image: "assets/gallery/prototype-lab.svg",
      span: "normal"
    },
    {
      id: "gal-6",
      title: "Founder Notes & Ideation",
      category: "Campus & Events",
      caption: "Placeholder frame for startup ideation & product sketching moments",
      image: "assets/gallery/founder-notes.svg",
      span: "wide"
    }
  ]
};
