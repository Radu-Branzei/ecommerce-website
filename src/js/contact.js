document.addEventListener("DOMContentLoaded", () => {
  const form = document.querySelector(".contact-form");
  if (!form) return;

  console.log("Contact form script loaded");

  const inputs = form.querySelectorAll("input, textarea");

  console.log("Form inputs found:", inputs);

  const messageContainer = form.querySelector(".form-message");
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    let isValid = true;
    let emailValid = true;

    inputs.forEach((input) => {
      const value = input.value.trim();
      const isEmail = input.type === "email";
      const isInvalidEmail = isEmail && !emailRegex.test(value);
      const isInvalidText = !isEmail && !value;

      if (isInvalidEmail) {
        input.style.border = "2px solid #b92770";
        emailValid = false;
      } else if (isInvalidText) {
        input.style.border = "2px solid #b92770";
        isValid = false;
      } else {
        input.style.border = "1px solid #ccc";
      }
    });

    if (!isValid) {
      messageContainer.textContent = "Please fill out all the fields.";
      messageContainer.style.color = "red";
    } else if (!emailValid) {
      messageContainer.textContent = "Please enter a valid email address.";
      messageContainer.style.color = "red";
    } else {
      messageContainer.textContent = "Message successfully sent.";
      messageContainer.style.color = "green";
    }
  });

  inputs.forEach((input) => {
    input.addEventListener("input", () => {
      input.style.border = "1px solid #ccc";
      messageContainer.textContent = "";
    });
  });
});
