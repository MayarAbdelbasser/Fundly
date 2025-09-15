const headerTemplate = `<header class="header">
      <div class="container header__container">
        <p class="header__logo text--edu">Fundly</p>
        <div class="header__toggle">
          <span></span>
          <span></span>
          <span></span>
        </div>
        <div class="nav">
          <nav class="header__nav">
            <ul class="header__nav__list">
              <li>
                <a
                  href="/index.html"
                  class="header__nav--link header__nav--active"
                  id="home"
                  >Home</a
                >
              </li>
              <li>
                <a href="/pages/fundraisers.html" class="header__nav--link" id="browse"
                  >Fundraisers</a
                >
              </li>
              <li>
                <a class="header__nav--link" id="browse"  href="/pages/about.html">About Us</a>
              </li>
            </ul>
          </nav>
          <!-- drop down -->
          <div class="header__btns">
            <div class="header__btns__anonymous header__btns__active">
              <a class="btn btn--secondary header__btns__signin"> Sign in </a>
              <button class="btn btn--main header__btns__start start-fundraiser">
                Start a Fundraiser
              </button>
            </div>
            <!-- dropdown button -->
            <div class="btn btn--light header__btns__profile dropbtn dropdown ">
              <i class="fa-regular fa-user"></i>
              <p >Profile</p>
              <span class="header__btns__arrow-up"></span>
            </div>
            <!-- dropdown menu -->
            <div
              id="myDropdown"
              class="header__btns__profile__dropdown dropdown-content"
            >
              <ul>
                <li class="btn btn--light gotoProfile">Profile</li>
                <li class="btn btn--light  start-fundraiser">Start A Fundraiser</li>
                <li
                  class="header__btns__profile__dropdown__signout btn btn--light"
                >
                  Sign out
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </header>`;

document.body.insertAdjacentHTML("afterbegin", headerTemplate);
