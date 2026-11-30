// PormaTika product list — shared by every page.
// To add a product, copy one block and change the values.
// Each color has its own photo ("img"), shown when the customer picks that color.
// The Products page filters (categories, price range, sizes) are built from this list automatically. "id" must be unique (used in product.html?id=...).
const PRODUCTS = [
  {
    id: "stellar-identity-tee", name: "Stellar Identity Tee", category: "T-shirts",
    img: "p-stellar-black", rating: 4.8, reviews: 6, price: 699,
    colors: [{name: "Midnight Black", hex: "#111111", img: "p-stellar-black"}, {name: "Washed Charcoal", hex: "#3d3d3d", img: "p-stellar-charcoal"}],
    sizes: ["XS", "S", "M", "L", "XL", "2XL"],
    desc: "Introducing the PORMATIKA Stellar Identity Tee, a statement piece inspired by the beauty of the stars and the confidence of individuality. Featuring our signature celestial emblem, bold repeated typography, and a striking back graphic, this oversized tee combines modern streetwear aesthetics with a clean monochrome identity. Designed for everyday comfort and effortless style, it represents confidence, originality, and a style that never fades.",
    details: ["Oversized fit", "Front: celestial emblem chest print", "Back: repeated PORMATIKA typography with tagline", "Wash inside out, cold"]
  },
  {
    id: "purr-matika", name: "Purr-Matika", category: "T-shirts",
    img: "p-purr-black", rating: 5.0, reviews: 5, price: 549,
    colors: [{name: "Black", hex: "#1c1c1c", img: "p-purr-black"}, {name: "Cream White", hex: "#e8dfcf", img: "p-purr-cream"}, {name: "Charcoal Grey", hex: "#4a4a4a", img: "p-purr-charcoal"}],
    sizes: ["XS", "S", "M", "L", "XL", "2XL"],
    desc: "Meet Freya, Kharl's black-and-white cat and PormaTika's unofficial mascot. The back is a full collage of Freya with chrome PORMATIKA lettering and purple sparkles, while the front keeps it clean with a small Freya silhouette under our sparkle logo.",
    details: ["Oversized fit", "Washed, vintage-look finish", "Front: small Freya chest print · Back: full Freya collage", "Wash inside out, cold"]
  },
  {
    id: "loose-fit-denim-shorts", name: "Loose Fit Denim Shorts", category: "Shorts",
    img: "p-shorts", rating: 3.0, reviews: 41, price: 750,
    colors: [{name: "Light Wash", hex: "#7f9cc0", img: "p-shorts"}, {name: "Dark Wash", hex: "#33486b", img: "p-shorts-dark"}],
    sizes: ["28", "30", "32", "34", "36"],
    desc: "Easy, loose denim shorts for weekend lakad. Slightly faded wash with a raw hem.",
    details: ["98% cotton, 2% elastane", "Loose fit, above the knee", "5 pockets", "Machine wash cold"]
  },
  {
    id: "faded-black-jeans", name: "Faded Black Jeans", category: "Jeans",
    img: "p-jeans-black", rating: 4.5, reviews: 102, price: 1350,
    colors: [{name: "Faded Black", hex: "#2a2a2a", img: "p-jeans-black"}],
    sizes: ["28", "30", "32", "34", "36"],
    desc: "Straight-leg jeans in a soft faded black. Pairs with almost everything in your closet.",
    details: ["99% cotton, 1% elastane", "Straight fit", "Zip fly", "Wash inside out, cold"]
  },
  {
    id: "porma-tee-tape-details", name: "Porma Tee with Tape Details", category: "T-shirts",
    img: "p-tee-black", rating: 4.5, reviews: 64, price: 599,
    colors: [{name: "Black", hex: "#1c1c1c", img: "p-tee-black"}, {name: "Gray", hex: "#8a8a8a", img: "p-tee-gray"}],
    sizes: ["XS", "S", "M", "L", "XL"],
    desc: "Classic black tee with tape trim on the sleeves and a small chest logo.",
    details: ["100% cotton", "Regular fit", "Tape detail on sleeves", "Machine wash cold"]
  },
  {
    id: "skinny-fit-jeans", name: "Skinny Fit Jeans", category: "Jeans",
    img: "p-jeans-skinny", rating: 3.5, reviews: 37, price: 1290, was: 1490,
    colors: [{name: "Blue", hex: "#3d5f8f", img: "p-jeans-skinny"}, {name: "Black", hex: "#2a2a2e", img: "p-jeans-skinny-black"}],
    sizes: ["28", "30", "32", "34"],
    desc: "Slim, stretchy jeans in a classic mid-blue wash.",
    details: ["97% cotton, 3% elastane", "Skinny fit", "5 pockets", "Machine wash cold"]
  },
  {
    id: "checkered-polo", name: "Checkered Polo", category: "Shirts",
    img: "p-checkered", rating: 4.5, reviews: 58, price: 899,
    colors: [{name: "Red Check", hex: "#7a2a35", img: "p-checkered"}, {name: "Blue Check", hex: "#2f4a7a", img: "p-checkered-blue"}],
    sizes: ["S", "M", "L", "XL"],
    desc: "Flannel-style checkered shirt. Wear it buttoned or open over a tee.",
    details: ["100% cotton flannel", "Regular fit", "Two chest pockets", "Machine wash cold"]
  },
  {
    id: "sleeve-striped-raglan", name: "Sleeve Striped Raglan", category: "T-shirts",
    img: "p-raglan", rating: 4.5, reviews: 45, price: 650, was: 799,
    colors: [{name: "Orange", hex: "#e2581f", img: "p-raglan"}, {name: "Green", hex: "#2f7a4a", img: "p-raglan-green"}],
    sizes: ["S", "M", "L", "XL"],
    desc: "Sporty raglan tee with contrast black sleeves and thin stripes.",
    details: ["Cotton-poly blend", "Regular fit", "Raglan sleeves", "Machine wash cold"]
  }
];

