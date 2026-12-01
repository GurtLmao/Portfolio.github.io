
const toggle = document.querySelector(".nav__toggle");
const links = document.querySelector(".nav__links");

toggle.addEventListener("click", () => {
  const isOpen = links.classList.toggle("open");
  toggle.setAttribute("aria-expanded", isOpen);
});


links.querySelectorAll("a").forEach((link) =>
  link.addEventListener("click", () => {
    links.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
  })
);


const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 }
);
document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));


document.querySelectorAll(".scroller__btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    const row = document.getElementById("scroller-" + btn.dataset.scroll);
    row.scrollBy({ left: row.clientWidth * 0.8 * Number(btn.dataset.dir) });
  });
});


function showPlaceholder(img) {
  const fileName = img.getAttribute("src");
  const box = document.createElement("div");
  box.className = "img-missing" + (img.classList.contains("art__img") ? " art__img" : "");
  box.innerHTML = "No image yet<br><small>add " + fileName + "</small>";
  img.replaceWith(box);
}

document.querySelectorAll(".art__img, .card__thumb img").forEach((img) => {
  if (img.complete && img.naturalWidth === 0) {
    showPlaceholder(img);                     
  } else {
    img.addEventListener("error", () => showPlaceholder(img));
  }
});


document.querySelectorAll(".flip").forEach((card) => {
  const front = card.querySelector(".flip__front");
  const back = card.querySelector(".flip__back");
  back.inert = true;                          
  card.querySelectorAll(".flip__btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const flipped = card.classList.toggle("flipped");
      front.inert = flipped;
      back.inert = !flipped;
      (flipped ? back : front).querySelector(".flip__btn").focus({ preventScroll: true });
    });
  });
});

document.getElementById("year").textContent = new Date().getFullYear();
