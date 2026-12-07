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
  USD: { symbol: '$', rate: 1 },
  SAR: { symbol: 'ر.س', rate: 3.75 },
  EGP: { symbol: 'ج.م', rate: 50.0 },
};

// باقات V-Bucks بخصم 50% مقارنة بأسعار Epic Games الرسمية
const PRODUCTS = [
  {
    id: 'vb-1000',
    name: '1,000 V-Bucks',
    vbucks: 1000,
    officialUsd: 8.99,
    bonus: 'مناسبة لشراء الـ Battle Pass',
    rarity: 'rarity-uncommon',
    popular: false,
    artType: 'single',
  },
  {
    id: 'vb-2800',
    name: '2,800 V-Bucks',
    vbucks: 2800,
    officialUsd: 22.99,
    bonus: 'تشمل بونص إضافي',
    rarity: 'rarity-rare',
    popular: false,
    artType: 'stack',
  },
  {
    id: 'vb-5000',
    name: '5,000 V-Bucks',
    vbucks: 5000,
    officialUsd: 36.99,
    bonus: 'خيار ممتاز للسكنات النادرة',
    rarity: 'rarity-epic',
    popular: true,
    artType: 'bag',
  },
  {
    id: 'vb-13500',
    name: '13,500 V-Bucks',
    vbucks: 13500,
    officialUsd: 89.99,
    bonus: 'أكبر توفير (الأكثر طلباً)',
    rarity: 'rarity-legendary',
    popular: true,
    artType: 'vault',
  },
  {
    id: 'vb-27000',
    name: '27,000 V-Bucks',
    vbucks: 27000,
    officialUsd: 179.98,
    bonus: 'باقة التوفير القصوى للاعبين',
    rarity: 'rarity-mythic',
    popular: false,
    artType: 'mega',
  },
  {
    id: 'vb-crew',
    name: 'اشتراك Fortnite Crew',
    vbucks: 1000,
    officialUsd: 11.99,
    bonus: 'سكن شهري + 1,000 V-Bucks + الباس',
    rarity: 'rarity-crew',
    popular: false,
    artType: 'crew',
  },
].map((item) => ({
  ...item,
  storeUsd: Number((item.officialUsd * 0.5).toFixed(2)),
}));

