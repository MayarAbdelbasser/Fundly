// toggle nav
let navToggle = document.querySelector(".header__toggle");
let header = document.querySelector(".header");
let nav = document.querySelector(".nav");

navToggle.addEventListener("click", () => {
  navToggle.classList.toggle("header__toggle--active");
  nav.classList.toggle("nav--active");
});

let signin = document.querySelector(".header__btns__signin");
signin.addEventListener("click", () => {
  localStorage.setItem("page", "/index.html");
  location.href = "/pages/signin.html";
});

let btnContainer = document.querySelector(".header__btns");

document.addEventListener("DOMContentLoaded", () => {
  if (localStorage.getItem("token")) {
    let anonymous = btnContainer.querySelector(".header__btns__anonymous");
    anonymous.classList.remove("header__btns__active");
    let profile = btnContainer.querySelector(".header__btns__profile");
    profile.classList.add("header__btns__active");
  }
});

//show profile dropdown menu
let headerProfileBtn = document.querySelector(".dropdown");
let headerProfileArrow = document.querySelector(".header__btns__arrow-up");
let headerProfileDropdownActive = false;

headerProfileBtn.addEventListener("click", function myFunction() {
  document.getElementById("myDropdown").classList.toggle("show");
  headerProfileArrow.classList.toggle("rotate");
  headerProfileDropdownActive = !headerProfileDropdownActive;
  activeDropDown();
});

// Close the profile dropdown menu if the user clicks outside of it
window.addEventListener("click", function (event) {
  if (!event.target.closest(".dropdown")) {
    let dropdown = document.querySelector(".dropdown-content");
    if (dropdown.classList.contains("show")) {
      dropdown.classList.remove("show");
    }
    headerProfileDropdownActive = !headerProfileDropdownActive;
    headerProfileArrow.classList.remove("rotate");
    activeDropDown();
  }
});

//sign out
let signOut = document.querySelector(
  ".header__btns__profile__dropdown__signout"
);
signOut.addEventListener("click", function () {
  localStorage.removeItem("token");
  localStorage.removeItem("user");
  location.href = "http://127.0.0.1:5500/index.html";
});
//to make dropdown btn active when dropdown menu is open
const activeDropDown = function () {
  if (headerProfileDropdownActive) {
    headerProfileBtn.classList.add("activeDropDown");
  } else {
    headerProfileBtn.classList.remove("activeDropDown");
  }
};
document.addEventListener("click", function (event) {
  if (event.target.matches(".start-fundraiser")) {
    if (!localStorage.getItem("token")) {
      localStorage.setItem("page", "/pages/startFundraiser.html");
      location.href = "/pages/signin.html";
    }
    if (localStorage.getItem("token")) {
      location.href = "/pages/startFundraiser.html";
    }
  }
});
document.addEventListener("click", function (event) {
  if (event.target.matches(".explore-fundraisers")) {
    location.href = "/pages/fundraisers.html";
  }
  if (event.target.matches(".gotoProfile")) {
    location.href = "/pages/profile.html";
  }
});
