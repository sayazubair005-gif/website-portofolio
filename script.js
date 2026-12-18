
// LOADING INTRO
window.addEventListener("load", () => {
  const loader = document.getElementById("loader");

  setTimeout(() => {
    loader.classList.add("hide");
    document.body.classList.add("loaded");
  }, 2300);
});


// TYPING ANIMATION
const typingElement = document.getElementById("typing");

const words = [
  "Future Developer.",
  "Tech Enthusiast.",
  "Creative Learner."
];

let wordIndex = 0;
let charIndex = 0;
let deleting = false;

function typeEffect() {
  const currentWord = words[wordIndex];

  if (deleting) {
    charIndex--;
  } else {
    charIndex++;
  }

  typingElement.textContent = currentWord.substring(0, charIndex);

  let speed = deleting ? 45 : 90;

  if (!deleting && charIndex === currentWord.length) {
    deleting = true;
    speed = 1500;
  } else if (deleting && charIndex === 0) {
    deleting = false;
    wordIndex = (wordIndex + 1) % words.length;
    speed = 400;
  }

  setTimeout(typeEffect, speed);
}

typeEffect();


// MOBILE MENU
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("open");
});

document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
  });
});


// SCROLL PROGRESS
const progressBar = document.getElementById("progressBar");

function updateProgress() {
  const scrollTop = window.scrollY;
  const scrollHeight =
    document.documentElement.scrollHeight - window.innerHeight;

  const progress = scrollHeight > 0
    ? (scrollTop / scrollHeight) * 100
    : 0;

  progressBar.style.width = progress + "%";
}

window.addEventListener("scroll", updateProgress);
updateProgress();


// REVEAL ON SCROLL
const revealElements = document.querySelectorAll(".reveal");

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("active");
      observer.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.12
});

revealElements.forEach(element => {
  observer.observe(element);
});


// 3D TILT EFFECT
const tiltCards = document.querySelectorAll(".tilt-card");

const canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

if (canHover) {
  tiltCards.forEach(card => {
    card.addEventListener("mousemove", event => {
      const rect = card.getBoundingClientRect();

      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;

      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const rotateX = (centerY - y) / 22;
      const rotateY = (x - centerX) / 22;

      card.style.transform =
        `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
    });

    card.addEventListener("mouseleave", () => {
      card.style.transform =
        "perspective(900px) rotateX(0) rotateY(0)";
    });
  });
}


// CURSOR GLOW
const cursorGlow = document.getElementById("cursorGlow");

if (canHover) {
  window.addEventListener("mousemove", event => {
    cursorGlow.style.left = event.clientX + "px";
    cursorGlow.style.top = event.clientY + "px";
  });
} else {
  cursorGlow.style.display = "none";
}


// PARTICLE NETWORK BACKGROUND
const canvas = document.getElementById("particles");
const ctx = canvas.getContext("2d");

let particles = [];
let canvasWidth = 0;
let canvasHeight = 0;

const reduceMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)"
).matches;

function resizeCanvas() {
  const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);

  canvasWidth = window.innerWidth;
  canvasHeight = window.innerHeight;

  canvas.width = canvasWidth * pixelRatio;
  canvas.height = canvasHeight * pixelRatio;

  ctx.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);

  createParticles();
}

function createParticles() {
  particles = [];

  const amount = Math.min(
    65,
    Math.floor((canvasWidth * canvasHeight) / 18000)
  );

  for (let i = 0; i < amount; i++) {
    particles.push({
      x: Math.random() * canvasWidth,
      y: Math.random() * canvasHeight,
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.35,
      size: Math.random() * 2 + 1
    });
  }
}

function animateParticles() {
  ctx.clearRect(0, 0, canvasWidth, canvasHeight);

  particles.forEach((particle, index) => {
    if (!reduceMotion) {
      particle.x += particle.vx;
      particle.y += particle.vy;
    }

    if (particle.x < 0 || particle.x > canvasWidth) {
      particle.vx *= -1;
    }

    if (particle.y < 0 || particle.y > canvasHeight) {
      particle.vy *= -1;
    }

    ctx.beginPath();
    ctx.arc(
      particle.x,
      particle.y,
      particle.size,
      0,
      Math.PI * 2
    );

    ctx.fillStyle = "rgba(145,160,255,0.65)";
    ctx.fill();

    for (let j = index + 1; j < particles.length; j++) {
      const other = particles[j];

      const dx = particle.x - other.x;
      const dy = particle.y - other.y;
      const distance = Math.sqrt(dx * dx + dy * dy);

      if (distance < 115) {
        ctx.beginPath();
        ctx.moveTo(particle.x, particle.y);
        ctx.lineTo(other.x, other.y);

        ctx.strokeStyle =
          `rgba(115,130,255,${0.13 * (1 - distance / 115)})`;

        ctx.lineWidth = 0.7;
        ctx.stroke();
      }
    }
  });

  if (!reduceMotion) {
    requestAnimationFrame(animateParticles);
  }
}

window.addEventListener("resize", resizeCanvas);

resizeCanvas();
animateParticles();

// MAGIC CURSOR TRAIL
const trailParticles = [];
const trailColors = ["#718cff", "#a879ff", "#d4a6ff"];

if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
  window.addEventListener("mousemove", (e) => {
    for (let i = 0; i < 2; i++) {
      trailParticles.push({
        x: e.clientX,
        y: e.clientY,
        size: Math.random() * 4 + 2,
        life: 1,
        color: trailColors[
          Math.floor(Math.random() * trailColors.length)
        ],
        vx: (Math.random() - 0.5) * 2,
        vy: (Math.random() - 0.5) * 2
      });
    }
  });

  const trailCanvas = document.createElement("canvas");
  trailCanvas.id = "cursorTrail";
  document.body.appendChild(trailCanvas);

  const trailCtx = trailCanvas.getContext("2d");

  function resizeTrail() {
    trailCanvas.width = window.innerWidth * devicePixelRatio;
    trailCanvas.height = window.innerHeight * devicePixelRatio;
    trailCtx.setTransform(
      devicePixelRatio, 0, 0, devicePixelRatio, 0, 0
    );
  }

  window.addEventListener("resize", resizeTrail);
  resizeTrail();

  function animateTrail() {
    trailCtx.clearRect(
      0, 0, window.innerWidth, window.innerHeight
    );

    for (let i = trailParticles.length - 1; i >= 0; i--) {
      const p = trailParticles[i];

      p.x += p.vx;
      p.y += p.vy;
      p.life -= 0.025;
      p.size *= 0.985;

      trailCtx.beginPath();
      trailCtx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      trailCtx.fillStyle = p.color;
      trailCtx.globalAlpha = Math.max(0, p.life);
      trailCtx.shadowBlur = 15;
      trailCtx.shadowColor = p.color;
      trailCtx.fill();

      if (p.life <= 0) {
        trailParticles.splice(i, 1);
      }
    }

    trailCtx.globalAlpha = 1;
    trailCtx.shadowBlur = 0;
    requestAnimationFrame(animateTrail);
  }

  animateTrail();
}