function getProductSvg(artType) {
  switch (artType) {
    case 'single':
      return `
        <svg width="88" height="88" viewBox="0 0 100 100" fill="none">
          <circle cx="50" cy="50" r="38" fill="#0284c7" stroke="#4ade80" stroke-width="4"/>
          <circle cx="50" cy="50" r="30" stroke="rgba(255,255,255,0.3)" stroke-width="2" stroke-dasharray="5 3"/>
          <path d="M36 34L50 68L64 34H56L50 50L44 34H36Z" fill="#fff"/>
        </svg>`;
    case 'stack':
      return `
        <svg width="88" height="88" viewBox="0 0 100 100" fill="none">
          <circle cx="38" cy="56" r="28" fill="#1d4ed8" stroke="#38bdf8" stroke-width="3.5"/>
          <circle cx="62" cy="44" r="30" fill="#0ea5e9" stroke="#bae6fd" stroke-width="4"/>
          <path d="M50 31L62 59L74 31H67L62 44L57 31H50Z" fill="#fff"/>
        </svg>`;
    case 'bag':
      return `
        <svg width="88" height="88" viewBox="0 0 100 100" fill="none">
          <circle cx="30" cy="60" r="22" fill="#6d28d9" stroke="#c084fc" stroke-width="3"/>
          <circle cx="70" cy="60" r="22" fill="#7e22ce" stroke="#c084fc" stroke-width="3"/>
          <circle cx="50" cy="42" r="30" fill="#9333ea" stroke="#f0abfc" stroke-width="4"/>
          <path d="M38 29L50 57L62 29H55L50 42L45 29H38Z" fill="#fff"/>
        </svg>`;
    case 'vault':
      return `
        <svg width="92" height="92" viewBox="0 0 100 100" fill="none">
          <circle cx="50" cy="50" r="42" fill="rgba(245,158,11,0.18)"/>
          <circle cx="28" cy="58" r="20" fill="#b45309" stroke="#fde047" stroke-width="3"/>
          <circle cx="72" cy="58" r="20" fill="#b45309" stroke="#fde047" stroke-width="3"/>
          <circle cx="50" cy="44" r="31" fill="#0284c7" stroke="#ffd166" stroke-width="4.5"/>
          <path d="M37 30L50 60L63 30H55.5L50 44L44.5 30H37Z" fill="#fff"/>
          <circle cx="80" cy="22" r="4" fill="#ffd166"/>
        </svg>`;
    case 'mega':
      return `
        <svg width="92" height="92" viewBox="0 0 100 100" fill="none">
          <circle cx="50" cy="50" r="42" fill="rgba(244,63,94,0.2)"/>
          <path d="M22 40L34 22L50 32L66 22L78 40L50 78L22 40Z" fill="#e11d48" stroke="#ffd166" stroke-width="3.5"/>
          <path d="M38 38L50 62L62 38H55L50 49L45 38H38Z" fill="#fff"/>
        </svg>`;
    case 'crew':
    default:
      return `
        <svg width="88" height="88" viewBox="0 0 100 100" fill="none">
          <rect x="16" y="20" width="68" height="60" rx="16" fill="#0e7490" stroke="#22d3ee" stroke-width="4"/>
          <path d="M32 58L37 38L50 48L63 38L68 58H32Z" fill="#ffd166"/>
          <circle cx="50" cy="34" r="4" fill="#fff"/>
        </svg>`;
  }
}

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
const floatingWaBtn = document.getElementById('floatingWaBtn');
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
  if (floatingWaBtn) {
    floatingWaBtn.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`;
  }
}

function formatPrice(usdAmount) {
  const { symbol, rate } = CURRENCIES[currentCurrency];
  const converted = (usdAmount * rate).toFixed(2);
  return currentCurrency === 'USD' ? `${symbol}${converted}` : `${converted} ${symbol}`;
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
    const savings = Number((product.officialUsd - product.storeUsd).toFixed(2));
    return `
      <article class="product-card ${product.rarity}">
        <div>
          <div class="card-badges">
            <span class="product-discount-tag">خصم 50%</span>
            ${product.popular ? '<span class="product-popular-tag">الأكثر مبيعاً</span>' : '<span></span>'}
          </div>
          <div class="product-art" aria-hidden="true">
            ${getProductSvg(product.artType)}
          </div>
          <h3 class="product-title" dir="ltr">${product.name}</h3>
          <p class="product-bonus">${product.bonus}</p>
        </div>

        <div>
          <div class="product-pricing">
            <div class="pricing-top">
              <span class="old-price" dir="ltr">${formatPrice(product.officialUsd)}</span>
              <span class="new-price" dir="ltr">${formatPrice(product.storeUsd)}</span>
            </div>
            <div class="product-save">وفر <bdi dir="ltr">${formatPrice(savings)}</bdi> عن <bdi dir="ltr">Epic</bdi></div>
          </div>

          <button class="btn btn-primary btn-full btn-glow" onclick="addToCart('${product.id}')">
            أضف للسلة
          </button>
        </div>
      </article>
    `;
  }).join('');
}

function renderComparisonTable() {
  comparisonTableBody.innerHTML = PRODUCTS.map((product) => {
    const savings = Number((product.officialUsd - product.storeUsd).toFixed(2));
    return `
      <tr>
        <td><strong dir="ltr">${product.name}</strong></td>
        <td><span class="old-price" dir="ltr">${formatPrice(product.officialUsd)}</span></td>
        <td><strong style="color: var(--vbuck-gold); font-size: 1.1rem;" dir="ltr">${formatPrice(product.storeUsd)}</strong></td>
        <td><span class="save-pill"><bdi dir="ltr">${formatPrice(savings)}</bdi> (50%)</span></td>
        <td>
          <button class="btn btn-glass" style="padding: 8px 16px; font-size: 0.9rem;" onclick="addToCart('${product.id}')">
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
          <h4 dir="ltr">${product.name}</h4>
          <span class="cart-item-price" dir="ltr">${formatPrice(product.storeUsd * entry.qty)}</span>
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
  orderSummaryText.textContent = `سيتم تحويلك إلى واتساب متجر الضمان (01153334799) لتأكيد التحويل واستلام الشحن لحساب (${epicId}) على منصة (${platform}).`;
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
