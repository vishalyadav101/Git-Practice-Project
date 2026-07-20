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