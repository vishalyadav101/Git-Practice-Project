/* Landing Button Animation */

const exploreBtn = document.querySelector(".explore-btn");

if (exploreBtn) {

    exploreBtn.addEventListener("mouseenter", () => {

        exploreBtn.style.transform = "scale(1.08)";

    });

    exploreBtn.addEventListener("mouseleave", () => {

        exploreBtn.style.transform = "scale(1)";

    });

}

/*========== WHY CHOOSE US ANIMATION ==========*/

const cards = document.querySelectorAll(".choose-card");

cards.forEach(card => {

    card.addEventListener("mouseenter", () => {

        card.style.transform = "translateY(-10px)";

    });

    card.addEventListener("mouseleave", () => {

        card.style.transform = "translateY(0)";

    });

});


// Footer JS

const particles = document.querySelector(".particles");

for (let i = 0; i < 35; i++) {

    const span = document.createElement("span");

    let size = Math.random() * 18 + 8;

    span.style.width = size + "px";
    span.style.height = size + "px";

    span.style.left = Math.random() * 100 + "%";

    span.style.animationDuration = (Math.random() * 12 + 10) + "s";

    span.style.animationDelay = Math.random() * 5 + "s";

    particles.appendChild(span);
}
/* ==========================================
        HOME PAGE JAVASCRIPT
========================================== */

// Check if Home Page Exists
const hero = document.querySelector(".hero");

if (hero) {

    // ==========================
    // Typing Animation
    // ==========================

    const words = [
        "Luxury Villas",
        "Modern Apartments",
        "Dream Homes",
        "Commercial Spaces",
        "Trusted Properties"
    ];

    let wordIndex = 0;
    let charIndex = 0;
    let deleting = false;

    const heading = document.querySelector(".hero-content h2");

    function typingEffect() {

        let currentWord = words[wordIndex];

        if (!deleting) {

            heading.textContent = currentWord.substring(0, charIndex++);

            if (charIndex > currentWord.length) {

                deleting = true;

                setTimeout(typingEffect, 1500);

                return;
            }

        } else {

            heading.textContent = currentWord.substring(0, charIndex--);

            if (charIndex < 0) {

                deleting = false;

                wordIndex++;

                if (wordIndex >= words.length) {
                    wordIndex = 0;
                }
            }
        }

        setTimeout(typingEffect, deleting ? 70 : 120);
    }

    typingEffect();


    // ==========================
    // Scroll Reveal Animation
    // ==========================

    const cards = document.querySelectorAll(".feature-card");

    function revealCards() {

        cards.forEach(card => {

            const top = card.getBoundingClientRect().top;

            if (top < window.innerHeight - 100) {

                card.style.opacity = "1";
                card.style.transform = "translateY(0)";
            }

        });

    }

    cards.forEach(card => {

        card.style.opacity = "0";
        card.style.transform = "translateY(80px)";
        card.style.transition = "all 0.8s ease";

    });

    window.addEventListener("scroll", revealCards);

    revealCards();


    // ==========================
    // Button Ripple Effect
    // ==========================

    document.querySelectorAll(".btn").forEach(button => {

        button.addEventListener("mouseenter", () => {

            button.style.transform = "scale(1.08)";

        });

        button.addEventListener("mouseleave", () => {

            button.style.transform = "scale(1)";

        });

    });


    // ==========================
    // Smooth Scroll
    // ==========================

    document.querySelectorAll('a[href^="#"]').forEach(anchor => {

        anchor.addEventListener("click", function (e) {

            const target = document.querySelector(this.getAttribute("href"));

            if (target) {

                e.preventDefault();

                target.scrollIntoView({
                    behavior: "smooth"
                });

            }

        });

    });

}
/* ==========================================
        ABOUT PAGE JAVASCRIPT
========================================== */

const aboutPage = document.querySelector(".about-hero");

if (aboutPage) {

    // ==========================
    // Scroll Reveal Animation
    // ==========================

    const revealElements = document.querySelectorAll(
        ".company, .mission, .why-card, .team-card"
    );

    function revealOnScroll() {

        revealElements.forEach((element) => {

            const top = element.getBoundingClientRect().top;

            if (top < window.innerHeight - 100) {

                element.style.opacity = "1";
                element.style.transform = "translateY(0)";
            }

        });

    }

    revealElements.forEach((element) => {

        element.style.opacity = "0";
        element.style.transform = "translateY(80px)";
        element.style.transition = "all 0.8s ease";

    });

    window.addEventListener("scroll", revealOnScroll);

    revealOnScroll();

    // ==========================
    // Animated Counter
    // ==========================

    const counters = document.querySelectorAll(".why-card h3");

    let counterStarted = false;

    function startCounter() {

        if (counterStarted) return;

        const section = document.querySelector(".why-us");

        if (!section) return;

        const top = section.getBoundingClientRect().top;

        if (top < window.innerHeight - 100) {

            counterStarted = true;

            counters.forEach(counter => {

                const targetText = counter.innerText;

                const target = parseInt(targetText);

                if (isNaN(target)) return;

                let count = 0;

                const speed = Math.max(10, Math.floor(2000 / target));

                const update = () => {

                    if (count < target) {

                        count++;

                        if (targetText.includes("+")) {
                            counter.innerText = count + "+";
                        } else {
                            counter.innerText = count;
                        }

                        setTimeout(update, speed);

                    } else {

                        counter.innerText = targetText;

                    }

                };

                update();

            });

        }

    }

    window.addEventListener("scroll", startCounter);

    startCounter();

    // ==========================
    // Team Card Hover Effect
    // ==========================

    document.querySelectorAll(".team-card").forEach(card => {

        card.addEventListener("mouseenter", () => {

            card.style.transform = "translateY(-15px) scale(1.03)";

        });

        card.addEventListener("mouseleave", () => {

            card.style.transform = "translateY(0) scale(1)";

        });

    });

}
/* ==========================================
        SERVICES PAGE JAVASCRIPT
========================================== */

