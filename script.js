// Profile and project repository links extracted from resume.
const PROFILE_LINKS = {
  github: "https://github.com/BhavyaVerse",
  linkedin: "https://www.linkedin.com/in/bhavyansh-sharma-548204327",
  projects: {
    documind: "https://github.com/BhavyaVerse/documind",
    tapo: "https://github.com/IITJ-CLARITY-Lab/tapo",
    sta: "https://github.com/BhavyaVerse/DSA_Project_Static_Timing_Analysis",
  },
};

const DIAGRAM_DETAILS = {
  documind: [
    "<strong>Stage 01 — Hybrid Retrieval:</strong> Fuses BM25 lexical search with ChromaDB vector search using Reciprocal Rank Fusion (RRF) over SEC 10-K filing chunks sized to respect downstream cross-encoder token constraints.",
    "<strong>Stage 02 — Reranking:</strong> Cross-encoder reranks top-20 retrieved candidates down to top-5 (RAGAS context precision &ge; 0.70 on a 50-sample golden dataset), with chunk sizes tuned to avoid the 512-token truncation cliff.",
    "<strong>Stage 03 — Generation:</strong> Served through FastAPI and containerized with Docker, with 100% of queries instrumented via Langfuse distributed tracing for latency, token usage, and cost.",
    "<strong>Stage 04 — Validation &amp; CI:</strong> Automated GitHub Actions CI gate fails the workflow if RAGAS faithfulness drops below 0.80 or answer relevancy drops below 0.75 across 20 test cases.",
  ],
  tapo: [
    "<strong>Standby:</strong> Dedicated capture thread drains RTSP frames via <code>grab()</code>/<code>retrieve()</code> with FFmpeg <code>nobuffer</code> and <code>low_delay</code> flags, exposing lock-protected shared state to FastAPI and MJPEG clients.",
    "<strong>Sweeping:</strong> Cancellable background worker (<code>threading.Event</code>) drives asynchronous ONVIF PTZ pan/tilt search while checking for target reacquisition to interrupt the sweep immediately on match.",
    "<strong>Tracking:</strong> Dual-stage CNN-to-KCF tracker locks onto the target while a producer-consumer background worker runs sampled YOLOv8 and DeepFace behavioral/emotion analysis—skipping erratic frames via a motion heuristic.",
  ],
};

function applyProfileLinks() {
  document.querySelectorAll("[data-profile-link]").forEach((anchor) => {
    const key = anchor.getAttribute("data-profile-link");
    if (PROFILE_LINKS[key]) {
      anchor.href = PROFILE_LINKS[key];
    }
  });

  document.querySelectorAll("[data-project-link]").forEach((anchor) => {
    const key = anchor.getAttribute("data-project-link");
    if (PROFILE_LINKS.projects[key]) {
      anchor.href = PROFILE_LINKS.projects[key];
    }
  });
}

function initThemeToggle() {
  const root = document.documentElement;
  const toggleBtn = document.getElementById("theme-toggle");
  const savedTheme = localStorage.getItem("portfolio-theme");

  if (savedTheme === "light" || savedTheme === "dark") {
    root.setAttribute("data-theme", savedTheme);
  }

  toggleBtn?.addEventListener("click", () => {
    const current = root.getAttribute("data-theme") === "light" ? "light" : "dark";
    const next = current === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    localStorage.setItem("portfolio-theme", next);
  });
}

function initMobileMenu() {
  const menuBtn = document.getElementById("menu-toggle");
  const mobileNav = document.getElementById("mobile-nav");
  if (!menuBtn || !mobileNav) return;

  menuBtn.addEventListener("click", () => {
    const expanded = menuBtn.getAttribute("aria-expanded") === "true";
    menuBtn.setAttribute("aria-expanded", String(!expanded));
    mobileNav.hidden = expanded;
  });

  mobileNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      menuBtn.setAttribute("aria-expanded", "false");
      mobileNav.hidden = true;
    });
  });
}

function initDiagrams() {
  document.querySelectorAll(".interactive-diagram").forEach((diagram) => {
    const id = diagram.getAttribute("data-diagram");
    const details = DIAGRAM_DETAILS[id];
    const inspector = diagram.querySelector(".stage-inspector");
    const buttons = diagram.querySelectorAll(".stage-btn");
    if (!details || !inspector) return;

    buttons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const index = Number(btn.getAttribute("data-stage"));
        buttons.forEach((other) => {
          const active = other === btn;
          other.classList.toggle("is-active", active);
          other.setAttribute("aria-selected", String(active));
        });
        inspector.innerHTML = details[index];
      });
    });
  });
}

function initSkillFilter() {
  const pills = document.querySelectorAll(".filter-pill");
  const cards = document.querySelectorAll(".skill-card");

  pills.forEach((pill) => {
    pill.addEventListener("click", () => {
      const filter = pill.getAttribute("data-filter");
      pills.forEach((p) => p.classList.toggle("is-active", p === pill));

      cards.forEach((card) => {
        const category = card.getAttribute("data-category");
        const match = filter === "all" || category === filter;
        card.classList.toggle("is-dimmed", !match);
        card.classList.toggle("is-highlighted", filter !== "all" && match);
      });
    });
  });
}

function initCopyEmail() {
  const toast = document.getElementById("toast");
  let toastTimer = null;

  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.hidden = true;
    }, 2400);
  }

  document.querySelectorAll("[data-email]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const email = btn.getAttribute("data-email");
      if (!email) return;
      try {
        await navigator.clipboard.writeText(email);
        showToast(`Copied ${email} to clipboard`);
      } catch {
        window.location.href = `mailto:${email}`;
      }
    });
  });
}

function initActiveNavOnScroll() {
  const sections = document.querySelectorAll("main section[id]");
  const navLinks = document.querySelectorAll(".nav-link");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = entry.target.getAttribute("id");
        navLinks.forEach((link) => {
          link.classList.toggle("is-active", link.getAttribute("href") === `#${id}`);
        });
      });
    },
    { rootMargin: "-35% 0px -55% 0px" }
  );

  sections.forEach((section) => observer.observe(section));
}

document.addEventListener("DOMContentLoaded", () => {
  applyProfileLinks();
  initThemeToggle();
  initMobileMenu();
  initDiagrams();
  initSkillFilter();
  initCopyEmail();
  initActiveNavOnScroll();

  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
});
