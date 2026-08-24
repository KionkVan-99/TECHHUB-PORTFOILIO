/* =========================================================
   TECH HUB PORTFOLIO
   JAVASCRIPT
========================================================= */


/* ================= PAGE LOADER ================= */

window.addEventListener("load", () => {
  const loader = document.querySelector(".page-loader");

  if (!loader) return;

  setTimeout(() => {
    loader.classList.add("loaded");
  }, 1200);
});


/* ================= TYPING EFFECT ================= */

const typingElement = document.getElementById("typingText");

const typingWords = [
  "WEB EXPERIENCES.",
  "MOBILE APPLICATIONS.",
  "FULLSTACK SYSTEMS.",
  "AI AUTOMATIONS.",
  "DIGITAL PRODUCTS.",
];

let wordIndex = 0;
let characterIndex = 0;
let deleting = false;

function typeEffect() {
  if (!typingElement) return;

  const currentWord = typingWords[wordIndex];

  if (!deleting) {
    typingElement.textContent = currentWord.substring(
      0,
      characterIndex + 1
    );

    characterIndex++;

    if (characterIndex === currentWord.length) {
      deleting = true;

      setTimeout(typeEffect, 1600);

      return;
    }

    setTimeout(typeEffect, 75);
  } else {
    typingElement.textContent = currentWord.substring(
      0,
      characterIndex - 1
    );

    characterIndex--;

    if (characterIndex === 0) {
      deleting = false;

      wordIndex++;

      if (wordIndex >= typingWords.length) {
        wordIndex = 0;
      }

      setTimeout(typeEffect, 300);

      return;
    }

    setTimeout(typeEffect, 40);
  }
}

typeEffect();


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

    const isOpen = mobileMenu.classList.contains("open");

    menuBtn.setAttribute("aria-expanded", isOpen);
  });

  const mobileLinks = mobileMenu.querySelectorAll("a");

  mobileLinks.forEach((link) => {
    link.addEventListener("click", () => {
      mobileMenu.classList.remove("open");

      menuBtn.setAttribute("aria-expanded", "false");
    });
  });
}


/* ================= ACTIVE NAV ================= */

const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll(".nav-link");

function updateActiveNav() {
  let current = "";

  sections.forEach((section) => {
    const sectionTop = section.offsetTop - 150;
    const sectionHeight = section.offsetHeight;

    if (
      window.scrollY >= sectionTop &&
      window.scrollY < sectionTop + sectionHeight
    ) {
      current = section.getAttribute("id");
    }
  });

  navLinks.forEach((link) => {
    link.classList.remove("active");

    if (link.getAttribute("href") === `#${current}`) {
      link.classList.add("active");
    }
  });
}

window.addEventListener("scroll", updateActiveNav);

updateActiveNav();


/* ================= SCROLL REVEAL ================= */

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
    }
  );

  revealElements.forEach((element) => {
    revealObserver.observe(element);
  });
} else {
  revealElements.forEach((element) => {
    element.classList.add("visible");
  });
}


/* ================= COUNTERS ================= */

const counters = document.querySelectorAll(".counter");

let counterStarted = false;

function animateCounters() {
  if (counterStarted || counters.length === 0) return;

  const aboutSection = document.querySelector(".about-section");

  if (!aboutSection) return;

  const sectionPosition = aboutSection.getBoundingClientRect().top;

  if (sectionPosition < window.innerHeight * 0.8) {
    counterStarted = true;

    counters.forEach((counter) => {
      const target = Number(
        counter.getAttribute("data-target")
      );

      if (isNaN(target)) return;

      let current = 0;

      const increment = Math.max(
        1,
        Math.ceil(target / 50)
      );

      const updateCounter = () => {
        current += increment;

        if (current >= target) {
          counter.textContent = target + "+";
          return;
        }

        counter.textContent = current;

        requestAnimationFrame(updateCounter);
      };

      updateCounter();
    });
  }
}

window.addEventListener("scroll", animateCounters);

animateCounters();


/* ================= SKILL ANIMATION ================= */

const skillsList = document.querySelector(".skills-list");

if (skillsList && "IntersectionObserver" in window) {
  const skillsObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          skillsList.classList.add("visible");

          skillsObserver.unobserve(skillsList);
        }
      });
    },
    {
      threshold: 0.3,
    }
  );

  skillsObserver.observe(skillsList);
}


