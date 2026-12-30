
let cart = [];

const DELIVERY_FEE = 100;

function addToCart(name, price) {
  let item = cart.find(p => p.name === name);

  if (item) {
    item.quantity++;
  } else {
    cart.push({
      name: name,
      price: price,
      quantity: 1
    });
  }

  updateCart();
  alert(name + " added to cart!");
}

function updateCart() {
  let count = 0;
  let subtotal = 0;

  const cartItems = document.getElementById("cart-items");

  cartItems.innerHTML = "";

  cart.forEach((item, index) => {
    count += item.quantity;

    const price = item.price * item.quantity;
    subtotal += price;

    cartItems.innerHTML += `
      <div class="cart-item">
        <div>
          <strong>${item.name}</strong>
          <p>KSh ${item.price} x ${item.quantity}</p>
        </div>
        <div>
          KSh ${price}
          <button onclick="removeItem(${index})">Remove</button>
        </div>
      </div>
    `;
  });

  if (cart.length === 0) {
    cartItems.innerHTML = "<p>Your cart is empty.</p>";
  }

  const delivery = cart.length > 0 ? DELIVERY_FEE : 0;

  document.getElementById("cart-count").textContent = count;
  document.getElementById("cart-subtotal").textContent = subtotal;
  document.getElementById("delivery-fee").textContent = delivery;
  document.getElementById("cart-total").textContent =
    subtotal + delivery;
}

function viewCart() {
  document.getElementById("cart-panel").style.display = "block";
}

function closeCart() {
  document.getElementById("cart-panel").style.display = "none";
}

function removeItem(index) {
  cart.splice(index, 1);
  updateCart();
}

function checkout() {
  if (cart.length === 0) {
    alert("Your cart is empty!");
    return;
  }

  const name = document.getElementById("customer-name").value.trim();
  const phone = document.getElementById("customer-phone").value.trim();
  const location = document.getElementById("customer-location").value.trim();
  const notes = document.getElementById("customer-notes").value.trim();

  if (!name || !phone || !location) {
    alert("Please enter your delivery details.");
    return;
  }

  let subtotal = 0;
  let message = "Hello Miyo's Bite!\n\n";
  message += "CUSTOMER DETAILS\n";
  message += "Name: " + name + "\n";
  message += "Phone: " + phone + "\n";
  message += "Location: " + location + "\n\n";
  message += "ORDER DETAILS\n";

  cart.forEach(item => {
    const price = item.price * item.quantity;
    subtotal += price;

    message += item.name + " x " + item.quantity +
      " = KSh " + price + "\n";
  });

  const delivery = DELIVERY_FEE;

  message += "\nSubtotal: KSh " + subtotal;
  message += "\nDelivery: KSh " + delivery;
  message += "\nTotal: KSh " + (subtotal + delivery);
  message += "\nInstructions: " + (notes || "None");

  const businessNumber = "254716 513092";

  const url = "https://wa.me/" + businessNumber +
    "?text=" + encodeURIComponent(message);

  window.open(url, "_blank");
}
