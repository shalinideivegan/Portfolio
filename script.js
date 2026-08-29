/* =========================
   MOBILE NAVIGATION
========================= */

const menuIcon = document.querySelector(".menu-icon");

const navLinks = document.querySelector(".nav-links");

const navItems = document.querySelectorAll(".nav-link");


menuIcon.addEventListener("click", () => {

    navLinks.classList.toggle("active");

});


navItems.forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("active");

    });

});


/* =========================
   TYPING ANIMATION
========================= */

const typingElement = document.getElementById("typing");

const words = [

    "Aspiring Software Developer",

    "AI Enthusiast",

    "Web Developer",

    "Problem Solver"

];

let wordIndex = 0;

let charIndex = 0;

let deleting = false;


function typeEffect() {

    const currentWord = words[wordIndex];


    if (!deleting) {

        typingElement.textContent =
            currentWord.substring(0, charIndex + 1);

        charIndex++;


        if (charIndex === currentWord.length) {

            deleting = true;

            setTimeout(typeEffect, 1500);

            return;

        }

    } else {

        typingElement.textContent =
            currentWord.substring(0, charIndex - 1);

        charIndex--;


        if (charIndex === 0) {

            deleting = false;

            wordIndex++;

            if (wordIndex === words.length) {

                wordIndex = 0;

            }

        }

    }


    setTimeout(typeEffect, deleting ? 50 : 100);

}

typeEffect();


/* =========================
   SCROLL REVEAL
========================= */

const revealElements =
    document.querySelectorAll(".reveal");


const revealObserver =
    new IntersectionObserver(

        (entries) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("visible");

                    revealObserver.unobserve(entry.target);

                }

            });

        },

        {
            threshold: 0.15
        }

    );


revealElements.forEach(element => {

    revealObserver.observe(element);

});


/* =========================
   ACTIVE NAVIGATION
========================= */

const sections =
    document.querySelectorAll("section");


window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop =
            section.offsetTop - 150;

        if (window.scrollY >= sectionTop) {

            current = section.getAttribute("id");

        }

    });


    navItems.forEach(link => {

        link.classList.remove("active");

        if (
            link.getAttribute("href") === "#" + current
        ) {

            link.classList.add("active");

        }

    });

});


/* =========================
   CONTACT FORM VALIDATION
========================= */

const form =
    document.getElementById("contactForm");


form.addEventListener("submit", function(event) {

    event.preventDefault();


    const name =
        document.getElementById("name");

    const email =
        document.getElementById("email");

    const message =
        document.getElementById("message");


    const success =
        document.getElementById("successMessage");


    const errors =
        document.querySelectorAll(".error");


    errors.forEach(error => {

        error.textContent = "";

    });


    success.textContent = "";


    let valid = true;


    /* NAME */

    if (name.value.trim() === "") {

        name.nextElementSibling.textContent =
            "Please enter your name.";

        valid = false;

    }


    /* EMAIL */

    const emailPattern =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;


    if (email.value.trim() === "") {

        email.nextElementSibling.textContent =
            "Please enter your email.";

        valid = false;

    }

    else if (!emailPattern.test(email.value)) {

        email.nextElementSibling.textContent =
            "Please enter a valid email address.";

        valid = false;

    }


    /* MESSAGE */

    if (message.value.trim() === "") {

        message.nextElementSibling.textContent =
            "Please enter a message.";

        valid = false;

    }

    else if (message.value.trim().length < 10) {

        message.nextElementSibling.textContent =
            "Message should contain at least 10 characters.";

        valid = false;

    }


    /* SUCCESS */

    if (valid) {

        success.textContent =
            "✓ Message validated successfully!";

        form.reset();

    }

});