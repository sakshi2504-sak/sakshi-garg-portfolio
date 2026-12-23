(() => {
  "use strict";
  const menu = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".nav-links");
  const closeMenu = () => {
    menu.setAttribute("aria-expanded", "false");
    menu.setAttribute("aria-label", "Open navigation");
    nav.classList.remove("open");
  };
  menu.addEventListener("click", () => {
    const isOpen = menu.getAttribute("aria-expanded") === "true";
    if (isOpen) return closeMenu();
    menu.setAttribute("aria-expanded", "true");
    menu.setAttribute("aria-label", "Close navigation");
    nav.classList.add("open");
  });
  nav.addEventListener("click", event => { if (event.target.closest("a")) closeMenu(); });
  document.addEventListener("keydown", event => { if (event.key === "Escape") closeMenu(); });
  const media = matchMedia("(min-width: 481px)");
  media.addEventListener("change", closeMenu);

  const filters = [...document.querySelectorAll(".filter")];
  const projects = [...document.querySelectorAll(".project")];
  const count = document.querySelector(".project-count");
  filters.forEach(button => {
    button.addEventListener("click", () => {
      const kind = button.dataset.filter;
      filters.forEach(item => {
        const active = item === button;
        item.classList.toggle("active", active);
        item.setAttribute("aria-pressed", String(active));
      });
      let shown = 0;
      projects.forEach(project => {
        project.hidden = kind !== "all" && project.dataset.category !== kind;
        if (!project.hidden) shown++;
      });
      count.textContent = "Showing " + shown + (shown === 1 ? " project" : " projects");
    });
  });

  const copy = document.querySelector(".copy-email");
  const status = document.querySelector(".copy-status");
  copy.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText("gargsakshi2506@gmail.com");
      status.textContent = "Email address copied.";
    } catch {
      status.textContent = "Please select and copy the email address above.";
    }
  });

  document.querySelector("#year").textContent = new Date().getFullYear();

  if ("IntersectionObserver" in window) {
    const sections = document.querySelectorAll(".section[id],.contact[id]");
    const sectionObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        const link = nav.querySelector('a[href="#' + entry.target.id + '"]');
        if (entry.isIntersecting && link) {
          nav.querySelectorAll("[aria-current]").forEach(item => item.removeAttribute("aria-current"));
          link.setAttribute("aria-current", "location");
        }
      });
    }, { rootMargin: "-15% 0px -55% 0px" });
    sections.forEach(section => sectionObserver.observe(section));
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.06 });
      document.querySelectorAll(".section-head,.skill,.education,.experience").forEach(element => {
        element.classList.add("reveal");
        observer.observe(element);
      });
    }
  }
})();
