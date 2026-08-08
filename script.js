// =========================
// MOBILE MENU
// =========================

const menuButton = document.querySelector(".menu-button");
const navLinks = document.querySelector(".nav-links");

if (menuButton) {
    menuButton.addEventListener("click", () => {
        navLinks.classList.toggle("active");
    });
}


// =========================
// SCROLL REVEAL
// =========================

const sections = document.querySelectorAll(
    ".section, .service-card, .project-card, .experience, .achievement"
);

const revealOnScroll = () => {

    sections.forEach((element) => {

        const position = element.getBoundingClientRect().top;

        const screenPosition = window.innerHeight - 100;

        if (position < screenPosition) {
            element.classList.add("show");
        }

    });

};

window.addEventListener("scroll", revealOnScroll);

revealOnScroll();


// =========================
// CURSOR GLOW
// =========================

const cursorGlow = document.createElement("div");

cursorGlow.classList.add("cursor-glow");

document.body.appendChild(cursorGlow);

document.addEventListener("mousemove", (event) => {

    cursorGlow.style.left = event.clientX + "px";

    cursorGlow.style.top = event.clientY + "px";

});


// =========================
// CLOSE MOBILE MENU
// =========================

document.querySelectorAll(".nav-links a").forEach((link) => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("active");

    });

});