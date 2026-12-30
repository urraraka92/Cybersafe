
const form = document.querySelector("#contactForm");
const result = document.querySelector("#result");

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const name = document.querySelector("#name").value.trim();
  const message = document.querySelector("#message").value.trim();

  if (!name || !message) {
    result.textContent = "Merci de remplir tous les champs.";
    return;
  }

  if (name.length > 40 || message.length > 500) {
    result.textContent = "Le texte est trop long.";
    return;
  }

  // textContent affiche le texte sans interpréter du HTML.
  result.textContent = `Merci ${name} ! Ton message a été préparé.`;

  form.reset();
});
