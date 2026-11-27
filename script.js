const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");
const navAnchors = document.querySelectorAll(".nav-links a");
const navItems = document.querySelectorAll(".nav-link");

menuToggle.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
  navLinks.classList.toggle("is-open", !isOpen);
});

function closeNavigation() {
  navLinks.classList.remove("is-open");
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Open navigation");
}

navAnchors.forEach((link) => link.addEventListener("click", closeNavigation));
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeNavigation();
});

if ("IntersectionObserver" in window) {
  const observedSections = [...document.querySelectorAll("main section[id]"), document.querySelector("#categories")];
  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      navItems.forEach((link) => {
        link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`);
      });
    });
  }, { rootMargin: "-30% 0px -60% 0px" });
  observedSections.forEach((section) => sectionObserver.observe(section));
}

const searchInput = document.querySelector("#book-search");
const filterButtons = document.querySelectorAll(".filter-button");
const bookCards = [...document.querySelectorAll(".book-card")];
const resultsCount = document.querySelector("#results-count");
const emptyState = document.querySelector("#empty-state");
let selectedCategory = "all";

function updateBooks() {
  const query = searchInput.value.trim().toLocaleLowerCase();
  let visibleCount = 0;

  bookCards.forEach((card) => {
    const matchesTitle = card.dataset.title.toLocaleLowerCase().includes(query);
    const matchesCategory = selectedCategory === "all" || card.dataset.category === selectedCategory;
    const isVisible = matchesTitle && matchesCategory;
    card.hidden = !isVisible;
    if (isVisible) visibleCount += 1;
  });

  resultsCount.textContent = `Showing ${visibleCount} ${visibleCount === 1 ? "book" : "books"}`;
  emptyState.hidden = visibleCount > 0;
}

searchInput.addEventListener("input", updateBooks);
filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    selectedCategory = button.dataset.category;
    filterButtons.forEach((filter) => {
      const isSelected = filter === button;
      filter.classList.toggle("is-selected", isSelected);
      filter.setAttribute("aria-pressed", String(isSelected));
    });
    updateBooks();
  });
});

document.addEventListener("keydown", (event) => {
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
    event.preventDefault();
    searchInput.focus();
  }
});
updateBooks();

const cartCount = document.querySelector(".cart-count");
const cartButton = document.querySelector(".cart-button");
const cartToast = document.querySelector("#cart-toast");
let cartItems = 0;
let toastTimeout;

document.querySelectorAll(".add-button").forEach((button) => {
  button.addEventListener("click", () => {
    cartItems += 1;
    cartCount.textContent = String(cartItems);
    cartButton.setAttribute("aria-label", `Shopping cart, ${cartItems} ${cartItems === 1 ? "item" : "items"}`);
    const bookTitle = button.closest(".book-card").dataset.title;
    cartToast.textContent = `${bookTitle} added to your bag.`;
    cartToast.classList.add("is-visible");
    window.clearTimeout(toastTimeout);
    toastTimeout = window.setTimeout(() => cartToast.classList.remove("is-visible"), 2400);
  });
});

const form = document.querySelector("#contact-form");
const formStatus = document.querySelector("#form-status");
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function showFieldError(field, message) {
  const error = document.querySelector(`#${field.id}-error`);
  field.setAttribute("aria-invalid", String(Boolean(message)));
  error.textContent = message;
}

form.querySelectorAll("input, textarea").forEach((field) => {
  field.addEventListener("input", () => {
    showFieldError(field, "");
    formStatus.classList.remove("is-success");
    formStatus.textContent = "We usually reply within two business days.";
  });
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const name = form.elements.name;
  const email = form.elements.email;
  const message = form.elements.message;
  const trimmedEmail = email.value.trim();

  showFieldError(name, name.value.trim() ? "" : "Please enter your name.");
  showFieldError(email, emailPattern.test(trimmedEmail) ? "" : "Please enter a valid email address.");
  showFieldError(message, message.value.trim() ? "" : "Please add a message.");

  const invalidField = form.querySelector('[aria-invalid="true"]');
  if (invalidField) {
    formStatus.classList.remove("is-success");
    formStatus.textContent = "Please check the highlighted fields and try again.";
    invalidField.focus();
    return;
  }

  formStatus.classList.add("is-success");
  formStatus.textContent = "Thanks for reaching out! This demo form doesn't send messages yet.";
  form.reset();
});

document.querySelector("#year").textContent = new Date().getFullYear();
