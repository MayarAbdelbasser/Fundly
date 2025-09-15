import { showError, clearError } from "./formValidation.js";

let form = document.querySelector(".signin__form");
let emailInput = document.querySelector("#email");
let passwordInput = document.querySelector("#password");

let emailInputContainer = document.querySelector(".signin__form__email");
let passwordInputContainer = document.querySelector(".signin__form__password");

clearError(emailInput, emailInputContainer);
clearError(passwordInput, passwordInputContainer);

//fetch data
let invalidBox = document.querySelector(".invalid");
let fetchData = async () => {
  try {
    let response = await fetch(" http://localhost:3000/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email: emailInput.value.trim(),
        password: passwordInput.value.trim(),
      }),
    });

    if (!response.ok) {
      invalidBox.style.display = "block";
      return;
    }
    invalidBox.style.display = "none";
    let data = await response.json();
    localStorage.setItem("token", data.accessToken);
    localStorage.setItem("user", JSON.stringify(data.user));
    if (data.user.isActive == true && data.user.role == "user") {
      location.href = localStorage.getItem("page");
    } else if (data.user.isActive == true && data.user.role == "admin") {
      location.href = "/pages/dashboard.html";
    } else if (data.user.isActive == false) {
      Swal.fire({
        title: "Error!",
        text: "Your account has been banned, if you think there is a mistake contact admins!",
        icon: "error",
        confirmButtonColor: "#3175b4",
      });
    }
  } catch (err) {
    console.log(err);
  }
};

form.addEventListener("submit", (e) => {
  e.preventDefault();

  // show error messages if any input is empty
  if (emailInput.value.trim() === "") {
    showError(emailInput, emailInputContainer);
  }
  if (passwordInput.value.trim() === "") {
    showError(passwordInput, passwordInputContainer);
    return;
  }
  //fetch data

  fetchData();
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
