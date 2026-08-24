/* =========================================================
   TECH HUB
   SERVICES PAGE JAVASCRIPT
========================================================= */

/* =========================================================
   PAGE LOADER
========================================================= */

window.addEventListener("load", () => {
  const loader = document.querySelector(".page-loader");

  if (!loader) return;

  setTimeout(() => {
    loader.classList.add("loaded");
  }, 900);
});

/* =========================================================
   NAVBAR
========================================================= */

const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {
  if (!navbar) return;

  if (window.scrollY > 50) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }
});

/* =========================================================
   MOBILE MENU
========================================================= */

const menuBtn = document.getElementById("menuBtn");
const mobileMenu = document.getElementById("mobileMenu");

if (menuBtn && mobileMenu) {
  menuBtn.addEventListener("click", () => {
    mobileMenu.classList.toggle("open");

    menuBtn.classList.toggle("active");
  });

  const mobileLinks = mobileMenu.querySelectorAll("a");

  mobileLinks.forEach((link) => {
    link.addEventListener("click", () => {
      mobileMenu.classList.remove("open");
      menuBtn.classList.remove("active");
    });
  });
}

/* =========================================================
   SCROLL REVEAL
========================================================= */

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

/* =========================================================
   SMOOTH SCROLL
========================================================= */

document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener("click", (event) => {
    const targetId = link.getAttribute("href");

    if (!targetId || targetId === "#") return;

    const target = document.querySelector(targetId);

    if (!target) return;

    event.preventDefault();

    target.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  });
});

/* =========================================================
   SERVICE CARD INTERACTION
========================================================= */

const serviceCards = document.querySelectorAll(".service-card");

serviceCards.forEach((card) => {
  card.addEventListener("mouseenter", () => {
    serviceCards.forEach((otherCard) => {
      if (otherCard !== card) {
        otherCard.style.opacity = "0.55";
      }
    });
  });

  card.addEventListener("mouseleave", () => {
    serviceCards.forEach((otherCard) => {
      otherCard.style.opacity = "1";
    });
  });
});

/* =========================================================
   MOUSE PARALLAX
========================================================= */

const heroBackground = document.querySelector(".hero-background");

if (heroBackground && window.innerWidth > 900) {
  window.addEventListener("mousemove", (event) => {
    const x = (event.clientX / window.innerWidth - 0.5) * 12;

    const y = (event.clientY / window.innerHeight - 0.5) * 12;

    heroBackground.style.transform = `translate(${x}px, ${y}px)`;
  });
}

/* =========================================================
   KEYBOARD ACCESSIBILITY
========================================================= */

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    if (mobileMenu) {
      mobileMenu.classList.remove("open");
    }

    if (menuBtn) {
      menuBtn.classList.remove("active");
    }
  }
});

/* =========================================================
   CONSOLE
========================================================= */

console.log("%cTECH HUB", "font-size:28px;font-weight:bold;");

console.log("%cServices page loaded successfully.", "font-size:13px;");
