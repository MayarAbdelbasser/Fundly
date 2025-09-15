document.addEventListener("DOMContentLoaded", function () {
  // DOM refs
  const dropArea = document.getElementById("drop-area");
  const inputFile = document.getElementById("input-file");
  const imageContain = document.getElementById("img-contain");
  const imagebtn = document.querySelector(".buttons .btn");

  const backBtn = document.querySelector(".start__controls .back");
  const nextBtn = document.querySelector(".start__controls .next");
  const steps = document.querySelectorAll(".start__container .step");

  let user = JSON.parse(localStorage.getItem("user"));
  const fundraiserDetails = {
    userId: user.id,
    categoryId: "",
    forWhom: "",
    amount: "",
    image: "",
    title: "",
    story: "",
    donationNumbers: 0,
    donationAmount: 0,
    isApproved: false,
  };

  const progressWidth = document.querySelector(
    ".start__progress__currentWidth div"
  );
  const progressPercentage = document.querySelector(
    ".strat__progress__percentage"
  );

  const allCauseOptions = document.querySelectorAll(
    ".start__cause__options div"
  );
  const allForWhoOptions = document.querySelectorAll(
    ".start__for__options div"
  );
  const allAmountButtons = document.querySelectorAll(
    ".start__amount__popular__options button"
  );
  const amountInput = document.querySelector(
    ".start__amount__goal__input input"
  );

  const titleInput = document.querySelector(".start__title__container__input");
  const storyInput = document.querySelector(".start__story__container__input");
  // state
  let currentStep = 1;
  let category = ""; // step1
  let forWho = ""; // step2
  let amount = ""; // step3 (raw digits)
  let imageSelected = false; // later step
  let title = "";
  let story = "";
  function updateNextBtn() {
    nextBtn.disabled = !isStepValid(currentStep);
  }

  function isStepValid(step) {
    switch (step) {
      case 1:
        return category !== "";
      case 2:
        return forWho !== "";
      case 3: {
        const n = Number(amount || 0);
        return n > 0 && n <= 1000000;
      }
      case 4: {
        return imageSelected;
      }
      case 5: {
        return title.trim().length >= 10 && title.trim().length <= 60;
      }
      case 6:
        return story.trim().length >= 50 && story.trim().length <= 500;

      default:
        return true;
    }
  }

  function showStep() {
    if (currentStep < 1) currentStep = 1;
    if (currentStep > steps.length) currentStep = steps.length;

    // set active step
    steps.forEach((step, index) =>
      step.classList.toggle("active", index === currentStep - 1)
    );
    if (currentStep === steps.length) {
      nextBtn.textContent = "Submit"; // أو "Publish"
    } else {
      nextBtn.textContent = "Next";
    }
    // back button
    backBtn.disabled = currentStep === 1;

    // next button enabled if valid equals to true
    updateNextBtn();

    const progressNumbers = document.querySelectorAll(
      ".start__progress__numbers p"
    );
    progressNumbers.forEach((num, i) =>
      num.classList.toggle("active", i <= currentStep - 1)
    );

    const progress = Math.round((100 / 7) * currentStep);
    progressWidth.style.width = `calc((100% / 7) * ${currentStep})`;
    progressPercentage.textContent = progress;
  }

  // Hover styles attached once (no stacking)
  backBtn.addEventListener("mouseover", () => {
    if (!backBtn.disabled) backBtn.style.background = "#e5e7eb";
  });
  backBtn.addEventListener(
    "mouseout",
    () => (backBtn.style.background = "transparent")
  );

  nextBtn.addEventListener("mouseover", () => {
    if (!nextBtn.disabled) nextBtn.style.background = "#204d76";
  });
  nextBtn.addEventListener("mouseout", () => (nextBtn.style.background = ""));

  // Step navigation
  nextBtn.addEventListener("click", (event) => {
    if (!isStepValid(currentStep)) return;
    if (currentStep === steps.length) {
      fetch("http://localhost:3000/fundraisers", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(fundraiserDetails),
      })
        .then((res) => res.json())
        .then((data) => {
          Swal.fire({
            title: "Success!",
            text: "Your fundraiser has been submitted and under review!",
            icon: "success",
            confirmButtonColor: "#3175b4",
            showConfirmButton: false,
          });
          location.href = "/index.html";
        })

        .catch((err) => console.error(err));
    } else {
      currentStep++;
      showStep();
    }
  });

  backBtn.addEventListener("click", () => {
    currentStep--;
    showStep();
  });
  function whichCategory(category) {
    switch (category) {
      case "Technology":
        return "1";
      case "Arts":
        return "2";
      case "Community":
        return "3";
      case "Education":
        return "4";
      case "Health":
        return "5";
      case "Games":
        return "6";
      case "Food":
        return "7";
      case "Fashion":
        return "8";

      default:
        return "";
    }
  }
  // Category (step 1)
  allCauseOptions.forEach((div) => {
    div.addEventListener("click", (e) => {
      allCauseOptions.forEach((d) => d.classList.remove("active"));
      div.classList.add("active");
      category = div.id;

      fundraiserDetails.categoryId = whichCategory(category);
      showStep();
    });
  });

  // For who (step 2)
  allForWhoOptions.forEach((div) => {
    div.addEventListener("click", () => {
      allForWhoOptions.forEach((d) => d.classList.remove("active"));
      div.classList.add("active");
      forWho = div.id;
      fundraiserDetails.forWhom = forWho;
      showStep();
    });
  });

  // Amount popular buttons (step 3)
  allAmountButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      allAmountButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      amount = btn.textContent.replace(/[^\d]/g, "");
      amountInput.value = Number(amount).toLocaleString("en-US");
      fundraiserDetails.amount = amount;

      showStep();
    });
  });
  amountInput.addEventListener("input", (e) => {
    let number = e.target.value.replace(/[^\d]/g, "");
    amount = number;

    if (number === "") {
      e.target.value = "";
      showStep();
      return;
    }

    e.target.value = Number(number).toLocaleString("en-US");

    let validMsg = document.querySelector(".start__amount__goal__invalid");
    if (Number(number) > 1000000 || Number(number) <= 0) {
      e.target.classList.add("active");
      validMsg.style.display = "block";
    } else {
      e.target.classList.remove("active");
      validMsg.style.display = "none";
    }
    fundraiserDetails.amount = amount;

    showStep();
  });

  // Image upload & drag/drop (step 4)
  function uploadImage() {
    if (!inputFile.files || inputFile.files.length === 0) return;
    let file = inputFile.files[0];
    const imgLink = URL.createObjectURL(file);
    imageContain.style.backgroundImage = `url(${imgLink})`;
    imageContain.textContent = "";
    imagebtn.textContent = "Change image";
    imageSelected = true;
    const reader = new FileReader();
    reader.onloadend = () => {
      fundraiserDetails.image = reader.result; // Base64
    };
    reader.readAsDataURL(file);
    showStep();
  }

  inputFile.addEventListener("change", uploadImage);

  // drag/drop
  dropArea.addEventListener("dragover", (event) => event.preventDefault());
  dropArea.addEventListener("drop", (event) => {
    event.preventDefault();
    inputFile.files = event.dataTransfer.files;
    uploadImage();
  });

  //title (step 5)
  titleInput.addEventListener("input", (e) => {
    let text = e.target.value;
    title = text;

    if (text === "") {
      e.target.value = "";
      showStep();
      return;
    }
    fundraiserDetails.title = title;
    showStep();
  });
  //story (step 6)
  storyInput.addEventListener("input", (e) => {
    let text = e.target.value;
    story = text;

    if (text === "") {
      e.target.value = "";
      showStep();
      return;
    }
    fundraiserDetails.story = story;
    showStep();
  });

  // show initial step state
  showStep();
});
