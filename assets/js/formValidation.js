//check if the input is empty
export const showError = function (input, container) {
  if (!input.classList.contains("required")) {
    let errorMessage = container.querySelector(".requiredField");
    errorMessage.textContent = "Please fill out this field. ";
    errorMessage.style.display = "block";
  }
  input.classList.add("required");
};

//check if the input is not empty
export const clearError = function (input, container) {
  input.addEventListener("input", () => {
    if (input.classList.contains("required")) {
      input.classList.remove("required");

      let errorMessage = container.querySelector(".requiredField");
      errorMessage.textContent = "";
      errorMessage.style.display = "none";
    }
  });
};
