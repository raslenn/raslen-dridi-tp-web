document.addEventListener("DOMContentLoaded", () => {
  // Menu hamburger responsive
  const menuToggle = document.getElementById("menu-toggle");
  const mainNav = document.getElementById("main-nav");

  menuToggle.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  mainNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mainNav.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });

  // Validation du formulaire de réservation
  const form = document.getElementById("reservation-form");
  const nameInput = document.getElementById("res-name");
  const dateInput = document.getElementById("res-date");
  const guestsInput = document.getElementById("res-guests");
  const errName = document.getElementById("err-res-name");
  const errDate = document.getElementById("err-res-date");
  const errGuests = document.getElementById("err-res-guests");
  const feedback = document.getElementById("res-feedback");

  const todayStr = new Date().toISOString().split("T")[0];
  dateInput.min = todayStr;

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    let valid = true;
    feedback.textContent = "";
    feedback.className = "res-feedback";

    const nameVal = nameInput.value.trim();
    if (nameVal.length < 2) {
      errName.textContent = "Veuillez indiquer un nom valide.";
      nameInput.classList.add("invalid");
      valid = false;
    } else {
      errName.textContent = "";
      nameInput.classList.remove("invalid");
    }

    const dateVal = dateInput.value;
    if (!dateVal || dateVal < todayStr) {
      errDate.textContent = "Choisissez une date à partir d'aujourd'hui.";
      dateInput.classList.add("invalid");
      valid = false;
    } else {
      errDate.textContent = "";
      dateInput.classList.remove("invalid");
    }

    const guestsVal = Number(guestsInput.value);
    if (!Number.isInteger(guestsVal) || guestsVal < 1 || guestsVal > 20) {
      errGuests.textContent = "Indiquez un nombre entre 1 et 20 personnes.";
      guestsInput.classList.add("invalid");
      valid = false;
    } else {
      errGuests.textContent = "";
      guestsInput.classList.remove("invalid");
    }

    if (valid) {
      feedback.textContent = `Réservation confirmée pour ${nameVal} (${guestsVal} personne(s) le ${dateVal}).`;
      feedback.classList.add("success");
      form.reset();
      guestsInput.value = "2";
    } else {
      feedback.textContent = "Merci de corriger les erreurs ci-dessus.";
      feedback.classList.add("error");
    }
  });
});
