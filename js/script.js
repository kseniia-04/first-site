const visibleCount = 3; // Сколько карточек показывать в строке
let currentIndex = 0;

function setNextClick() {
  currentIndex = (currentIndex + 1) % com.length;
  renderCom(com, "comments-cards");
}

function setPrevClick() {
  currentIndex = (currentIndex - 1 + com.length) % com.length;
  renderCom(com, "comments-cards");
}

function loadHTML() {
  expandedMenu();
  expandedProfileMenu();
  initMobileMenu();
  initDiscountBanner();
  renderCards(womanProd, "woman-cards");
  initOutfitTabs();
  renderOutfitCards();
  const prevBtn = document.getElementById("prevBtn");
  const nextBtn = document.getElementById("nextBtn");
  nextBtn.addEventListener("click", setNextClick);
  prevBtn.addEventListener("click", setPrevClick);
  renderCom(com, "comments-cards");
  initFAQ();
}


function closeMenu() {
  const menu = document.getElementById("dropdown-menu");
  const toggleBtn = document.getElementById("dropdown-icon");

  menu.classList.remove("is-open");
  toggleBtn.setAttribute("aria-expanded", "false");
}

function expandedMenu() {
  const dropdown = document.getElementById("dropdown");
  const toggleBtn = document.getElementById("dropdown-icon");
  const menu = document.getElementById("dropdown-menu");

  toggleBtn.addEventListener("click", (event) => {
    event.stopPropagation(); //остановка других действий
    const isOpen = menu.classList.toggle("is-open");
    toggleBtn.setAttribute("aria-expanded", String(isOpen));
  });

  document.addEventListener("click", (event) => {
    if (!dropdown.contains(event.target)) {
      closeMenu();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeMenu();
    }
  });
}

function createCard(item) {
  const imgUrl = `/assets/img/${item.url}`;
  return `
    <div class="card">

      <div class="card-img">
        <div class="rate">
          <div class="star">
              <div>
                  <img src="/assets/icons/star.svg" alt="">
              </div>
              <div>${item.rate}</div>
          </div>
        </div>
        <img src=${imgUrl} alt="">
      </div>
      <div class="category">
          product category: ${item.category}
      </div>
      <div class="product-name">
      ${item.title}
      </div>
      <div class="cost">
      Price: ${item.price}$
      </div>
    </div>
    `;
}

function renderCards(data, containerId) {
  const container = document.getElementById(containerId);
  let allCardsHTML = "";

  for (let i = 0; i < data.length; i++) {
    allCardsHTML += createCard(data[i]);
  }

  container.innerHTML = allCardsHTML;
}

let activeOutfitTab = "Jackets";

function renderOutfitCards() {
  const filtered = outProd.filter((item) => item.tab === activeOutfitTab);
  renderCards(filtered, "outfit-cards");
}

function initOutfitTabs() {
  const tabButtons = document.querySelectorAll(".outfit-tabs .tab-btn");

  tabButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      activeOutfitTab = btn.dataset.tab;
      tabButtons.forEach((b) => b.classList.toggle("is-active", b === btn));
      renderOutfitCards();
    });
  });
}

function renderCom(data, containerId) {
  const container = document.getElementById(containerId);
  let allCommentsHTML = "";
  for (let i = 0; i < visibleCount; i++) {
    const itemIndex = (currentIndex + i) % data.length;
    const item = data[itemIndex];
    allCommentsHTML += `
      <div class="com1">
        <div class="rate">
          <div class="star">
              <div>
                  <img src="/assets/icons/star.svg" alt="">
              </div>
              <div>${item.grade}</div>
          </div>
        </div>
        <div class="com-header">
          <div class="ava"></div>
          <div class="header-txt-col">
            <div class="header-txt">${item.user}</div>
            <div class="header-date">${item.date}</div>
          </div>
        </div>
        <div class="txt-com">
          ${item.text}
        </div>
      </div>
    `;
  }
  container.innerHTML = allCommentsHTML;
}

