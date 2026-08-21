/* ============================================
   PARIZ SOCKS — APP LOGIC
============================================ */

// ---------- PRODUCT DATA ----------
const PRODUCTS = [
  { id: 1, name: "Citrus Punch", meta: "Crew · Ribbed cuff", price: 14.00, oldPrice: null, color: "#FFD166", icon: "ti-mood-smile", iconColor: "#1A535C", rating: 4.8, badge: "new", category: "crew" },
  { id: 2, name: "Wavelength", meta: "Ankle · Soft cotton", price: 12.50, oldPrice: null, color: "#4ECDC4", icon: "ti-wave-sine", iconColor: "#1A535C", rating: 4.7, badge: null, category: "ankle" },
  { id: 3, name: "Static Pop", meta: "Crew · Compression", price: 16.00, oldPrice: 19.00, color: "#FF6B6B", icon: "ti-bolt", iconColor: "#fff", rating: 4.9, badge: "sale", category: "crew" },
  { id: 4, name: "Midnight Garden", meta: "Knee-high · Merino wool", price: 19.00, oldPrice: null, color: "#7F77DD", icon: "ti-flower", iconColor: "#fff", rating: 5.0, badge: "low", category: "knee" },
  { id: 5, name: "Sunny Side Up", meta: "Ankle · Bamboo blend", price: 13.00, oldPrice: null, color: "#FFD166", icon: "ti-sun", iconColor: "#1A535C", rating: 4.6, badge: null, category: "ankle" },
  { id: 6, name: "Argyle Riot", meta: "Crew · Organic cotton", price: 15.50, oldPrice: null, color: "#F09595", icon: "ti-grid-dots", iconColor: "#4A1B0C", rating: 4.8, badge: "new", category: "crew" },
  { id: 7, name: "Cloud Walker", meta: "Knee-high · Plush knit", price: 21.00, oldPrice: 25.00, color: "#1A535C", icon: "ti-cloud", iconColor: "#4ECDC4", rating: 4.9, badge: "sale", category: "knee" },
  { id: 8, name: "Zigzag Cult", meta: "Crew · Striped pattern", price: 14.50, oldPrice: null, color: "#4ECDC4", icon: "ti-line", iconColor: "#1A535C", rating: 4.7, badge: null, category: "crew" },
  { id: 9, name: "Polka Dream", meta: "Ankle · Soft cotton", price: 12.00, oldPrice: null, color: "#7F77DD", icon: "ti-circles", iconColor: "#fff", rating: 4.5, badge: null, category: "ankle" },
  { id: 10, name: "Lightning Bolt", meta: "Crew · Performance fit", price: 17.00, oldPrice: null, color: "#FFD166", icon: "ti-bolt-filled", iconColor: "#FF6B6B", rating: 4.9, badge: "new", category: "crew" },
  { id: 11, name: "Frosted Pine", meta: "Knee-high · Merino wool", price: 20.00, oldPrice: null, color: "#FF6B6B", icon: "ti-christmas-tree", iconColor: "#fff", rating: 4.8, badge: null, category: "knee" },
  { id: 12, name: "Retro Wave", meta: "Ankle · Bamboo blend", price: 13.50, oldPrice: 16.00, color: "#F09595", icon: "ti-sunset-2", iconColor: "#4A1B0C", rating: 4.6, badge: "sale", category: "ankle" },
];

// ---------- STATE ----------
let cart = [];
let currentFilter = "all";

// ---------- PRELOADER ----------
window.addEventListener("load", () => {
  setTimeout(() => {
    document.getElementById("preloader").classList.add("done");
  }, 600);
});

// ---------- CUSTOM CURSOR ----------
const cursorDot = document.querySelector(".cursor-dot");
const cursorRing = document.querySelector(".cursor-ring");

