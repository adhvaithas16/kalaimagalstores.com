/* Kalaimagal Stores — shared header, announcement bar and cart drawer.
   Every page calls KSLayout.mount() after its own content, so the
   header/footer/cart only need to be written once. */

window.KSLayout = {
  mount(opts = {}) {
    const root = opts.root || "KS_ROOT"; // relative path to the site root, e.g. "" on /home, "../" from a subfolder — unused here since pages are flat
    document.body.insertAdjacentHTML("afterbegin", `
      <div class="ann" aria-label="Free shipping on orders above 999 rupees"><div id="annText"></div></div>
      <header>
        <a class="logo" href="home.html"><i>KS</i>Kalaimagal Stores</a>
        <input class="search" id="headerSearch" type="search" placeholder="Search title or publisher" aria-label="Search books" value="${opts.searchValue || ""}">
        <button class="cart" id="cartBtn">Cart · 0</button>
        <nav class="pills" id="headerPills" aria-label="Categories"></nav>
      </header>
    `);
    document.body.insertAdjacentHTML("beforeend", `
      <div class="scrim" id="scrim"></div>
      <aside id="drawer" aria-label="Cart">
        <div class="dh">Your cart<button class="dx" aria-label="Close cart">✕</button></div>
        <div id="dBody"></div>
        <div id="dFoot"></div>
      </aside>
      <div class="toast" id="toast" role="status"></div>
    `);

    document.getElementById("annText").innerHTML =
      ("FREE SHIPPING ON ORDERS ABOVE ₹999 ★ NCERT ★ CBSE ★ ICSE ★ SAMACHEER ★ NEET ★ TNPSC ★ ").repeat(8);

    document.getElementById("headerPills").innerHTML = Object.keys(window.CATEGORY_INFO).map(name =>
      `<a class="pill" style="--c:${window.CATEGORY_INFO[name].color}" href="category.html?c=${encodeURIComponent(name)}">${name}</a>`
    ).join("");

    const search = document.getElementById("headerSearch");
    search.addEventListener("keydown", e => {
      if (e.key === "Enter" && search.value.trim()) {
        location.href = "home.html?q=" + encodeURIComponent(search.value.trim());
      }
    });

    document.getElementById("cartBtn").addEventListener("click", () => {
      document.body.classList.add("dr");
      this.renderDrawer();
    });
    document.getElementById("scrim").addEventListener("click", () => document.body.classList.remove("dr"));
    document.querySelector(".dx").addEventListener("click", () => document.body.classList.remove("dr"));
    document.addEventListener("keydown", e => {
      if (e.key === "Escape" && document.body.classList.contains("dr")) document.body.classList.remove("dr");
    });

    window.addEventListener("ks-cart-changed", () => { this.updateCount(); this.renderDrawer(); });
    this.updateCount();
  },

  updateCount() {
    const btn = document.getElementById("cartBtn");
    if (!btn) return;
    btn.textContent = "Cart · " + window.Cart.count();
    btn.classList.add("pop");
    setTimeout(() => btn.classList.remove("pop"), 180);
  },

  toast(msg) {
    const t = document.getElementById("toast");
    if (!t) return;
    t.textContent = msg;
    t.classList.add("on");
    clearTimeout(t._t);
    t._t = setTimeout(() => t.classList.remove("on"), 1600);
  },

  rupee(n) { return "₹" + Math.round(n).toLocaleString("en-IN"); },

  renderDrawer() {
    const items = window.Cart.items(), sub = window.Cart.subtotal(), FREE = window.FREE_SHIPPING_ABOVE;
    const body = document.getElementById("dBody"), foot = document.getElementById("dFoot");
    if (!body) return;
    body.innerHTML = items.length ? items.map(x => `
      <div class="ci">
        <div class="mc" style="--c:${x.product.color}"></div>
        <div>
          <b>${x.product.title}</b>
          <small>${this.rupee(x.product.price)} each</small>
          <div class="qty sm">
            <button data-slug="${x.slug}" data-delta="-1" aria-label="Fewer">−</button>
            <b>${x.qty}</b>
            <button data-slug="${x.slug}" data-delta="1" aria-label="More">+</button>
          </div>
        </div>
        <strong>${this.rupee(x.product.price * x.qty)}</strong>
      </div>`).join("") : `<p class="empty">Your cart is empty.</p>`;

    foot.innerHTML = items.length ? `
      <div class="fs">${sub >= FREE ? "You have free shipping." : "Add " + this.rupee(FREE - sub) + " more for free shipping."}
        <i><u style="width:${Math.min(100, sub / FREE * 100)}%"></u></i>
      </div>
      <div class="row"><span>Subtotal</span><strong>${this.rupee(sub)}</strong></div>
      <button class="pri" id="drawerCheckoutBtn">Checkout</button>` : "";

    body.querySelectorAll("[data-slug]").forEach(b => b.addEventListener("click", () => {
      const items2 = window.Cart.items().find(x => x.slug === b.dataset.slug);
      window.Cart.setQty(b.dataset.slug, (items2 ? items2.qty : 0) + Number(b.dataset.delta));
    }));
    const goBtn = document.getElementById("drawerCheckoutBtn");
    if (goBtn) goBtn.addEventListener("click", () => location.href = "checkout.html");
  }
};