/* ================= PROJECT FILTER ================= */

const filterButtons = document.querySelectorAll(".filter-btn");
const projectItems = document.querySelectorAll(".project-item");

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {

    filterButtons.forEach((btn) => {
      btn.classList.remove("active");
    });

    button.classList.add("active");

    const filter = button.getAttribute("data-filter");

    projectItems.forEach((project) => {
      const category = project.getAttribute("data-category");

      if (
        filter === "all" ||
        category === filter
      ) {
        project.classList.remove("hide");
      } else {
        project.classList.add("hide");
      }
    });
  });
});


/* ================= PROJECT MODAL ================= */

const modal = document.getElementById("projectModal");

const modalClose = document.getElementById("modalClose");

const modalOverlay = document.querySelector(".modal-overlay");

const modalTitle = document.getElementById("modalTitle");

const modalCategory = document.getElementById("modalCategory");

const modalDescription =
  document.getElementById("modalDescription");

const modalProblem =
  document.getElementById("modalProblem");

const modalApproach =
  document.getElementById("modalApproach");

const modalLearning =
  document.getElementById("modalLearning");


/* ================= PROJECT DATA ================= */

const projectData = {

  car: {
    category: "FULLSTACK / MARKETPLACE",

    title: "Car Marketplace",

    description:
      "A marketplace concept designed to make discovering, comparing and listing vehicles easier through a modern digital experience.",

    problem:
      "People searching for vehicles often have to move between different platforms and listings to compare available options.",

    approach:
      "Design a centralized platform where users can browse vehicles, filter results, view details and eventually list their own cars.",

    learning:
      "This project explores marketplace architecture, search experiences, filtering systems and the relationship between frontend and backend systems.",
  },

  recipe: {
    category: "MOBILE APPLICATION",

    title: "Recipe Application",

    description:
      "A mobile application concept for discovering, exploring and organizing recipes.",

    problem:
      "Finding useful recipes can involve searching through multiple sources and dealing with inconsistent information.",

    approach:
      "Create a simple mobile experience centered around discovery, recipe details, search and API-driven content.",

    learning:
      "This project strengthened my understanding of mobile UI, API integration, application state and responsive mobile experiences.",
  },

  ai: {
    category: "AI / AUTOMATION",

    title: "AI Assistant",

    description:
      "An AI-powered assistant concept designed to help users access information and automate repetitive tasks.",

    problem:
      "Many repetitive digital tasks consume time that could be saved through intelligent automation.",

    approach:
      "Connect an AI system with useful tools and APIs to create an assistant capable of understanding requests and responding intelligently.",

    learning:
      "This project explores AI integration, API architecture, prompt design and building useful experiences around artificial intelligence.",
  },
};


/* ================= OPEN PROJECT MODAL ================= */

const caseButtons = document.querySelectorAll(".view-case");

caseButtons.forEach((button) => {

  button.addEventListener("click", () => {

    const project =
      button.getAttribute("data-project");

    const data = projectData[project];

    if (!data || !modal) return;

    if (modalCategory) {
      modalCategory.textContent = data.category;
    }

    if (modalTitle) {
      modalTitle.textContent = data.title;
    }

    if (modalDescription) {
      modalDescription.textContent = data.description;
    }

    if (modalProblem) {
      modalProblem.textContent = data.problem;
    }

    if (modalApproach) {
      modalApproach.textContent = data.approach;
    }

    if (modalLearning) {
      modalLearning.textContent = data.learning;
    }

    modal.classList.add("open");

    document.body.classList.add("modal-open");
  });

});


/* ================= CLOSE MODAL ================= */

function closeModal() {

  if (!modal) return;

  modal.classList.remove("open");

  document.body.classList.remove("modal-open");
}


if (modalClose) {
  modalClose.addEventListener("click", closeModal);
}


if (modalOverlay) {
  modalOverlay.addEventListener("click", closeModal);
}


document.addEventListener("keydown", (event) => {

  if (
    event.key === "Escape" &&
    modal &&
    modal.classList.contains("open")
  ) {
    closeModal();
  }

});


/* ================= CONTACT FORM / FORMSPREE ================= */

const contactForm =
  document.getElementById("contactForm");

const formMessage =
  document.getElementById("formMessage");


