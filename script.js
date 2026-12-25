// ==============================
// EXPLORE COLLECTION
// ==============================

const exploreButton = document.querySelector(".explore-btn");
const collectionSection = document.querySelector("#collection");

exploreButton.addEventListener("click", function () {
    collectionSection.scrollIntoView({
        behavior: "smooth"
    });
});


// ==============================
// CONTACT BUTTONS
// ==============================

const quoteButton = document.querySelector(".quote-btn");
const contactButton = document.querySelector(".contact-btn");
const contactSection = document.querySelector("#contact");

quoteButton.addEventListener("click", function () {
    contactSection.scrollIntoView({
        behavior: "smooth"
    });
});

contactButton.addEventListener("click", function () {
    contactSection.scrollIntoView({
        behavior: "smooth"
    });
});


// ==============================
// CONTACT FORM
// ==============================

const contactForm = document.querySelector("#contactForm");
const formMessage = document.querySelector("#formMessage");

contactForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const name = document.querySelector("#name").value.trim();
    const phone = document.querySelector("#phone").value.trim();
    const product = document.querySelector("#product").value;
    const message = document.querySelector("#message").value.trim();


    // FORM VALIDATION

    if (name === "" || phone === "" || product === "") {

        formMessage.textContent =
            "Please fill in all required fields.";

        formMessage.style.color = "red";

        return;
    }


    // WHATSAPP MESSAGE

    const whatsappMessage =
`Hello Shree Char Bhuja Marble House!

Name: ${name}
Phone: ${phone}
Interested In: ${product}
Requirement: ${message}`;


    // WHATSAPP URL

    const whatsappURL =
        `https://wa.me/919351351916?text=${encodeURIComponent(whatsappMessage)}`;


    // OPEN WHATSAPP

    window.open(whatsappURL, "_blank");

});


// ==============================
// MOBILE HAMBURGER MENU
// ==============================

const menuButton = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");

menuButton.addEventListener("click", function () {
    navLinks.classList.toggle("active");
});


// CLOSE MOBILE MENU AFTER LINK CLICK

const menuLinks =
    document.querySelectorAll(".nav-links a");

menuLinks.forEach(function (link) {

    link.addEventListener("click", function () {
        navLinks.classList.remove("active");
    });

});