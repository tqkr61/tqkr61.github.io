document.addEventListener("DOMContentLoaded", () => {
  const root = document.documentElement;
  const themeToggle = document.getElementById("themeToggle");
  const menuBtn = document.getElementById("menuBtn");
  const navLinks = document.getElementById("navLinks");
  const pointerGlow = document.getElementById("pointerGlow");
  const scrollProgress = document.getElementById("scrollProgress");
  const yearEl = document.getElementById("year");
  const copyBtn = document.getElementById("copyBtn");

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

  // Copy @tqkr61 handle
  if (copyBtn) {
    copyBtn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText("@tqkr61");
        copyBtn.textContent = "Copied @tqkr61";
        setTimeout(() => {
          copyBtn.textContent = "Copy @tqkr61";
        }, 1800);
      } catch {
        copyBtn.textContent = "@tqkr61";
      }
    });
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

  document.querySelectorAll(".reveal").forEach((el, idx) => {
    setTimeout(() => el.classList.add("visible"), idx * 80);
  });
});