if (contactForm) {

  contactForm.addEventListener(
    "submit",
    async (event) => {

      event.preventDefault();

      const submitButton =
        contactForm.querySelector(
          'button[type="submit"], input[type="submit"]'
        );

      const originalButtonText =
        submitButton
          ? submitButton.textContent
          : "";

      const nameInput =
        document.getElementById("name");

      const name =
        nameInput
          ? nameInput.value.trim()
          : "there";


      /* SHOW SENDING STATE */

      if (formMessage) {
        formMessage.textContent =
          "Sending your message...";
        formMessage.classList.remove(
          "success",
          "error"
        );
      }

      if (submitButton) {
        submitButton.disabled = true;
        submitButton.textContent = "Sending...";
      }


      try {

        const response = await fetch(
          "https://formspree.io/f/myegaojq",
          {
            method: "POST",

            body: new FormData(contactForm),

            headers: {
              Accept: "application/json",
            },
          }
        );


        if (response.ok) {

          /* SUCCESS */

          if (formMessage) {
            formMessage.textContent =
              `Thanks ${name}! Your message has been sent successfully. I'll get back to you soon.`;

            formMessage.classList.add("success");
            formMessage.classList.remove("error");
          }

          contactForm.reset();

        } else {

          /* FORMSPREE ERROR */

          const data = await response.json();

          if (formMessage) {

            if (
              data &&
              data.errors &&
              data.errors.length
            ) {

              formMessage.textContent =
                data.errors
                  .map((error) => error.message)
                  .join(", ");

            } else {

              formMessage.textContent =
                "Something went wrong while sending your message. Please try again.";

            }

            formMessage.classList.add("error");
            formMessage.classList.remove("success");
          }
        }

      } catch (error) {

        console.error(
          "Form submission error:",
          error
        );

        if (formMessage) {

          formMessage.textContent =
            "Unable to send your message right now. Please check your internet connection and try again.";

          formMessage.classList.add("error");
          formMessage.classList.remove("success");
        }

      } finally {

        /* RESTORE BUTTON */

        if (submitButton) {

          submitButton.disabled = false;

          submitButton.textContent =
            originalButtonText || "Send Message";
        }

      }

    }
  );

}


/* ================= CUSTOM CURSOR ================= */

const cursor =
  document.querySelector(".cursor");

const cursorDot =
  document.querySelector(".cursor-dot");


if (
  cursor &&
  cursorDot &&
  window.innerWidth > 900
) {

  document.addEventListener(
    "mousemove",
    (event) => {

      cursor.style.left =
        `${event.clientX}px`;

      cursor.style.top =
        `${event.clientY}px`;

      cursorDot.style.left =
        `${event.clientX}px`;

      cursorDot.style.top =
        `${event.clientY}px`;

    }
  );


  const interactiveElements =
    document.querySelectorAll(
      "a, button, input, textarea, select"
    );


  interactiveElements.forEach(
    (element) => {

      element.addEventListener(
        "mouseenter",
        () => {
          cursor.classList.add("active");
        }
      );

      element.addEventListener(
        "mouseleave",
        () => {
          cursor.classList.remove("active");
        }
      );

    }
  );

}


/* ================= PARALLAX HERO ================= */

const heroVisual =
  document.querySelector(".hero-visual");


if (heroVisual) {

  window.addEventListener(
    "mousemove",
    (event) => {

      if (window.innerWidth <= 900) {
        return;
      }

      const x =
        (event.clientX / window.innerWidth - 0.5) * 10;

      const y =
        (event.clientY / window.innerHeight - 0.5) * 10;

      heroVisual.style.transform =
        `translate(${x}px, ${y}px)`;

    }
  );

}


/* ================= SMOOTH ANCHOR LINKS ================= */

document
  .querySelectorAll('a[href^="#"]')
  .forEach((link) => {

    link.addEventListener(
      "click",
      (event) => {

        const targetId =
          link.getAttribute("href");

        if (
          targetId === "#" ||
          !targetId
        ) {
          return;
        }

        const target =
          document.querySelector(targetId);

        if (!target) {
          return;
        }

        event.preventDefault();

        target.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });

      }
    );

  });


/* ================= CONSOLE ================= */

console.log(
  "%cTECH HUB",
  "color:#9b20ff;font-size:30px;font-weight:bold;"
);

console.log(
  "%cBuilding digital experiences.",
  "color:#aaa;font-size:14px;"
);  