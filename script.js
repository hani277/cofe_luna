
"use strict";

const products = [
  {
    id: 1,
    name: "لاته",
    category: "hot",
    price: 210000,
    taste: "mild",
    milk: true,
    temperature: "hot",
    description: "اسپرسو با شیر بخار داده‌شده و بافتی نرم.",
    ingredients: "اسپرسو، شیر",
    image: "images/latte.jpg",
    tag: "محبوب"
  },
  {
    id: 2,
    name: "کاپوچینو",
    category: "hot",
    price: 210000,
    taste: "mild",
    milk: true,
    temperature: "hot",
    description: "ترکیب اسپرسو، شیر و فوم لطیف.",
    ingredients: "اسپرسو، شیر",
    image: "images/Cappuccino.jpg",
    tag: "کلاسیک"
  },
  {
    id: 3,
    name: "آمریکانو",
    category: "hot",
    price: 1100000,
    taste: "bitter",
    milk: false,
    temperature: "hot",
    description: "قهوه‌ای ساده با عطر اسپرسو و آب داغ.",
    ingredients: "اسپرسو، آب",
    image: "images/americano.jpg",
    tag: "ساده و اصیل"
  },
  
{
  id: 4,
  name: "قهوه سینگل",
  category: "hot",
  price: 85000,
  taste: "bitter",
  milk: false,
  temperature: "hot",
  description: "یک شات اسپرسوی خالص با عطر قوی و طعمی غلیظ و متمرکز.",
  ingredients: "دانه قهوه، آب",
  image: "images/Single-coffee.jpg",
  tag: "تک‌شات"
},
{
  id: 5,
  name: "قهوه دبل",
  category: "hot",
  price: 100000,
  taste: "bitter",
  milk: false,
  temperature: "hot",
  description: "دو شات اسپرسوی غلیظ با عطر قوی و طعمی ماندگار.",
  ingredients: "دانه قهوه، آب",
  image: "images/Double-coffee.jpg",
  tag: "دبل‌شات"
},
{
  id: 6,
  name: "اسپرسو ماکیاتو",
  category: "hot",
  price: 110000,
  taste: "bitter",
  milk: true,
  temperature: "hot",
  description: "اسپرسوی غلیظ با مقدار کمی فوم شیر؛ ترکیبی متعادل و خوش‌عطر.",
  ingredients: "اسپرسو، فوم شیر",
  image: "images/Espresso-Macchiato.jpg",
  tag: "قهوه‌ای و شیری"
},
{
  id: 7,
  name: "کورتادو",
  category: "hot",
  price: 135000,
  taste: "mild",
  milk: true,
  temperature: "hot",
  description: "ترکیب اسپرسو و شیر بخار داده‌شده با نسبتی متعادل و بافتی لطیف.",
  ingredients: "اسپرسو، شیر بخار داده‌شده",
  image: "images/Cortado.jpg",
  tag: "متعادل"
},
{
  id: 8,
  name: "شکلات اسپرسو",
  category: "hot",
  price: 255000,
  taste: "sweet",
  milk: true,
  temperature: "hot",
  description: "ترکیبی خوش‌طعم از اسپرسو و شکلات با بافتی لطیف و طعمی دلنشین.",
  ingredients: "اسپرسو، شکلات، شیر",
  image: "images/Espresso-chocolate.jpg",
  tag: "شکلاتی"
},
{
  id: 9,
  name: "هات چاکلت",
  category: "hot",
  price: 180000,
  taste: "sweet",
  milk: true,
  temperature: "hot",
  description: "نوشیدنی گرم و شکلاتی با بافتی خامه‌ای و طعمی شیرین و دلچسب.",
  ingredients: "شیر، پودر شکلات، شکلات",
  image: "images/Hot_Chocolate.jpg",
  tag: "گرم و شکلاتی"
},
{
  id: 10,
  name: "چاکلت پاپس",
  category: "dessert",
  price: 230000,
  taste: "sweet",
  milk: true,
  temperature: "cold",
  description: "توپک‌های کوچک کیک شکلاتی با روکش شکلاتی؛ دسری خوشمزه و مناسب همراهی با قهوه.",
  ingredients: "کیک شکلاتی، شکلات، خامه",
  image: "images/Chocolate-Pops.jpg",
  tag: "دسر شکلاتی"
},
{
  id: 11,
  name: "دارک فیوژن",
  category: "hot",
  price: 150000,
  taste: "mild",
  milk: false,
  temperature: "hot",
  description: "ترکیبی متفاوت از لطافت چای و تلخی دلنشین اسپرسو؛ نوشیدنی گرم و خوش‌عطری با طعمی خاص و متعادل.",
  ingredients: "چای، یک شات اسپرسو، آب جوش، شکر",
  image: "images/Dark-Fusion.jpg",
  tag: "ترکیب خاص"
},
{
  id: 12,
  name: "موکاچینو",
  category: "hot",
  price: 150000,
  taste: "mild",
  milk: true,
  temperature: "hot",
  description: "ترکیبی دلنشین از اسپرسوی خوش‌عطر، شیر لطیف و شکلات خوش‌طعم؛ نوشیدنی گرم و دلچسبی با طعمی متعادل از تلخی قهوه و شیرینی شکلات.",
  ingredients: "یک شات اسپرسو، شیر، سس شکلات، پودر کاکائو",
  image: "images/moka.jpg",
  tag: "محبوب و شکلاتی"
},

{
  id: 13,
  name: "چای ساده",
  category: "hot",
  price: 100000,
  taste: "mild",
  milk: false,
  temperature: "hot",
  description: "چای سیاه خوش‌رنگ و خوش‌عطر با طعمی ملایم و دلنشین؛ انتخابی ساده و دلچسب برای لحظات آرامش.",
  ingredients: "چای سیاه، آب جوش",
  image: "images/Tea.jpg",
  tag: "سنتی و اصیل"
},
{
  id: 14,
  name: "چای ماسالا",
  category: "hot",
  price: 110000,
  taste: "sweet",
  milk: true,
  temperature: "hot",
  description: "نوشیدنی گرم و معطر با ترکیبی از چای، شیر و ادویه‌های خوش‌بو؛ با طعمی گرم، کمی شیرین و متفاوت.",
  ingredients: "چای، شیر، دارچین، زنجبیل، هل، میخک و شکر",
  image: "images/Masala.jpg",
  tag: "معطر و ادویه‌ای"
},
{
  id: 15,
  name: "لته کاراملی",
  category: "hot",
  price: 150000,
  taste: "sweet",
  milk: true,
  temperature: "hot",
  description: "ترکیبی لطیف از اسپرسوی خوش‌عطر، شیر بخار داده‌شده و سس کارامل؛ نوشیدنی گرم و خامه‌ای با شیرینی دلپذیر کارامل.",
  ingredients: "اسپرسو، شیر، سس کارامل",
  image: "images/Caramel-Latte.jpg",
  tag: "شیرین و کاراملی"
},
{
  id: 16,
  name: "دمنوش سیب و به",
  category: "hot",
  price: 110000,
  taste: "mild",
  milk: false,
  temperature: "hot",
  description: "دمنوشی خوش‌عطر و آرامش‌بخش با ترکیبی دلنشین از سیب و به؛ نوشیدنی گرم و میوه‌ای با طعمی ملایم و طبیعی.",
  ingredients: "سیب خشک، به خشک، آب جوش",
  image: "images/Herbal-Tea.jpg",
  tag: "میوه‌ای و معطر"
},
{
  id: 17,
  name: "چای کرک زعفران",
  category: "hot",
  price: 150000,
  taste: "sweet",
  milk: true,
  temperature: "hot",
  description: "نوشیدنی گرم و غلیظ با ترکیبی از چای، شیر و عطر دلنشین زعفران؛ انتخابی لطیف و خوش‌طعم با رایحه‌ای خاص و دلپذیر.",
  ingredients: "چای، شیر، زعفران، هل و شکر",
  image: "images/Saffron-Tea.jpg",
  tag: "زعفرانی و خاص"
},
{
  id: 18,
  name: "چای رژیمی",
  category: "hot",
  price: 100000,
  taste: "mild",
  milk: false,
  temperature: "hot",
  description: "چای خوش‌رنگ و خوش‌عطر با طعمی ملایم و بدون شیرینی افزوده؛ انتخابی ساده برای افرادی که نوشیدنی کم‌شیرین را ترجیح می‌دهند.",
  ingredients: "چای سیاه، آب جوش",
  image: "images/Diet-Tea.jpg",
  tag: "بدون شکر افزوده"
},
{
  id: 19,
  name: "کیک شکلاتی",
  category: "dessert",
  price: 130000,
  taste: "sweet",
  milk: true,
  temperature: "cold",
  description: "کیکی نرم و خوش‌طعم با عطر و طعم غنی شکلات؛ دسری دلچسب با بافتی لطیف که همراهی فوق‌العاده برای قهوه و نوشیدنی‌های گرم است.",
  ingredients: "آرد، تخم‌مرغ، شکر، پودر کاکائو، شکلات و کره",
  image: "images/kaik.jpg",
  tag: "شکلاتی و خوشمزه"
},
{
  id: 20,
  name: "کیک هویج گردو",
  category: "dessert",
  price: 130000,
  taste: "sweet",
  milk: true,
  temperature: "cold",
  description: "کیکی لطیف و خوش‌عطر با ترکیب هویج تازه و گردوی خردشده؛ دسری خوش‌طعم با بافتی نرم و طعمی دلنشین برای همراهی با چای و قهوه.",
  ingredients: "آرد، هویج، گردو، تخم‌مرغ، شکر، روغن و دارچین",
  image: "images/Carrot-Cake.jpg",
  tag: "خانگی و خوش‌عطر"
}

];