function expandedProfileMenu() {
  const toggleBtn = document.getElementById("profile-dropdown-icon");
  const overlay = document.getElementById("profile-overlay");
  const closeBtn = document.getElementById("profile-modal-close");
  const form = document.getElementById("profile-form");
  const emailInput = document.getElementById("email-input");
  const passwordInput = document.getElementById("password-input");
  const emailError = document.getElementById("email-error");
  const passwordError = document.getElementById("password-error");
  const successMsg = document.getElementById("form-success");

  if (!toggleBtn || !overlay || !form) return;

  const openModal = () => {
    overlay.classList.add("is-open");
    document.documentElement.style.overflow = "hidden";
  };
  const closeModal = () => {
    overlay.classList.remove("is-open");
    document.documentElement.style.overflow = "";
  };

  toggleBtn.addEventListener("click", (event) => {
    event.stopPropagation();
    if (overlay.classList.contains("is-open")) {
      closeModal();
    } else {
      openModal();
    }
  });

  closeBtn.addEventListener("click", closeModal);

  overlay.addEventListener("click", (event) => {
    if (event.target === overlay) closeModal();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeModal();
  });

  // ---- регистрация и проверка почты ----
  const showError = (input, errorEl, message) => {
    errorEl.textContent = message;
    errorEl.classList.add("is-visible");
    input.classList.add("is-invalid");
  };
  const clearError = (input, errorEl) => {
    errorEl.textContent = "";
    errorEl.classList.remove("is-visible");
    input.classList.remove("is-invalid");
  };
  const isValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    clearError(emailInput, emailError);
    clearError(passwordInput, passwordError);
    successMsg.classList.remove("is-visible");

    const email = emailInput.value.trim();
    const password = passwordInput.value;
    let valid = true;

    if (!email) {
      showError(emailInput, emailError, "Введите почту");
      valid = false;
    } else if (!isValidEmail(email)) {
      showError(
        emailInput,
        emailError,
        "Введите почту в формате example@mail.com",
      );
      valid = false;
    }

    if (!password) {
      showError(passwordInput, passwordError, "Введите пароль");
      valid = false;
    } else if (password.length < 8) {
      showError(
        passwordInput,
        passwordError,
        "Пароль должен быть не короче 8 символов",
      );
      valid = false;
    }

    if (!valid) return;

    const users = JSON.parse(localStorage.getItem("modeva-users") || "[]");
    if (users.some((user) => user.email === email)) {
      showError(
        emailInput,
        emailError,
        "Аккаунт с такой почтой уже зарегистрирован",
      );
      return;
    }

    users.push({ email, password, date: new Date().toISOString() });
    localStorage.setItem("modeva-users", JSON.stringify(users));

    successMsg.textContent = `Добро пожаловать, ${email}! Регистрация завершена.`;
    successMsg.classList.add("is-visible");
    form.reset();

    setTimeout(() => {
      closeModal();
      successMsg.classList.remove("is-visible");
    }, 2000);
  });

  // ошибка исчезает, как только пользователь исправляет поле
  emailInput.addEventListener("input", () =>
    clearError(emailInput, emailError),
  );
  passwordInput.addEventListener("input", () =>
    clearError(passwordInput, passwordError),
  );
}

function initMobileMenu() {
  const burgerBtn = document.getElementById("burger-menu");
  const menuItems = document.getElementById("main-menu-items");

  if (!burgerBtn || !menuItems) return;

  burgerBtn.addEventListener("click", (event) => {
    event.stopPropagation();
    menuItems.classList.toggle("is-open");
  });
  document.addEventListener("click", (event) => {
    if (
      !menuItems.contains(event.target) &&
      !burgerBtn.contains(event.target)
    ) {
      menuItems.classList.remove("is-open");
    }
  });
}

function initDiscountBanner() {
  const banner = document.getElementById("discount-banner");
  const closeBtn = document.getElementById("close-discount-btn");

  if (!banner || !closeBtn) return;

  // При клике на крестик просто скрываем элемент
  closeBtn.addEventListener("click", () => {
    banner.style.display = "none";
    document.body.classList.add("banner-closed");
  });
}

function initFAQ() {
  const faqButtons = document.querySelectorAll(".faq-btn");

  faqButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const item = btn.closest(".faq-item");
      const isOpen = item.classList.contains("is-open");

      // закрыть все открытые
      document.querySelectorAll(".faq-item.is-open").forEach((openItem) => {
        openItem.classList.remove("is-open");
      });

      if (!isOpen) {
        item.classList.add("is-open");
      }
    });
  });
}

