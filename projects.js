/* =========================================================
   TECH HUB
   PROJECTS PAGE JAVASCRIPT
========================================================= */


/* =========================================================
   PAGE LOADER
========================================================= */

window.addEventListener("load", () => {

  const loader =
    document.querySelector(".page-loader");

  if (!loader) return;

  setTimeout(() => {

    loader.classList.add("loaded");

  }, 800);

});


/* =========================================================
   NAVBAR
========================================================= */

const navbar =
  document.querySelector(".navbar");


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

const menuBtn =
  document.getElementById("menuBtn");

const mobileMenu =
  document.getElementById("mobileMenu");


if (menuBtn && mobileMenu) {

  menuBtn.addEventListener("click", () => {

    mobileMenu.classList.toggle("open");

  });


  const mobileLinks =
    mobileMenu.querySelectorAll("a");


  mobileLinks.forEach((link) => {

    link.addEventListener("click", () => {

      mobileMenu.classList.remove("open");

    });

  });

}


/* =========================================================
   PROJECT FILTER
========================================================= */

const filterButtons =
  document.querySelectorAll(".filter-btn");

const projectCards =
  document.querySelectorAll(".project-card");


filterButtons.forEach((button) => {

  button.addEventListener("click", () => {

    filterButtons.forEach((btn) => {

      btn.classList.remove("active");

    });


    button.classList.add("active");


    const filter =
      button.getAttribute("data-filter");


    projectCards.forEach((card) => {

      const category =
        card.getAttribute("data-category");


      if (
        filter === "all" ||
        category === filter
      ) {

        card.classList.remove("hide");

      } else {

        card.classList.add("hide");

      }

    });

  });

});


/* =========================================================
   PROJECT DATA
========================================================= */

const projectData = {

  car: {

    category:
      "FULLSTACK / MARKETPLACE",

    title:
      "Car Marketplace",

    description:
      "A modern marketplace concept designed to make discovering, comparing and listing vehicles easier through a clean digital experience.",

    problem:
      "People searching for vehicles often have to move between different platforms and listings to compare available options.",

    approach:
      "The idea is to create one centralized platform where users can browse vehicles, filter results, inspect details and eventually list their own cars.",

    learning:
      "This project explores marketplace architecture, search experiences, filtering systems and the relationship between frontend and backend systems."

  },


  recipe: {

    category:
      "MOBILE APPLICATION",

    title:
      "Recipe Application",

    description:
      "A mobile application concept focused on helping users discover recipes and explore food ideas through a simple mobile experience.",

    problem:
      "Finding useful recipes can involve searching through multiple sources and dealing with inconsistent information.",

    approach:
      "Create a simple mobile experience centered around discovery, recipe details, search and API-driven content.",

    learning:
      "This project strengthened my understanding of mobile UI, API integration, application state and responsive mobile experiences."

  },


  ai: {

    category:
      "AI / AUTOMATION",

    title:
      "AI Assistant",

    description:
      "An AI-powered assistant concept designed to help users access information and automate repetitive digital tasks.",

    problem:
      "Many repetitive digital tasks consume time that could be saved through intelligent automation.",

    approach:
      "Connect an AI system with useful tools and APIs to create an assistant capable of understanding requests and responding intelligently.",

    learning:
      "This project explores AI integration, API architecture, prompt design and building useful experiences around artificial intelligence."

  },


  archive: {

    category:
      "WEB EXPERIENCE",

    title:
      "Abia Archive",

    description:
      "A digital historical archive created to preserve and present the history, culture and identity of Abia State through an interactive web experience.",

    problem:
      "Historical information can be difficult to discover online when it is scattered across different sources.",

    approach:
      "Build a visual and interactive platform that brings historical stories, places, people and cultural information together.",

    learning:
      "This project explores information architecture, storytelling, responsive design, interactive interfaces and presenting large amounts of content clearly."

  }

};


/* =========================================================
   PROJECT MODAL
========================================================= */

const modal =
  document.getElementById("projectModal");

const modalClose =
  document.getElementById("modalClose");

const modalOverlay =
  document.querySelector(".modal-overlay");


const modalCategory =
  document.getElementById("modalCategory");

const modalTitle =
  document.getElementById("modalTitle");

