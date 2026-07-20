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