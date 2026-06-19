const siteHeader = document.getElementById("siteHeader");
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");
const navItems = document.querySelectorAll(".nav-links a");
const themeToggle = document.getElementById("themeToggle");

function setTheme(theme) {
  document.body.dataset.theme = theme;
  localStorage.setItem("portfolio-theme", theme);

  if (themeToggle) {
    const label = theme === "dark" ? "Switch to light mode" : "Switch to dark mode";
    themeToggle.setAttribute("aria-label", label);
  }
}

const savedTheme = localStorage.getItem("portfolio-theme");
const prefersLight = window.matchMedia("(prefers-color-scheme: light)").matches;
setTheme(savedTheme || (prefersLight ? "light" : "dark"));

if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    const nextTheme = document.body.dataset.theme === "dark" ? "light" : "dark";
    setTheme(nextTheme);
  });
}

function updateHeaderAndNav() {
  if (siteHeader) {
    const menuIsOpen = navLinks && navLinks.classList.contains("show");
    siteHeader.classList.toggle("scrolled", window.scrollY > 40 && !menuIsOpen);
  }

  let currentSection = "home";

  document.querySelectorAll("section[id]").forEach((section) => {
    const sectionTop = section.offsetTop - 120;

    if (window.scrollY >= sectionTop) {
      currentSection = section.getAttribute("id");
    }
  });

  navItems.forEach((link) => {
    link.classList.remove("active");

    if (link.getAttribute("href") === `#${currentSection}`) {
      link.classList.add("active");
    }
  });
}

if (menuBtn && navLinks) {
  menuBtn.addEventListener("click", () => {
    const isOpen = !navLinks.classList.contains("show");

    menuBtn.classList.toggle("open", isOpen);
    navLinks.classList.toggle("show", isOpen);
    menuBtn.setAttribute("aria-expanded", String(isOpen));
    updateHeaderAndNav();
  });
}

navItems.forEach((link) => {
  link.addEventListener("click", () => {
    if (menuBtn && navLinks) {
      menuBtn.classList.remove("open");
      navLinks.classList.remove("show");
      menuBtn.setAttribute("aria-expanded", "false");
    }
  });
});

window.addEventListener("scroll", updateHeaderAndNav);
updateHeaderAndNav();

const revealElements = document.querySelectorAll(".reveal");

function revealOnScroll() {
  revealElements.forEach((element) => {
    const elementTop = element.getBoundingClientRect().top;

    if (elementTop < window.innerHeight - 80) {
      element.classList.add("active");
    }
  });
}

window.addEventListener("scroll", revealOnScroll);
revealOnScroll();

const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

if (contactForm && formMessage) {
  contactForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const formData = new FormData(contactForm);

    formMessage.textContent = "Sending message...";

    try {
      const response = await fetch(contactForm.action, {
        method: "POST",
        body: formData,
        headers: {
          Accept: "application/json"
        }
      });

      if (response.ok) {
        formMessage.textContent = "Message sent successfully.";
        contactForm.reset();
      } else {
        formMessage.textContent = "Something went wrong. Please try again.";
      }
    } catch (error) {
      formMessage.textContent = "Network error. Please try again.";
    }
  });
}

function getCssVar(name, fallback) {
  const value = getComputedStyle(document.body).getPropertyValue(name).trim();
  return value || fallback;
}

const canvas = document.getElementById("backgroundCanvas");

