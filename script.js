const navToggle = document.querySelector(".nav-toggle");
const nav = document.querySelector(".primary-nav");

navToggle?.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  navToggle.setAttribute("aria-expanded", String(isOpen));
});

nav?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    navToggle?.setAttribute("aria-expanded", "false");
  });
});

document.querySelectorAll(".faq-question").forEach((button) => {
  button.addEventListener("click", () => {
    const item = button.closest(".faq-item");
    const isOpen = item.classList.toggle("open");
    button.setAttribute("aria-expanded", String(isOpen));
  });
});

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

document.querySelectorAll(".reveal").forEach((element) => revealObserver.observe(element));

document.getElementById("year").textContent = new Date().getFullYear();

const waitlistForm = document.getElementById("waitlist-form");
const waitlistEmail = document.getElementById("waitlist-email");
const formStatus = document.getElementById("form-status");

waitlistForm?.addEventListener("submit", (event) => {
  event.preventDefault();

  if (!waitlistEmail.checkValidity()) {
    waitlistEmail.reportValidity();
    return;
  }

  const email = waitlistEmail.value.trim();
  const subject = encodeURIComponent("Join the dotbox waitlist");
  const body = encodeURIComponent(
    `Hi dotbox!\n\nPlease add me to the waitlist.\n\nEmail: ${email}\n\nThank you!`
  );

  formStatus.textContent = "Opening your email app…";
  window.location.href = `mailto:info@dotbox.app?subject=${subject}&body=${body}`;

  window.setTimeout(() => {
    formStatus.textContent = "Email not open? You can also write to info@dotbox.app.";
  }, 1800);
});
