/* Kalaimagal Stores — prototype account module.
   Everything here lives in localStorage under one guest account.
   Swap this for real Firebase Auth + Firestore later — every page just
   needs window.Account to expose the same methods. */

const ACC_KEY = "ks_account_v1";

function readAcc() {
  try {
    const raw = localStorage.getItem(ACC_KEY);
    if (raw) return JSON.parse(raw);
  } catch (e) {}
  // first run: create the default guest account
  const fresh = { name: "Guest", email: "", phone: "", addresses: [], wishlist: [], orders: [], points: 0 };
  localStorage.setItem(ACC_KEY, JSON.stringify(fresh));
  return fresh;
}
function writeAcc(acc) {
  localStorage.setItem(ACC_KEY, JSON.stringify(acc));
  window.dispatchEvent(new Event("ks-account-changed"));
}

// The order's journey — used to render the dot-to-dot tracker.
const ORDER_STAGES = ["Order placed", "Packed", "Shipped", "Out for delivery", "Arrived"];

window.Account = {
  get() { return readAcc(); },
  update(patch) { const a = readAcc(); Object.assign(a, patch); writeAcc(a); },

  // ---- addresses ----
  addresses() { return readAcc().addresses; },
  addAddress(addr) {
    const a = readAcc();
    addr.id = "addr-" + Date.now();
    a.addresses.push(addr);
    if (a.addresses.length === 1) addr.isDefault = true;
    writeAcc(a);
    return addr.id;
  },
  removeAddress(id) {
    const a = readAcc();
    a.addresses = a.addresses.filter(x => x.id !== id);
    writeAcc(a);
  },

  // ---- wishlist ----
  wishlist() { return readAcc().wishlist; },
  isWishlisted(slug) { return readAcc().wishlist.includes(slug); },
  toggleWishlist(slug) {
    const a = readAcc();
    const i = a.wishlist.indexOf(slug);
    if (i === -1) a.wishlist.push(slug); else a.wishlist.splice(i, 1);
    writeAcc(a);
    return i === -1; // true if it was just added
  },

  // ---- rewards ----
  points() { return readAcc().points; },
  addPointsForOrder(amount) {
    const a = readAcc();
    a.points = Math.round((a.points || 0) + amount * window.REWARD_POINTS_PER_RUPEE);
    writeAcc(a);
  },

  // ---- orders ----
  orders() { return readAcc().orders.slice().reverse(); }, // newest first
  findOrder(id) { return readAcc().orders.find(o => o.id === id); },
  createOrder({ items, address, subtotal, shipping, total, payMethod, payRef }) {
    const a = readAcc();
    const id = "KS-" + (10000 + Math.floor(Math.random() * 89999));
    const order = {
      id, date: new Date().toISOString(), items, address, subtotal, shipping, total,
      payMethod, payRef, stageIndex: 0, stages: ORDER_STAGES
    };
    a.orders.push(order);
    a.points = Math.round((a.points || 0) + total * window.REWARD_POINTS_PER_RUPEE);
    writeAcc(a);
    return order;
  },
  // "Refresh" button: nudges a tracked order one stage closer to arrival.
  advanceOrder(id) {
    const a = readAcc();
    const o = a.orders.find(x => x.id === id);
    if (!o) return null;
    if (o.stageIndex < o.stages.length - 1) o.stageIndex++;
    writeAcc(a);
    return o;
  }
};