// --------------------------------------
// 2. ابزارهای کمکی
// --------------------------------------

const moneyFormatter = new Intl.NumberFormat("fa-IR");

function formatPrice(price) {
  return moneyFormatter.format(price) + " تومان";
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, (char) => {
    const entities = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    };

    return entities[char];
  });
}

// --------------------------------------
// 3. نمایش محصولات
// --------------------------------------

const productGrid = document.getElementById("productGrid");
const menuCount = document.getElementById("menuCount");
const emptyMessage = document.getElementById("emptyMessage");
const searchInput = document.getElementById("searchInput");

let selectedCategory = "all";

const categoryNames = {
  hot: "نوشیدنی گرم",
  cold: "نوشیدنی سرد",
  dessert: "کیک و دسر"
};

function renderProducts() {
  const query = searchInput.value.trim().toLocaleLowerCase("fa");

  const filteredProducts = products.filter((product) => {
    const matchesCategory =
      selectedCategory === "all" ||
      product.category === selectedCategory;

    const searchableText = [
      product.name,
      product.description,
      product.ingredients,
      categoryNames[product.category]
    ].join(" ").toLocaleLowerCase("fa");

    const matchesSearch = searchableText.includes(query);

    return matchesCategory && matchesSearch;
  });

  menuCount.textContent =
    moneyFormatter.format(filteredProducts.length) + " محصول";

  emptyMessage.hidden = filteredProducts.length !== 0;
  productGrid.hidden = filteredProducts.length === 0;

  productGrid.innerHTML = filteredProducts.map((product) => `
    <article class="product-card" id="product-${product.id}">
      <div class="product-image-wrap">
        <img
          class="product-image"
          src="${escapeHTML(product.image)}"
          alt="${escapeHTML(product.name)}"
          loading="lazy"
          decoding="async"
        >
        <span class="product-tag">${escapeHTML(product.tag)}</span>
      </div>

      <div class="product-info">
        <div class="product-title-row">
          <h3>${escapeHTML(product.name)}</h3>
          <span class="product-price">${formatPrice(product.price)}</span>
        </div>

        <p class="product-description">
          ${escapeHTML(product.description)}
        </p>

        <div class="product-meta">
          <span>${escapeHTML(categoryNames[product.category])}</span>
          <span>${escapeHTML(product.ingredients)}</span>
        </div>
        <button type="button" class="add-to-cart-btn" data-add-to-cart="${product.id}">
          افزودن به سبد سفارش +
        </button>
      </div>
    </article>
  `).join("");
}

