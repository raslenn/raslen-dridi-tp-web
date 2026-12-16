document.addEventListener("DOMContentLoaded", () => {
  // 1. Mode sombre / clair avec persistance localStorage
  const themeToggle = document.getElementById("theme-toggle");
  const savedTheme = localStorage.getItem("cv_theme");

  const applyTheme = (isDark) => {
    document.body.classList.toggle("dark-mode", isDark);
    themeToggle.setAttribute("aria-pressed", String(isDark));
    themeToggle.textContent = isDark ? "Mode clair" : "Mode sombre";
  };

  if (savedTheme === "dark") {
    applyTheme(true);
  }

  themeToggle.addEventListener("click", () => {
    const isDark = !document.body.classList.contains("dark-mode");
    applyTheme(isDark);
    localStorage.setItem("cv_theme", isDark ? "dark" : "light");
  });

  // 2. Bouton "Retour en haut"
  const backToTopBtn = document.getElementById("back-to-top");

  window.addEventListener("scroll", () => {
    backToTopBtn.hidden = window.scrollY < 280;
  });

  backToTopBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  // 3. Animation des barres de compétences à l'apparition
  const progressBars = document.querySelectorAll(".progress-fill");
  const animateSkills = () => {
    progressBars.forEach((bar) => {
      const level = bar.getAttribute("data-level") || "0";
      bar.style.width = `${level}%`;
    });
  };

  if ("IntersectionObserver" in window) {
    const skillsSection = document.getElementById("skills-list");
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateSkills();
            obs.disconnect();
          }
        });
      },
      { threshold: 0.2 }
    );
    observer.observe(skillsSection);
  } else {
    animateSkills();
  }

  // 4. Validation côté client du formulaire de contact
  const form = document.getElementById("contact-form");
  const nameInput = document.getElementById("contact-name");
  const emailInput = document.getElementById("contact-email");
  const messageInput = document.getElementById("contact-message");
  const errName = document.getElementById("err-name");
  const errEmail = document.getElementById("err-email");
  const errMessage = document.getElementById("err-message");
  const formStatus = document.getElementById("form-status");

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    let isValid = true;
    formStatus.textContent = "";
    formStatus.className = "form-status";

    const nameVal = nameInput.value.trim();
    if (nameVal.length < 2) {
      errName.textContent = "Veuillez saisir votre nom (au moins 2 caractères).";
      nameInput.classList.add("invalid");
      isValid = false;
    } else {
      errName.textContent = "";
      nameInput.classList.remove("invalid");
    }

    const emailVal = emailInput.value.trim();
    if (!emailRegex.test(emailVal)) {
      errEmail.textContent = "Veuillez saisir une adresse email valide.";
      emailInput.classList.add("invalid");
      isValid = false;
    } else {
      errEmail.textContent = "";
      emailInput.classList.remove("invalid");
    }

    const msgVal = messageInput.value.trim();
    if (msgVal.length < 10) {
      errMessage.textContent = "Votre message doit contenir au moins 10 caractères.";
      messageInput.classList.add("invalid");
      isValid = false;
    } else {
      errMessage.textContent = "";
      messageInput.classList.remove("invalid");
    }

    if (isValid) {
      formStatus.textContent = `Merci ${nameVal}, votre message a bien été validé !`;
      formStatus.classList.add("success");
      form.reset();
    } else {
      formStatus.textContent = "Veuillez corriger les champs signalés.";
      formStatus.classList.add("error");
    }
  });
});
