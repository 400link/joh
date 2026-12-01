const form = document.getElementById("passwordForm");
const passwordInput = document.getElementById("password");
const error = document.getElementById("error");
const gate = document.getElementById("gate");
const letterWrap = document.getElementById("letterWrap");
const backButton = document.getElementById("backButton");

form.addEventListener("submit", (event) => {
  event.preventDefault();
  if (passwordInput.value.trim().toLowerCase() === "sausage") {
    gate.classList.add("hidden");
    letterWrap.classList.remove("hidden");
    error.textContent = "";
  } else {
    error.textContent = "That isn't quite it. Try the hint again. ♡";
    passwordInput.value = "";
    passwordInput.focus();
  }
});

backButton.addEventListener("click", () => {
  letterWrap.classList.add("hidden");
  gate.classList.remove("hidden");
  passwordInput.value = "";
});