// --------------------------------------
// 4. فیلتر دسته‌بندی
// --------------------------------------

const filterButtons = document.querySelectorAll(".filter-btn");

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    selectedCategory = button.dataset.category;

    filterButtons.forEach((item) => {
      const isActive = item === button;

      item.classList.toggle("active", isActive);
      item.setAttribute("aria-pressed", String(isActive));
    });

    renderProducts();
  });
});

// --------------------------------------
// 5. جست‌وجوی محصول
// --------------------------------------

searchInput.addEventListener("input", renderProducts);

// --------------------------------------
// 6. پیشنهاد نوشیدنی براساس سلیقه
// --------------------------------------

const advisorForm = document.getElementById("advisorForm");
const recommendationResult =
  document.getElementById("recommendationResult");

advisorForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const formData = new FormData(advisorForm);

  const temperature = formData.get("temperature");
  const taste = formData.get("taste");
  const milk = formData.get("milk");

  const candidates = products.filter((product) => {
    if (product.category === "dessert") {
      return false;
    }

    if (product.temperature !== temperature) {
      return false;
    }

    if (milk === "yes" && !product.milk) {
      return false;
    }

    if (milk === "no" && product.milk) {
      return false;
    }

    return true;
  });

  // اگر تطبیق دقیق طعم وجود نداشت، نزدیک‌ترین گزینه
  // از نظر دما و شیر را انتخاب می‌کنیم.
  const rankedProducts = candidates
    .map((product) => {
      let score = 0;

      if (product.taste === taste) {
        score += 3;
      }

      if (milk !== "any" &&
          product.milk === (milk === "yes")) {
        score += 1;
      }

      return { product, score };
    })
    .sort((a, b) => {
      return b.score - a.score ||
        a.product.price - b.product.price;
    });

  if (rankedProducts.length === 0) {
    recommendationResult.hidden = false;
    recommendationResult.innerHTML = `
      <h3>فعلاً پیشنهادی نداریم</h3>
      <p>لطفاً یکی از انتخاب‌ها رو تغییر بده و دوباره امتحان کن.</p>
    `;
    return;
  }

  const bestProduct = rankedProducts[0].product;

  recommendationResult.hidden = false;
  recommendationResult.innerHTML = `
    <h3>پیشنهاد ما برای تو: ${escapeHTML(bestProduct.name)}</h3>
    <p>${escapeHTML(bestProduct.description)}</p>
    <p>مواد تشکیل‌دهنده: ${escapeHTML(bestProduct.ingredients)}</p>
    <p class="result-price">${formatPrice(bestProduct.price)}</p>
    <a class="result-link" href="#product-${bestProduct.id}">
      مشاهده در منو ←
    </a>
  `;

  recommendationResult.scrollIntoView({
    behavior: "smooth",
    block: "nearest"
  });
});


