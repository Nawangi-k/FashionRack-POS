
/* ==========================================
   FASHIONRACK POS
   COMPLETE JAVASCRIPT
========================================== */


/* 1. INITIAL VARIABLES */

let discountRate = 0;

let selectedFilter = "all";

let products = [
    {
        name: "T-Shirt",
        price: 2500,
        category: "shirts"
    },
    {
        name: "Jeans",
        price: 4500,
        category: "pants"
    },
    {
        name: "Cap",
        price: 1200,
        category: "accessories"
    }
];

let cart = [];


// Order storage

let orders = [];

let nextOrderId = 1;


/* ==========================================
   2. SHOPPING CART
========================================== */

const cartItems = document.getElementById("cart-items");


function displayCart() {

    cartItems.innerHTML = "";

    if (cart.length === 0) {

        cartItems.innerHTML = "<p>Your cart is empty.</p>";

    } else {

        cart.forEach(function(product) {

            const item = document.createElement("p");

            item.textContent =
                product.name + " - Rs. " + product.price.toFixed(2);

            cartItems.appendChild(item);

        });

    }

    calculateTotal();

}


/* ==========================================
   3. CALCULATE TOTAL
========================================== */

function calculateTotal() {

    let subtotal = 0;

    cart.forEach(function(product) {

        subtotal = subtotal + product.price;

    });

    let discount = subtotal * discountRate;

    let total = subtotal - discount;

    document.getElementById("subtotal").textContent =
        "Subtotal: Rs. " + subtotal.toFixed(2);

    document.getElementById("discount").textContent =
        "Discount: Rs. " + discount.toFixed(2);

    document.getElementById("total").textContent =
        "Total: Rs. " + total.toFixed(2);

}


/* ==========================================
   4. DISCOUNT
========================================== */

document.getElementById("discount-btn").addEventListener("click", function() {

    if (cart.length === 0) {

        alert("Add products to your cart first!");

        return;

    }

    discountRate = 0.10;

    calculateTotal();

});


/* ==========================================
   5. CHECKOUT AND RECEIPT
========================================== */

function checkout() {

    if (cart.length === 0) {

        alert("Your shopping cart is empty!");

        return;

    }

    const customer = prompt(
        "Enter customer name (leave blank for Walk-in Customer):"
    );

    if (customer === null) {

        return;

    }

    const customerNameForOrder =
        customer.trim() === "" ? "Walk-in Customer" : customer.trim();

    let subtotal = 0;

    cart.forEach(function(product) {

        subtotal = subtotal + product.price;

    });

    let discount = subtotal * discountRate;

    let total = subtotal - discount;


    // Create a new order

    const order = {

        id: nextOrderId,

        customer: customerNameForOrder,

        items: cart.map(function(product) {

            return {
                name: product.name,
                price: product.price
            };

        }),

        subtotal: subtotal,

        discount: discount,

        total: total,

        status: "Completed",

        date: new Date().toLocaleString()

    };


    orders.push(order);

    nextOrderId++;


    // Display receipt

    const receiptItems = document.getElementById("receipt-items");

    receiptItems.innerHTML = "";

    const orderDetails = document.createElement("p");

    orderDetails.textContent =
        "Order ID: " + order.id + " | Customer: " + order.customer;

    receiptItems.appendChild(orderDetails);


    cart.forEach(function(product) {

        const item = document.createElement("p");

        item.textContent =
            product.name + " - Rs. " + product.price.toFixed(2);

        receiptItems.appendChild(item);

    });


    document.getElementById("receipt-subtotal").textContent =
        "Subtotal: Rs. " + subtotal.toFixed(2);

    document.getElementById("receipt-discount").textContent =
        "Discount: Rs. " + discount.toFixed(2);

    document.getElementById("receipt-total").textContent =
        "Total: Rs. " + total.toFixed(2);

    document.getElementById("receipt").style.display = "block";


    // Update order list

    displayOrders();


    alert("Checkout successful! Order ID: " + order.id);


    // Clear shopping cart

    cart = [];

    discountRate = 0;

    displayCart();

}


/* ==========================================
   6. PRODUCT CATEGORY FILTERING
========================================== */

const filterButtons = document.querySelectorAll(".categories button");

filterButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        selectedFilter = button.getAttribute("data-filter");

        displayProducts();

    });

});


/* ==========================================
   7. CUSTOMER MANAGEMENT
========================================== */

let customers = [];

const customerName = document.getElementById("customer-name");

const customerPhone = document.getElementById("customer-phone");

const addCustomerButton = document.getElementById("add-customer-btn");

const customerList = document.getElementById("customer-list");


