import "./styles.css";

const projects = [
  {
    title: "AI Study Assistant",
    type: "Full-stack AI",
    summary: "A focused learning dashboard with notes, retrieval, chat, and progress tracking.",
    stack: ["React", "Node", "Vector DB"],
    accent: "teal",
    year: "2026",
    label: "Learning system",
  },
  {
    title: "Blind Assist",
    type: "Computer vision",
    summary: "An accessibility concept that translates surroundings into helpful real-time cues.",
    stack: ["Python", "Vision", "UX"],
    accent: "coral",
    year: "2026",
    label: "Assistive tech",
  },
  {
    title: "Campus Portal",
    type: "Product system",
    summary: "A clean portal template for events, mentorship, announcements, and student workflows.",
    stack: ["Vite", "API", "Design"],
    accent: "gold",
    year: "2025",
    label: "Web platform",
  },
];

const skills = [
  {
    title: "Frontend",
    items: ["Responsive UI", "Vite", "React-ready structure", "Accessibility", "Motion"],
  },
  {
    title: "Backend",
    items: ["REST APIs", "Auth flows", "Databases", "Validation", "Deployment"],
  },
  {
    title: "AI and tools",
    items: ["Prompt workflows", "RAG concepts", "Automation", "Data pipelines", "Evaluation"],
  },
];

const projectGrid = document.querySelector("[data-projects]");
const skillStack = document.querySelector("[data-skills]");
const themeToggle = document.querySelector("[data-theme-toggle]");
const themeLabel = document.querySelector("[data-theme-label]");
const header = document.querySelector("[data-header]");
const prefersDark = window.matchMedia("(prefers-color-scheme: dark)");

function renderProjects() {
  projectGrid.innerHTML = projects
    .map(
      (project, index) => `
        <article class="project-slide ${index === 0 ? "is-active" : ""}" data-slide="${index}">
          <div class="project-slide-media" data-accent="${project.accent}">
            <div class="project-image-placeholder">
              <span>${project.label}</span>
              <strong>${project.title}</strong>
            </div>
          </div>
          <div class="project-slide-copy">
            <span class="project-number">${String(index + 1).padStart(2, "0")}</span>
            <p class="eyebrow">${project.type} / ${project.year}</p>
            <h3>${project.title}</h3>
            <p>${project.summary}</p>
            <div class="tag-list">
              ${project.stack.map((item) => `<span>${item}</span>`).join("")}
            </div>
          </div>
        </article>
      `,
    )
    .join("");

  projectGrid.insertAdjacentHTML(
    "beforeend",
    `
      <div class="project-controls" aria-label="Project slideshow controls">
        <button class="project-arrow" type="button" data-project-prev aria-label="Previous project">←</button>
        <div class="project-progress">
          <span data-project-current>01</span>
          <span></span>
          <span>${String(projects.length).padStart(2, "0")}</span>
        </div>
        <button class="project-arrow" type="button" data-project-next aria-label="Next project">→</button>
      </div>
    `,
  );
}

function renderSkills() {
  skillStack.innerHTML = skills
    .map(
      (group) => `
        <article class="skill-card reveal">
          <h3>${group.title}</h3>
          <ul>
            ${group.items.map((item) => `<li>${item}</li>`).join("")}
          </ul>
        </article>
      `,
    )
    .join("");
}

function setTheme(theme) {
  document.documentElement.dataset.theme = theme;
  localStorage.setItem("portfolio-theme", theme);
  themeLabel.textContent = theme === "dark" ? "Light" : "Dark";
}

function initTheme() {
  const savedTheme = localStorage.getItem("portfolio-theme");
  setTheme(savedTheme || (prefersDark.matches ? "dark" : "light"));
}

function initReveal() {
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.18 },
  );

  document.querySelectorAll(".reveal, .timeline article").forEach((item) => {
    revealObserver.observe(item);
  });
}

function initHeader() {
  const updateHeader = () => {
    header.classList.toggle("is-scrolled", window.scrollY > 12);
  };

  updateHeader();
  window.addEventListener("scroll", updateHeader, { passive: true });
}

