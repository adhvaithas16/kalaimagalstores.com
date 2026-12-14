/* Kalaimagal Stores — shared header (with mega-menu), announcement bar,
   and cart drawer. Every page calls KSLayout.mount() after its own
   content, so these only need to be written once. */

window.KSLayout = {
  mount(opts = {}) {
    document.body.insertAdjacentHTML("afterbegin", `
      <div class="ann" aria-label="Announcement bar — empty for now"></div>
      <header>
        <a class="logo" href="home.html"><i>KS</i>Kalaimagal Stores</a>
        <div class="search-wrap">
          <input class="search" id="headerSearch" type="search" placeholder="Search title or publisher" aria-label="Search books" value="${opts.searchValue || ""}" autocomplete="off">
          <div class="search-drop" id="searchDrop" hidden></div>
        </div>
        <button class="icon-btn" id="wishBtn" aria-label="Wishlist">♡ <span id="wishCount">0</span></button>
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

    this.buildMegaMenu();
    this.wireSearch();
    this.wireCartAndWishlist();

    window.addEventListener("ks-cart-changed", () => { this.updateCount(); this.renderDrawer(); });
    window.addEventListener("ks-account-changed", () => this.updateWishCount());
    this.updateCount();
    this.updateWishCount();
  },

  wireSearch() {
    const search = document.getElementById("headerSearch");
    const drop = document.getElementById("searchDrop");

    const goToResults = (q) => { location.href = "home.html?q=" + encodeURIComponent(q); };

    const renderDrop = () => {
      const q = search.value.trim().toLowerCase();
      if (!q) {
        drop.innerHTML = `<div class="sd-cats-label">Browse categories</div>
          <div class="sd-cats">${Object.keys(window.CATEGORY_INFO).map(name => `
            <a class="sd-cat" style="--c:${window.CATEGORY_INFO[name].color}" href="category.html?c=${encodeURIComponent(name)}">${name}</a>
          `).join("")}</div>`;
        drop.hidden = false;
        return;
      }
      const matches = window.PRODUCTS.filter(p => (p.title + " " + p.publisher).toLowerCase().includes(q));
      if (!matches.length) {
        drop.innerHTML = `<div class="sd-empty">No books match "${search.value.trim()}".</div>`;
        drop.hidden = false;
        return;
      }
      const shown = matches.slice(0, 3);
      drop.innerHTML = shown.map(p => `
        <a class="sd-item" href="viewproduct.html?p=${p.slug}">
          <span class="sd-cover" style="--c:${p.color}"></span>
          <span class="sd-info"><b>${p.title}</b><small>${this.rupee(p.price)}</small></span>
        </a>`).join("") +
        `<button class="sd-all" data-q="${encodeURIComponent(search.value.trim())}">Show all ${matches.length} result${matches.length === 1 ? "" : "s"}</button>`;
      drop.hidden = false;
    };

    search.addEventListener("input", renderDrop);
    search.addEventListener("focus", renderDrop);
    search.addEventListener("keydown", e => { if (e.key === "Enter" && search.value.trim()) goToResults(search.value.trim()); });
    drop.addEventListener("click", e => { const b = e.target.closest(".sd-all"); if (b) goToResults(decodeURIComponent(b.dataset.q)); });
    document.addEventListener("click", e => { if (!e.target.closest(".search-wrap")) drop.hidden = true; });
    document.addEventListener("keydown", e => { if (e.key === "Escape") drop.hidden = true; });
  },

  // Builds the "pills" row: each top-level category is a button; hovering or
  // tapping opens a dropdown panel under it, grouped/listed/or a plain link
  // per window.NAV_MENU's "type".
  buildMegaMenu() {
    const wrap = document.getElementById("headerPills");
    wrap.innerHTML = Object.keys(window.CATEGORY_INFO).map(name => {
      const info = window.CATEGORY_INFO[name], menu = window.NAV_MENU[name];
      if (!menu || menu.type === "link") {
        return `<a class="pill" style="--c:${info.color}" href="category.html?c=${encodeURIComponent(name)}">${name}</a>`;
      }
      return `<div class="pilldd"><button class="pill" style="--c:${info.color}" aria-haspopup="true" aria-expanded="false">${name} <b>⌄</b></button>
        <div class="dd-panel" role="menu">${this.menuPanelHTML(name, menu, info)}</div></div>`;
    }).join("");

    const header = document.querySelector("header");
    wrap.querySelectorAll(".pilldd").forEach(dd => {
      const btn = dd.querySelector(".pill");
      const panel = dd.querySelector(".dd-panel");
      const open = () => {
        panel.style.top = header.getBoundingClientRect().bottom + "px";
        dd.classList.add("open"); btn.setAttribute("aria-expanded", "true");
      };
      const close = () => { dd.classList.remove("open"); btn.setAttribute("aria-expanded", "false"); };
      btn.addEventListener("click", () => dd.classList.contains("open") ? close() : (closeAllMenus(), open()));
      dd.addEventListener("mouseleave", close);

      // board tabs (only present for "grouped" menus like School Books)
      const tabs = dd.querySelectorAll(".dd-tab");
      tabs.forEach(tab => tab.addEventListener("click", () => {
        tabs.forEach(t => t.classList.remove("on"));
        tab.classList.add("on");
        dd.querySelectorAll(".dd-boxgrid").forEach(g => g.hidden = g.dataset.board !== tab.dataset.board);
      }));
    });
    function closeAllMenus() { wrap.querySelectorAll(".pilldd.open").forEach(d => d.classList.remove("open")); }
    document.addEventListener("click", e => { if (!e.target.closest(".pilldd")) closeAllMenus(); });
    document.addEventListener("keydown", e => { if (e.key === "Escape") closeAllMenus(); });
  },

  // Full detailed mega-menu panel, Arihant-style: a narrow "Featured" sidebar
  // with a promo card on the left, and board tabs + an icon box grid on the right.
  menuPanelHTML(categoryName, menu, info) {
    const catLink = `category.html?c=${encodeURIComponent(categoryName)}`;
    const subLink = (sub) => `category.html?c=${encodeURIComponent(categoryName)}&sub=${encodeURIComponent(sub)}`;
    const box = (label, href) => `<a class="dd-box" href="${href}"><span class="dd-box-ic">📘</span><span>${label}</span><span class="dd-box-chev">›</span></a>`;

    const main = menu.type === "grouped"
      ? `<div class="dd-tabs">${menu.groups.map((g, i) => `<button class="dd-tab${i === 0 ? " on" : ""}" data-board="${g.board}">${g.board}</button>`).join("")}</div>
         ${menu.groups.map((g, i) => `<div class="dd-boxgrid" data-board="${g.board}" ${i === 0 ? "" : "hidden"}>${g.items.map(it => box(it, subLink(g.board + " / " + it))).join("")}</div>`).join("")}`
      : `<div class="dd-boxgrid">${menu.items.map(it => box(it, subLink(it))).join("")}</div>`;

    return `<div class="dd-inner">
      <aside class="dd-side">
        <div class="dd-side-label">Featured</div>
        <a href="${catLink}">All ${categoryName}</a>
        <a href="home.html">New arrivals</a>
        <a href="home.html">Bestsellers</a>
        <div class="dd-promo" style="--c:${info.color};--t:${info.text}">
          <b>${categoryName}</b><p>${info.desc}</p>
          <a class="dd-promo-btn" href="${catLink}">Shop now</a>
        </div>
      </aside>
      <div class="dd-main">${main}</div>
    </div>`;
  },

  wireCartAndWishlist() {
    document.getElementById("cartBtn").addEventListener("click", () => { document.body.classList.add("dr"); this.renderDrawer(); });
    document.getElementById("scrim").addEventListener("click", () => document.body.classList.remove("dr"));
    document.querySelector(".dx").addEventListener("click", () => document.body.classList.remove("dr"));
    document.addEventListener("keydown", e => { if (e.key === "Escape" && document.body.classList.contains("dr")) document.body.classList.remove("dr"); });
    document.getElementById("wishBtn").addEventListener("click", () => location.href = "account-rewards.html#wishlist");
  },

  updateCount() {
    const btn = document.getElementById("cartBtn");
    if (!btn) return;
    btn.textContent = "Cart · " + window.Cart.count();
    btn.classList.add("pop");
    setTimeout(() => btn.classList.remove("pop"), 180);
  },
  updateWishCount() {
    const c = document.getElementById("wishCount");
    if (c) c.textContent = window.Account.wishlist().length;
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
      const it = window.Cart.items().find(x => x.slug === b.dataset.slug);
      window.Cart.setQty(b.dataset.slug, (it ? it.qty : 0) + Number(b.dataset.delta));
    }));
    const goBtn = document.getElementById("drawerCheckoutBtn");
    if (goBtn) goBtn.addEventListener("click", () => location.href = "checkout.html");
  }
};