// --------------------------------------
// 7. سبد سفارش و ارسال به پیام‌رسان
// --------------------------------------

const cart = new Map();
const cartItems = document.getElementById("cartItems");
const cartCount = document.getElementById("cartCount");
const cartTotal = document.getElementById("cartTotal");
const orderNote = document.getElementById("orderNote");
const customerName = document.getElementById("customerName");
const tableNumber = document.getElementById("tableNumber");
const orderStatus = document.getElementById("orderStatus");

// برای ارسال مستقیم به واتساپ، شماره کافه را با کد کشور وارد کن.
const CAFE_WHATSAPP_NUMBER = "989360557737";

// برای لینک مستقیم تلگرام، نام کاربری کافه را بدون @ وارد کن.
// اگر خالی بماند، تلگرام صفحه اشتراک‌گذاری را باز می‌کند تا مشتری چت کافه را انتخاب کند.
const CAFE_TELEGRAM_USERNAME = "";

function getCartSummary() {
  return [...cart.entries()]
    .map(([id, quantity]) => ({
      product: products.find((item) => item.id === id),
      quantity
    }))
    .filter((item) => item.product);
}

function renderCart() {
  const items = getCartSummary();
  const totalQuantity = items.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

  cartCount.textContent = moneyFormatter.format(totalQuantity) + " عدد";
  cartTotal.textContent = formatPrice(totalPrice);

  if (items.length === 0) {
    cartItems.innerHTML = '<p class="cart-empty">هنوز محصولی به سبد اضافه نکرده‌ای.</p>';
    return;
  }

  cartItems.innerHTML = items.map(({ product, quantity }) => `
    <div class="cart-item">
      <div class="cart-item-main">
        <strong>${escapeHTML(product.name)}</strong>
        <small>${formatPrice(product.price)} × ${moneyFormatter.format(quantity)}</small>
      </div>
      <div class="cart-quantity-controls">
        <button type="button" data-cart-plus="${product.id}" aria-label="افزایش تعداد">+</button>
        <span>${moneyFormatter.format(quantity)}</span>
        <button type="button" data-cart-minus="${product.id}" aria-label="کاهش تعداد">−</button>
        <button type="button" class="cart-remove" data-cart-remove="${product.id}">حذف</button>
      </div>
    </div>
  `).join("");
}

productGrid.addEventListener("click", (event) => {
  const button = event.target.closest("[data-add-to-cart]");
  if (!button) return;

  const id = Number(button.dataset.addToCart);
  cart.set(id, (cart.get(id) || 0) + 1);
  renderCart();
  orderStatus.textContent = "محصول به سبد سفارش اضافه شد.";
});

