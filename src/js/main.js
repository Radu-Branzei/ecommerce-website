document.addEventListener("DOMContentLoaded", () => {
  loadCartScript(() => {
    const header = `
    <header class="site-header">
        <div class="top-bar container">
            <div class="left-icons">
                <a href="#" class="icon fb"></a>
                <a href="#" class="icon tw"></a>
                <a href="#" class="icon ig"></a>
            </div>
            <div class="logo">
                <img
                    src="/assets/images/website-logo.png"
                    alt="Logo"
                />
                <span>BEST SHOP</span>
            </div>
            <div class="right-icons">
            <a href="#" class="icon profile"></a>

            <a href="#" class="icon cart">
              <span class="cart-counter">0</span>
            </a>
          </div>
        </div>
        <div class="divider"></div>
        <nav class="main-menu container">
            <ul>
                <li><a href="/index.html">Home</a></li>
                <li class="dropdown">
                    <a href="/html/catalog.html">Catalog <span class="arrow"></span></a>
                    <ul class="dropdown-menu">
                    </ul>
                </li>
                <li><a href="/html/about.html">About Us</a></li>
                <li><a href="/html/contact.html">Contact Us</a></li>
            </ul>
        </nav>
    </header>
  `;

    const footer = `
    <footer class="site-footer">
      <div class="footer-banner">
        <div class="footer-content">
          <h2>Our Benefits</h2>
          <div class="benefits">
            <div class="benefit">
              <img
                src="/assets/images/footer-images/Footer_Image1.png"
                alt="Benefit 1"
              />
              <p>Velit nisl sodales eget donec quis. volutpat orci.</p>
            </div>
            <div class="benefit">
              <img
                src="/assets/images/footer-images/Footer_Image2.png"
                alt="Benefit 2"
              />
              <p>Dolor eu varius. Morbi fermentum velit nisl.</p>
            </div>
            <div class="benefit">
              <img
                src="/assets/images/footer-images/Footer_Image3.png"
                alt="Benefit 3"
              />
              <p>Malesuada fames ac ante ipsum primis in faucibus.</p>
            </div>
            <div class="benefit">
              <img
                src="/assets/images/footer-images/Footer_Image4.png"
                alt="Benefit 4"
              />
              <p>Nisl sodales eget donec quis. volutpat orci.</p>
            </div>
          </div>
        </div>
      </div>

      <div class="footer-bottom">
        <div class="footer-content">
          <div class="footer-left">
            <div class="footer-section">
              <h3 class="about-us-redirect">About Us</h3>
              <ul>
                <li>Organisation</li>
                <li>Partners</li>
                <li>Clients</li>
              </ul>
            </div>

            <div class="footer-section">
              <h3>Interesting Links</h3>
              <ul>
                <li>Photo Gallery</li>
                <li>Our Team</li>
                <li>Socials</li>
              </ul>
            </div>

            <div class="footer-section">
              <h3>Achievements</h3>
              <ul>
                <li>Winning Awards</li>
                <li>Press</li>
                <li>Our Amazing Clients</li>
              </ul>
            </div>

            <div class="footer-section full-width">
              <h3>Shipping Information</h3>
              <p>
                Nulla eleifend pulvinar purus, molestie euismod odio imperdiet
                ac. Ut sit amet erat nec nibh rhoncus varius in non lorem. Donec
                interdum, lectus in convallis pulvinar, enim elit porta sapien,
                vel finibus erat felis sed neque. Etiam aliquet neque sagittis
                erat tincidunt aliquam.
              </p>
            </div>
          </div>

          <div class="footer-right">
            <div class="contact-text">
              <h3 class="contact-us-redirect">Contact Us</h3>
              <p>
                Bendum dolor eu varius. Morbi fermentum velitsodales egetonec.
                volutpat orci. Sed ipsum felis, tristique egestas et, convallis
                ac velitn consequat nec luctus.
              </p>
            </div>

            <div class="contact-icons">
              <div class="contact-item">
                <i class="fa-regular fa-phone"></i><span>Phone: (+63) 236 6322</span>
              </div>
              <div class="contact-item">
                <i class="fa-regular fa-envelope"></i><span>public@news.com</span>
              </div>
              <div class="contact-item">
                <i class="fa-regular fa-clock"></i><span>Mon - Fri: 10am - 6pm <br />Sat - Sun: 10am - 6pm</span>
              </div>
              <div class="contact-item">
                <i class="fa-regular fa-location-dot"></i><span>639 Jade Valley, Washington DC</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="footer-copyright">&copy; Copyright 2025</div>
    </footer>
  `;

    document.body.insertAdjacentHTML("afterbegin", header);
    document.body.insertAdjacentHTML("beforeend", footer);

    updateCartCounter();

    const cartIcon = document.querySelector(".icon.cart");
    if (cartIcon) {
      cartIcon.addEventListener("click", (e) => {
        e.preventDefault();
        window.location.href = "/html/cart.html";
      });
    }

    const loginModal = `
    <div class="login-modal" id="login-modal">
      <div class="login-box">

        <form id="login-form" class="form" novalidate>
          <div class="form-group">
            <label for="login-email">Email Address <span>*</span></label>
            <input type="email" id="login-email" placeholder="Email" required />
            <p class="error-message" id="login-email-error"></p>
          </div>
          <div class="form-group password-group">
            <label for="login-password">Password <span>*</span></label>
            <div class="password-wrapper">
              <input type="password" id="login-password" placeholder="Password" required />
                <span class="toggle-password" aria-label="Show/Hide Password">
                  <i class="fa-solid fa-eye"></i>
                </span>
            </div>
            <p class="error-message" id="login-password-error"></p>
          </div>

          <div class="login-options">
            <label class="remember-me">
              <input type="checkbox" id="login-remember" />
              <p>Remember me</p>
            </label>

            <a href="#" class="forgot-password">Forgot Your Password?</a>
          </div>

          <button type="submit" class="btn btn-primary login-btn">Log In</button>
        </form>
      </div>
  </div>
  `;
    document.body.insertAdjacentHTML("beforeend", loginModal);

    const logo = document.querySelector(".logo");
    logo.addEventListener("click", () => {
      window.location.href = "/index.html";
    });

    const aboutUs = document.querySelector(".about-us-redirect");
    const contactUs = document.querySelector(".contact-us-redirect");

    aboutUs.addEventListener("click", () => {
      window.location.href = "/html/about.html";
    });
    contactUs.addEventListener("click", () => {
      window.location.href = "/html/contact.html";
    });

    const currentPath = window.location.pathname.split("/").pop();
    const menuLinks = document.querySelectorAll(".main-menu a");

    menuLinks.forEach((link) => {
      const href = link.getAttribute("href").split("/").pop();
      if (
        href === currentPath ||
        (href === "index.html" && currentPath === "")
      ) {
        link.classList.add("active");
      }
    });

    const profileIcon = document.querySelector(".icon.profile");
    const modal = document.getElementById("login-modal");
    const loginForm = document.getElementById("login-form");
    const emailInput = document.getElementById("login-email");
    const passwordInput = document.getElementById("login-password");
    const emailError = document.getElementById("login-email-error");
    const passwordError = document.getElementById("login-password-error");
    let scrollPosition = 0;
    profileIcon.addEventListener("click", () => {
      scrollPosition = window.scrollY;
      document.body.style.position = "fixed";
      document.body.style.top = `-${scrollPosition}px`;
      document.body.style.left = "0";
      document.body.style.right = "0";
      modal.style.display = "flex";
    });

    const toggleIcon = document.querySelector(".toggle-password");

    if (passwordInput && toggleIcon) {
      toggleIcon.addEventListener("click", () => {
        if (passwordInput.type === "password") {
          passwordInput.type = "text";
          toggleIcon.innerHTML = '<i class="fa-solid fa-eye-slash"></i>';
        } else {
          passwordInput.type = "password";
          toggleIcon.innerHTML = '<i class="fa-solid fa-eye"></i>';
        }
      });
    }

    loginForm.addEventListener("submit", (e) => {
      e.preventDefault();

      emailError.textContent = "";
      passwordError.textContent = "";

      let valid = true;
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (
        !emailInput.value.trim() ||
        !emailRegex.test(emailInput.value.trim())
      ) {
        emailError.textContent = "Please enter a valid email.";
        valid = false;
      }

      if (!passwordInput.value.trim()) {
        passwordError.textContent = "Password cannot be empty.";
        valid = false;
      }

      const inputs = loginForm.querySelectorAll("input, textarea");

      inputs.forEach((input) => {
        const value = input.value.trim();
        if (input.type === "email") {
          if (!emailRegex.test(value)) {
            input.style.border = "2px solid #b92770";
          } else {
            input.style.border = "1px solid #ccc";
          }
        } else if (!value) {
          input.style.border = "2px solid #b92770";
        } else {
          input.style.border = "1px solid #ccc";
        }
      });

      if (valid) {
        alert(`Logged in as ${emailInput.value}`);
        modal.style.display = "none";
        document.body.style.position = "";
        document.body.style.top = "";
        window.scrollTo(0, 0);
        loginForm.reset();
      }
    });
  });
});

