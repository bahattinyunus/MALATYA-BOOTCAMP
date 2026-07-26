const header = document.querySelector("[data-header]");
const navToggle = document.querySelector("[data-nav-toggle]");
const nav = document.querySelector(".nav");
const reveals = document.querySelectorAll(".reveal");
const isSolidHeader = header?.classList.contains("is-solid");

const onScroll = () => {
  if (!header || isSolidHeader) return;
  header.classList.toggle("is-scrolled", window.scrollY > 24);
};

navToggle?.addEventListener("click", () => {
  const open = nav?.classList.toggle("is-open");
  navToggle.setAttribute("aria-label", open ? "Menüyü kapat" : "Menüyü aç");
});

nav?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("is-open");
    navToggle?.setAttribute("aria-label", "Menüyü aç");
  });
});

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.16, rootMargin: "0px 0px -6% 0px" }
  );

  reveals.forEach((el, index) => {
    el.style.transitionDelay = `${Math.min(index % 5, 4) * 70}ms`;
    observer.observe(el);
  });
} else {
  reveals.forEach((el) => el.classList.add("is-visible"));
}

/* Place category filters */
const filterBar = document.querySelector("[data-filter-bar]");
const spots = document.querySelectorAll("[data-spots] .spot");
const filterEmpty = document.querySelector("[data-filter-empty]");

filterBar?.addEventListener("click", (event) => {
  const btn = event.target.closest("[data-filter]");
  if (!btn) return;

  const filter = btn.dataset.filter;
  filterBar.querySelectorAll("[data-filter]").forEach((el) => {
    el.classList.toggle("is-active", el === btn);
  });

  let visible = 0;
  spots.forEach((spot) => {
    const cats = (spot.dataset.category || "").split(/\s+/);
    const show = filter === "all" || cats.includes(filter);
    spot.hidden = !show;
    if (show) visible += 1;
  });

  if (filterEmpty) filterEmpty.hidden = visible > 0;
});

/* Season switcher */
const seasonSwitch = document.querySelector("[data-season-switch]");

seasonSwitch?.addEventListener("click", (event) => {
  const btn = event.target.closest("[data-season]");
  if (!btn) return;

  const season = btn.dataset.season;
  seasonSwitch.querySelectorAll("[data-season]").forEach((el) => {
    const active = el === btn;
    el.classList.toggle("is-active", active);
    el.setAttribute("aria-selected", active ? "true" : "false");
  });

  seasonSwitch.querySelectorAll("[data-season-panel]").forEach((panel) => {
    const match = panel.dataset.seasonPanel === season;
    panel.classList.toggle("is-active", match);
    panel.hidden = !match;
  });
});

window.addEventListener("scroll", onScroll, { passive: true });
onScroll();