addCustomerButton.addEventListener("click", function() {

    const name = customerName.value.trim();

    const phone = customerPhone.value.trim();

    if (name === "" || phone === "") {

        alert("Please enter the customer name and phone number.");

        return;

    }

    const customer = {

        name: name,

        phone: phone

    };

    customers.push(customer);

    displayCustomers();

    customerName.value = "";

    customerPhone.value = "";

});


function displayCustomers() {

    customerList.innerHTML = "";

    if (customers.length === 0) {

        customerList.innerHTML = "<p>No customers added yet.</p>";

        return;

    }

    customers.forEach(function(customer, index) {

        const customerItem = document.createElement("div");

        const name = document.createElement("p");

        name.textContent = "Name: " + customer.name;

        const phone = document.createElement("p");

        phone.textContent = "Phone: " + customer.phone;


        const editButton = document.createElement("button");

        editButton.textContent = "Edit";

        editButton.addEventListener("click", function() {

            editCustomer(index);

        });


        const deleteButton = document.createElement("button");

        deleteButton.textContent = "Delete";

        deleteButton.addEventListener("click", function() {

            deleteCustomer(index);

        });


        customerItem.appendChild(name);

        customerItem.appendChild(phone);

        customerItem.appendChild(editButton);

        customerItem.appendChild(deleteButton);

        customerList.appendChild(customerItem);

    });

}


function deleteCustomer(index) {

    customers.splice(index, 1);

    displayCustomers();

}


function editCustomer(index) {

    const newName = prompt(
        "Enter the new customer name:",
        customers[index].name
    );

    if (newName === null || newName.trim() === "") {

        return;

    }

    const newPhone = prompt(
        "Enter the new phone number:",
        customers[index].phone
    );

    if (newPhone === null || newPhone.trim() === "") {

        return;

    }

    customers[index].name = newName.trim();

    customers[index].phone = newPhone.trim();

    displayCustomers();

}


/* ==========================================
   8. PRODUCT MANAGEMENT
========================================== */

let managedProducts = [];

const newProductName = document.getElementById("new-product-name");

const newProductPrice = document.getElementById("new-product-price");

const newProductCategory = document.getElementById("new-product-category");

const addProductButton = document.getElementById("add-product-btn");

const managedProductsList = document.getElementById("managed-products");


addProductButton.addEventListener("click", function() {

    const name = newProductName.value.trim();

    const price = Number(newProductPrice.value);

    const category = newProductCategory.value;

    if (
        name === "" ||
        newProductPrice.value === "" ||
        !Number.isFinite(price) ||
        price <= 0
    ) {

        alert("Please enter a valid product name and price.");

        return;

    }

    const product = {

        name: name,

        price: price,

        category: category

    };

    managedProducts.push(product);

    products.push(product);

    displayManagedProducts();

    displayProducts();

    newProductName.value = "";

    newProductPrice.value = "";

});


function displayManagedProducts() {

    managedProductsList.innerHTML = "";

    if (managedProducts.length === 0) {

        managedProductsList.innerHTML =
            "<p>No additional products yet.</p>";

        return;

    }

    managedProducts.forEach(function(product, index) {

        const productItem = document.createElement("div");

        const name = document.createElement("p");

        name.textContent = "Name: " + product.name;

        const price = document.createElement("p");

        price.textContent = "Price: Rs. " + product.price.toFixed(2);

        const category = document.createElement("p");

        category.textContent = "Category: " + product.category;


        const editButton = document.createElement("button");

        editButton.textContent = "Edit";

        editButton.addEventListener("click", function() {

            editManagedProduct(index);

        });


        const deleteButton = document.createElement("button");

        deleteButton.textContent = "Delete";

        deleteButton.addEventListener("click", function() {

            deleteManagedProduct(index);

        });


        productItem.appendChild(name);

        productItem.appendChild(price);

        productItem.appendChild(category);

        productItem.appendChild(editButton);

        productItem.appendChild(deleteButton);

        managedProductsList.appendChild(productItem);

    });

}


function deleteManagedProduct(index) {

    const product = managedProducts[index];

    const productIndex = products.indexOf(product);

    if (productIndex !== -1) {

        products.splice(productIndex, 1);

    }

    managedProducts.splice(index, 1);

    displayManagedProducts();

    displayProducts();

}


