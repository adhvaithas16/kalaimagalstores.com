/* Kalaimagal Stores — cart stored in localStorage, shared by every page. */
const CART_KEY = "ks_cart_v1";

function readCart() {
  try {
    const raw = localStorage.getItem(CART_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch (e) {
    return {};
  }
}
function writeCart(cart) {
  try { localStorage.setItem(CART_KEY, JSON.stringify(cart)); } catch (e) {}
}

window.Cart = {
  find(slug) { return window.PRODUCTS.find(p => p.slug === slug); },

  items() {
    const cart = readCart();
    return Object.keys(cart)
      .map(slug => ({ slug, qty: cart[slug], product: this.find(slug) }))
      .filter(x => x.product);
  },
  add(slug, qty = 1) {
    const cart = readCart();
    cart[slug] = (cart[slug] || 0) + qty;
    writeCart(cart);
    window.dispatchEvent(new Event("ks-cart-changed"));
  },
  setQty(slug, qty) {
    const cart = readCart();
    if (qty <= 0) delete cart[slug]; else cart[slug] = qty;
    writeCart(cart);
    window.dispatchEvent(new Event("ks-cart-changed"));
  },
  clear() { writeCart({}); window.dispatchEvent(new Event("ks-cart-changed")); },

  count() { return this.items().reduce((s, x) => s + x.qty, 0); },
  subtotal() { return this.items().reduce((s, x) => s + x.product.price * x.qty, 0); },
  weightKg() { return this.items().reduce((s, x) => s + x.product.weight * x.qty, 0); },

  courierFare() {
    let state = "Tamil Nadu";
    try { state = JSON.parse(localStorage.getItem("ks_address") || "{}").state || "Tamil Nadu"; } catch (e) {}
    const [base, perStep] = window.COURIER_RATE[window.zoneForState(state)];
    const steps = Math.max(0, Math.ceil(this.weightKg() / 0.5) - 1);
    return Math.round((base + steps * perStep) * 1.1);
  },
  shipping() { return this.subtotal() >= window.FREE_SHIPPING_ABOVE ? 0 : this.courierFare(); }
};