if (cursorDot && cursorRing) {
  window.addEventListener("mousemove", (e) => {
    cursorDot.style.left = `${e.clientX}px`;
    cursorDot.style.top = `${e.clientY}px`;
    cursorRing.style.left = `${e.clientX}px`;
    cursorRing.style.top = `${e.clientY}px`;
  });

  document.addEventListener("mouseover", (e) => {
    if (e.target.closest("button, a, .swatch, .product-card, input")) {
      cursorRing.classList.add("hover");
    } else {
      cursorRing.classList.remove("hover");
    }
  });
}

// ---------- NAVBAR SCROLL STATE ----------
const navEl = document.getElementById("nav");
window.addEventListener("scroll", () => {
  navEl.classList.toggle("scrolled", window.scrollY > 40);
});

// ---------- MOBILE MENU ----------
const burgerBtn = document.getElementById("burgerBtn");
const mobileMenu = document.getElementById("mobileMenu");

burgerBtn.addEventListener("click", () => {
  burgerBtn.classList.toggle("open");
  mobileMenu.classList.toggle("open");
});

mobileMenu.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    burgerBtn.classList.remove("open");
    mobileMenu.classList.remove("open");
  });
});

// ---------- SEARCH OVERLAY ----------
const searchBtn = document.getElementById("searchBtn");
const searchOverlay = document.getElementById("searchOverlay");
const closeSearch = document.getElementById("closeSearch");
const searchInput = document.getElementById("searchInput");

searchBtn.addEventListener("click", () => {
  searchOverlay.classList.add("open");
  setTimeout(() => searchInput.focus(), 300);
});

closeSearch.addEventListener("click", () => {
  searchOverlay.classList.remove("open");
});

searchOverlay.addEventListener("click", (e) => {
  if (e.target === searchOverlay) searchOverlay.classList.remove("open");
});

document.querySelectorAll(".search-tags span").forEach(tag => {
  tag.addEventListener("click", () => {
    searchInput.value = tag.textContent;
    searchInput.focus();
  });
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    searchOverlay.classList.remove("open");
    closeCartDrawer();
  }
});

// ---------- CART DRAWER ----------
const cartBtn = document.getElementById("cartBtn");
const cartDrawer = document.getElementById("cartDrawer");
const cartOverlay = document.getElementById("cartOverlay");
const closeCart = document.getElementById("closeCart");

function openCartDrawer() {
  cartDrawer.classList.add("open");
  cartOverlay.classList.add("open");
}
function closeCartDrawer() {
  cartDrawer.classList.remove("open");
  cartOverlay.classList.remove("open");
}

cartBtn.addEventListener("click", openCartDrawer);
closeCart.addEventListener("click", closeCartDrawer);
cartOverlay.addEventListener("click", closeCartDrawer);

// ---------- TOAST ----------
const toast = document.getElementById("toast");
const toastText = document.getElementById("toastText");

function showToast(message) {
  toastText.textContent = message;
  toast.classList.add("show");
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => toast.classList.remove("show"), 2200);
}

// ---------- CART LOGIC ----------
function addToCart(item) {
  const existing = cart.find(c => c.key === item.key);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ ...item, qty: 1 });
  }
  renderCart();
  updateCartBadge();
  showToast(`${item.name} added to bag`);
  // little bounce on cart icon
  cartBtn.style.transform = "scale(1.15)";
  setTimeout(() => { cartBtn.style.transform = "scale(1)"; }, 200);
}

function updateCartBadge() {
  const totalQty = cart.reduce((sum, c) => sum + c.qty, 0);
  const badge = document.getElementById("cartBadge");
  badge.textContent = totalQty;
  badge.style.display = totalQty > 0 ? "flex" : "none";
}

