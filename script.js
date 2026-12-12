// Mobile navigation and account links
const drawer = document.querySelector("#drawer");
const openButton = document.querySelector('[aria-label="Open menu"]');
const closeButton = document.querySelector('[aria-label="Close menu"]');
const menu = document.querySelector("#login-options");
let trigger;
function hideLogin() {
  menu.hidden = true;
  trigger?.setAttribute("aria-expanded", "false");
  trigger = null;
}
function toggleDrawer(open) {
  hideLogin();
  drawer.classList.toggle("hidden", !open);
  drawer.setAttribute("aria-hidden", !open);
  openButton.setAttribute("aria-expanded", open);
  document.body.style.overflow = open ? "hidden" : "";
  if (open) closeButton.focus();
  else openButton.focus();
}
openButton.onclick = () => toggleDrawer(true);
closeButton.onclick = () => toggleDrawer(false);
drawer.onclick = (e) => {
  if (!closeButton.parentElement.parentElement.contains(e.target))
    toggleDrawer(false);
};
document.querySelectorAll('[aria-label="Sign In"]').forEach((button) => {
  button.onclick = () => {
    const wasOpen = trigger === button;
    hideLogin();
    if (wasOpen) return;
    trigger = button;
    button.setAttribute("aria-expanded", "true");
    const rect = button.getBoundingClientRect();
    menu.hidden = false;
    menu.style.left = Math.max(8, rect.right - menu.offsetWidth) + "px";
    menu.style.top =
      (rect.bottom + menu.offsetHeight + 8 > innerHeight
        ? rect.top - menu.offsetHeight - 4
        : rect.bottom + 4) + "px";
    menu.querySelector("a").focus({ preventScroll: true });
  };
});
document.addEventListener("click", (e) => {
  if (!menu.contains(e.target) && !trigger?.contains(e.target)) hideLogin();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    if (trigger) {
      trigger.focus();
      hideLogin();
    } else if (!drawer.classList.contains("hidden")) toggleDrawer(false);
  }
});
window.addEventListener("resize", () => {
  hideLogin();
  if (innerWidth >= 768 && !drawer.classList.contains("hidden"))
    toggleDrawer(false);
});

// Expand one answer at a time
const questions = document.querySelectorAll(".faq");
questions.forEach(
  (q) =>
    (q.onclick = () => {
      const expand = q.getAttribute("aria-expanded") !== "true";
      questions.forEach((button) => {
        const active = expand && button === q;
        button.setAttribute("aria-expanded", active);
        button.nextElementSibling.style.gridTemplateRows = active
          ? "1fr"
          : "0fr";
        button.nextElementSibling.style.opacity = active ? 1 : 0;
        button.querySelector("svg").style.transform = active
          ? "rotate(180deg)"
          : "";
      });
    }),
);

// Testimonials
const dots = [...document.querySelectorAll('[aria-label^="Go to slide"]')];
const cards = [...dots[0].parentElement.previousElementSibling.children];
let current = dots.findIndex(
  (dot) => dot.getAttribute("aria-current") === "true",
);
const inactive = current === 0 ? 1 : 0;
const cardStyles = [cards[inactive].className, cards[current].className];
const dotStyles = [
  dots[inactive].firstElementChild.className,
  dots[current].firstElementChild.className,
];
function selectSlide(index) {
  current = index;
  cards.forEach((card, i) => {
    card.className = cardStyles[Number(i === index)];
    dots[i].setAttribute("aria-current", i === index);
    dots[i].firstElementChild.className = dotStyles[Number(i === index)];
  });
}
dots.forEach((dot, i) => {
  dot.onclick = cards[i].onclick = () => selectSlide(i);
});
if (!matchMedia("(prefers-reduced-motion: reduce)").matches)
  setInterval(() => {
    if (!cards[0].parentElement.matches(":hover"))
      selectSlide((current + 1) % cards.length);
  }, 5000);

// This standalone copy has no subscription backend.
document.querySelector("form").onsubmit = (e) => {
  e.preventDefault();
  e.currentTarget.querySelector("[role=status]").hidden = false;
};
const email = document.querySelector("form input[type=email]");
email.addEventListener("input", () => {
  email.form.querySelector("button").disabled = !email.value.trim();
});
