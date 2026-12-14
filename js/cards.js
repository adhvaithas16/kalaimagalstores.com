/* Kalaimagal Stores — shared product-card markup + behaviour.
   Used by home.html, category.html and viewproduct.html (for "related"). */

window.KSCards = {
  render(p) {
    const on = window.Account.isWishlisted(p.slug);
    return `<a class="p" href="viewproduct.html?p=${p.slug}" data-slug="${p.slug}">
      <button class="wish ${on ? "on" : ""}" data-wish="${p.slug}" aria-label="${on ? "Remove from wishlist" : "Add to wishlist"}">${on ? "♥" : "♡"}</button>
      <div class="bk"><b style="--c:${p.color}">${p.title}<em>${p.publisher}</em></b></div>
      <h3>${p.title}</h3><small>${p.publisher}</small>
      <div class="row"><strong>${window.KSLayout.rupee(p.price)}</strong><button class="add" data-slug="${p.slug}">Add</button></div>
    </a>`;
  },

  // Delegate clicks inside a container of cards: handles Add and the wishlist
  // heart; clicking anywhere else on the card just follows its link normally.
  wire(container) {
    container.addEventListener("click", e => {
      const wish = e.target.closest("[data-wish]");
      if (wish) {
        e.preventDefault(); e.stopPropagation();
        const added = window.Account.toggleWishlist(wish.dataset.wish);
        wish.textContent = added ? "♥" : "♡";
        wish.classList.toggle("on", added);
        wish.setAttribute("aria-label", added ? "Remove from wishlist" : "Add to wishlist");
        window.KSLayout.toast(added ? "Added to wishlist" : "Removed from wishlist");
        return;
      }
      const add = e.target.closest(".add");
      if (add) {
        e.preventDefault(); e.stopPropagation();
        window.Cart.add(add.dataset.slug, 1);
        window.KSLayout.toast("Added to cart");
        add.textContent = "Added";
      }
    });
  }
};
