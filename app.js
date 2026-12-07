// أرقام الواتساب والدعم (الصيغة الدولية بدون +)
const WHATSAPP_NUMBER = '201153334799';
const SUPPORT_WHATSAPP_2 = '201120300273';
const ALRAJHI_IBAN = 'SA5380000857608018222493';

window.copyIban = function () {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(ALRAJHI_IBAN).then(() => {
      showToast('تم نسخ آيبان مصرف الراجحي بنجاح');
    }).catch(() => {
      showToast(`الآيبان: ${ALRAJHI_IBAN}`);
    });
  } else {
    showToast(`الآيبان: ${ALRAJHI_IBAN}`);
  }
};

const CURRENCIES = {
  USD: { symbol: '$', rate: 1, label: 'دولار' },
  SAR: { symbol: 'ر.س ', rate: 3.75, label: 'ريال' },
  EGP: { symbol: 'ج.م ', rate: 50.0, label: 'جنيه' },
};

// باقات V-Bucks بخصم 50% مقارنة بأسعار Epic Games الرسمية
const PRODUCTS = [
  {
    id: 'vb-1000',
    name: '1,000 V-Bucks',
    vbucks: 1000,
    officialUsd: 8.99,
    bonus: 'مناسبة للـ Battle Pass',
    popular: false,
  },
  {
    id: 'vb-2800',
    name: '2,800 V-Bucks',
    vbucks: 2800,
    officialUsd: 22.99,
    bonus: 'تشمل بونص إضافي',
    popular: false,
  },
  {
    id: 'vb-5000',
    name: '5,000 V-Bucks',
    vbucks: 5000,
    officialUsd: 36.99,
    bonus: 'خيار ممتاز للسكنات النادرة',
    popular: true,
  },
  {
    id: 'vb-13500',
    name: '13,500 V-Bucks',
    vbucks: 13500,
    officialUsd: 89.99,
    bonus: 'أكبر توفير (الأكثر طلباً)',
    popular: true,
  },
  {
    id: 'vb-27000',
    name: '27,000 V-Bucks',
    vbucks: 27000,
    officialUsd: 179.98,
    bonus: 'باقة التوفير القصوى للاعبين',
    popular: false,
  },
  {
    id: 'vb-crew',
    name: 'اشتراك Fortnite Crew',
    vbucks: 1000,
    officialUsd: 11.99,
    bonus: 'سكن شهري + 1,000 V-Bucks + Battle Pass',
    popular: false,
  },
].map((item) => ({
  ...item,
  storeUsd: Number((item.officialUsd * 0.5).toFixed(2)),
}));

let currentCurrency = 'USD';
let cart = JSON.parse(localStorage.getItem('vbucks_cart') || '[]');

// عناصر DOM
const productsGrid = document.getElementById('productsGrid');
const comparisonTableBody = document.getElementById('comparisonTableBody');
const currencySelect = document.getElementById('currencySelect');
const cartToggleBtn = document.getElementById('cartToggleBtn');
const closeCartBtn = document.getElementById('closeCartBtn');
const cartOverlay = document.getElementById('cartOverlay');
const cartDrawer = document.getElementById('cartDrawer');
const cartItemsEl = document.getElementById('cartItems');
const cartCountEl = document.getElementById('cartCount');
const cartOfficialTotalEl = document.getElementById('cartOfficialTotal');
const cartSavingsTotalEl = document.getElementById('cartSavingsTotal');
const cartTotalEl = document.getElementById('cartTotal');
const checkoutOpenBtn = document.getElementById('checkoutOpenBtn');

const checkoutModal = document.getElementById('checkoutModal');
const closeModalBtn = document.getElementById('closeModalBtn');
const checkoutForm = document.getElementById('checkoutForm');
const orderSuccessView = document.getElementById('orderSuccessView');
const orderNumberDisplay = document.getElementById('orderNumberDisplay');
const orderSummaryText = document.getElementById('orderSummaryText');
const doneSuccessBtn = document.getElementById('doneSuccessBtn');
const modalItemCount = document.getElementById('modalItemCount');
const modalTotalPrice = document.getElementById('modalTotalPrice');
const whatsappNumberDisplay = document.getElementById('whatsappNumberDisplay');
const whatsappOrderLink = document.getElementById('whatsappOrderLink');
const footerWhatsappLink = document.getElementById('footerWhatsappLink');
const footerWhatsappLink2 = document.getElementById('footerWhatsappLink2');
const toastEl = document.getElementById('toast');

