/* =========================================================
   TECH HUB — SKILLS PAGE JAVASCRIPT
========================================================= */

/* ================= PAGE LOADER ================= */

window.addEventListener("load", () => {
  const loader = document.querySelector(".page-loader");

  if (!loader) return;

  setTimeout(() => {
    loader.classList.add("loaded");
  }, 900);
});

/* ================= NAVBAR ================= */

const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {
  if (!navbar) return;

  if (window.scrollY > 50) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }
});

/* ================= MOBILE MENU ================= */

const menuBtn = document.getElementById("menuBtn");
const mobileMenu = document.getElementById("mobileMenu");

if (menuBtn && mobileMenu) {
  menuBtn.addEventListener("click", () => {
    mobileMenu.classList.toggle("open");

    document.body.classList.toggle(
      "modal-open",
      mobileMenu.classList.contains("open"),
    );
  });

  const mobileLinks = mobileMenu.querySelectorAll("a");

  mobileLinks.forEach((link) => {
    link.addEventListener("click", () => {
      mobileMenu.classList.remove("open");
      document.body.classList.remove("modal-open");
    });
  });
}

/* ================= SCROLL REVEAL ================= */

const revealElements = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");

        revealObserver.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.12,
  },
);

revealElements.forEach((element) => {
  revealObserver.observe(element);
});

/* ================= STAGGER CARDS ================= */

const capabilityCards = document.querySelectorAll(".capability-card");

capabilityCards.forEach((card, index) => {
  card.style.transitionDelay = `${index * 80}ms`;
});

/* ================= TECH STACK INTERACTION ================= */

const techItems = document.querySelectorAll(".tech-item");

techItems.forEach((item) => {
  item.addEventListener("mouseenter", () => {
    techItems.forEach((otherItem) => {
      if (otherItem !== item) {
        otherItem.style.opacity = "0.35";
      }
    });
  });

  item.addEventListener("mouseleave", () => {
    techItems.forEach((otherItem) => {
      otherItem.style.opacity = "1";
    });
  });
});

/* ================= PROCESS ANIMATION ================= */

const processSteps = document.querySelectorAll(".process-step");

processSteps.forEach((step, index) => {
  step.style.transitionDelay = `${index * 100}ms`;
});

/* ================= SOLUTION HOVER ================= */

const solutionItems = document.querySelectorAll(".solution-item");

solutionItems.forEach((item) => {
  item.addEventListener("mouseenter", () => {
    item.style.transform = "translateX(8px)";
  });

  item.addEventListener("mouseleave", () => {
    item.style.transform = "translateX(0)";
  });
});

/* ================= HERO MOUSE PARALLAX ================= */

const hero = document.querySelector(".skills-hero");
const orbit = document.querySelector(".tech-orbit");

if (hero && orbit && window.innerWidth > 900) {
  hero.addEventListener("mousemove", (event) => {
    const rect = hero.getBoundingClientRect();

    const x = (event.clientX - rect.left) / rect.width - 0.5;

    const y = (event.clientY - rect.top) / rect.height - 0.5;

    orbit.style.transform = `translate(${x * 25}px, ${y * 25}px)`;
  });

  hero.addEventListener("mouseleave", () => {
    orbit.style.transform = "translate(0, 0)";
  });
}

/* ================= MOUSE GLOW ================= */

const cards = document.querySelectorAll(".capability-card");

cards.forEach((card) => {
  card.addEventListener("mousemove", (event) => {
    const rect = card.getBoundingClientRect();

    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    card.style.background = `
      radial-gradient(
        250px circle at ${x}px ${y}px,
        rgba(155, 32, 255, 0.08),
        #0a0a0a 60%
      )
    `;
  });

  card.addEventListener("mouseleave", () => {
    card.style.background = "#0a0a0a";
  });
});

/* ================= CURSOR ================= */

const cursor = document.querySelector(".cursor");
const cursorDot = document.querySelector(".cursor-dot");

if (cursor && cursorDot && window.innerWidth > 900) {
  document.addEventListener("mousemove", (event) => {
    cursor.style.left = `${event.clientX}px`;
    cursor.style.top = `${event.clientY}px`;

    cursorDot.style.left = `${event.clientX}px`;
    cursorDot.style.top = `${event.clientY}px`;
  });

  const interactiveElements = document.querySelectorAll(
    "a, button, .tech-item, .capability-card, .solution-item",
  );

  interactiveElements.forEach((element) => {
    element.addEventListener("mouseenter", () => {
      cursor.classList.add("active");
    });

    element.addEventListener("mouseleave", () => {
      cursor.classList.remove("active");
    });
  });
}

/* ================= SMOOTH LINKS ================= */

document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener("click", (event) => {
    const targetId = link.getAttribute("href");

    if (!targetId || targetId === "#") {
      return;
    }

    const target = document.querySelector(targetId);

    if (!target) return;

    event.preventDefault();

    target.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  });
});

/* ================= KEYBOARD NAVIGATION ================= */

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    if (mobileMenu && mobileMenu.classList.contains("open")) {
      mobileMenu.classList.remove("open");

      document.body.classList.remove("modal-open");
    }
  }
});

/* ================= CONSOLE ================= */

console.log("%cTECH HUB", "color:#9b20ff;font-size:30px;font-weight:900;");

console.log("%cSkills page initialized.", "color:#888;font-size:13px;");

console.log(
  "%cLEARN → BUILD → TEST → IMPROVE",
  "color:#9b20ff;font-size:12px;font-weight:bold;",
);
