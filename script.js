const contactButton = document.getElementById("contact-button");
const formNote = document.getElementById("form-note");

if (contactButton && formNote) {
  contactButton.addEventListener("click", () => {
    formNote.textContent =
      "Thanks. Connect this button to your preferred intake flow and this section can become a live consultation form.";
    formNote.classList.add("is-success");
  });
}
