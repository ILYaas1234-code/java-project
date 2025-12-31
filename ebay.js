// ================= STEP 1 =================
const cartDOM = document.querySelector(".cart__items");
const addToCartBtn = document.querySelectorAll(".btn__add__to__cart");
const cartCounter = document.querySelector(".cart__counter");
const totalCost = document.querySelector(".total__cost");
const checkOutBtn = document.querySelector(".check_out_btn");

// ================= STEP 2 =================
let cartItems = (JSON.parse(localStorage.getItem("cart_items")) || []);

document.addEventListener("DOMContentLoaded", loadData);

// ================= CHECKOUT =================
checkOutBtn.addEventListener("click", () => {
  sendOrderToWhatsApp();          // 👉 WhatsApp order
  alert("Your Order Sent Successfully");
  clearCartItems();               // haddii aadan rabin tirtir, ka saar khadkan
});

// ================= CART TOGGLE =================
cartCounter.addEventListener("click", () => {
  cartDOM.classList.toggle("active");
});

// ================= ADD TO CART =================
addToCartBtn.forEach(btn => {
  btn.addEventListener("click", () => {

    let parentElement = btn.parentElement;

    const product = {
      id: parentElement.querySelector("#product__id").value,
      name: parentElement.querySelector(".product__name").innerText,
      image: parentElement.querySelector("#image").getAttribute("src"),
      price: parentElement.querySelector(".product__price").innerText.replace("$", ""),
      quantity: 1,
    };

    let isInCart = cartItems.some(item => item.id === product.id);

    if (isInCart) {
      alert("Product Already in the Cart");
      return;
    }

    addItemToTheDOM(product);

    const cartDOMItems = document.querySelectorAll(".cart_item");
    cartDOMItems.forEach(item => {
      if (item.querySelector("#product__id").value === product.id) {
        increaseItem(item, product);
        decreaseItem(item, product);
        removeItem(item, product);
      }
    });

    cartItems.push(product);
    calculateTotal();
    saveToLocalStorage();
  });
});

// ================= LOAD DATA =================
function loadData() {
  if (cartItems.length > 0) {
    cartItems.forEach(product => {
      addItemToTheDOM(product);

      const cartDOMItems = document.querySelectorAll(".cart_item");
      cartDOMItems.forEach(item => {
        if (item.querySelector("#product__id").value === product.id) {
          increaseItem(item, product);
          decreaseItem(item, product);
          removeItem(item, product);
        }
      });
    });
    calculateTotal();
  }
}

// ================= TOTAL =================
function calculateTotal() {
  let total = 0;
  cartItems.forEach(item => {
    total += item.quantity * Number(item.price);
  });
  totalCost.innerText = total;
  cartCounter.innerText = cartItems.length;
}

// ================= STORAGE =================
function saveToLocalStorage() {
  localStorage.setItem("cart_items", JSON.stringify(cartItems));
}

// ================= CLEAR CART =================
function clearCartItems() {
  localStorage.clear();
  cartItems = [];

  document.querySelectorAll(".cart_item").forEach(item => item.remove());
  cartDOM.classList.toggle("active");
  calculateTotal();
}

// ================= ADD ITEM TO DOM =================
function addItemToTheDOM(product) {
  cartDOM.insertAdjacentHTML("afterbegin", `
    <li class="d-flex align-items-center row-gap-3 cart_item">
      <input type="hidden" id="product__id" value="${product.id}">
      <img src="${product.image}" class="col-2">
      <p class="col-4 name">${product.name}</p>
      <p class="col-2 price">$${product.price}</p>
      <div class="d-flex align-items-center col-4">
        <button class="btn btn-secondary decrease">-</button>
        <p class="quantity product__quantity">${product.quantity}</p>
        <button class="btn btn-secondary increase">+</button>
        <button class="btn btn-danger remove">x</button>
      </div>
    </li>
  `);
}

// ================= INCREASE =================
function increaseItem(individualItem, product) {
  individualItem.querySelector(".increase").addEventListener("click", () => {
    cartItems.forEach(cartItem => {
      if (cartItem.id === product.id) {
        individualItem.querySelector(".product__quantity").innerText = ++cartItem.quantity;
        calculateTotal();
        saveToLocalStorage();
      }
    });
  });
}

// ================= DECREASE =================
function decreaseItem(individualItem, product) {
  individualItem.querySelector(".decrease").addEventListener("click", () => {
    cartItems.forEach(cartItem => {
      if (cartItem.id === product.id) {
        if (cartItem.quantity > 1) {
          individualItem.querySelector(".product__quantity").innerText = --cartItem.quantity;
        } else {
          cartItems = cartItems.filter(i => i.id !== product.id);
          individualItem.remove();
        }
        calculateTotal();
        saveToLocalStorage();
      }
    });
  });
}

// ================= REMOVE =================
function removeItem(individualItem, product) {
  individualItem.querySelector(".remove").addEventListener("click", () => {
    cartItems = cartItems.filter(i => i.id !== product.id);
    individualItem.remove();
    calculateTotal();
    saveToLocalStorage();
  });
}

// ================= WHATSAPP ORDER =================
function sendOrderToWhatsApp() {
  if (!cartItems.length) {
    alert("Cart is empty!");
    return;
  }

  const phone = "252613362888"; // 🇸🇴 Somalia
  let message = "🛒 *New Order*\n\n";

  cartItems.forEach((item, i) => {
    message += `${i + 1}) ${item.name}\n`;
    message += `Qty: ${item.quantity}\n`;
    message += `Price: $${item.price}\n`;
    message += `Subtotal: $${item.quantity * item.price}\n\n`;
  });

  message += `💰 *Total:* $${totalCost.innerText}\n`;
  message += "📍 Please confirm this order.";

  const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank");
}
