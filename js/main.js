(() => {
  "use strict";

  const GITHUB_USERNAME = "Najam547";
  const CONTACT_EMAIL = "najamrehman59@gmail.com";
  const WHATSAPP_NUMBER = "923126269128";

  // Verified details inspected from Najam547's public GitHub repositories
  const PROJECT_DETAILS = {
    "sfo-v2": {
      badge: "v2.0 · Latest Release",
      title: "Smart File Organizer v2",
      repoUrl: "https://github.com/Najam547/Smart-File-Organizer-v2",
      summary:
        "A modular Python command-line utility for comprehensive file management—supporting batch move, copy, pattern-based rename, targeted deletion, and MD5 duplicate detection using only the Python standard library.",
      tree: [
        "Smart-File-Organizer-v2/",
        "├── main.py",
        "├── move.py",
        "├── copy_files.py",
        "├── rename.py",
        "├── delete.py",
        "├── .gitignore",
        "└── README.md"
      ].join("\n"),
      highlights: [
        "Move & copy files in batches organized by file extension with moved, skipped, failed, and unknown tracking",
        "Rename workflows: add prefixes/suffixes, sequential numbering, find-and-replace text, and remove specific words",
        "Smart deletion: remove selected files, by extension, by file size, by modification date, or clean empty folders",
        "Duplicate file detection powered by MD5 hashing (hashlib) and validated interactive menu choices"
      ],
      technologies: ["Python 3.10+", "os", "shutil", "hashlib", "datetime", "CLI"]
    },
    "sfo-v1": {
      badge: "v1.0 · First Prototype",
      title: "Smart File Organizer v1",
      repoUrl: "https://github.com/Najam547/Smart-File-Organizer-v1",
      summary:
        "The initial working prototype of the Smart File Organizer tool that scans a chosen folder recursively, classifies files by extension, creates category directories, and moves files safely.",
      tree: [
        "Smart-File-Organizer-v1/",
        "├── main.py",
        "└── README.md"
      ].join("\n"),
      highlights: [
        "Recursive subfolder scanning that skips destination category folders during traversal",
        "Routes .pdf (PDF), .txt/.doc (Documents), .xls/.xlsx (Excel), .png/.jpg/.jpeg (Images), .mp4/.webm (Videos), and .py (Python)",
        "Leaves unsupported extensions untouched and reports them under unknown counts",
        "Handles file-exists, missing-file, and OS permission errors gracefully"
      ],
      technologies: ["Python", "os", "shutil", "Recursive Traversal"]
    },
    "sms-cli": {
      badge: "Stage 1 · Procedural CLI",
      title: "Student Management System — CLI",
      repoUrl: "https://github.com/Najam547/Student-Management-System-CLI",
      summary:
        "Stage 1 of the Student Management System, built in procedural Python to practice core fundamentals including lists, dictionaries, functions, modules, JSON persistence, and exception handling.",
      tree: [
        "Student-Management-System-CLI/",
        "├── main.py",
        "├── project.py",
        "├── student.py",
        "├── students.json",
        "├── images/",
        "├── .gitignore",
        "└── README.md"
      ].join("\n"),
      highlights: [
        "Menu-driven console interface for adding, displaying, searching, and deleting student records",
        "Automatic student result calculation from marks",
        "Persistent JSON storage in students.json with exception handling"
      ],
      technologies: ["Python", "JSON", "Functions & Modules", "Lists & Dictionaries"]
    },
    "sms-oop": {
      badge: "Stage 2 · Object-Oriented Architecture",
      title: "Student Management System — OOP",
      repoUrl: "https://github.com/Najam547/Student-Management-System-OOP",
      summary:
        "Stage 2 refactors the system into Object-Oriented Programming principles—separating student domain objects, CRUD operations, JSON storage, and input validation into clean modules.",
      tree: [
        "Student-Management-System-OOP/",
        "├── main.py",
        "├── student.py",
        "├── operations.py",
        "├── storage.py",
        "├── validators.py",
        "├── project.py",
        "├── students.json",
        "├── images/",
        "├── .gitignore",
        "└── README.md"
      ].join("\n"),
      highlights: [
        "Structured around classes and separated responsibility modules (student, operations, storage, validators)",
        "Search students by name or roll number with dedicated validation",
        "JSON persistence with consistent exception handling"
      ],
      technologies: ["Python", "Object-Oriented Programming", "JSON", "Input Validation"]
    },
    "sms-db": {
      badge: "Stage 3 · SQLite & Encapsulation",
      title: "Student Management System — Database",
      repoUrl: "https://github.com/Najam547/Student-Management-System-Database",
      summary:
        "Stage 3 upgrades persistence from JSON files to a relational SQLite database (Students_Data.db), adding record updates, formatted console tables, and strict OOP encapsulation.",
      tree: [
        "Student-Management-System-Database/",
        "├── main.py",
        "├── operations.py",
        "├── student.py",
        "├── validators.py",
        "├── project.py",
        "├── Students_Data.db (runtime SQLite DB)",
        "├── screenshorts/",
        "├── .gitignore",
        "└── README.md"
      ].join("\n"),
      highlights: [
        "Full SQLite CRUD: add, view formatted table, search by name or roll number, update, and delete",
        "OOP encapsulation using constructors, private attributes, getters, and setters",
        "Automatic result calculation derived dynamically from stored marks"
      ],
      technologies: ["Python", "SQLite (sqlite3)", "OOP Encapsulation", "SQL CRUD"]
    }
  };

  // Verified fallback dataset if live GitHub API is rate-limited or offline
  const FALLBACK_REPOS = [
    {
      name: "Smart-File-Organizer-v2",
      html_url: "https://github.com/Najam547/Smart-File-Organizer-v2",
      description:
        "A Python CLI tool to organize files with batch move, copy, rename, and delete features, including file-type filtering, size-based deletion, date-based deletion, and duplicate detection.",
      language: "Python",
      stargazers_count: 1,
      updated_at: "2026-10-12T06:29:12Z"
    },
    {
      name: "najam547",
      html_url: "https://github.com/Najam547/najam547",
      description:
        "GitHub profile README introducing Najam Rehman — BS Artificial Intelligence student building Python, Java, and automation projects.",
      language: "Markdown",
      stargazers_count: 1,
      updated_at: "2026-10-05T17:08:13Z"
    },
    {
      name: "Student-Management-System-Database",
      html_url: "https://github.com/Najam547/Student-Management-System-Database",
      description:
        "A console-based Student Management System built with Python, OOP, and SQLite.",
      language: "Python",
      stargazers_count: 1,
      updated_at: "2026-10-05T14:42:53Z"
    },
    {
      name: "Student-Management-System-OOP",
      html_url: "https://github.com/Najam547/Student-Management-System-OOP",
      description:
        "A Python-based Student Management System built using Object-Oriented Programming principles, with JSON data storage and input validation.",
      language: "Python",
      stargazers_count: 1,
      updated_at: "2026-10-05T14:41:39Z"
    },
    {
      name: "Student-Management-System-CLI",
      html_url: "https://github.com/Najam547/Student-Management-System-CLI",
      description:
        "A command-line Student Management System built in Python using procedural programming with JSON file handling.",
      language: "Python",
      stargazers_count: 1,
      updated_at: "2026-10-05T14:33:58Z"
    },
    {
      name: "Smart-File-Organizer-v1",
      html_url: "https://github.com/Najam547/Smart-File-Organizer-v1",
      description:
        "Python automation tool that automatically organizes files into folders based on their file type.",
      language: "Python",
      stargazers_count: 1,
      updated_at: "2026-10-03T11:16:07Z"
    }
  ];

  // Toast helper
  let toastTimer = null;
  function showToast(message) {
    const toast = document.getElementById("toast");
    if (!toast) return;
    toast.textContent = message;
    toast.hidden = false;
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      toast.hidden = true;
    }, 3000);
  }

  // Mobile Drawer Navigation
  function initMobileNav() {
    const toggle = document.getElementById("menu-toggle");
    const drawer = document.getElementById("mobile-drawer");
    if (!toggle || !drawer) return;

    function setOpen(isOpen) {
      toggle.setAttribute("aria-expanded", String(isOpen));
      drawer.hidden = !isOpen;
      document.body.style.overflow = isOpen ? "hidden" : "";
    }

    toggle.addEventListener("click", () => {
      const currentlyOpen = toggle.getAttribute("aria-expanded") === "true";
      setOpen(!currentlyOpen);
    });

    drawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => setOpen(false));
    });

    window.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
        setOpen(false);
        toggle.focus();
      }
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 820 && !drawer.hidden) {
        setOpen(false);
      }
    });
  }

  // Active Navigation Highlighting
  function initActiveNav() {
    const navLinks = Array.from(document.querySelectorAll(".primary-nav .nav-link"));
    const sections = navLinks
      .map((link) => document.querySelector(link.getAttribute("href")))
      .filter(Boolean);

    if (!("IntersectionObserver" in window) || sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = `#${entry.target.id}`;
          navLinks.forEach((link) => {
            link.classList.toggle("is-active", link.getAttribute("href") === id);
          });
        });
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );

    sections.forEach((section) => observer.observe(section));
  }

  // Scroll Reveal
  function initRevealAnimations() {
    const elements = Array.from(document.querySelectorAll(".reveal"));
    if (elements.length === 0) return;

    if (!("IntersectionObserver" in window)) {
      elements.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -24px 0px" }
    );

    elements.forEach((el) => observer.observe(el));
  }

  // Project Filter Tabs
  function initProjectFilters() {
    const buttons = Array.from(document.querySelectorAll(".filter-btn"));
    const groups = Array.from(document.querySelectorAll(".project-group"));
    if (buttons.length === 0 || groups.length === 0) return;

    buttons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const filter = btn.dataset.filter;
        buttons.forEach((b) => {
          const active = b === btn;
          b.classList.toggle("is-active", active);
          b.setAttribute("aria-selected", String(active));
        });

        groups.forEach((group) => {
          const matches = filter === "all" || group.dataset.group === filter;
          group.classList.toggle("is-hidden", !matches);
        });
      });
    });
  }

  // Project Inspector Modal
  function initProjectModal() {
    const modal = document.getElementById("project-modal");
    const badgeEl = document.getElementById("modal-badge");
    const titleEl = document.getElementById("modal-title");
    const bodyEl = document.getElementById("modal-body");
    const repoLink = document.getElementById("modal-repo-link");
    const closeBtn = document.getElementById("modal-close");
    const dismissBtn = document.getElementById("modal-dismiss");

    if (!modal || !badgeEl || !titleEl || !bodyEl || !repoLink) return;

    let lastFocusedTrigger = null;

    function buildModalContent(project) {
      bodyEl.textContent = "";

      const summaryWrap = document.createElement("div");
      const summaryHeading = document.createElement("div");
      summaryHeading.className = "modal-section-title";
      summaryHeading.textContent = "Overview";
      const summaryText = document.createElement("p");
      summaryText.className = "modal-summary";
      summaryText.textContent = project.summary;
      summaryWrap.append(summaryHeading, summaryText);

      const featuresWrap = document.createElement("div");
      const featuresHeading = document.createElement("div");
      featuresHeading.className = "modal-section-title";
      featuresHeading.textContent = "Key Capabilities";
      const featuresList = document.createElement("ul");
      featuresList.className = "modal-list";
      project.highlights.forEach((item) => {
        const li = document.createElement("li");
        li.textContent = item;
        featuresList.appendChild(li);
      });
      featuresWrap.append(featuresHeading, featuresList);

      const treeWrap = document.createElement("div");
      const treeHeading = document.createElement("div");
      treeHeading.className = "modal-section-title";
      treeHeading.textContent = "Repository Structure";
      const treePre = document.createElement("pre");
      treePre.className = "modal-tree";
      treePre.textContent = project.tree;
      treeWrap.append(treeHeading, treePre);

      const techWrap = document.createElement("div");
      const techHeading = document.createElement("div");
      techHeading.className = "modal-section-title";
      techHeading.textContent = "Technologies";
      const techTags = document.createElement("div");
      techTags.className = "tech-tags";
      project.technologies.forEach((tech) => {
        const span = document.createElement("span");
        span.textContent = tech;
        techTags.appendChild(span);
      });
      techWrap.append(techHeading, techTags);

      bodyEl.append(summaryWrap, featuresWrap, treeWrap, techWrap);
    }

    function openModal(projectKey, trigger) {
      const project = PROJECT_DETAILS[projectKey];
      if (!project) return;
      lastFocusedTrigger = trigger || null;

      badgeEl.textContent = project.badge;
      titleEl.textContent = project.title;
      repoLink.href = project.repoUrl;
      buildModalContent(project);

      modal.hidden = false;
      document.body.style.overflow = "hidden";
      closeBtn.focus();
    }

    function closeModal() {
      modal.hidden = true;
      document.body.style.overflow = "";
      if (lastFocusedTrigger && typeof lastFocusedTrigger.focus === "function") {
        lastFocusedTrigger.focus();
      }
    }

    document.querySelectorAll(".js-open-project").forEach((btn) => {
      btn.addEventListener("click", () => openModal(btn.dataset.project, btn));
    });

    closeBtn.addEventListener("click", closeModal);
    dismissBtn.addEventListener("click", closeModal);

    modal.addEventListener("click", (event) => {
      if (event.target === modal) {
        closeModal();
      }
    });

    window.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && !modal.hidden) {
        closeModal();
      }
    });
  }

  // GitHub API & Repository Renderer
  function formatUpdatedDate(isoDate) {
    if (!isoDate) return "";
    const parsed = new Date(isoDate);
    if (Number.isNaN(parsed.getTime())) return "";
    return parsed.toLocaleDateString("en-US", {
      year: "numeric",
      month: "short"
    });
  }

  function renderRepositories(repos) {
    const grid = document.getElementById("gh-repos-grid");
    if (!grid) return;
    grid.textContent = "";

    repos.forEach((repo) => {
      const card = document.createElement("article");
      card.className = "gh-repo-card card";

      const head = document.createElement("div");
      head.className = "gh-repo-head";

      const titleLink = document.createElement("a");
      titleLink.className = "gh-repo-name";
      titleLink.href = repo.html_url;
      titleLink.target = "_blank";
      titleLink.rel = "noopener noreferrer";
      titleLink.textContent = repo.name;

      const stars = document.createElement("span");
      stars.className = "lang-tag";
      stars.textContent = `★ ${repo.stargazers_count ?? 0}`;

      head.append(titleLink, stars);

      const desc = document.createElement("p");
      desc.className = "gh-repo-desc";
      desc.textContent =
        repo.description ||
        (repo.name.toLowerCase() === GITHUB_USERNAME.toLowerCase()
          ? "GitHub profile README introducing Najam Rehman and featured projects."
          : "Public repository on GitHub.");

      const meta = document.createElement("div");
      meta.className = "gh-repo-meta";

      const langBadge = document.createElement("span");
      langBadge.className = "gh-lang-badge";
      const dot = document.createElement("span");
      dot.className = "gh-lang-dot";
      const langText = document.createElement("span");
      langText.textContent = repo.language || "Documentation";
      langBadge.append(dot, langText);

      const updated = document.createElement("span");
      const formatted = formatUpdatedDate(repo.updated_at);
      updated.textContent = formatted ? `Updated ${formatted}` : "Public Repo";

      meta.append(langBadge, updated);
      card.append(head, desc, meta);
      grid.appendChild(card);
    });
  }

  function updateGitHubStats(profile, repos) {
    const heroRepoCount = document.getElementById("hero-repo-count");
    const repoCountEl = document.getElementById("gh-repo-count");
    const starCountEl = document.getElementById("gh-star-count");
    const topLangEl = document.getElementById("gh-top-lang");

    const publicRepoTotal =
      profile && typeof profile.public_repos === "number"
        ? profile.public_repos
        : repos.length;

    const totalStars = repos.reduce(
      (sum, repo) => sum + (Number(repo.stargazers_count) || 0),
      0
    );

    const langCounts = {};
    repos.forEach((repo) => {
      if (repo.language) {
        langCounts[repo.language] = (langCounts[repo.language] || 0) + 1;
      }
    });
    const topLang =
      Object.entries(langCounts).sort((a, b) => b[1] - a[1])[0]?.[0] || "Python";

    if (heroRepoCount) heroRepoCount.textContent = String(publicRepoTotal);
    if (repoCountEl) repoCountEl.textContent = String(publicRepoTotal);
    if (starCountEl) starCountEl.textContent = String(totalStars);
    if (topLangEl) topLangEl.textContent = topLang;
  }

  async function initGitHubSection() {
    const statusEl = document.getElementById("gh-sync-status");

    // Render verified snapshot immediately so layout never flashes empty
    updateGitHubStats(null, FALLBACK_REPOS);
    renderRepositories(FALLBACK_REPOS);

    try {
      const [userRes, reposRes] = await Promise.all([
        fetch(`https://api.github.com/users/${GITHUB_USERNAME}`, {
          headers: { Accept: "application/vnd.github+json" }
        }),
        fetch(
          `https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=100`,
          { headers: { Accept: "application/vnd.github+json" } }
        )
      ]);

      if (!userRes.ok || !reposRes.ok) {
        throw new Error("GitHub API returned non-OK status");
      }

      const [profile, repos] = await Promise.all([userRes.json(), reposRes.json()]);
      if (!Array.isArray(repos) || repos.length === 0) {
        throw new Error("Unexpected repository payload");
      }

      updateGitHubStats(profile, repos);
      renderRepositories(repos);

      if (statusEl) {
        statusEl.textContent = `Live feed synced from GitHub API (${repos.length} public repositories).`;
      }
    } catch (_err) {
      if (statusEl) {
        statusEl.textContent =
          "Showing verified repository snapshot (live GitHub API rate-limited or offline).";
      }
    }
  }

  // Contact Actions (Copy Email + Email/WhatsApp Message Launcher)
  function initContactActions() {
    const copyBtn = document.getElementById("copy-email-btn");
    if (copyBtn) {
      copyBtn.addEventListener("click", async () => {
        const value = copyBtn.dataset.copy || CONTACT_EMAIL;
        try {
          if (navigator.clipboard && navigator.clipboard.writeText) {
            await navigator.clipboard.writeText(value);
          } else {
            const temp = document.createElement("textarea");
            temp.value = value;
            temp.setAttribute("readonly", "");
            temp.style.position = "absolute";
            temp.style.left = "-9999px";
            document.body.appendChild(temp);
            temp.select();
            document.execCommand("copy");
            document.body.removeChild(temp);
          }
          showToast(`Copied ${value} to clipboard`);
        } catch (_err) {
          showToast(`Email: ${value}`);
        }
      });
    }

    const form = document.getElementById("contact-form");
    const whatsappBtn = document.getElementById("send-whatsapp-btn");
    const nameInput = document.getElementById("sender-name");
    const subjectInput = document.getElementById("sender-subject");
    const messageInput = document.getElementById("sender-message");

    if (!form || !nameInput || !subjectInput || !messageInput) return;

    function getFields() {
      return {
        name: nameInput.value.trim(),
        subject: subjectInput.value.trim(),
        message: messageInput.value.trim()
      };
    }

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      if (!form.reportValidity()) return;
      const { name, subject, message } = getFields();
      const body = `Hi Najam,\n\n${message}\n\nBest regards,\n${name}`;
      const mailtoUrl = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      window.location.href = mailtoUrl;
      showToast("Opening your default email client...");
    });

    if (whatsappBtn) {
      whatsappBtn.addEventListener("click", () => {
        if (!form.reportValidity()) return;
        const { name, subject, message } = getFields();
        const text = `Hi Najam, I'm ${name}.\nSubject: ${subject}\n\n${message}`;
        const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
        window.open(waUrl, "_blank", "noopener,noreferrer");
        showToast("Opening WhatsApp chat...");
      });
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    initMobileNav();
    initActiveNav();
    initRevealAnimations();
    initProjectFilters();
    initProjectModal();
    initGitHubSection();
    initContactActions();
  });
})();