function renderCart() {
  const cartItemsEl = document.getElementById("cartItems");
  const cartTotalEl = document.getElementById("cartTotal");

  if (cart.length === 0) {
    cartItemsEl.innerHTML = `
      <div class="cart-empty">
        <i class="ti ti-shopping-bag-x"></i>
        <p>Your bag is feeling lonely.</p>
        <span>Add some loud socks to fix that.</span>
      </div>`;
    cartTotalEl.textContent = "€0.00";
    return;
  }

  cartItemsEl.innerHTML = cart.map((item, idx) => `
    <div class="cart-item">
      <div class="cart-item-thumb" style="background:${item.color};">
        <i class="ti ${item.icon}" style="color:${item.iconColor};"></i>
      </div>
      <div class="cart-item-info">
        <strong>${item.name}</strong>
        <span>${item.meta}</span>
        <div class="cart-item-bottom">
          <div class="cart-qty">
            <button data-action="dec" data-idx="${idx}" aria-label="Decrease quantity"><i class="ti ti-minus"></i></button>
            <span>${item.qty}</span>
            <button data-action="inc" data-idx="${idx}" aria-label="Increase quantity"><i class="ti ti-plus"></i></button>
          </div>
          <span class="cart-price">€${(item.price * item.qty).toFixed(2)}</span>
        </div>
      </div>
      <button class="cart-remove" data-action="remove" data-idx="${idx}" aria-label="Remove item"><i class="ti ti-trash"></i></button>
    </div>
  `).join("");

  const total = cart.reduce((sum, c) => sum + c.price * c.qty, 0);
  cartTotalEl.textContent = `€${total.toFixed(2)}`;

  // bind qty/remove buttons
  cartItemsEl.querySelectorAll("button[data-action]").forEach(btn => {
    btn.addEventListener("click", () => {
      const idx = parseInt(btn.dataset.idx, 10);
      const action = btn.dataset.action;
      if (action === "inc") cart[idx].qty += 1;
      if (action === "dec") {
        cart[idx].qty -= 1;
        if (cart[idx].qty <= 0) cart.splice(idx, 1);
      }
      if (action === "remove") cart.splice(idx, 1);
      renderCart();
      updateCartBadge();
    });
  });
}

document.querySelector(".cart-checkout").addEventListener("click", () => {
  if (cart.length === 0) {
    showToast("Your bag is empty");
    return;
  }
  showToast("Taking you to checkout...");
});

// ---------- RENDER PRODUCTS ----------
const productGrid = document.getElementById("productGrid");

function renderProducts() {
  const filtered = currentFilter === "all"
    ? PRODUCTS
    : PRODUCTS.filter(p => p.category === currentFilter);

  productGrid.innerHTML = filtered.map((p, i) => {
    let badgeHtml = "";
    if (p.badge === "new") badgeHtml = `<span class="product-badge new">New</span>`;
    if (p.badge === "sale") badgeHtml = `<span class="product-badge">Sale</span>`;
    if (p.badge === "low") badgeHtml = `<span class="product-badge low">Low stock</span>`;

    const priceHtml = p.oldPrice
      ? `<span class="old">€${p.oldPrice.toFixed(2)}</span>€${p.price.toFixed(2)}`
      : `€${p.price.toFixed(2)}`;

    return `
      <div class="product-card" style="animation-delay:${i * 0.05}s" data-id="${p.id}">
        ${badgeHtml}
        <button class="product-fav" data-fav="${p.id}" aria-label="Add to favorites">
          <i class="ti ti-heart"></i>
        </button>
        <div class="product-img" style="background:${p.color};">
          <i class="ti ${p.icon}" style="color:${p.iconColor};"></i>
        </div>
        <div class="product-info">
          <h3>${p.name}</h3>
          <p class="meta">${p.meta}</p>
          <div class="product-rating">
            <i class="ti ti-star-filled"></i> ${p.rating.toFixed(1)} / 5
          </div>
          <div class="product-bottom">
            <span class="product-price">${priceHtml}</span>
            <button class="product-add" data-add="${p.id}" aria-label="Add to bag">
              <i class="ti ti-plus"></i>
            </button>
          </div>
        </div>
      </div>
    `;
  }).join("");

  bindProductEvents();
}

