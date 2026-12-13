
/* ===============================
   GLOWING PARTICLES
================================ */

const particlesContainer = document.getElementById("particles");

for (let i = 0; i < 65; i++) {

    const particle = document.createElement("div");

    particle.classList.add("particle");

    const size = Math.random() * 4 + 1;

    particle.style.width = size + "px";
    particle.style.height = size + "px";

    particle.style.left = Math.random() * 100 + "%";
    particle.style.top = Math.random() * 100 + "%";

    particle.style.animationDuration = (Math.random() * 15 + 8) + "s";
    particle.style.animationDelay = Math.random() * 10 + "s";

    particlesContainer.appendChild(particle);
}

/* ===============================
   DYNAMIC FOOTER YEAR
================================ */

document.getElementById("year").textContent = new Date().getFullYear();

/* ===============================
   SMOOTH NAVIGATION
================================ */

document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", function (event) {

        const targetId = this.getAttribute("href");

        const targetSection = document.querySelector(targetId);

        if (targetSection) {
            event.preventDefault();

            targetSection.scrollIntoView({
                behavior: "smooth"
            });
        }

    });

});