const womanProd = [
  {
    title: "Dress1",
    category: "Dress",
    price: "20",
    url: "w1.png",
    rate: "4.95",
  },
  {
    title: "Dress2",
    category: "Dress",
    price: "25",
    url: "w2.png",
    rate: "4.7",
  },
  {
    title: "Dress3",
    category: "Dress",
    price: "15",
    url: "w3.png",
    rate: "3.9",
  },
  {
    title: "Dress4",
    category: "Dress",
    price: "10",
    url: "w4.png",
    rate: "4.3",
  },
];

const outProd = [
  {
    title: "Jacket",
    category: "Clothes",
    tab: "Jackets",
    price: "20",
    url: "j1.png",
    rate: "4.1",
  },
  {
    title: "Jacket",
    category: "Clothes",
    tab: "Jackets",
    price: "25",
    url: "j2.jpg",
    rate: "4.7",
  },
  {
    title: "Jacket",
    category: "Clothes",
    tab: "Jackets",
    price: "22",
    url: "j3.jpg",
    rate: "4.9",
  },
  {
    title: "Jacket",
    category: "Clothes",
    tab: "Jackets",
    price: "30",
    url: "j4.jpg",
    rate: "4.5",
  },
  {
    title: "Sweater",
    category: "Clothes",
    tab: "Sweaters",
    price: "13",
    url: "s1.png",
    rate: "4.7",
  },
  {
    title: "Sweatshirt",
    category: "Clothes",
    tab: "Sweaters",
    price: "10",
    url: "s2.png",
    rate: "4.1",
  },
  {
    title: "Sweatshirt",
    category: "Clothes",
    tab: "Sweaters",
    price: "17",
    url: "s3.jpg",
    rate: "4.8",
  },
  {
    title: "Sweatshirt",
    category: "Clothes",
    tab: "Sweaters",
    price: "14",
    url: "s4.jpg",
    rate: "4.5",
  },
  {
    title: "Scarf",
    category: "Accessories",
    tab: "Scarfs",
    price: "5",
    url: "sc1.png",
    rate: "4.4",
  },
  {
    title: "Scarf",
    category: "Accessories",
    tab: "Scarfs",
    price: "6",
    url: "sc2.jpg",
    rate: "4.8",
  },
  {
    title: "Scarf",
    category: "Accessories",
    tab: "Scarfs",
    price: "5",
    url: "sc3.jpg",
    rate: "4.5",
  },
  {
    title: "Scarf",
    category: "Accessories",
    tab: "Scarfs",
    price: "8",
    url: "sc4.jpg",
    rate: "5.0",
  },
];

const text =
  "Lorem ipsum dolor sit amet consectetur. Suspendisse laoreet scelerisque morbi vulputate. Quisque bibendum eget id diam elementum fringilla duis. Faucibus pharetra dictum quis feugiat eu augue semper et nulla. Lectus turpis ut et eros tortor placerat rhoncus. Imperdiet purus eu ornare vel. Donec commodo elementum.";

const com = [
  { user: "Liam Mercer", date: "15 July 2026", grade: "3.5", text: text },
  { user: "Chloe Vance", date: "4 July 2026", grade: "5.0", text: text },
  { user: "Maya Bennet", date: "28 June 2026", grade: "4.6", text: text },
  { user: "Juliana Bennet", date: "22 June 2026", grade: "4.9", text: text },
  { user: "Hanna Nersons", date: "21 June 2026", grade: "4.9", text: text },
  { user: "Anna  Palmer", date: "12 May 2026", grade: "4.8", text: text },
  { user: "Dilan Sprol", date: "9 May 2026", grade: "4.9", text: text },
  { user: "Alex Borned", date: "30 April 2026", grade: "5.0", text: text },
  { user: "Megan Windser", date: "20 April 2026", grade: "4.1", text: text },
  { user: "Tayler Connan", date: "3 April 2026", grade: "4.9", text: text },
  {
    user: "Alexsandra Ryados",
    date: "24 December 2025",
    grade: "5.0",
    text: text,
  },
];

loadHTML();