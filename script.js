// ===========================
// Typing Text
// ===========================

const typing = document.getElementById("typing");

const text = "Goodbye, Maryam ❤️";

let i = 0;

function typeText() {

    if (i < text.length) {

        typing.innerHTML += text.charAt(i);

        i++;

        setTimeout(typeText, 100);

    }

}

typeText();

// ===========================
// Elements
// ===========================

const startBtn = document.getElementById("startBtn");

const hero = document.querySelector(".hero");

const messageSection = document.getElementById("messageSection");

const wishSection = document.getElementById("wishSection");

const endingSection = document.getElementById("endingSection");

const music = document.getElementById("bgMusic");

// ===========================
// Button Click
// ===========================

startBtn.addEventListener("click", () => {

    hero.style.display = "none";

    messageSection.classList.remove("hidden");

    wishSection.classList.remove("hidden");

    endingSection.classList.remove("hidden");

    music.play().catch(() => {});

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});
// ===========================
// Floating Hearts
// ===========================

const hearts = document.getElementById("hearts");

function createHeart() {

    const heart = document.createElement("div");

    heart.className = "heart";

    heart.innerHTML = "❤️";

    heart.style.left = Math.random() * 100 + "%";

    heart.style.fontSize = (15 + Math.random() * 25) + "px";

    heart.style.animationDuration = (6 + Math.random() * 6) + "s";

    hearts.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 12000);

}

setInterval(createHeart, 400);

// ===========================
// Falling Petals
// ===========================

const petals = document.getElementById("petals");

function createPetal() {

    const petal = document.createElement("div");

    petal.className = "petal";

    petal.innerHTML = "🌸";

    petal.style.left = Math.random() * 100 + "%";

    petal.style.fontSize = (16 + Math.random() * 20) + "px";

    petal.style.animationDuration = (7 + Math.random() * 5) + "s";

    petals.appendChild(petal);

    setTimeout(() => {
        petal.remove();
    }, 12000);

}

setInterval(createPetal, 700);
// ===========================
// Fireworks
// ===========================

const canvas = document.getElementById("fireworks");
const ctx = canvas.getContext("2d");

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

resizeCanvas();
window.addEventListener("resize", resizeCanvas);

const particles = [];

function createFirework() {

    const x = Math.random() * canvas.width;
    const y = Math.random() * canvas.height * 0.6;

    for (let i = 0; i < 50; i++) {

        particles.push({

            x: x,
            y: y,

            dx: (Math.random() - 0.5) * 8,
            dy: (Math.random() - 0.5) * 8,

            life: 100,

            color: `hsl(${Math.random() * 360},100%,60%)`

        });

    }

}

function animateFireworks() {

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    particles.forEach((p, index) => {

        p.x += p.dx;
        p.y += p.dy;

        p.life--;

        ctx.beginPath();

        ctx.arc(p.x, p.y, 2, 0, Math.PI * 2);

        ctx.fillStyle = p.color;

        ctx.fill();

        if (p.life <= 0) {
            particles.splice(index, 1);
        }

    });

    requestAnimationFrame(animateFireworks);

}

animateFireworks();

setInterval(createFirework, 1800);