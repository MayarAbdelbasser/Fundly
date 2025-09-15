document.addEventListener("DOMContentLoaded", function () {
  // get fund id
  const params = new URLSearchParams(window.location.search);
  const fundId = params.get("id");
  const id = fundId.replace(/[^\d]/g, "");
  let fund = {};
  //get users
  let users;
  const getUsers = async function () {
    let response = await fetch("http://localhost:3000/users");
    users = await response.json();
  };
  //get categories
  let categories;
  const getCategories = async function () {
    let response = await fetch("http://localhost:3000/categories");
    categories = await response.json();
  };
  //get fund
  const getFund = async function () {
    let response = await fetch(`http://localhost:3000/fundraisers/${id}`);
    fund = await response.json();
    let html = `
      <div class="container">
        <div class="fundDetails__content">
          <div class="fundDetails__img">
          <p>${categories.find((cat) => cat.id == fund.categoryId).name}</p>
            <img src="${fund.image}"/>
          </div>
          <div class="fundDetails__info">
            <p class="fundDetails__title">${fund.title}</p>
            <p class="fundDetails__user">
              <i class="fa-regular fa-user"></i>
              Organized by <span>${
                users.find((obj) => obj.id == fund.userId).name
              }</span>
            </p>
            <p class="fundDetails__story">
             ${fund.story}
            </p>
          </div>
        </div>

        <div class="fundDetails__donation">
          <div class="fundDetails__progress">
            <div class="amount">
              <p class="fund__progress__donationAmount">$ <span>${
                fund.donationAmount
              }</span></p>
              <p class="fund__progress__amount">raised of $ <span>${
                fund.amount
              }</span></p>
            </div>
            <div class="width">
              <div class="width__fill" style="width: ${Math.min(
                (fund.donationAmount / fund.amount) * 100,
                100
              )}%"></div>
            </div>
            <div class="numbers">
              <p class="fund__progress__donationNumbers">
                <span>${fund.donationNumbers}</span> donors
              </p>
            </div>
          </div>
          <div class="fundDetails__donation__amount">
            <p>Donation Amount</p>
            <div class="fundDetails__options">
              <p>$25</p>
              <p>$50</p>
              <p>$100</p>
              <p>$250</p>
            </div>
            <div class="fundDetails__input">
              <input type="number" placeholder="Enter amount" min="0" />
            </div>
            <button
              disabled
              type="button"
              class="btn btn--main fundDetails__button"
            >
              Donate
            </button>
          </div>
        </div>
      </div>
   `;
    document
      .querySelector(".fundDetails")
      .insertAdjacentHTML("afterbegin", html);
  };
  const init = async () => {
    await getCategories();
    await getUsers();
    await getFund();
  };
  init();
  document.addEventListener("click", (e) => {
    let amountBtn = document.querySelector(".fundDetails__button");

    let amountInput = document.querySelector(".fundDetails__input input");
    if (e.target.matches(".fundDetails__options p")) {
      let fundOptions = document.querySelectorAll(".fundDetails__options p");
      fundOptions.forEach((p) => {
        p.classList.remove("active");
      });
      e.target.classList.add("active");
      let value = e.target.textContent.replace(/[^\d]/g, "");

      amountInput.value = value;
      amountBtn.disabled = false;
    }

    if (e.target.matches(".fundDetails__button")) {
      e.preventDefault();
      console.log(fund);
      let input = document.querySelector(".fundDetails__input input");

      const addDonation = async function () {
        let response = await fetch(`http://localhost:3000/fundraisers/${id}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            donationAmount: Number(fund.donationAmount) + Number(input.value),
            donationNumbers: Number(fund.donationNumbers) + 1,
          }),
        });
        let data = await response.json();
        await Swal.fire({
          title: "Success!",
          text: "Thank you for your sincerely kindness!",
          icon: "success",
          confirmButtonColor: "#3175b4",
          showConfirmButton: true,
          timer: 3000,
        });
      };
      addDonation();
    }
  });

  document.addEventListener("input", (e) => {
    if (e.target.matches(".fundDetails__input input")) {
      let amountBtn = document.querySelector(".fundDetails__button");
      if (e.target.value == 0 || e.target.value == "") {
        amountBtn.disabled = true;
        return;
      }
      amountBtn.disabled = false;
    }
  });
});
