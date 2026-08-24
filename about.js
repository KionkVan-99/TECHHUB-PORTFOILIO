/* =========================================================
   TECH HUB
   ABOUT PAGE JAVASCRIPT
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

function handleNavbar() {

  if (!navbar) return;

  if (window.scrollY > 40) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }

}

window.addEventListener("scroll", handleNavbar);

handleNavbar();


/* ================= MOBILE MENU ================= */

const menuBtn = document.getElementById("menuBtn");
const mobileMenu = document.getElementById("mobileMenu");

if (menuBtn && mobileMenu) {

  menuBtn.addEventListener("click", () => {

    const isOpen = mobileMenu.classList.toggle("open");

    menuBtn.classList.toggle("active", isOpen);

    document.body.style.overflow = isOpen
      ? "hidden"
      : "";

  });


  const mobileLinks = mobileMenu.querySelectorAll("a");

  mobileLinks.forEach((link) => {

    link.addEventListener("click", () => {

      mobileMenu.classList.remove("open");

      menuBtn.classList.remove("active");

      document.body.style.overflow = "";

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
  }
);


revealElements.forEach((element) => {

  revealObserver.observe(element);

});


/* ================= SMOOTH ANCHOR LINKS ================= */

document.querySelectorAll('a[href^="#"]').forEach((link) => {

  link.addEventListener("click", (event) => {

    const targetId = link.getAttribute("href");

    if (!targetId || targetId === "#") {
      return;
    }

    const target = document.querySelector(targetId);

    if (!target) {
      return;
    }

    event.preventDefault();

    const navbarHeight = navbar
      ? navbar.offsetHeight
      : 0;

    const targetPosition =
      target.getBoundingClientRect().top +
      window.scrollY -
      navbarHeight;

    window.scrollTo({
      top: targetPosition,
      behavior: "smooth",
    });

  });

});


/* ================= ACTIVE SECTION ================= */

const sections = document.querySelectorAll("section[id]");

function updateActiveSection() {

  const currentPosition =
    window.scrollY + 180;

  sections.forEach((section) => {

    const sectionTop = section.offsetTop;

    const sectionBottom =
      sectionTop + section.offsetHeight;

    if (
      currentPosition >= sectionTop &&
      currentPosition < sectionBottom
    ) {

      const id = section.getAttribute("id");

      document
        .querySelectorAll(".desktop-nav a")
        .forEach((link) => {

          link.classList.remove("active");

          const href = link.getAttribute("href");

          if (href === `#${id}`) {
            link.classList.add("active");
          }

        });

    }

  });

}

window.addEventListener("scroll", updateActiveSection);


/* ================= CUSTOM CURSOR ================= */

const cursor = document.querySelector(".cursor");
const cursorDot = document.querySelector(".cursor-dot");

const desktopDevice = window.matchMedia(
  "(min-width: 901px)"
).matches;


if (
  desktopDevice &&
  cursor &&
  cursorDot
) {

  document.addEventListener("mousemove", (event) => {

    cursor.style.left =
      `${event.clientX}px`;

    cursor.style.top =
      `${event.clientY}px`;

    cursorDot.style.left =
      `${event.clientX}px`;

    cursorDot.style.top =
      `${event.clientY}px`;

  });


  const interactiveElements =
    document.querySelectorAll(
      "a, button, input, textarea, .service-card, .stack-item, .value-card"
    );


  interactiveElements.forEach((element) => {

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

  });

}


/* ================= HERO MOUSE MOVEMENT ================= */

const hero = document.querySelector(".about-hero");

if (
  hero &&
  window.innerWidth > 900
) {

  hero.addEventListener(
    "mousemove",
    (event) => {

      const x =
        (event.clientX /
          window.innerWidth -
          0.5) * 10;

      const y =
        (event.clientY /
          window.innerHeight -
          0.5) * 10;


      const glowOne =
        document.querySelector(".glow-one");

      const glowTwo =
        document.querySelector(".glow-two");


      if (glowOne) {

        glowOne.style.transform =
          `translate(${x * 2}px, ${y * 2}px)`;

      }


      if (glowTwo) {

        glowTwo.style.transform =
          `translate(${-x}px, ${-y}px)`;

      }

    }
  );

}


/* ================= SERVICE CARD TILT ================= */

const serviceCards =
  document.querySelectorAll(".service-card");


if (window.innerWidth > 900) {

  serviceCards.forEach((card) => {

    card.addEventListener(
      "mousemove",
      (event) => {

        const rect =
          card.getBoundingClientRect();

        const x =
          event.clientX - rect.left;

        const y =
          event.clientY - rect.top;

        const rotateX =
          ((y - rect.height / 2) /
            rect.height) * -4;

        const rotateY =
          ((x - rect.width / 2) /
            rect.width) * 4;


        card.style.transform =
          `perspective(800px)
           rotateX(${rotateX}deg)
           rotateY(${rotateY}deg)`;

      }
    );


    card.addEventListener(
      "mouseleave",
      () => {

        card.style.transform =
          "perspective(800px) rotateX(0) rotateY(0)";

      }
    );

  });

}


/* ================= BACK TO TOP ================= */

const backToTop =
  document.querySelector(".footer-bottom a");

if (backToTop) {

  backToTop.addEventListener("click", (event) => {

    event.preventDefault();

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });

  });

}


/* ================= RESIZE ================= */

window.addEventListener("resize", () => {

  if (window.innerWidth > 900) {

    if (mobileMenu) {
      mobileMenu.classList.remove("open");
    }

    if (menuBtn) {
      menuBtn.classList.remove("active");
    }

    document.body.style.overflow = "";

  }

});


/* ================= CONSOLE ================= */

console.log(
  "%cTECH HUB",
  "color:#9b20ff;font-size:30px;font-weight:bold;"
);

console.log(
  "%cAbout page loaded successfully.",
  "color:#888;font-size:13px;"
);