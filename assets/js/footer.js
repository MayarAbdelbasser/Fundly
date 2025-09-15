const footer = document.createElement("template");
footer.innerHTML = `<footer class="footer">
      <div class="footer__icons">
        <a href="https://www.facebook.com/Fundly/">
          <i class="fa-brands fa-facebook"></i>
        </a>
        <a href="https://x.com/fundly">
          <i class="fa-brands fa-twitter"></i>
        </a>
        <a href="https://www.instagram.com/fundly/">
          <i class="fa-brands fa-instagram"></i>
        </a>
        <a href="https://www.pinterest.com/fundly/">
          <i class="fa-brands fa-pinterest"></i>
        </a>
      </div>
      <div class="footer__nav">
        <ul>
          <li><a href="../../index.html">Home</a></li>
          <li><a  href="/pages/fundraisers.html">Fundraisers</a></li>
          <li><a href="../../pages/about.html">About</a></li>
        </ul>
      </div>
      <div class="footer__year">
        <p>Fundly &commat; 2021</p>
      </div>
    </footer>`;

document.body.appendChild(footer.content);
