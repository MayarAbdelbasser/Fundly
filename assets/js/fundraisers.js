document.addEventListener("DOMContentLoaded", () => {
  let categories;
  const getCategories = async function () {
    let response = await fetch("http://localhost:3000/categories");
    categories = await response.json();
  };
  //get users
  let users;
  const getUsers = async function () {
    let response = await fetch("http://localhost:3000/users");
    users = await response.json();
  };
  //get fundraisers
  let fundraisersContainer = document.querySelector(".funds");
  function createUser(user) {
    return `<a href="fundDetails.html?id=${
      user.id
    }" class="fund__link"> <div class="fund">
        <div class="fund__img">
          <p>${categories.find((cat) => cat.id == user.categoryId).name}</p>
          <img src=${user.image} />
        </div>
        <div class="fund__info">
          <p class="fund__title">
            ${user.title} 
          </p>
          <p class="fund__details">
            ${user.story.slice(0, 90) + "..."}
          </p>
          <div class="fund__progress">
            <div class="amount">
              <p class="fund__progress__donationAmount">
                $ <span>${user.donationAmount}</span>
              </p>
              <p class="fund__progress__amount">
                raised of $ <span>${user.amount}</span>
              </p>
            </div>
            <div class="width">
              <div class="width__fill" style="width: 
              ${Math.min(
                (user.donationAmount / user.amount) * 100,
                100
              )}px"></div>
            </div>
            <div class="numbers">
              <p class="fund__progress__donationNumbers">
                <span>${user.donationNumbers}</span> donors
              </p>
            </div>
          </div>
          <div class="fund__footer">
            Organized by <span>${
              users.find((obj) => obj.id == user.userId).name
            }</span>
          </div>
        </div>
      </div></a>`;
  }
  let data;
  let error = document.querySelector(".funds__error");
  const getFunds = async function () {
    let response = await fetch(
      "  http://localhost:3000/fundraisers?isApproved=true"
    );
    data = await response.json();

    if (data.length == 0) {
    } else {
      error.style.display = "none";
      fundraisersContainer.textContent = "";
      data.forEach((user) => {
        fundraisersContainer.insertAdjacentHTML("beforeend", createUser(user));
      });
    }
  };
  const init = async () => {
    await getCategories();
    await getUsers();
    await getFunds();
  };

  init();

  function renderFunds(funds) {
    fundraisersContainer.textContent = "";
    if (funds.length === 0) {
      error.style.display = "flex";
    } else {
      error.style.display = "none";
      funds.forEach((fund) =>
        fundraisersContainer.insertAdjacentHTML("beforeend", createUser(fund))
      );
    }
  }
  let currentCategory = null; // null means “all categories”
  let searchQuery = ""; // current search input
  function applyFilters() {
    if (!data) return; // safety check

    let filteredData = data;

    // Filter by category
    if (currentCategory !== null) {
      filteredData = filteredData.filter(
        (fund) => fund.categoryId == currentCategory
      );
    }

    // Filter by search
    if (searchQuery.trim() !== "") {
      filteredData = filteredData.filter((fund) =>
        fund.title.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    renderFunds(filteredData);
  }

  //search
  let searchInput = document.querySelector(".controls__search input");
  searchInput.addEventListener("input", (e) => {
    searchQuery = e.target.value;
    applyFilters();
  });

  //filters
  let btns = document.querySelectorAll(".controls__categories button");
  let categoryBtn = document.querySelectorAll(
    '.controls__categories button:not([id="all"])'
  );
  categoryBtn.forEach((btn) => {
    btn.addEventListener("click", (event) => {
      currentCategory = Number(event.target.id);
      applyFilters();
    });
  });
  btns.forEach((btn) => {
    btn.addEventListener("click", (event) => {
      btns.forEach((btn) => {
        btn.classList.remove("btn--main");
      });
      event.target.classList.add("btn--main");
    });
  });
  let allBtn = document.querySelector("#all");
  allBtn.addEventListener("click", () => {
    currentCategory = null;
    applyFilters();
  });
});
