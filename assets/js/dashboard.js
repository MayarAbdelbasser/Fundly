document.addEventListener("DOMContentLoaded", async () => {
  const fundsContainer = document.getElementById("funds-container");
  const usersContainer = document.getElementById("users-container");

  //sginout
  let signoutBtn = document.querySelector("header button");
  signoutBtn.addEventListener("click", () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    location.href = "/index.html";
  });
  let users;
  let categories;
  let funds;

  async function fetchData() {
    const getCategories = async function () {
      let response = await fetch("http://localhost:3000/categories");
      categories = await response.json();
    };
    const getUsers = async function () {
      let response = await fetch("http://localhost:3000/users");
      users = await response.json();
    };
    const getFunds = async function () {
      let response = await fetch("http://localhost:3000/fundraisers");
      funds = await response.json();
    };
    try {
      await getCategories();
      await getUsers();
      await getFunds();
      renderFunds();
      renderUsers();
    } catch (err) {
      console.error("Error fetching data:", err);
    }
  }

  function renderFunds() {
    if (funds.length === 0) {
      fundsContainer.innerHTML = "<p>No funds available.</p>";
      return;
    }

    let html = `
      <table>
        <thead>
          <tr>
            <th>Title</th>
            <th>Creator</th>
            <th>Category</th>
            <th>Goal</th>
            <th>Status</th>
            <th>View</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          ${funds
            .map(
              (fund) => `
            <tr>
              <td>${fund.title}
              </td>
              <td>${users.find((user) => user.id == fund.userId).name}</td>
              <td>${
                categories.find((cat) => cat.id == fund.categoryId).name
              }</td>
              <td>$${fund.amount}</td>
              <td>${fund.isApproved ? "Approved " : "Pending"}</td>
              <td><a href="fundDetails.html?id=${
                fund.id
              }" class="fund__link">View</a></td>
              <td>
                ${
                  fund.isApproved
                    ? `<button class="btn btn--light cancelApprove-btn" id="${fund.id}">Cancel approvement</button>`
                    : `<button class="btn btn--main approve-btn" id="${fund.id}">Approve</button>`
                }
              </td>
            </tr>
          `
            )
            .join("")}
        </tbody>
      </table>
    `;

    fundsContainer.innerHTML = html;

    document.querySelectorAll(".approve-btn").forEach((btn) => {
      btn.addEventListener("click", async (e) => {
        const id = e.target.id;
        await fetch(`http://localhost:3000/fundraisers/${id}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ isApproved: true }),
        });
        fetchData();
      });
    });
    document.querySelectorAll(".cancelApprove-btn").forEach((btn) => {
      btn.addEventListener("click", async (e) => {
        const id = e.target.id;
        await fetch(`http://localhost:3000/fundraisers/${id}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ isApproved: false }),
        });
        fetchData();
      });
    });
    document.querySelectorAll(".view").forEach((btn) => {
      btn.addEventListener("click", async (e) => {
        const id = e.target.id;
        await fetch(`http://localhost:3000/fundraisers/${id}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ isApproved: false }),
        });
        fetchData();
      });
    });
  }

  function renderUsers() {
    if (users.length === 0) {
      usersContainer.innerHTML = "<p>No users available.</p>";
      return;
    }

    let html = `
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Role</th>
            <th>Status/th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          ${users
            .filter((user) => user.role == "user")
            .map(
              (user) => `
            <tr>
              <td>${user.name}</td>
              <td>${user.email}</td>
              <td>${user.role}</td>
              <td>${user.isActive ? "active" : "banned"}</td>
              <td>
                ${
                  user.isActive
                    ? `<button class="btn btn--warning ban-btn" data-id="${user.id}">Ban</button>`
                    : `<button class="btn btn--secondary unBan-btn" data-id="${user.id}">Unban</button>`
                }
              </td>
            </tr>
          `
            )
            .join("")}
        </tbody>
      </table>
    `;

    usersContainer.innerHTML = html;

    document.querySelectorAll(".ban-btn").forEach((btn) => {
      btn.addEventListener("click", async (e) => {
        const id = e.target.dataset.id;
        await fetch(`http://localhost:3000/users/${id}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ isActive: false }),
        });
        fetchData();
      });
    });
    document.querySelectorAll(".unBan-btn").forEach((btn) => {
      btn.addEventListener("click", async (e) => {
        const id = e.target.dataset.id;
        await fetch(`http://localhost:3000/users/${id}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ isActive: true }),
        });
        fetchData();
      });
    });
  }

  fetchData();
});
