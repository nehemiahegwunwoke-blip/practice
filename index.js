const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".navigation");

function closeNavigation() {
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");
    navigation.classList.remove("is-open");
}

menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
    navigation.classList.toggle("is-open", !isOpen);
});

navigation.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeNavigation);
});

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
        closeNavigation();
    }
});

const revealElements = document.querySelectorAll(".reveal");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

if ("IntersectionObserver" in window && !reducedMotion.matches) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("is-visible");
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12 });

    revealElements.forEach((element) => revealObserver.observe(element));
} else {
    revealElements.forEach((element) => element.classList.add("is-visible"));
}

const canvas = document.querySelector("#animated-background");
const context = canvas.getContext("2d");
const particles = [];
const particleColor = "200, 241, 105";
let animationFrame;

function resizeCanvas() {
    window.cancelAnimationFrame(animationFrame);
    const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = window.innerWidth * pixelRatio;
    canvas.height = window.innerHeight * pixelRatio;
    canvas.style.width = `${window.innerWidth}px`;
    canvas.style.height = `${window.innerHeight}px`;
    context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);

    const particleCount = Math.min(55, Math.floor((window.innerWidth * window.innerHeight) / 22000));
    particles.length = 0;

    for (let i = 0; i < particleCount; i++) {
        particles.push({
            x: Math.random() * window.innerWidth,
            y: Math.random() * window.innerHeight,
            velocityX: (Math.random() - 0.5) * 0.25,
            velocityY: (Math.random() - 0.5) * 0.25
        });
    }

    drawBackground();
}

function drawBackground() {
    context.clearRect(0, 0, window.innerWidth, window.innerHeight);

    particles.forEach((particle, index) => {
        if (!reducedMotion.matches && !document.hidden) {
            particle.x += particle.velocityX;
            particle.y += particle.velocityY;

            if (particle.x < 0 || particle.x > window.innerWidth) particle.velocityX *= -1;
            if (particle.y < 0 || particle.y > window.innerHeight) particle.velocityY *= -1;
        }

        context.beginPath();
        context.arc(particle.x, particle.y, 1.4, 0, Math.PI * 2);
        context.fillStyle = `rgba(${particleColor}, 0.45)`;
        context.fill();

        for (let nextIndex = index + 1; nextIndex < particles.length; nextIndex++) {
            const nextParticle = particles[nextIndex];
            const distance = Math.hypot(particle.x - nextParticle.x, particle.y - nextParticle.y);

            if (distance < 135) {
                context.beginPath();
                context.moveTo(particle.x, particle.y);
                context.lineTo(nextParticle.x, nextParticle.y);
                context.strokeStyle = `rgba(${particleColor}, ${(1 - distance / 135) * 0.09})`;
                context.stroke();
            }
        }
    });

    if (!reducedMotion.matches && !document.hidden) {
        animationFrame = window.requestAnimationFrame(drawBackground);
    }
}

function startBackground() {
    window.cancelAnimationFrame(animationFrame);
    drawBackground();
}

window.addEventListener("resize", resizeCanvas);
document.addEventListener("visibilitychange", startBackground);
reducedMotion.addEventListener("change", startBackground);
resizeCanvas();
