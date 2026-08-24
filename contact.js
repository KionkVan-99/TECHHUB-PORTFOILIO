/* =========================================================
   TECH HUB
   CONTACT PAGE JAVASCRIPT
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
   NAVBAR SCROLL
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

    document.body.classList.toggle(
      "menu-open",
      mobileMenu.classList.contains("open"),
    );
  });

  const mobileLinks = mobileMenu.querySelectorAll("a");

  mobileLinks.forEach((link) => {
    link.addEventListener("click", () => {
      mobileMenu.classList.remove("open");

      document.body.classList.remove("menu-open");
    });
  });
}

/* =========================================================
   REVEAL ANIMATIONS
========================================================= */

const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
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
} else {
  revealElements.forEach((element) => {
    element.classList.add("visible");
  });
}

/* =========================================================
   CONTACT FORM
========================================================= */

const contactForm = document.getElementById("contactForm");

const formMessage = document.getElementById("formMessage");

if (contactForm) {
  contactForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const submitButton = contactForm.querySelector(".submit-btn");

    const originalText = submitButton.innerHTML;

    const name = document.getElementById("name").value.trim();

    if (!name) {
      formMessage.textContent = "Please enter your name.";

      return;
    }

    submitButton.disabled = true;

    submitButton.innerHTML = "<span>Sending...</span><strong>...</strong>";

    formMessage.textContent = "";

    try {
      const formData = new FormData(contactForm);

      const response = await fetch(contactForm.action, {
        method: "POST",

        body: formData,

        headers: {
          Accept: "application/json",
        },
      });

      if (response.ok) {
        formMessage.textContent = `Thanks ${name}! Your message has been sent successfully.`;

        formMessage.style.color = "rgba(255,255,255,0.75)";

        contactForm.reset();
      } else {
        throw new Error("Form submission failed.");
      }
    } catch (error) {
      formMessage.textContent = "Something went wrong. Please try again.";

      formMessage.style.color = "rgba(255,255,255,0.55)";
    }

    submitButton.disabled = false;

    submitButton.innerHTML = originalText;
  });
}

/* =========================================================
   CUSTOM CURSOR
========================================================= */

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
    "a, button, input, textarea, select",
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

/* =========================================================
   SMOOTH ANCHOR LINKS
========================================================= */

document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener("click", (event) => {
    const targetId = link.getAttribute("href");

    if (targetId === "#" || !targetId) {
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

/* =========================================================
   ESCAPE CLOSE MOBILE MENU
========================================================= */

document.addEventListener("keydown", (event) => {
  if (
    event.key === "Escape" &&
    mobileMenu &&
    mobileMenu.classList.contains("open")
  ) {
    mobileMenu.classList.remove("open");

    document.body.classList.remove("menu-open");
  }
});

/* =========================================================
   CONSOLE
========================================================= */

console.log("%cTECH HUB", "font-size:28px;font-weight:bold;");

console.log(
  "%cBuilding digital experiences that solve real problems.",
  "font-size:13px;",
);