function initProjectSlideshow() {
  const slides = [...document.querySelectorAll("[data-slide]")];
  const previousButton = document.querySelector("[data-project-prev]");
  const nextButton = document.querySelector("[data-project-next]");
  const currentLabel = document.querySelector("[data-project-current]");
  let activeIndex = 0;

  const setActiveSlide = (nextIndex) => {
    const normalizedIndex = (nextIndex + slides.length) % slides.length;

    slides.forEach((slide, index) => {
      slide.classList.toggle("is-active", index === normalizedIndex);
      slide.classList.toggle("is-before", index < normalizedIndex);
      slide.classList.toggle("is-after", index > normalizedIndex);
    });

    activeIndex = normalizedIndex;
    currentLabel.textContent = String(activeIndex + 1).padStart(2, "0");
  };

  previousButton.addEventListener("click", () => setActiveSlide(activeIndex - 1));
  nextButton.addEventListener("click", () => setActiveSlide(activeIndex + 1));

  window.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft") setActiveSlide(activeIndex - 1);
    if (event.key === "ArrowRight") setActiveSlide(activeIndex + 1);
  });

  setActiveSlide(0);
}

function initCanvas() {
  const canvas = document.querySelector("#hero-canvas");
  const context = canvas.getContext("2d");
  const colors = ["#24b8a7", "#ff6f61", "#f0b429", "#4f8cff"];
  let animationFrame = 0;
  let size = 720;

  const resizeCanvas = () => {
    const bounds = canvas.getBoundingClientRect();
    const ratio = window.devicePixelRatio || 1;
    size = Math.max(320, Math.floor(bounds.width));
    canvas.width = size * ratio;
    canvas.height = size * ratio;
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
  };

  const draw = (time) => {
    const center = size / 2;
    context.clearRect(0, 0, size, size);

    const gradient = context.createRadialGradient(center, center, 40, center, center, center);
    gradient.addColorStop(0, "rgba(36, 184, 167, 0.22)");
    gradient.addColorStop(0.55, "rgba(79, 140, 255, 0.12)");
    gradient.addColorStop(1, "rgba(255, 111, 97, 0)");
    context.fillStyle = gradient;
    context.fillRect(0, 0, size, size);

    for (let ring = 0; ring < 4; ring += 1) {
      const radius = 78 + ring * 54;
      context.beginPath();
      context.strokeStyle = `rgba(21, 31, 40, ${0.12 - ring * 0.015})`;
      context.lineWidth = 1;
      context.arc(center, center, radius, 0, Math.PI * 2);
      context.stroke();
    }

    for (let index = 0; index < 18; index += 1) {
      const radius = 82 + (index % 6) * 36;
      const speed = 0.00024 + (index % 5) * 0.00008;
      const angle = time * speed + index * 0.72;
      const x = center + Math.cos(angle) * radius;
      const y = center + Math.sin(angle) * radius;

      context.beginPath();
      context.fillStyle = colors[index % colors.length];
      context.globalAlpha = 0.78;
      context.arc(x, y, 4 + (index % 3), 0, Math.PI * 2);
      context.fill();
      context.globalAlpha = 1;
    }

    context.save();
    context.translate(center, center);
    context.rotate(time * 0.00016);
    context.fillStyle = "rgba(255, 255, 255, 0.84)";
    context.strokeStyle = "rgba(21, 31, 40, 0.08)";
    context.lineWidth = 1;
    roundedRect(context, -94, -94, 188, 188, 32);
    context.fill();
    context.stroke();
    context.restore();

    context.fillStyle = getComputedStyle(document.documentElement)
      .getPropertyValue("--text")
      .trim();
    context.font = "700 62px Inter, ui-sans-serif, system-ui";
    context.textAlign = "center";
    context.textBaseline = "middle";
    context.fillText("DP", center, center);

    animationFrame = requestAnimationFrame(draw);
  };

  resizeCanvas();
  window.addEventListener("resize", resizeCanvas);
  animationFrame = requestAnimationFrame(draw);

  return () => cancelAnimationFrame(animationFrame);
}

function roundedRect(context, x, y, width, height, radius) {
  context.beginPath();
  context.moveTo(x + radius, y);
  context.arcTo(x + width, y, x + width, y + height, radius);
  context.arcTo(x + width, y + height, x, y + height, radius);
  context.arcTo(x, y + height, x, y, radius);
  context.arcTo(x, y, x + width, y, radius);
  context.closePath();
}

renderProjects();
renderSkills();
initTheme();
initHeader();
initProjectSlideshow();
initReveal();
initCanvas();

themeToggle.addEventListener("click", () => {
  const currentTheme = document.documentElement.dataset.theme;
  setTheme(currentTheme === "dark" ? "light" : "dark");
});