const servicesPage = document.querySelector(".services-hero");

if (servicesPage) {

    // ==========================
    // Scroll Reveal Animation
    // ==========================

    const serviceCards = document.querySelectorAll(
        ".service-card, .process-box"
    );

    serviceCards.forEach(card => {

        card.style.opacity = "0";
        card.style.transform = "translateY(80px)";
        card.style.transition = "all 0.8s ease";

    });

    function revealServices() {

        serviceCards.forEach(card => {

            const top = card.getBoundingClientRect().top;

            if (top < window.innerHeight - 100) {

                card.style.opacity = "1";
                card.style.transform = "translateY(0)";

            }

        });

    }

    window.addEventListener("scroll", revealServices);

    revealServices();


    // ==========================
    // Hover Animation
    // ==========================

    serviceCards.forEach(card => {

        card.addEventListener("mouseenter", () => {

            card.style.transform = "translateY(-12px) scale(1.03)";

        });

        card.addEventListener("mouseleave", () => {

            card.style.transform = "translateY(0) scale(1)";

        });

    });


    // ==========================
    // Hero Fade Effect
    // ==========================

    const heroContent = document.querySelector(".services-overlay");

    if (heroContent) {

        heroContent.style.opacity = "0";
        heroContent.style.transform = "translateY(50px)";

        setTimeout(() => {

            heroContent.style.transition = "all 1s ease";
            heroContent.style.opacity = "1";
            heroContent.style.transform = "translateY(0)";

        }, 200);

    }


    // ==========================
    // Process Number Rotation
    // ==========================

    document.querySelectorAll(".process-box span").forEach(number => {

        number.addEventListener("mouseenter", () => {

            number.style.transform = "rotate(360deg) scale(1.1)";
            number.style.transition = "0.5s";

        });

        number.addEventListener("mouseleave", () => {

            number.style.transform = "rotate(0deg) scale(1)";

        });

    });

}


/* ===========================
   CONTACT FORM
=========================== */

const contactForm = document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", function (e) {

        e.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const subject = document.getElementById("subject").value.trim();
        const message = document.getElementById("message").value.trim();

        if (name === "" || email === "" || subject === "" || message === "") {

            alert("Please fill in all fields.");
            return;

        }

        alert("Thank you! Your message has been sent successfully.");

        contactForm.reset();

    });

}
/* ===========================
        LOGIN PAGE
=========================== */

const loginForm = document.getElementById("loginForm");
const loginPassword = document.getElementById("loginPassword");
const togglePassword = document.getElementById("togglePassword");

if (togglePassword && loginPassword) {

    togglePassword.addEventListener("click", () => {

        if (loginPassword.type === "password") {

            loginPassword.type = "text";
            togglePassword.innerHTML = '<i class="fa-solid fa-eye-slash"></i>';

        } else {

            loginPassword.type = "password";
            togglePassword.innerHTML = '<i class="fa-solid fa-eye"></i>';

        }

    });

}

if (loginForm) {

    loginForm.addEventListener("submit", function (e) {

        e.preventDefault();

        const email = document.getElementById("loginEmail").value.trim();
        const password = loginPassword.value.trim();

        if (email === "" || password === "") {

            alert("Please fill in all fields.");
            return;

        }

        // Basic Email Validation
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email)) {

            alert("Please enter a valid email address.");
            return;

        }

        // Success Message
        alert("Login Successful! Welcome Back.");

        // Reset Form
        loginForm.reset();

        // Hide Password Again
        loginPassword.type = "password";
        togglePassword.innerHTML = '<i class="fa-solid fa-eye"></i>';

    });

}
/* ================= REGISTER PAGE ================= */

const registerForm = document.getElementById("registerForm");

if(registerForm){

    const password = document.getElementById("password");
    const confirmPassword = document.getElementById("confirmPassword");

    const togglePassword = document.getElementById("togglePasswordRegister");
    const toggleConfirm = document.getElementById("toggleConfirmPassword");

    togglePassword.addEventListener("click",()=>{

        if(password.type==="password"){

            password.type="text";
            togglePassword.innerHTML='<i class="fa-solid fa-eye-slash"></i>';

        }else{

            password.type="password";
            togglePassword.innerHTML='<i class="fa-solid fa-eye"></i>';

        }

    });

    toggleConfirm.addEventListener("click",()=>{

        if(confirmPassword.type==="password"){

            confirmPassword.type="text";
            toggleConfirm.innerHTML='<i class="fa-solid fa-eye-slash"></i>';

        }else{

            confirmPassword.type="password";
            toggleConfirm.innerHTML='<i class="fa-solid fa-eye"></i>';

        }

    });

    registerForm.addEventListener("submit",function(e){

        e.preventDefault();

        const fullName=document.getElementById("fullname").value.trim();
        const email=document.getElementById("email").value.trim();
        const username=document.getElementById("username").value.trim();

        const message=document.getElementById("registerMessage");

        if(fullName==="" || email==="" || username===""){

            message.style.color="red";
            message.innerHTML="Please fill all fields.";
            return;

        }

        if(password.value.length<6){

            message.style.color="red";
            message.innerHTML="Password must be at least 6 characters.";
            return;

        }

        if(password.value!==confirmPassword.value){

            message.style.color="red";
            message.innerHTML="Passwords do not match.";
            return;

        }

        message.style.color="green";
        message.innerHTML="Registration Successful!";

        registerForm.reset();

        setTimeout(function(){

            message.innerHTML="";

        },3000);

    });

}