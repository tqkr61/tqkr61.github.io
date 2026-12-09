document.addEventListener("DOMContentLoaded", () => {
  const root = document.documentElement;
  const themeToggle = document.getElementById("themeToggle");
  const menuBtn = document.getElementById("menuBtn");
  const navLinks = document.getElementById("navLinks");
  const pointerGlow = document.getElementById("pointerGlow");
  const scrollProgress = document.getElementById("scrollProgress");
  const yearEl = document.getElementById("year");
  const ageDisplay = document.getElementById("ageDisplay");

  // Dark / Light mode persistence
  const savedTheme = localStorage.getItem("tayyib-theme") || "dark";
  root.setAttribute("data-theme", savedTheme);

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      localStorage.setItem("tayyib-theme", next);
    });
  }

  if (menuBtn && navLinks) {
    menuBtn.addEventListener("click", () => {
      const open = navLinks.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", String(open));
    });
  }

  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // Age calculation from 06.07.2010 -> displays only "16 years old"
  if (ageDisplay) {
    const birth = new Date(2010, 6, 6);
    const now = new Date();
    let age = now.getFullYear() - birth.getFullYear();
    const beforeBirthday =
      now.getMonth() < birth.getMonth() ||
      (now.getMonth() === birth.getMonth() && now.getDate() < birth.getDate());
    if (beforeBirthday) age--;
    ageDisplay.textContent = `${age} years old`;
  }

  // Scroll progress
  if (scrollProgress) {
    const updateScroll = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? (window.scrollY / docHeight) * 100 : 0;
      scrollProgress.style.width = `${Math.min(100, Math.max(0, pct))}%`;
    };
    window.addEventListener("scroll", updateScroll, { passive: true });
    updateScroll();
  }

  // Pointer glow
  if (pointerGlow && window.matchMedia("(pointer: fine)").matches) {
    window.addEventListener("pointermove", (e) => {
      pointerGlow.style.left = `${e.clientX}px`;
      pointerGlow.style.top = `${e.clientY}px`;
    }, { passive: true });
  }

  document.querySelectorAll(".reveal").forEach((el) => el.classList.add("visible"));
});