const ACC_KEY = "ks_account_v1";

function readAcc() {
  try {
    const raw = localStorage.getItem(ACC_KEY);
    if (raw) return JSON.parse(raw);
  } catch (e) {}
  const fresh = { name: "Guest", email: "", phone: "", addresses: [], wishlist: [], orders: [], points: 0 };
  localStorage.setItem(ACC_KEY, JSON.stringify(fresh));
  return fresh;
}

function writeAcc(acc) {
  localStorage.setItem(ACC_KEY, JSON.stringify(acc));
  window.dispatchEvent(new Event("ks-account-changed"));
}

const ORDER_STAGES = ["Order Placed", "Packed", "Shipped", "Out for delivery", "Arrived"];

window.Account = {
  get() { return readAcc(); },
  update(patch) { const a = readAcc(); Object.assign(a, patch); writeAcc(a); },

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

  wishlist() { return readAcc().wishlist; },
  isWishlisted(slug) { return readAcc().wishlist.includes(slug); },
  toggleWishlist(slug) {
    const a = readAcc();
    const i = a.wishlist.indexOf(slug);
    if (i === -1) a.wishlist.push(slug); else a.wishlist.splice(i, 1);
    writeAcc(a);
    return i === -1;
  },

  points() { return readAcc().points; },
  addPointsForOrder(amount) {
    const a = readAcc();
    a.points = Math.round((a.points || 0) + amount * window.REWARD_POINTS_PER_RUPEE);
    writeAcc(a);
  },

  orders() { return readAcc().orders.slice().reverse(); },
  findOrder(id) { return readAcc().orders.find(o => o.id === id); },
  createOrder({ items, address, email = "", subtotal, shipping, total, payMethod, payRef }) {
    const a = readAcc();
    const id = "KS-" + (1000 + Math.floor(Math.random() * 8999));
    const order = {
      id,
      date: new Date().toISOString(),
      email,
      items,
      address,
      subtotal,
      shipping,
      total,
      payMethod,
      payRef,
      courierUrl: "https://www.tpcindia.com/",
      stageIndex: 0,
      stages: ORDER_STAGES
    };
    a.orders.push(order);
    a.points = Math.round((a.points || 0) + total * window.REWARD_POINTS_PER_RUPEE);
    writeAcc(a);

    if (window.KSFirebase && typeof window.KSFirebase.saveOrderToFirestore === "function") {
      window.KSFirebase.saveOrderToFirestore(order).catch(err => {
        console.warn("Firestore order write failed:", err);
      });
    }
    return order;
  },
  advanceOrder(id) {
    const a = readAcc();
    const o = a.orders.find(x => x.id === id);
    if (!o) return null;
    if (o.stageIndex < o.stages.length - 1) o.stageIndex++;
    writeAcc(a);

    if (window.KSFirebase && typeof window.KSFirebase.updateOrderStageInFirestore === "function") {
      window.KSFirebase.updateOrderStageInFirestore(id, o.stageIndex, o.stages[o.stageIndex]).catch(err => {
        console.warn("Firestore stage update failed:", err);
      });
    }
    return o;
  }
};