// ---------- Helpers shared by every page ----------
const peso = n => "₱" + n.toLocaleString("en-PH");

function starsHTML(r){
  let s = "";
  for (let i = 1; i <= 5; i++) s += i <= Math.round(r) ? "★" : '<span class="off">★</span>';
  return `<span class="stars" aria-hidden="true">${s}</span>`;
}

function productCard(p){
  const off = p.was ? `<s>${peso(p.was)}</s><span class="off-pill">-${Math.round((1 - p.price / p.was) * 100)}%</span>` : "";
  return `<a class="card" href="product.html?id=${p.id}">
    <div class="ph"><img src="img/${p.img}.jpg" alt="${p.name}" loading="lazy"></div>
    <h3>${p.name}</h3>
    <div class="rating">${starsHTML(p.rating)}<span>${p.rating.toFixed(1)}/5</span></div>
    <div class="price">${peso(p.price)}${off}</div>
  </a>`;
}

// ---------- Cart (saved in this browser) ----------
const CART_KEY = "pormatika-cart";
function getCart(){
  try { return JSON.parse(localStorage.getItem(CART_KEY)) || []; } catch { return []; }
}
function saveCart(cart){
  try { localStorage.setItem(CART_KEY, JSON.stringify(cart)); } catch {}
  updateCartBadge();
}
function addToCart(id, color, size, qty){
  const cart = getCart();
  const line = cart.find(l => l.id === id && l.color === color && l.size === size);
  if (line) line.qty += qty; else cart.push({id, color, size, qty});
  saveCart(cart);
}
function updateCartBadge(){
  const b = document.getElementById("cart-n");
  if (!b) return;
  const n = getCart().reduce((t, l) => t + l.qty, 0);
  b.textContent = n; b.dataset.n = n;
}
document.addEventListener("DOMContentLoaded", updateCartBadge);

// Header search (desktop): press Enter to search on the Products page
document.addEventListener("DOMContentLoaded", () => {
  const q = document.getElementById("q");
  if (!q) return;
  q.addEventListener("keydown", e => {
    if (e.key === "Enter" && q.value.trim()) location.href = "products.html?q=" + encodeURIComponent(q.value.trim());
  });
});
