<!DOCTYPE html>
<html lang="ka">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>APIOS — რეგისტრაცია / ავტორიზაცია</title>
  <style>
    :root {
      --bg-main: #0a0a0f;
      --bg-radial: radial-gradient(circle at 80% 10%, #241d31 0%, #0a0a0f 55%);
      --card-bg: rgba(255, 255, 255, 0.04);
      --card-border: rgba(226, 194, 144, 0.16);
      --card-border-hover: rgba(226, 194, 144, 0.55);
      --accent-light: #e8cfa4;
      --accent: #c9a063;
      --text-main: #f4efe6;
      --text-muted: #9c9aa6;
    }

    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
      font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
    }

    body {
      background: var(--bg-main);
      background-image: var(--bg-radial);
      color: var(--text-main);
      min-height: 100vh;
      display: flex;
      flex-direction: column;
    }

    /* Sticky Top Navbar */
    .navbar {
      background: rgba(12, 11, 18, 0.82);
      backdrop-filter: blur(16px);
      -webkit-backdrop-filter: blur(16px);
      border-bottom: 1px solid rgba(226, 194, 144, 0.16);
      padding: 16px 40px;
      position: sticky;
      top: 0;
      z-index: 100;
    }

    .nav-container {
      max-width: 1280px;
      margin: 0 auto;
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 20px;
    }

    .brand-group {
      display: flex;
      align-items: center;
      gap: 16px;
    }

    .logo-text {
      text-decoration: none;
      font-size: 22px;
      font-weight: 700;
      letter-spacing: 5px;
      background: linear-gradient(135deg, #f3e2c4 0%, #c9a063 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
    }

    .tbc-logo-box {
      display: flex;
      align-items: center;
      background-color: #ffffff;
      padding: 3px 8px;
      border-radius: 5px;
    }

    .tbc-logo-box img {
      height: 18px;
      width: auto;
      display: block;
    }

    .nav-links {
      list-style: none;
      display: flex;
      gap: 28px;
      align-items: center;
    }

    .nav-links a {
      text-decoration: none;
      color: var(--text-muted);
      font-size: 14px;
      font-weight: 500;
      transition: color 0.25s ease;
    }

    .nav-links a:hover,
    .nav-links a.active {
      color: var(--accent-light);
    }

    /* Main Auth Container */
    .auth-wrapper {
      flex: 1;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 60px 20px;
    }

    .auth-card {
      width: 100%;
      max-width: 460px;
      background: var(--card-bg);
      backdrop-filter: blur(14px);
      -webkit-backdrop-filter: blur(14px);
      border: 1px solid var(--card-border);
      border-radius: 22px;
      padding: 40px 36px;
      box-shadow: 0 24px 60px rgba(0, 0, 0, 0.45);
    }

    .auth-tag {
      display: block;
      width: fit-content;
      margin: 0 auto 14px;
      color: var(--accent-light);
      font-size: 11px;
      letter-spacing: 2px;
      text-transform: uppercase;
      border: 1px solid var(--card-border);
      background: rgba(201, 160, 99, 0.08);
      padding: 5px 14px;
      border-radius: 30px;
    }

    .auth-card h1 {
      text-align: center;
      font-size: 30px;
      margin-bottom: 8px;
      background: linear-gradient(135deg, #f3e2c4 0%, #c9a063 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
    }

    .auth-subtitle {
      text-align: center;
      color: var(--text-muted);
      font-size: 14px;
      margin-bottom: 28px;
    }

    .form-group {
      margin-bottom: 18px;
    }

    .form-group label {
      display: block;
      color: var(--accent-light);
      font-size: 13px;
      font-weight: 500;
      margin-bottom: 8px;
    }

    .form-group input {
      width: 100%;
      background: rgba(12, 11, 18, 0.78);
      border: 1px solid var(--card-border);
      color: var(--text-main);
      padding: 13px 15px;
      border-radius: 10px;
      font-size: 14px;
      outline: none;
      transition: border-color 0.2s ease;
    }

    .form-group input::placeholder {
      color: #6f6d79;
    }

    .form-group input:focus {
      border-color: var(--card-border-hover);
    }

    .submit-btn {
      width: 100%;
      margin-top: 8px;
      background: linear-gradient(135deg, #e8cfa4 0%, #c9a063 100%);
      color: #141219;
      border: none;
      padding: 14px;
      border-radius: 10px;
      font-size: 15px;
      font-weight: 700;
      cursor: pointer;
      transition: transform 0.2s ease, box-shadow 0.2s ease, opacity 0.2s ease;
    }

    .submit-btn:hover {
      opacity: 0.94;
      transform: translateY(-2px);
      box-shadow: 0 10px 24px rgba(201, 160, 99, 0.25);
    }

    .switch-mode {
      text-align: center;
      margin-top: 22px;
      font-size: 13px;
      color: var(--text-muted);
    }

    .switch-mode button {
      background: none;
      border: none;
      color: var(--accent-light);
      font-weight: 600;
      cursor: pointer;
      text-decoration: underline;
      margin-left: 4px;
      font-size: 13px;
    }

    .message-box {
      margin-top: 16px;
      text-align: center;
      font-size: 13px;
      min-height: 18px;
    }

    .message-box.error {
      color: #f28482;
    }

    .message-box.success {
      color: #95d5b2;
    }

    /* Footer */
    .site-footer {
      max-width: 1280px;
      width: 100%;
      margin: 20px auto 40px;
      padding: 0 40px;
    }

    .footer-line {
      height: 1px;
      background: linear-gradient(90deg, transparent, rgba(226, 194, 144, 0.28), transparent);
      margin-bottom: 32px;
    }

    .footer-content {
      display: flex;
      justify-content: space-between;
      flex-wrap: wrap;
      gap: 20px;
    }

    .footer-col h4 {
      color: var(--accent-light);
      font-size: 15px;
      margin-bottom: 6px;
    }

    .footer-col p {
      color: var(--text-muted);
      font-size: 13px;
    }

    @media (max-width: 600px) {
      .navbar, .site-footer {
        padding-left: 20px;
        padding-right: 20px;
      }
      .nav-container {
        flex-direction: column;
      }
      .nav-links {
        flex-wrap: wrap;
        justify-content: center;
        gap: 16px;
      }
      .auth-card {
        padding: 32px 24px;
      }
    }
  </style>
</head>
<body>

  <!-- ზედა მცურავი ნავიგაცია -->
  <nav class="navbar">
    <div class="nav-container">
      <div class="brand-group">
        <a href="index.html" class="logo-text">APIOS</a>
        <a
          href="https://www.tbceducation.ge/"
          target="_blank"
          rel="noopener noreferrer"
          class="tbc-logo-box"
        >
          <img src="data:image/png;base64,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" alt="TBC Logo" />
        </a>
      </div>

      <ul class="nav-links">
        <li><a href="index.html">მთავარი</a></li>
        <li><a href="Shop.html">მაღაზია</a></li>
        <li><a href="auth.html">ავტორიზაცია</a></li>
        <li><a href="cart.html">კალათა (<span id="cart-count">0</span>)</a></li>
        <li><a href="profaile.html">პროფილი</a></li>
      </ul>
    </div>
  </nav>

  <!-- ცენტრალური ბარათი -->
  <main class="auth-wrapper">
    <div class="auth-card">
      <span class="auth-tag">APIOS Account</span>
      <h1 id="form-title">რეგისტრაცია</h1>
      <p class="auth-subtitle" id="form-subtitle">შექმენი ანგარიში და დაიწყე პრემიუმ სუნამოების შერჩევა</p>

      <form id="auth-form">
        <div class="form-group">
          <label for="email">ელ. ფოსტა</label>
          <input
            type="email"
            id="email"
            placeholder="შეიყვანეთ ელ.ფოსტა"
            required
          />
        </div>

        <div class="form-group">
          <label for="password">პაროლი</label>
          <input
            type="password"
            id="password"
            placeholder="მოიფიქრეთ პაროლი"
            minlength="6"
            required
          />
        </div>

        <button type="submit" class="submit-btn" id="submit-btn">რეგისტრაცია</button>
      </form>

      <div class="message-box" id="message-box"></div>

      <div class="switch-mode">
        <span id="switch-text">უკვე გაქვთ ანგარიში?</span>
        <button type="button" id="switch-btn">შესვლა</button>
      </div>
    </div>
  </main>

  <footer class="site-footer">
    <div class="footer-line"></div>
    <div class="footer-content">
      <div class="footer-col">
        <h4>ჩვენი სამუშაო ადგილი</h4>
        <p>თბილისი, ტექნოპარკის ინოვაციების ცენტრი.</p>
      </div>
      <div class="footer-col">
        <h4>პროექტზე მუშაობდნენ</h4>
        <p>დავით კაპანაძე და TBC ტექ სკოლა</p>
      </div>
    </div>
  </footer>

  <script>
    const formTitle = document.getElementById("form-title");
    const formSubtitle = document.getElementById("form-subtitle");
    const submitBtn = document.getElementById("submit-btn");
    const switchText = document.getElementById("switch-text");
    const switchBtn = document.getElementById("switch-btn");
    const passwordInput = document.getElementById("password");
    const emailInput = document.getElementById("email");
    const authForm = document.getElementById("auth-form");
    const messageBox = document.getElementById("message-box");
    const cartCountEl = document.getElementById("cart-count");

    const cart = JSON.parse(localStorage.getItem("apios_cart")) || [];
    cartCountEl.textContent = cart.length;

    let isRegisterMode = true;

    function showMessage(text, type) {
      messageBox.textContent = text;
      messageBox.className = `message-box ${type}`;
    }

    // თუ უკვე გაქვს გავლილი რეგისტრაცია/ავტორიზაცია -> გადადი profail.html-ზე
    const existingUser = JSON.parse(localStorage.getItem("apios_user"));
    if (existingUser) {
      authForm.style.display = "none";
      document.querySelector(".switch-mode").style.display = "none";
      formTitle.textContent = "უკვე შესული ხარ";
      formSubtitle.textContent = `შენ უკვე გაქვს აქტიური ანგარიში (${existingUser.email}). გადადიხარ პროფილზე...`;
      showMessage("გადამისამართება პროფაილ-ზე...", "success");
      setTimeout(() => {
        window.location.href = "profaile.html";
      }, 1500);
    }

    switchBtn.addEventListener("click", () => {
      isRegisterMode = !isRegisterMode;
      messageBox.textContent = "";

      if (isRegisterMode) {
        formTitle.textContent = "რეგისტრაცია";
        formSubtitle.textContent = "შექმენი ანგარიში და დაიწყე პრემიუმ სუნამოების შერჩევა";
        submitBtn.textContent = "რეგისტრაცია";
        passwordInput.placeholder = "მოიფიქრეთ პაროლი";
        switchText.textContent = "უკვე გაქვთ ანგარიში?";
        switchBtn.textContent = "შესვლა";
      } else {
        formTitle.textContent = "ავტორიზაცია";
        formSubtitle.textContent = "შედი შენს ანგარიშში კალათისა და შეკვეთების სანახავად";
        submitBtn.textContent = "შესვლა";
        passwordInput.placeholder = "შეიყვანეთ პაროლი";
        switchText.textContent = "არ გაქვთ ანგარიში?";
        switchBtn.textContent = "რეგისტრაცია";
      }
    });

    authForm.addEventListener("submit", (e) => {
      e.preventDefault();

      const email = emailInput.value.trim().toLowerCase();
      const password = passwordInput.value;
      const users = JSON.parse(localStorage.getItem("apios_users")) || [];

      if (isRegisterMode) {
        const exists = users.find((u) => u.email === email);
        if (exists) {
          showMessage("ეს ელ. ფოსტა უკვე რეგისტრირებულია!", "error");
          return;
        }

        const newUser = {
          name: email.split("@")[0],
          email,
          password
        };

        users.push(newUser);
        localStorage.setItem("apios_users", JSON.stringify(users));
        localStorage.setItem("apios_user", JSON.stringify({ name: newUser.name, email: newUser.email }));

        showMessage("რეგისტრაცია წარმატებით დასრულდა!", "success");
        setTimeout(() => {
          window.location.href = "index.html";
        }, 1000);
      } else {
        const found = users.find((u) => u.email === email && u.password === password);
        if (!found) {
          showMessage("არასწორი ელ. ფოსტა ან პაროლი!", "error");
          return;
        }

        localStorage.setItem("apios_user", JSON.stringify({ name: found.name, email: found.email }));
        showMessage("ავტორიზაცია წარმატებულია!", "success");
        setTimeout(() => {
          window.location.href = "index.html";
        }, 1000);
      }
    });
  </script>

</body>
</html>