function bindProductEvents() {
  productGrid.querySelectorAll("[data-add]").forEach(btn => {
    btn.addEventListener("click", () => {
      const id = parseInt(btn.dataset.add, 10);
      const p = PRODUCTS.find(prod => prod.id === id);
      addToCart({
        key: `product-${p.id}`,
        name: p.name,
        meta: p.meta,
        price: p.price,
        color: p.color,
        icon: p.icon,
        iconColor: p.iconColor
      });
    });
  });

  productGrid.querySelectorAll("[data-fav]").forEach(btn => {
    btn.addEventListener("click", () => {
      btn.classList.toggle("active");
      const id = parseInt(btn.dataset.fav, 10);
      const p = PRODUCTS.find(prod => prod.id === id);
      if (btn.classList.contains("active")) {
        showToast(`${p.name} saved to favorites`);
      }
    });
  });
}

// ---------- FILTERS ----------
document.querySelectorAll(".filter-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    currentFilter = btn.dataset.filter;
    renderProducts();
  });
});

renderProducts();

// ---------- SOCK BUILDER ----------
const sockBase = document.getElementById("sockBase");
const sockCuff = document.getElementById("sockCuff");
const patternLayer = document.getElementById("patternLayer");
const builderPriceEl = document.getElementById("builderPrice");

const SOCK_PATHS = {
  ankle: "M55 10 H145 V60 C145 60 185 100 185 150 C185 195 145 230 100 230 C55 230 15 195 15 150 C15 100 55 60 55 60 Z",
  crew:  "M55 10 H145 V100 C145 100 185 130 185 180 C185 220 145 250 100 250 C55 250 15 220 15 180 C15 130 55 100 55 100 Z",
  knee:  "M55 10 H145 V160 C145 160 185 180 185 215 C185 245 145 260 100 260 C55 260 15 245 15 215 C15 180 55 160 55 160 Z"
};

let builderState = {
  color: "#4ECDC4",
  pattern: "none",
  length: "crew",
  material: "cotton",
  materialPrice: 0
};

function buildPattern(pattern, color) {
  patternLayer.innerHTML = "";
  const accent = "rgba(255,255,255,0.55)";

  if (pattern === "dots") {
    let dots = "";
    for (let row = 0; row < 5; row++) {
      for (let col = 0; col < 3; col++) {
        const cx = 45 + col * 55;
        const cy = 90 + row * 32;
        dots += `<circle cx="${cx}" cy="${cy}" r="6" fill="${accent}"/>`;
      }
    }
    patternLayer.innerHTML = dots;
  }

  if (pattern === "stripes") {
    let stripes = "";
    for (let i = 0; i < 6; i++) {
      const y = 70 + i * 26;
      stripes += `<rect x="15" y="${y}" width="170" height="10" fill="${accent}" opacity="0.7"/>`;
    }
    patternLayer.innerHTML = `<g clip-path="url(#sockClip)">${stripes}</g>`;
  }

  if (pattern === "argyle") {
    let diamonds = "";
    for (let row = 0; row < 4; row++) {
      for (let col = 0; col < 3; col++) {
        const cx = 45 + col * 55;
        const cy = 90 + row * 38;
        diamonds += `<path d="M${cx} ${cy-18} L${cx+18} ${cy} L${cx} ${cy+18} L${cx-18} ${cy} Z" fill="${accent}" opacity="0.65"/>`;
      }
    }
    patternLayer.innerHTML = diamonds;
  }

  if (pattern === "zigzag") {
    let zig = "M10 90 ";
    for (let i = 0; i < 10; i++) {
      const x = 10 + i * 20;
      const y = i % 2 === 0 ? 90 : 110;
      zig += `L${x + 20} ${y === 90 ? 110 : 90} `;
    }
    let lines = "";
    for (let r = 0; r < 5; r++) {
      lines += `<path d="${zig}" transform="translate(0, ${r * 28})" fill="none" stroke="${accent}" stroke-width="6" stroke-linecap="round" opacity="0.6"/>`;
    }
    patternLayer.innerHTML = lines;
  }
}

