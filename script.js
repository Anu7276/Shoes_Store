const hamburger = document.getElementById("hamburger");
const menu = document.getElementById("menu");
const bars = document.querySelector(".fa-bars");

hamburger.addEventListener('click',()=>{
        const isOpen = menu.classList.toggle('mobile-list-active');
        bars.classList.toggle('fa-bars', !isOpen);
        bars.classList.toggle('fa-xmark', isOpen);
        hamburger.setAttribute('aria-expanded', isOpen);
        hamburger.setAttribute('aria-label', isOpen ? 'Close navigation menu' : 'Open navigation menu');
});
const cartIcon = document.getElementById("cartIcon");
const cartDropdown = document.getElementById("cartDropdown");
const cartItemsEl = document.getElementById("cartItems");
const cartTotalEl = document.getElementById("cartTotal");
const cartCountEl = document.getElementById("cartCount");

function getCart() {
    return JSON.parse(localStorage.getItem("cart")) || [];
}

function saveCart(cart) {
    localStorage.setItem("cart", JSON.stringify(cart));
}

function updateCartCount() {
    if (cartCountEl) cartCountEl.innerText = getCart().length;
}

function renderCartDropdown() {
    if (!cartItemsEl) return;
    const cart = getCart();
    cartItemsEl.innerHTML = "";

    if (cart.length === 0) {
        cartItemsEl.innerHTML = '<p class="cart-empty">Cart is empty</p>';
        cartTotalEl.innerText = "";
        updateCartCount();
        return;
    }

    let total = 0;
    cart.forEach((item, index) => {
        total += Number(item.price) || 0;

        const row = document.createElement("div");
        row.className = "cart-item";

        const img = document.createElement("img");
        img.src = item.image;

        const info = document.createElement("div");
        info.className = "cart-item-info";
        const name = document.createElement("h5");
        name.innerText = item.ProductName;
        const price = document.createElement("p");
        price.innerText = "₹" + item.price;
        info.append(name, price);

        const removeBtn = document.createElement("button");
        removeBtn.innerHTML = '<i class="fa-solid fa-trash"></i>';
        removeBtn.addEventListener("click", () => {
            const updated = getCart();
            updated.splice(index, 1);
            saveCart(updated);
            renderCartDropdown();
        });

        row.append(img, info, removeBtn);
        cartItemsEl.appendChild(row);
    });

    cartTotalEl.innerText = "Total: ₹" + total;
    updateCartCount();
}

if (cartIcon) {
    cartIcon.addEventListener("click", (e) => {
        e.preventDefault();
        cartDropdown.classList.toggle("active");
        if (cartDropdown.classList.contains("active")) {
            renderCartDropdown();
        }
    });
    document.addEventListener("click", (e) => {
        if (!cartIcon.contains(e.target) && !cartDropdown.contains(e.target)) {
            cartDropdown.classList.remove("active");
        }
    });
}

updateCartCount();

const addToCartButtons = document.querySelectorAll(".add-to-cart");

addToCartButtons.forEach((btn) => {
    btn.addEventListener("click", (e) => {
        e.preventDefault();

        const product = {
            image: btn.dataset.image,
            ProductName: btn.dataset.name,
            description: btn.dataset.desc,
            price: btn.dataset.price,
        };

        const cart = getCart();
        cart.push(product);
        saveCart(cart);
        updateCartCount();
        if (cartDropdown && cartDropdown.classList.contains("active")) {
            renderCartDropdown();
        }
        const originalText = btn.innerText;
        btn.innerText = "Added to your cart";
        setTimeout(() => {
            btn.innerText = originalText;
        }, 1000);
    });
});