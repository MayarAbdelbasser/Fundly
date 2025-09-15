document.addEventListener("DOMContentLoaded", async function () {
  let userContainer = document.querySelector(".user");
  //get user
  let user;
  const getUser = function () {
    user = JSON.parse(localStorage.getItem("user"));
    userContainer.insertAdjacentHTML(
      "beforeend",
      `<p class="profile__logo">
            <span class="profile__fLetter">${user.name
              .slice(0, 1)
              .toUpperCase()}</span
          </p>
          <div class="profile__info">
            <p class="profile__info__name">${user.name.toUpperCase()}</p>
            <p class="profile__info__email">
              <i class="fa-solid fa-envelope"></i> ${user.email}
            </p>
          </div>`
    );
  };
  getUser();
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
  const userId = JSON.parse(localStorage.getItem("user")).id;
  const activeContainer = document.querySelector(".active-funds");
  const pendingContainer = document.querySelector(".pending-funds");
  await getCategories();
  await getUsers();
  function createFundCard(user) {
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

  //fetch
  const response = await fetch(
    `http://localhost:3000/fundraisers?userId=${userId}`
  );
  const funds = await response.json();

  // Separate active and pending
  const activeFunds = funds.filter((fund) => fund.isApproved === true);
  const pendingFunds = funds.filter((fund) => fund.isApproved === false);

  // Render active funds
  if (activeFunds.length) {
    activeFunds.forEach((fund) => {
      activeContainer.insertAdjacentHTML("beforeend", createFundCard(fund));
    });
  } else {
    activeContainer.innerHTML = "<p>No active fundraisers yet.</p>";
  }

  // Render pending funds
  if (pendingFunds.length) {
    pendingFunds.forEach((fund) => {
      pendingContainer.insertAdjacentHTML("beforeend", createFundCard(fund));
    });
  } else {
    pendingContainer.innerHTML = "<p>No pending fundraisers.</p>";
  }
});
