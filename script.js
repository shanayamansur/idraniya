let cart = [];

function addToCart(productName, price, quantity) {
    if (!Number.isInteger(quantity) || quantity < 1) {
        alert("Please select a valid quantity.");
        return;
    }

    cart.push({
        name: productName,
        price: price,
        quantity: quantity
    });

    displayCart();
    alert(productName + " added to your cart!");
}

function removeFromCart(index) {
    cart.splice(index, 1);
    displayCart();
}

function displayCart() {
    let cartItems = document.getElementById("cart-items");
    let total = 0;

    cartItems.innerHTML = "";

    cart.forEach(function(item, index) {
        let li = document.createElement("li");

        li.textContent = item.name + " x " +
            item.quantity + " - ₹" +
            (item.price * item.quantity);

        let removeButton = document.createElement("button");
        removeButton.textContent = "REMOVE";
        removeButton.onclick = function() {
            removeFromCart(index);
        };

        li.appendChild(removeButton);
        cartItems.appendChild(li);

        total += item.price * item.quantity;
    });

    document.getElementById("total").textContent = total;
}
function checkout() {
    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    let name = document.getElementById("customer-name").value;
    let phone = document.getElementById("customer-phone").value;
    let address = document.getElementById("customer-address").value;

    if (!name || !phone || !address) {
        alert("Please fill all delivery details!");
        return;
    }

    let message = "Hello IDRANIYA! I want to place an order.\n\n";

    message += "Name: " + name + "\n";
    message += "Phone: " + phone + "\n";
    message += "Address: " + address + "\n\n";

    let total = 0;

    cart.forEach(function(item) {
        message += item.name + " x " + item.quantity +
            " = ₹" + (item.price * item.quantity) + "\n";

        total += item.price * item.quantity;
    });

    message += "\nTotal: ₹" + total;

let phoneNumber = "917619325119";

let whatsappURL = "https://wa.me/" + phoneNumber +
    "?text=" + encodeURIComponent(message);

window.open(whatsappURL, "_blank");
}