document.addEventListener("click", (e) => {
  const nameEl = e.target.closest(
    ".product-name, .top-set-name, .product-image"
  );
  if (!nameEl) return;

  const id = nameEl.dataset.id;
  openProductPage(id);
});

window.bannerSection = `
  <section class="site-banner">
    <div class="banner-background">
      <div class="banner-content container">
        <div class="banner-left">
          <h1>50%</h1>
          <p>Curabitur vulputate arcu odio, ac facilisis diam.</p>
        </div>
        <div class="banner-right">
          <h2>Offer Of The Month</h2>
          <p>Curabitur vulputate arcu odio, ac facilisis diam accumsan ut. Ut imperdiet et leo in vulputate.</p>
          <button class="btn btn-primary get-offer-btn">Get Offer Today</button>
        </div>
      </div>
    </div>
  </section>
`;

function generateStars(rating) {
  const stars = [];
  for (let i = 1; i <= 5; i++) {
    if (i <= rating) {
      stars.push('<span class="star full">★</span>');
    } else if (i - rating <= 0.5) {
      stars.push('<span class="star half">★</span>');
    } else {
      stars.push('<span class="star empty">★</span>');
    }
  }
  return stars.join("");
}

window.generateStars = generateStars;

function loadCartScript(callback) {
  const script = document.createElement("script");
  script.src = "/js/cart.js";
  script.defer = true;
  script.onload = callback;
  document.head.appendChild(script);
}

window.fetchData = async function () {
  try {
    const response = await fetch("/assets/data.json");
    if (!response.ok) throw new Error("Failed to fetch JSON");
    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error loading JSON:", error);
    return [];
  }
};
