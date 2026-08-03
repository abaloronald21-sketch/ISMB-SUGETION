// ===============================
// MENU MOBILE
// ===============================

const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");

menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("active");

    if (navLinks.classList.contains("active")) {
        menuBtn.innerHTML = '<i class="fa-solid fa-xmark"></i>';
    } else {
        menuBtn.innerHTML = '<i class="fa-solid fa-bars"></i>';
    }
});

// ===============================
// NAVBAR AU SCROLL
// ===============================

const header = document.querySelector("header");

window.addEventListener("scroll", () => {

    if (window.scrollY > 80) {
        header.classList.add("scrolled");
    } else {
        header.classList.remove("scrolled");
    }

});

// ===============================
// COMPTEURS
// ===============================

const counters = document.querySelectorAll(".counter");

counters.forEach(counter => {

    counter.innerText = "0";

    const updateCounter = () => {

        const target = +counter.getAttribute("data-target");

        const current = +counter.innerText;

        const increment = target / 100;

        if (current < target) {

            counter.innerText = `${Math.ceil(current + increment)}`;

            setTimeout(updateCounter, 20);

        } else {

            counter.innerText = target;

        }

    };

    updateCounter();

});

// ===============================
// APPARITION AU SCROLL
// ===============================

const observer = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("show");

        }

    });

});

const hiddenElements = document.querySelectorAll(
    ".card, .stat-box, .call, .section-title"
);

hiddenElements.forEach(el => {

    el.classList.add("hidden");

    observer.observe(el);

});

// ===============================
// PARALLAX HERO
// ===============================

const hero = document.querySelector(".hero");

window.addEventListener("scroll", () => {

    let value = window.scrollY;

    hero.style.backgroundPositionY = value * 0.4 + "px";

});

// ===============================
// BOUTONS
// ===============================

const buttons = document.querySelectorAll(".btn");

buttons.forEach(btn => {

    btn.addEventListener("mouseenter", () => {

        btn.style.transform = "translateY(-8px)";

    });

    btn.addEventListener("mouseleave", () => {

        btn.style.transform = "translateY(0px)";

    });

});

// ===============================
// ANIMATION LOGO
// ===============================

const logo = document.querySelector(".logo img");

logo.addEventListener("mouseenter", () => {

    logo.style.transform = "rotate(360deg) scale(1.08)";
    logo.style.transition = "0.8s";

});

logo.addEventListener("mouseleave", () => {

    logo.style.transform = "rotate(0deg)";

});

// ===============================
// SCROLL FLUIDE
// ===============================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function (e) {

        e.preventDefault();

        document.querySelector(this.getAttribute("href"))
            .scrollIntoView({

                behavior: "smooth"

            });

    });

});