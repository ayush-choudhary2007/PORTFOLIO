// Mobile menu
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");
menuBtn.addEventListener("click", () => {
  const open = navLinks.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", open);
});
navLinks.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => navLinks.classList.remove("open")));

// Scroll reveal
const io = new IntersectionObserver(
  (entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("visible"); io.unobserve(e.target); } }),
  { threshold: 0.05 }
);
document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

// Lightbox (project shots + certificates)
const lb = document.getElementById("lightbox");
const lbImg = lb.querySelector("img");
document.addEventListener("click", (e) => {
  const im = e.target.closest("[data-zoom]");
  if (im) { lbImg.src = im.src; lb.classList.add("open"); }
  else if (e.target.closest("#lightbox")) lb.classList.remove("open");
});
document.addEventListener("keydown", (e) => e.key === "Escape" && lb.classList.remove("open"));

// Project tabs
document.querySelectorAll(".tab").forEach((t) =>
  t.addEventListener("click", () => {
    document.querySelectorAll(".tab").forEach((x) => x.classList.toggle("active", x === t));
    document.querySelectorAll(".shot").forEach((s) => s.classList.toggle("hide", s.dataset.group !== t.dataset.group));
  })
);

// Certificate rows: arrow buttons (hidden when everything already fits)
document.querySelectorAll(".row-nav button").forEach((b) =>
  b.addEventListener("click", () =>
    b.closest(".cert-group").querySelector(".cert-row").scrollBy({ left: b.dataset.dir * 380, behavior: "smooth" })
  )
);
function toggleArrows() {
  document.querySelectorAll(".cert-group").forEach((g) => {
    const row = g.querySelector(".cert-row");
    g.querySelector(".row-nav").style.display = row.scrollWidth > row.clientWidth + 4 ? "flex" : "none";
  });
}
addEventListener("resize", toggleArrows);
addEventListener("load", toggleArrows);
