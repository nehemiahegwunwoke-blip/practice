const circlescontainer = document.querySelector(".circle-container");

const particles = [];
const numParticles = 200;
const SPEED_MULTIPLIER = 1;

class Particle {
    constructor(span, speedX, speedY) {
        this.x = Math.random() * window.innerWidth;
        this.y = Math.random() * window.innerHeight;
        this.span = span;
        this.size = span.offsetWidth;
        this.speedX = speedX * SPEED_MULTIPLIER;
        this.speedY = speedY * SPEED_MULTIPLIER;

        this.span.style.left = `${this.x}px`;
        this.span.style.top = `${this.y}px`;
    }

    update() {
        this.x += this.speedX;
        this.y += this.speedY;

        if (this.x + this.size > window.innerWidth || this.x < 0) {
            this.speedX *= -1;
        }

        if (this.y + this.size > window.innerHeight || this.y < 0) {
            this.speedY *= -1;
        }

        this.span.style.left = `${this.x}px`;
        this.span.style.top = `${this.y}px`;
    }
}

function createParticleElement() {
    const span = document.createElement("span");
    circlescontainer.appendChild(span);

    const speedX = (Math.random() - 0.5) * 2;
    const speedY = (Math.random() - 0.5) * 2;

    const particle = new Particle(span, speedX, speedY);
    particles.push(particle);
}

for (let i = 0; i < numParticles; i++) {
    createParticleElement();
}

function animate() {
    particles.forEach((particle) => particle.update());
    requestAnimationFrame(animate);
}

animate();