cartItems.addEventListener("click", (event) => {
  const plus = event.target.closest("[data-cart-plus]");
  const minus = event.target.closest("[data-cart-minus]");
  const remove = event.target.closest("[data-cart-remove]");

  if (plus) {
    const id = Number(plus.dataset.cartPlus);
    cart.set(id, (cart.get(id) || 0) + 1);
  } else if (minus) {
    const id = Number(minus.dataset.cartMinus);
    const next = (cart.get(id) || 0) - 1;
    if (next <= 0) cart.delete(id);
    else cart.set(id, next);
  } else if (remove) {
    cart.delete(Number(remove.dataset.cartRemove));
  } else {
    return;
  }
  renderCart();
});

function buildOrderMessage() {
  const items = getCartSummary();
  if (items.length === 0) {
    orderStatus.textContent = "ابتدا حداقل یک محصول به سبد سفارش اضافه کن.";
    return null;
  }

  const total = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const lines = [
    "☕ سفارش جدید کافه لونا",
    "",
    ...items.map(({ product, quantity }) =>
      `• ${product.name} × ${quantity} = ${formatPrice(product.price * quantity)}`
    ),
    "",
    `مبلغ کل: ${formatPrice(total)}`
  ];

  if (customerName.value.trim()) lines.push(`نام مشتری: ${customerName.value.trim()}`);
  if (tableNumber.value.trim()) lines.push(`شماره میز: ${tableNumber.value.trim()}`);
  if (orderNote.value.trim()) lines.push(`یادداشت: ${orderNote.value.trim()}`);
  lines.push("", "این سفارش از منوی دیجیتال کافه لونا ثبت شده است.");

  return lines.join("\n");
}

document.getElementById("sendWhatsApp").addEventListener("click", () => {
  const message = buildOrderMessage();
  if (!message) return;

  if (!CAFE_WHATSAPP_NUMBER.trim()) {
    orderStatus.textContent = "برای ارسال مستقیم با واتساپ، شماره واتساپ کافه باید در script.js وارد شود.";
    return;
  }

  const url = `https://wa.me/${CAFE_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank", "noopener");
  orderStatus.textContent = "واتساپ باز شد؛ پیام را بررسی کن و دکمه ارسال را بزن.";
});

document.getElementById("sendTelegram").addEventListener("click", () => {
  const message = buildOrderMessage();
  if (!message) return;

  const encodedMessage = encodeURIComponent(message);
  const url = CAFE_TELEGRAM_USERNAME.trim()
    ? `https://t.me/${CAFE_TELEGRAM_USERNAME.trim()}?text=${encodedMessage}`
    : `https://t.me/share/url?url=${encodeURIComponent(" ")}&text=${encodedMessage}`;

  window.open(url, "_blank", "noopener");
  orderStatus.textContent = "تلگرام باز شد؛ اگر چت کافه باز نشد، گفت‌وگوی کافه را از فهرست انتخاب کن و پیام را بفرست.";
});

renderCart();

// --------------------------------------
// 8. آماده‌سازی QR Code
// --------------------------------------

// بعد از خرید دامنه و انتشار سایت، آدرس واقعی منو را وارد کن.
// نمونه: https://yourcafe.ir/
const MENU_URL = "";

function setupQRCode() {
  const qrImage = document.getElementById("qrImage");
  const qrPlaceholder = document.getElementById("qrPlaceholder");
  const qrStatus = document.getElementById("qrStatus");

  let menuUrl;

  try {
    menuUrl = new URL(MENU_URL);
  } catch {
    return;
  }

  // فقط آدرس عمومی HTTPS برای QR پذیرفته می‌شود.
  if (
    menuUrl.protocol !== "https:" ||
    menuUrl.hostname === "example.com" ||
    menuUrl.hostname === "localhost"
  ) {
    return;
  }

  const qrApiUrl = new URL(
    "https://api.qrserver.com/v1/create-qr-code/"
  );

  qrApiUrl.searchParams.set("size", "200x200");
  qrApiUrl.searchParams.set("data", menuUrl.href);
  qrApiUrl.searchParams.set("format", "png");

  qrImage.addEventListener("load", () => {
    qrImage.hidden = false;
    qrPlaceholder.hidden = true;
    qrStatus.textContent = "QR Code منوی آنلاین";
  });

  qrImage.addEventListener("error", () => {
    qrImage.hidden = true;
    qrPlaceholder.hidden = false;
    qrStatus.textContent = "ساخت QR ناموفق بود؛ دوباره بررسی کن.";
  });

  qrImage.src = qrApiUrl.href;
}

// --------------------------------------
// 9. راه‌اندازی اولیه
// --------------------------------------

renderProducts();
setupQRCode();
