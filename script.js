// Simple & beginner-friendly JavaScript for Atul Lokhande's Portfolio

// 1. Show current year in the footer
document.getElementById("year").textContent = new Date().getFullYear();

// 2. Mobile menu toggle
const menuBtn = document.getElementById("menu-btn");
const mobileMenu = document.getElementById("mobile-menu");

menuBtn.addEventListener("click", function () {
  const isHidden = mobileMenu.hidden;
  mobileMenu.hidden = !isHidden;
  menuBtn.setAttribute("aria-expanded", String(isHidden));
});

// Close mobile menu when a link is clicked
mobileMenu.querySelectorAll("a").forEach(function (link) {
  link.addEventListener("click", function () {
    mobileMenu.hidden = true;
    menuBtn.setAttribute("aria-expanded", "false");
  });
});

// 3. Print / Save as PDF button
document.getElementById("print-btn").addEventListener("click", function () {
  window.print();
});

// 4. Helper to show a small popup message (toast)
const toast = document.getElementById("toast");
let toastTimer;

function showToast(message) {
  toast.textContent = message;
  toast.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(function () {
    toast.hidden = true;
  }, 3000);
}

// 5. Project category filter buttons
const filterButtons = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");

filterButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    const selected = button.getAttribute("data-filter");

    // Highlight active button
    filterButtons.forEach(function (btn) {
      btn.classList.remove("active");
    });
    button.classList.add("active");

    // Show matching project cards
    projectCards.forEach(function (card) {
      const category = card.getAttribute("data-category");
      card.hidden = selected !== "all" && category !== selected;
    });
  });
});

// 6. Copy email or phone number to clipboard
document.querySelectorAll(".copy-btn").forEach(function (button) {
  button.addEventListener("click", function () {
    const value = button.getAttribute("data-copy");
    navigator.clipboard.writeText(value).then(
      function () {
        showToast("Copied: " + value);
      },
      function () {
        showToast("Contact: " + value);
      }
    );
  });
});

// 7. Open updated external links in a new tab, or remind user if still "#"
document.querySelectorAll(".placeholder-link").forEach(function (link) {
  if (link.getAttribute("href") !== "#") {
    link.setAttribute("target", "_blank");
    link.setAttribute("rel", "noopener noreferrer");
  }

  link.addEventListener("click", function (event) {
    if (link.getAttribute("href") === "#") {
      event.preventDefault();
      const label = link.getAttribute("data-label") || "this link";
      showToast("Open index.html and replace '#' with your " + label + " URL.");
    }
  });
});

// 8. Simple contact form (opens user's default email app)
const contactForm = document.getElementById("contact-form");
const formNote = document.getElementById("form-note");

contactForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  if (!name || !email || !message) {
    formNote.textContent = "Please fill out all fields.";
    return;
  }

  const subject = encodeURIComponent("Portfolio Message from " + name);
  const body = encodeURIComponent("Hi Atul,\n\n" + message + "\n\nFrom: " + name + " (" + email + ")");

  formNote.textContent = "Opening your email app...";
  window.location.href = "mailto:atullokhande183@gmail.com?subject=" + subject + "&body=" + body;
});