function initWhatsappLinks() {
  if (whatsappNumberDisplay) {
    whatsappNumberDisplay.textContent = '01153334799 / 01120300273';
  }
  const msg = encodeURIComponent('مرحباً دعم متجر الضمان، أحتاج مساعدة بخصوص باقات V-Bucks.');
  if (footerWhatsappLink) {
    footerWhatsappLink.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`;
  }
  if (footerWhatsappLink2) {
    footerWhatsappLink2.href = `https://wa.me/${SUPPORT_WHATSAPP_2}?text=${msg}`;
  }
}

function formatPrice(usdAmount) {
  const { symbol, rate } = CURRENCIES[currentCurrency];
  const converted = (usdAmount * rate).toFixed(2);
  return currentCurrency === 'USD' ? `${symbol}${converted}` : `${converted} ${symbol.trim()}`;
}

function showToast(message) {
  toastEl.textContent = message;
  toastEl.classList.remove('hidden');
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => {
    toastEl.classList.add('hidden');
  }, 2400);
}

function saveCart() {
  localStorage.setItem('vbucks_cart', JSON.stringify(cart));
}

function updateHeroPrices() {
  document.querySelectorAll('[data-usd]').forEach((el) => {
    const usd = parseFloat(el.getAttribute('data-usd'));
    el.textContent = formatPrice(usd);
  });
}

function renderProducts() {
  productsGrid.innerHTML = PRODUCTS.map((product) => {
    const savings = product.officialUsd - product.storeUsd;
    return `
      <article class="product-card">
        <div>
          <span class="product-discount-tag">خصم 50%</span>
          ${product.popular ? '<span class="product-popular-tag">الأكثر مبيعاً</span>' : ''}
          <div class="product-icon">V</div>
          <h3 class="product-title">${product.name}</h3>
          <p class="product-bonus">${product.bonus}</p>
        </div>

        <div>
          <div class="product-pricing">
            <div class="pricing-top">
              <span class="old-price">${formatPrice(product.officialUsd)}</span>
              <span class="new-price">${formatPrice(product.storeUsd)}</span>
            </div>
            <div class="product-save">وفر ${formatPrice(savings)} عن Epic Games</div>
          </div>

          <button class="btn btn-primary btn-full" onclick="addToCart('${product.id}')">
            أضف للسلة
          </button>
        </div>
      </article>
    `;
  }).join('');
}

function renderComparisonTable() {
  comparisonTableBody.innerHTML = PRODUCTS.map((product) => {
    const savings = product.officialUsd - product.storeUsd;
    return `
      <tr>
        <td><strong>${product.name}</strong></td>
        <td><span class="old-price">${formatPrice(product.officialUsd)}</span></td>
        <td><strong style="color: var(--vbuck-gold); font-size: 1.1rem;">${formatPrice(product.storeUsd)}</strong></td>
        <td><span class="save-pill">${formatPrice(savings)} (50%)</span></td>
        <td>
          <button class="btn btn-secondary" style="padding: 8px 14px; font-size: 0.9rem;" onclick="addToCart('${product.id}')">
            اطلب الآن
          </button>
        </td>
      </tr>
    `;
  }).join('');
}

function renderCart() {
  const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
  cartCountEl.textContent = totalQty;

  if (cart.length === 0) {
    cartItemsEl.innerHTML = '<p class="empty-cart">سلة التسوق فارغة حالياً. اختر باقتك المفضلة بخصم 50%!</p>';
    cartOfficialTotalEl.textContent = formatPrice(0);
    cartSavingsTotalEl.textContent = formatPrice(0);
    cartTotalEl.textContent = formatPrice(0);
    checkoutOpenBtn.disabled = true;
    return;
  }

  let officialSum = 0;
  let storeSum = 0;

  cartItemsEl.innerHTML = cart.map((entry) => {
    const product = PRODUCTS.find((p) => p.id === entry.id);
    if (!product) return '';
    officialSum += product.officialUsd * entry.qty;
    storeSum += product.storeUsd * entry.qty;

    return `
      <div class="cart-item">
        <div class="cart-item-info">
          <h4>${product.name}</h4>
          <span class="cart-item-price">${formatPrice(product.storeUsd * entry.qty)}</span>
        </div>
        <div class="cart-item-controls">
          <button class="qty-btn" onclick="changeQty('${product.id}', -1)" aria-label="إنقاص">-</button>
          <span>${entry.qty}</span>
          <button class="qty-btn" onclick="changeQty('${product.id}', 1)" aria-label="زيادة">+</button>
          <button class="remove-btn" onclick="removeFromCart('${product.id}')">حذف</button>
        </div>
      </div>
    `;
  }).join('');

  const savingsSum = officialSum - storeSum;
  cartOfficialTotalEl.textContent = formatPrice(officialSum);
  cartSavingsTotalEl.textContent = formatPrice(savingsSum);
  cartTotalEl.textContent = formatPrice(storeSum);
  checkoutOpenBtn.disabled = false;
}