if (canvas) {
  const ctx = canvas.getContext("2d");

  let width = 0;
  let height = 0;
  let particles = [];

  const symbols = ["\u2211", "\u03c0", "\u221a", "\u221e", "\u03bb", "f(x)", "01", "AI", "</>", "{ }", "x\u00b2", "log n", 'dx', 'dy', '∫', 'Σ', 'Δ', 'θ', 'λ', 'μ', 'σ', 'Ω','ø'];

  function resizeCanvas() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    width = window.innerWidth;
    height = window.innerHeight;

    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function createParticles() {
    particles = [];

    for (let i = 0; i < 55; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        size: 14 + Math.random() * 18,
        speed: 0.25 + Math.random() * 0.65,
        symbol: symbols[Math.floor(Math.random() * symbols.length)],
        opacity: 0.15 + Math.random() * 0.35
      });
    }
  }

  function drawBackground() {
    const symbolColor = getCssVar("--canvas-symbol-rgb", "89, 224, 255");
    const lineColor = getCssVar("--canvas-line-rgb", "247, 208, 96");

    ctx.clearRect(0, 0, width, height);

    particles.forEach((particle) => {
      ctx.font = `${particle.size}px Arial`;
      ctx.fillStyle = `rgba(${symbolColor}, ${particle.opacity})`;
      ctx.fillText(particle.symbol, particle.x, particle.y);

      particle.y += particle.speed;

      if (particle.y > height + 30) {
        particle.y = -30;
        particle.x = Math.random() * width;
      }
    });

    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const distance = Math.sqrt(dx * dx + dy * dy);

        if (distance < 130) {
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = `rgba(${lineColor}, ${0.12 - distance / 1400})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }
    }

    requestAnimationFrame(drawBackground);
  }

  window.addEventListener("resize", () => {
    resizeCanvas();
    createParticles();
  });

  resizeCanvas();
  createParticles();
  drawBackground();
}

(() => {
  const skillsCanvas = document.getElementById("skillsCanvas");
  const orbitalWrap = document.getElementById("orbitalWrap");

  if (!skillsCanvas || !orbitalWrap) return;

  const skillsCtx = skillsCanvas.getContext("2d");
  const nodes = ["\u2211", "\u03c0", "\u03bb", "AI", "01", "{ }", "f(x)", "SQL", "API", "C++"];

  let size = 0;
  let angle = 0;

  function resizeSkillsCanvas() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    size = orbitalWrap.clientWidth;
    skillsCanvas.width = Math.floor(size * dpr);
    skillsCanvas.height = Math.floor(size * dpr);

    skillsCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function drawSkillsGraph() {
    const symbolColor = getCssVar("--canvas-symbol-rgb", "89, 224, 255");
    const lineColor = getCssVar("--canvas-line-rgb", "247, 208, 96");
    const textColor = getCssVar("--text", "#eef6ff");

    skillsCtx.clearRect(0, 0, size, size);

    const center = size / 2;
    const radius = size * 0.34;

    skillsCtx.strokeStyle = `rgba(${symbolColor}, 0.16)`;
    skillsCtx.lineWidth = 1;

    for (let ring = 1; ring <= 3; ring++) {
      skillsCtx.beginPath();
      skillsCtx.arc(center, center, radius * (ring / 3), 0, Math.PI * 2);
      skillsCtx.stroke();
    }

    nodes.forEach((node, index) => {
      const nodeAngle = angle + index * ((Math.PI * 2) / nodes.length);
      const x = center + Math.cos(nodeAngle) * radius;
      const y = center + Math.sin(nodeAngle) * radius;

      skillsCtx.beginPath();
      skillsCtx.moveTo(center, center);
      skillsCtx.lineTo(x, y);
      skillsCtx.strokeStyle = `rgba(${lineColor}, 0.14)`;
      skillsCtx.stroke();

      skillsCtx.beginPath();
      skillsCtx.arc(x, y, 20, 0, Math.PI * 2);
      skillsCtx.fillStyle = `rgba(${symbolColor}, 0.14)`;
      skillsCtx.fill();
      skillsCtx.strokeStyle = `rgba(${symbolColor}, 0.55)`;
      skillsCtx.stroke();

      skillsCtx.fillStyle = textColor;
      skillsCtx.font = "bold 13px Arial";
      skillsCtx.textAlign = "center";
      skillsCtx.textBaseline = "middle";
      skillsCtx.fillText(node, x, y);
    });

    angle += 0.0015;
    requestAnimationFrame(drawSkillsGraph);
  }

  window.addEventListener("resize", resizeSkillsCanvas);

  resizeSkillsCanvas();
  drawSkillsGraph();
})();

const projectsDrag = document.getElementById("projectsDrag");

if (projectsDrag) {
  let isDown = false;
  let startX = 0;
  let scrollLeft = 0;

  projectsDrag.addEventListener("pointerdown", (event) => {
    isDown = true;
    projectsDrag.classList.add("dragging");
    projectsDrag.setPointerCapture(event.pointerId);
    startX = event.pageX - projectsDrag.offsetLeft;
    scrollLeft = projectsDrag.scrollLeft;
  });

  projectsDrag.addEventListener("pointerup", () => {
    isDown = false;
    projectsDrag.classList.remove("dragging");
  });

  projectsDrag.addEventListener("pointercancel", () => {
    isDown = false;
    projectsDrag.classList.remove("dragging");
  });

  projectsDrag.addEventListener("pointermove", (event) => {
    if (!isDown) return;

    event.preventDefault();

    const x = event.pageX - projectsDrag.offsetLeft;
    const walk = (x - startX) * 1.5;

    projectsDrag.scrollLeft = scrollLeft - walk;
  });
}

(() => {
  const counters = document.querySelectorAll(".counter-number");

  if (!counters.length) return;

  function animateCounter(counter) {
    const target = Number(counter.dataset.target);
    let current = 0;
    const step = Math.max(1, Math.ceil(target / 40));

    const interval = setInterval(() => {
      current += step;

      if (current >= target) {
        counter.textContent = target;
        clearInterval(interval);
      } else {
        counter.textContent = current;
      }
    }, 30);
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;

        animateCounter(entry.target);
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.5 }
  );

  counters.forEach((counter) => observer.observe(counter));
})();