function editManagedProduct(index) {

    const product = managedProducts[index];

    const newName = prompt(
        "Enter the new product name:",
        product.name
    );

    if (newName === null || newName.trim() === "") {

        return;

    }

    const newPrice = prompt(
        "Enter the new product price:",
        product.price
    );

    if (
        newPrice === null ||
        newPrice.trim() === "" ||
        !Number.isFinite(Number(newPrice)) ||
        Number(newPrice) <= 0
    ) {

        alert("Please enter a valid price.");

        return;

    }

    const newCategory = prompt(
        "Enter category: shirts, pants, or accessories:",
        product.category
    );

    if (newCategory === null) {

        return;

    }

    const category = newCategory.trim().toLowerCase();

    if (!["shirts", "pants", "accessories"].includes(category)) {

        alert("Invalid category.");

        return;

    }

    product.name = newName.trim();

    product.price = Number(newPrice);

    product.category = category;

    displayManagedProducts();

    displayProducts();

}


/* ==========================================
   9. DISPLAY PRODUCTS
========================================== */

function displayProducts() {

    const productList = document.querySelector(".product-list");

    productList.innerHTML = "";

    products.forEach(function(product) {

        const productItem = document.createElement("div");

        productItem.className = "product";

        productItem.setAttribute("data-category", product.category);


        const heading = document.createElement("h3");

        heading.textContent = product.name;


        const price = document.createElement("p");

        price.textContent = "Rs. " + product.price.toFixed(2);


        const button = document.createElement("button");

        button.textContent = "Add to Cart";

        button.addEventListener("click", function() {

            cart.push(product);

            displayCart();

        });


        productItem.appendChild(heading);

        productItem.appendChild(price);

        productItem.appendChild(button);


        if (
            selectedFilter !== "all" &&
            selectedFilter !== product.category
        ) {

            productItem.style.display = "none";

        }

        productList.appendChild(productItem);

    });

}


/* ==========================================
   10. ORDER MANAGEMENT
========================================== */

const ordersList = document.getElementById("orders-list");


function displayOrders() {

    ordersList.innerHTML = "";

    if (orders.length === 0) {

        ordersList.innerHTML =
            "<p>No orders have been placed yet.</p>";

        return;

    }

    orders.forEach(function(order, index) {

        const orderItem = document.createElement("div");

        orderItem.className = "order-card";


        const heading = document.createElement("h3");

        heading.textContent = "Order #" + order.id;


        const customer = document.createElement("p");

        customer.textContent = "Customer: " + order.customer;


        const date = document.createElement("p");

        date.textContent = "Date: " + order.date;


        const status = document.createElement("p");

        status.textContent = "Status: " + order.status;


        const total = document.createElement("p");

        total.textContent =
            "Total: Rs. " + order.total.toFixed(2);


        const itemHeading = document.createElement("p");

        itemHeading.textContent = "Products:";


        orderItem.appendChild(heading);

        orderItem.appendChild(customer);

        orderItem.appendChild(date);

        orderItem.appendChild(status);

        orderItem.appendChild(itemHeading);


        order.items.forEach(function(product) {

            const productText = document.createElement("p");

            productText.textContent =
                product.name + " - Rs. " + product.price.toFixed(2);

            orderItem.appendChild(productText);

        });


        orderItem.appendChild(total);


        // Edit order button

        const editButton = document.createElement("button");

        editButton.textContent = "Edit Order";

        editButton.addEventListener("click", function() {

            editOrder(index);

        });


        // Delete order button

        const deleteButton = document.createElement("button");

        deleteButton.textContent = "Delete Order";

        deleteButton.addEventListener("click", function() {

            deleteOrder(index);

        });


        orderItem.appendChild(editButton);

        orderItem.appendChild(deleteButton);


        ordersList.appendChild(orderItem);

    });

}


/* EDIT ORDER */

function editOrder(index) {

    const order = orders[index];

    const newCustomer = prompt(
        "Enter the new customer name:",
        order.customer
    );

    if (newCustomer === null || newCustomer.trim() === "") {

        return;

    }

    const newStatus = prompt(
        "Enter order status: Completed, Pending, or Cancelled",
        order.status
    );

    if (newStatus === null || newStatus.trim() === "") {

        return;

    }

    const statusValue = newStatus.trim();

    if (
        !["Completed", "Pending", "Cancelled"].includes(statusValue)
    ) {

        alert("Please enter Completed, Pending, or Cancelled.");

        return;

    }

    order.customer = newCustomer.trim();

    order.status = statusValue;

    displayOrders();

    alert("Order updated successfully!");

}


/* DELETE ORDER */

function deleteOrder(index) {

    const confirmation = confirm(
        "Are you sure you want to delete this order?"
    );

    if (confirmation) {

        orders.splice(index, 1);

        displayOrders();

        alert("Order deleted successfully!");

    }

}


/* ==========================================
   11. DISPLAY ALL INFORMATION
========================================== */

displayProducts();

displayCustomers();

displayManagedProducts();

displayCart();

displayOrders();