window.addToCart = function (productId) {
  const existing = cart.find((item) => item.id === productId);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ id: productId, qty: 1 });
  }
  saveCart();
  renderCart();
  const product = PRODUCTS.find((p) => p.id === productId);
  showToast(`تمت إضافة ${product.name} إلى السلة`);
};

window.changeQty = function (productId, delta) {
  const item = cart.find((i) => i.id === productId);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    cart = cart.filter((i) => i.id !== productId);
  }
  saveCart();
  renderCart();
};

window.removeFromCart = function (productId) {
  cart = cart.filter((i) => i.id !== productId);
  saveCart();
  renderCart();
};

function openCart() {
  cartOverlay.classList.remove('hidden');
  cartDrawer.classList.add('open');
}

function closeCart() {
  cartOverlay.classList.add('hidden');
  cartDrawer.classList.remove('open');
}

function openCheckoutModal() {
  closeCart();
  const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
  const storeSum = cart.reduce((sum, item) => {
    const product = PRODUCTS.find((p) => p.id === item.id);
    return sum + (product ? product.storeUsd * item.qty : 0);
  }, 0);

  modalItemCount.textContent = totalQty;
  modalTotalPrice.textContent = formatPrice(storeSum);
  checkoutForm.classList.remove('hidden');
  orderSuccessView.classList.add('hidden');
  checkoutModal.classList.remove('hidden');
}

function closeCheckoutModal() {
  checkoutModal.classList.add('hidden');
}

// الأحداث
currencySelect.addEventListener('change', (e) => {
  currentCurrency = e.target.value;
  updateHeroPrices();
  renderProducts();
  renderComparisonTable();
  renderCart();
});

cartToggleBtn.addEventListener('click', openCart);
closeCartBtn.addEventListener('click', closeCart);
cartOverlay.addEventListener('click', closeCart);
checkoutOpenBtn.addEventListener('click', openCheckoutModal);
closeModalBtn.addEventListener('click', closeCheckoutModal);
doneSuccessBtn.addEventListener('click', closeCheckoutModal);

document.querySelector('.quick-add-hero')?.addEventListener('click', (e) => {
  const id = e.currentTarget.getAttribute('data-id');
  window.addToCart(id);
  openCart();
});

checkoutForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const epicId = document.getElementById('epicUsername').value.trim();
  const platform = document.getElementById('platformSelect').value;

  const orderNum = `#DM-${Math.floor(100000 + Math.random() * 900000)}`;
  const itemsLines = cart.map((entry) => {
    const product = PRODUCTS.find((p) => p.id === entry.id);
    if (!product) return '';
    return `- ${product.name} × ${entry.qty} (${formatPrice(product.storeUsd * entry.qty)})`;
  }).filter(Boolean).join('\n');

  const totalUsd = cart.reduce((sum, entry) => {
    const product = PRODUCTS.find((p) => p.id === entry.id);
    return sum + (product ? product.storeUsd * entry.qty : 0);
  }, 0);

  const waMessage = [
    `مرحباً متجر الضمان، أريد إتمام هذا الطلب:`,
    `رقم الطلب: ${orderNum}`,
    `حساب Epic Games: ${epicId}`,
    `المنصة: ${platform}`,
    `الباقات:`,
    itemsLines,
    `الإجمالي (بخصم 50%): ${formatPrice(totalUsd)}`,
    `آيبان مصرف الراجحي: SA53 8000 0857 6080 1822 2493`,
    `أرجو تأكيد التحويل أو تحديد طريقة الدفع لاستلام الطلب.`,
  ].join('\n');

  const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(waMessage)}`;

  orderNumberDisplay.textContent = orderNum;
  orderSummaryText.textContent = `سيتم تحويلك إلى واتساب متجر الضمان (+${WHATSAPP_NUMBER}) لتحديد طريقة الدفع واستلام الشحن لحساب (${epicId}) على منصة (${platform}).`;
  whatsappOrderLink.href = waUrl;

  cart = [];
  saveCart();
  renderCart();

  checkoutForm.classList.add('hidden');
  orderSuccessView.classList.remove('hidden');

  window.open(waUrl, '_blank', 'noopener,noreferrer');
});

// الأسئلة الشائعة
document.querySelectorAll('.faq-question').forEach((btn) => {
  btn.addEventListener('click', () => {
    const item = btn.closest('.faq-item');
    item.classList.toggle('active');
  });
});

// التشغيل الأولي
initWhatsappLinks();
updateHeroPrices();
renderProducts();
renderComparisonTable();
renderCart();
