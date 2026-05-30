const mainProductImage = document.getElementById('mainProductImage');
const selectedColorLabel = document.getElementById('selectedColorLabel');
const cartColorLabel = document.getElementById('cartColorLabel');
const swatches = document.querySelectorAll('.swatch');
const thumbs = document.querySelectorAll('.thumb');

const addToCartBtn = document.getElementById('addToCartBtn');
const buyNowBtn = document.getElementById('buyNowBtn');
const cartDrawer = document.getElementById('cartDrawer');
const closeCartBtn = document.getElementById('closeCartBtn');
const qtyMinus = document.getElementById('qtyMinus');
const qtyPlus = document.getElementById('qtyPlus');
const qtyLabel = document.getElementById('qtyLabel');
const cartSubtotal = document.getElementById('cartSubtotal');
const checkoutBtn = document.getElementById('checkoutBtn');
const toast = document.getElementById('toast');

let quantity = 1;
const price = 39.99;

function formatMoney(val) {
  return '$' + val.toFixed(2);
}

function updateSubtotal() {
  cartSubtotal.textContent = formatMoney(price * quantity);
}

function setQuantity(newQty) {
  quantity = Math.max(1, newQty);
  qtyLabel.textContent = quantity;
  updateSubtotal();
}

function openCart() {
  cartDrawer.classList.add('open');
}

function closeCart() {
  cartDrawer.classList.remove('open');
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add('show');
  setTimeout(() => {
    toast.classList.remove('show');
  }, 2200);
}

function scrollToSection(id) {
  const el = document.getElementById(id);
  if (!el) return;
  el.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

window.scrollToSection = scrollToSection;

swatches.forEach((swatch) => {
  swatch.addEventListener('click', () => {
    swatches.forEach((s) => s.classList.remove('active'));
    swatch.classList.add('active');

    const color = swatch.dataset.color;
    const img = swatch.dataset.img;

    selectedColorLabel.textContent = color;
    cartColorLabel.textContent = color;

    if (img) {
      mainProductImage.src = img;
    }

    thumbs.forEach((thumb) => {
      thumb.classList.toggle('active', thumb.dataset.color === color);
    });
  });
});

thumbs.forEach((thumb) => {
  thumb.addEventListener('click', () => {
    const color = thumb.dataset.color;
    const img = thumb.dataset.img;

    if (img) {
      mainProductImage.src = img;
    }

    swatches.forEach((swatch) => {
      swatch.classList.toggle('active', swatch.dataset.color === color);
    });

    thumbs.forEach((t) => t.classList.remove('active'));
    thumb.classList.add('active');

    selectedColorLabel.textContent = color;
    cartColorLabel.textContent = color;
  });
});

qtyMinus.addEventListener('click', () => {
  setQuantity(quantity - 1);
});

qtyPlus.addEventListener('click', () => {
  setQuantity(quantity + 1);
});

addToCartBtn.addEventListener('click', () => {
  openCart();
  showToast('Added TitanGrip Hooks to your cart');
});

buyNowBtn.addEventListener('click', () => {
  openCart();
  showToast('Review your cart, then proceed to checkout');
});

closeCartBtn.addEventListener('click', closeCart);

checkoutBtn.addEventListener('click', () => {
  showToast('Connect this button to your real checkout (Shopify, Stripe, etc.)');
});

setQuantity(1);