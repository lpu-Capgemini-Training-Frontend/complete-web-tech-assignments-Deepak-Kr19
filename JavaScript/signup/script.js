const form = document.getElementById("form");
const username = document.getElementById("username");
const email = document.getElementById("email");
const password = document.getElementById("password");
const confirmPassword = document.getElementById("confirmPassword");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  validateUsername();
  validateEmail();
  validatePassword();
  validateConfirmPassword();
});

function validateUsername() {
  const value = username.value.trim();
  if (value.length < 3 || value.length > 25) {
    setError(username, "userError");
  } else {
    setSuccess(username, "userError");
  }
}

function validateEmail() {
  const value = email.value.trim();
  const pattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

  if (!pattern.test(value)) {
    //.test() is a built-in method of Regular Expressions (RegEx) in JavaScript. It is used to test whether a pattern exists in a specified string. It returns true if the pattern is found, and false otherwise.
    setError(email, "emailError");
  } else {
    setSuccess(email, "emailError");
  }
}

function validatePassword() {
  const value = password.value.trim();
  const pattern = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*]).{8,}$/;

  //(?=.*[a-z]) => “Check if the string contains at least one lowercase letter anywhere”
  //.{8,} => “Check if the string is at least 8 characters long”

  if (!pattern.test(value)) {
    setError(password, "passError");
  } else {
    setSuccess(password, "passError");
  }
}

function validateConfirmPassword() {
  if (
    confirmPassword.value !== password.value ||
    confirmPassword.value === ""
  ) {
    setError(confirmPassword, "confirmError");
  } else {
    setSuccess(confirmPassword, "confirmError");
  }
}

function setError(input, errorId) {
  input.classList.add("error"); //classList is used to add or remove classes from an element.
  input.classList.remove("success");
  document.getElementById(errorId).classList.add("show");
}

function setSuccess(input, errorId) {
  input.classList.add("success");
  input.classList.remove("error");
  document.getElementById(errorId).classList.remove("show");
}