const modalDescription =
  document.getElementById("modalDescription");

const modalProblem =
  document.getElementById("modalProblem");

const modalApproach =
  document.getElementById("modalApproach");

const modalLearning =
  document.getElementById("modalLearning");


/* =========================================================
   OPEN MODAL
========================================================= */

const projectLinks =
  document.querySelectorAll(".project-link");


projectLinks.forEach((link) => {

  link.addEventListener("click", (event) => {

    event.preventDefault();


    const project =
      link.getAttribute("data-project");


    const data =
      projectData[project];


    if (!data || !modal) return;


    modalCategory.textContent =
      data.category;

    modalTitle.textContent =
      data.title;

    modalDescription.textContent =
      data.description;

    modalProblem.textContent =
      data.problem;

    modalApproach.textContent =
      data.approach;

    modalLearning.textContent =
      data.learning;


    modal.classList.add("open");

    document.body.classList.add(
      "modal-open"
    );

  });

});


/* =========================================================
   CLOSE MODAL
========================================================= */

function closeModal() {

  if (!modal) return;

  modal.classList.remove("open");

  document.body.classList.remove(
    "modal-open"
  );

}


if (modalClose) {

  modalClose.addEventListener(
    "click",
    closeModal
  );

}


if (modalOverlay) {

  modalOverlay.addEventListener(
    "click",
    closeModal
  );

}


/* =========================================================
   ESCAPE KEY
========================================================= */

document.addEventListener(
  "keydown",
  (event) => {

    if (
      event.key === "Escape" &&
      modal &&
      modal.classList.contains("open")
    ) {

      closeModal();

    }

  }
);


/* =========================================================
   SCROLL REVEAL
========================================================= */

const revealElements =
  document.querySelectorAll(".reveal");


if (
  "IntersectionObserver"
  in window
) {

  const revealObserver =
    new IntersectionObserver(
      (entries, observer) => {

        entries.forEach((entry) => {

          if (
            entry.isIntersecting
          ) {

            entry.target.classList.add(
              "visible"
            );

            observer.unobserve(
              entry.target
            );

          }

        });

      },
      {
        threshold: 0.12
      }
    );


  revealElements.forEach((element) => {

    revealObserver.observe(
      element
    );

  });

} else {

  revealElements.forEach((element) => {

    element.classList.add(
      "visible"
    );

  });

}


/* =========================================================
   PROJECT CARD TILT
========================================================= */

if (window.innerWidth > 900) {

  projectCards.forEach((card) => {

    card.addEventListener(
      "mousemove",
      (event) => {

        const rect =
          card.getBoundingClientRect();


        const x =
          event.clientX - rect.left;

        const y =
          event.clientY - rect.top;


        const centerX =
          rect.width / 2;

        const centerY =
          rect.height / 2;


        const rotateX =
          ((y - centerY) /
            centerY) * -2;


        const rotateY =
          ((x - centerX) /
            centerX) * 2;


        card.style.transform =
          `
          perspective(1000px)
          rotateX(${rotateX}deg)
          rotateY(${rotateY}deg)
          translateY(-6px)
          `;

      }
    );


    card.addEventListener(
      "mouseleave",
      () => {

        card.style.transform =
          "";

      }
    );

  });

}


/* =========================================================
   CUSTOM CURSOR
========================================================= */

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
      "a, button"
    );


  interactiveElements.forEach(
    (element) => {

      element.addEventListener(
        "mouseenter",
        () => {

          cursor.classList.add(
            "active"
          );

        }
      );


      element.addEventListener(
        "mouseleave",
        () => {

          cursor.classList.remove(
            "active"
          );

        }
      );

    }
  );

}


/* =========================================================
   CLOSE MOBILE MENU WITH ESC
========================================================= */

document.addEventListener(
  "keydown",
  (event) => {

    if (
      event.key === "Escape" &&
      mobileMenu
    ) {

      mobileMenu.classList.remove(
        "open"
      );

    }

  }
);


/* =========================================================
   CONSOLE
========================================================= */

console.log(
  "%cTECH HUB",
  "color:#9b20ff;font-size:30px;font-weight:bold;"
);

console.log(
  "%cProjects page loaded successfully.",
  "color:#999;font-size:13px;"
);