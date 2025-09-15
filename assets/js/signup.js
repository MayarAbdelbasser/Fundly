import { showError, clearError } from "./formValidation.js";

//define inputs
let form = document.querySelector(".signin__form");
let nameInput = document.querySelector("#name");
let emailInput = document.querySelector("#email");
let passwordInput = document.querySelector("#password");

//defines inputs containers
let nameInputContainer = document.querySelector(".signin__form__name");
let emailInputContainer = document.querySelector(".signin__form__email");
let passwordInputContainer = document.querySelector(".signin__form__password");

//clear error messages when start typing
clearError(nameInput, nameInputContainer);
clearError(emailInput, emailInputContainer);
clearError(passwordInput, passwordInputContainer);

//validate input values
//validate name input
let validName = false;
nameInput.addEventListener("change", () => {
  let name = nameInput.value.trim();
  if (name.length >= 6 && /^[A-Za-z\s]+$/.test(name)) {
    validName = true;
  } else {
    let errorMessage = nameInputContainer.querySelector(".requiredField");
    errorMessage.textContent = "Please enter a valid name. ";
    errorMessage.style.display = "block";
    nameInput.classList.add("required");
    validName = false;
  }
});

//validate email input
let validEmail = false;
emailInput.addEventListener("change", () => {
  if (!/^\S+@\S+\.\S+$/.test(emailInput.value)) {
    let errorMessage = emailInputContainer.querySelector(".requiredField");
    errorMessage.textContent = "Please enter a valid email. ";
    errorMessage.style.display = "block";
    emailInput.classList.add("required");
    validEmail = false;
  } else {
    validEmail = true;
  }
});

//validate password input
let validPassword = false;
const showNotValidMsg = function (inputContainer, msg, input) {
  let errorMessage = inputContainer.querySelector(".requiredField");
  errorMessage.textContent = msg;
  errorMessage.style.display = "block";
  input.classList.add("requiredRequirements");
};
const validCondition = function (conditionElement, condition) {
  if (condition) {
    conditionElement.classList.remove("dot", "not-valid");
    conditionElement.classList.add("valid");
  } else {
    conditionElement.classList.remove("dot", "valid");
    conditionElement.classList.add("not-valid");
  }
};
passwordInput.addEventListener("input", () => {
  if (passwordInput.value.trim() === "") {
    let listItems = passwordInputContainer.querySelectorAll("li");
    listItems.forEach((li) => {
      li.classList.remove("valid", "not-valid");
      li.classList.add("dot");
    });
  } else {
    let lowercase = passwordInputContainer.querySelector(".lowercase");
    validCondition(lowercase, /[a-z]/.test(passwordInput.value));

    let uppercase = passwordInputContainer.querySelector(".uppercase");
    validCondition(uppercase, /[A-Z]/.test(passwordInput.value));

    let length = passwordInputContainer.querySelector(".length");
    validCondition(length, passwordInput.value.trim().length >= 12);

    let number = passwordInputContainer.querySelector(".number");
    validCondition(number, /\d/.test(passwordInput.value));

    let symbol = passwordInputContainer.querySelector(".symbol");
    validCondition(symbol, /[\p{S}\p{P}]/u.test(passwordInput.value));
    validPassword =
      /[a-z]/.test(passwordInput.value) &&
      /[A-Z]/.test(passwordInput.value) &&
      passwordInput.value.trim().length >= 12 &&
      /\d/.test(passwordInput.value) &&
      /[\p{S}\p{P}]/u.test(passwordInput.value);
  }
  if (validPassword) {
    passwordInput.classList.remove("requiredRequirements");
    let errorMessage = passwordInputContainer.querySelector(".requiredField");
    errorMessage.textContent = "";
    errorMessage.style.display = "none";
  } else {
    showNotValidMsg(
      passwordInputContainer,
      "Value does not comply with requirements",
      passwordInput
    );
  }
});

//show and hide password
let showPasswordIcon = document.querySelector(".showPassword");
let hidePasswordIcon = document.querySelector(".hidePassword");

const togglePassword = function (icon, newIcon, type) {
  //hide icon
  icon.classList.remove("active");
  //show new icons
  newIcon.classList.add("active");
  //change input  type
  passwordInput.setAttribute("type", type);
};

showPasswordIcon.addEventListener("click", () => {
  togglePassword(showPasswordIcon, hidePasswordIcon, "text");
});
hidePasswordIcon.addEventListener("click", () => {
  togglePassword(hidePasswordIcon, showPasswordIcon, "password");
});

//fetch data to register

form.addEventListener("submit", (e) => {
  e.preventDefault();
  let name = nameInput.value.trim().toLowerCase();
  let email = emailInput.value.trim();
  let password = passwordInput.value.trim();
  //   show error messages if any input is empty
  if (name === "") {
    showError(nameInput, nameInputContainer);
  }
  if (email === "") {
    showError(emailInput, emailInputContainer);
  }
  if (password === "") {
    showError(passwordInput, passwordInputContainer);
    return;
  }
  //user resgiter
  let validForm = validName && validEmail && validPassword;
  if (validForm) {
    console.log(name, email, password);
    let fetchData = async () => {
      try {
        let response = await fetch("http://localhost:3000/register", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            name: name,
            role: "user",
            isActive: true,
            email: email,
            password: password,
          }),
        });
        if (!response.ok) {
          Swal.fire({
            title: "Error!",
            text: "Email already exits. Please enter another email.",
            icon: "error",
            confirmButtonText: "OK",
          });
          return;
        }
        let data = await response.json();
        localStorage.setItem("token", data.accessToken);
        localStorage.setItem("user", JSON.stringify(data.user));

        //return to the page
        location.href = localStorage.getItem("page");
      } catch (err) {
        invalidBox.style.display = "block";
      }
    };

    fetchData();
  }
});