function updateBuilderPrice() {
  const base = 14.00;
  const total = base + builderState.materialPrice;
  builderPriceEl.textContent = `€${total.toFixed(2)}`;
  builderPriceEl.style.transform = "scale(1.08)";
  setTimeout(() => { builderPriceEl.style.transform = "scale(1)"; }, 200);
}

function updateBuilder() {
  sockBase.setAttribute("fill", builderState.color);
  sockBase.setAttribute("d", SOCK_PATHS[builderState.length]);

  // adjust cuff position based on length (cuff stays at top)
  sockCuff.setAttribute("fill", shadeColor(builderState.color, -30));

  buildPattern(builderState.pattern, builderState.color);
  updateBuilderPrice();
}

function shadeColor(hex, percent) {
  const num = parseInt(hex.replace("#", ""), 16);
  let r = (num >> 16) + percent;
  let g = ((num >> 8) & 0x00FF) + percent;
  let b = (num & 0x0000FF) + percent;
  r = Math.max(Math.min(255, r), 0);
  g = Math.max(Math.min(255, g), 0);
  b = Math.max(Math.min(255, b), 0);
  return `#${((r << 16) | (g << 8) | b).toString(16).padStart(6, "0")}`;
}

// color swatches
document.querySelectorAll("#colorSwatches .swatch").forEach(sw => {
  sw.addEventListener("click", () => {
    document.querySelectorAll("#colorSwatches .swatch").forEach(s => s.classList.remove("active"));
    sw.classList.add("active");
    builderState.color = sw.dataset.color;
    updateBuilder();
  });
});
document.querySelector("#colorSwatches .swatch").classList.add("active");

// pattern pills
document.querySelectorAll("#patternPills .pill").forEach(pill => {
  pill.addEventListener("click", () => {
    document.querySelectorAll("#patternPills .pill").forEach(p => p.classList.remove("active"));
    pill.classList.add("active");
    builderState.pattern = pill.dataset.pattern;
    updateBuilder();
  });
});

// length pills
document.querySelectorAll("#lengthPills .pill").forEach(pill => {
  pill.addEventListener("click", () => {
    document.querySelectorAll("#lengthPills .pill").forEach(p => p.classList.remove("active"));
    pill.classList.add("active");
    builderState.length = pill.dataset.length;
    updateBuilder();
  });
});

// material pills
document.querySelectorAll("#materialPills .pill").forEach(pill => {
  pill.addEventListener("click", () => {
    document.querySelectorAll("#materialPills .pill").forEach(p => p.classList.remove("active"));
    pill.classList.add("active");
    builderState.material = pill.dataset.material;
    builderState.materialPrice = parseFloat(pill.dataset.price);
    updateBuilder();
  });
});

// add custom sock to cart
document.getElementById("addCustom").addEventListener("click", () => {
  const base = 14.00;
  const total = base + builderState.materialPrice;
  const lengthLabel = { ankle: "Ankle", crew: "Crew", knee: "Knee-high" }[builderState.length];
  const materialLabel = { cotton: "Organic cotton", wool: "Merino wool", bamboo: "Bamboo blend" }[builderState.material];
  const patternLabel = { none: "Solid", dots: "Dots", stripes: "Stripes", argyle: "Argyle", zigzag: "Zigzag" }[builderState.pattern];

  addToCart({
    key: `custom-${Date.now()}`,
    name: `Custom: ${patternLabel}`,
    meta: `${lengthLabel} · ${materialLabel}`,
    price: total,
    color: builderState.color,
    icon: "ti-sock",
    iconColor: "#fff"
  });
  openCartDrawer();
});

updateBuilder();

// ---------- NEWSLETTER ----------
document.getElementById("newsletterForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const email = document.getElementById("newsletterEmail");
  const note = document.getElementById("newsletterNote");
  note.textContent = `Code sent to ${email.value}. Welcome to Pariz!`;
  email.value = "";
  showToast("Discount code on its way");
});

// ---------- SCROLL REVEAL ----------
const revealEls = document.querySelectorAll("[data-aos]");
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("in");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

revealEls.forEach(el => revealObserver.observe(el));
