const header = document.querySelector("[data-header]");
const nav = document.querySelector("#site-nav");
const navToggle = document.querySelector(".nav-toggle");
const navToggleLabel = navToggle.querySelector(".sr-only");
const navLinks = [...nav.querySelectorAll('a[href^="#"]')];
const demoForm = document.querySelector("[data-demo-form]");
const formStatus = document.querySelector(".form-status");
const dialog = document.querySelector("[data-project-dialog]");
const revealItems = document.querySelectorAll("[data-reveal]");
const requiredFields = [...demoForm.querySelectorAll("[required]")];

const projects = {
  courtyard: {
    kicker: "Living · Storage · Material palette",
    title: "Courtyard House",
    copy: "A fictional home organised around daylight, a quiet material palette, and a stronger connection between the living room and courtyard.",
    brief: "Make the main room feel calmer without losing useful storage.",
    response: "Full-height joinery holds daily clutter while open shelves keep the room light. The long bench gives the blank wall a practical purpose."
  },
  "blue-arch": {
    kicker: "Dining · Storage · Family seating",
    title: "Blue Arch Apartment",
    copy: "A fictional compact dining room designed to seat family comfortably and keep serving pieces close without crowding the circulation route.",
    brief: "Fit flexible dining and storage into a tight shared space.",
    response: "A built-in bench uses the wall efficiently. The blue arch gives the connected rooms one clear visual thread."
  },
  "window-seat": {
    kicker: "Bedroom · Wardrobe · Compact planning",
    title: "Window Seat Home",
    copy: "A fictional bedroom that turns an awkward window wall into useful storage and a quiet place to sit.",
    brief: "Add storage without making a compact room feel overbuilt.",
    response: "The wardrobe, open niche, and window drawers form one continuous storage wall. A low bed keeps sight lines open."
  }
};

function closeMenu() {
  nav.classList.remove("is-open");
  navToggle.setAttribute("aria-expanded", "false");
  navToggleLabel.textContent = "Open menu";
  document.body.classList.remove("nav-open");
}

navToggle.addEventListener("click", () => {
  const willOpen = navToggle.getAttribute("aria-expanded") !== "true";
  navToggle.setAttribute("aria-expanded", String(willOpen));
  navToggleLabel.textContent = willOpen ? "Close menu" : "Open menu";
  nav.classList.toggle("is-open", willOpen);
  document.body.classList.toggle("nav-open", willOpen);
});

nav.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeMenu));

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && nav.classList.contains("is-open")) closeMenu();
});

function updateHeaderAndNavigation() {
  header.classList.toggle("is-scrolled", window.scrollY > 64);
  const marker = window.scrollY + window.innerHeight * 0.35;
  let currentId = "";

  document.querySelectorAll("main section[id]").forEach((section) => {
    if (section.offsetTop <= marker) currentId = section.id;
  });

  navLinks.forEach((link) => {
    const isCurrent = link.getAttribute("href") === `#${currentId}`;
    if (isCurrent) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  });
}

window.addEventListener("scroll", updateHeaderAndNavigation, { passive: true });
window.addEventListener("resize", updateHeaderAndNavigation);
updateHeaderAndNavigation();

document.querySelectorAll("[data-project]").forEach((button) => {
  button.addEventListener("click", () => {
    const project = projects[button.dataset.project];
    if (!project) return;
    dialog.querySelector("[data-dialog-kicker]").textContent = project.kicker;
    dialog.querySelector("[data-dialog-title]").textContent = project.title;
    dialog.querySelector("[data-dialog-copy]").textContent = project.copy;
    dialog.querySelector("[data-dialog-brief]").textContent = project.brief;
    dialog.querySelector("[data-dialog-response]").textContent = project.response;
    dialog.showModal();
  });
});

dialog.querySelector("[data-dialog-close]").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", (event) => {
  const bounds = dialog.getBoundingClientRect();
  const outside = event.clientX < bounds.left || event.clientX > bounds.right
    || event.clientY < bounds.top || event.clientY > bounds.bottom;
  if (outside) dialog.close();
});

function errorFor(field) {
  return document.querySelector(`#${field.id}-error`);
}

function validationMessage(field) {
  if (field.validity.valid) return "";
  if (field.id === "name") return "Enter your name to continue.";
  if (field.id === "phone") {
    if (field.validity.valueMissing) return "Enter a phone or WhatsApp number to continue.";
    return "Use 7–20 digits. Spaces, +, brackets, and hyphens are accepted.";
  }
  if (field.id === "city") return "Enter the project city to continue.";
  if (field.id === "project") return "Choose the type of project you are planning.";
  if (field.id === "consent") return "Confirm that you want to preview the fictional response.";
  return "Check this field and try again.";
}

function updateFieldState(field) {
  const message = validationMessage(field);
  const error = errorFor(field);
  field.setAttribute("aria-invalid", String(Boolean(message)));
  if (error) error.textContent = message;
  return !message;
}

requiredFields.forEach((field) => {
  const eventName = field.matches("select, [type='checkbox']") ? "change" : "input";
  field.addEventListener(eventName, () => {
    if (field.getAttribute("aria-invalid") === "true") updateFieldState(field);
  });
});

demoForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const firstInvalid = requiredFields.find((field) => !updateFieldState(field));

  if (firstInvalid) {
    const details = firstInvalid.closest("details");
    if (details) details.open = true;
    firstInvalid.focus();
    formStatus.textContent = "Please correct the highlighted field. Your entries are still here.";
    return;
  }

  formStatus.textContent = "Preview complete. No information was sent or stored.";
});

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      revealObserver.unobserve(entry.target);
    });
  }, { threshold: 0.12 });

  revealItems.forEach((item) => revealObserver.observe(item));

} else {
  revealItems.forEach((item) => item.classList.add("is-visible"));
}

document.querySelector("[data-year]").textContent = new Date().getFullYear();
