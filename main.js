// main.js

// Embedded products data (no need for separate products.json)
const products = [
  {
    "id": 1,
    "name": "Laptop",
    "category": "Computers",
    "brand": "ExampleBrand",
    "price": 999.99,
    "stock": 50,
    "rating": 5,
    "description": "Powerful laptop with a quad-core i5 processor, 8GB RAM, 256GB SSD, and a 14-inch FHD display.",
    "image": "lapi.png"
  },
  {
    "id": 2,
    "name": "Smartphone",
    "category": "Mobiles",
    "brand": "TechGadget",
    "price": 499.99,
    "stock": 100,
    "rating": 5,
    "image": "iphone.png",
    "description": "Feature-rich smartphone with a 6.2-inch screen, 12MP dual camera, 128GB storage, and a 4000mAh battery."
  },
  {
    "id": 3,
    "name": "Wireless Headphones",
    "category": "Audio",
    "brand": "SoundBeats",
    "price": 149.99,
    "stock": 30,
    "rating": 5,
    "image": "headphone.png",
    "description": "High-quality wireless headphones with over-ear design, 20 hours of battery life, and a sleek black color."
  },
  {
    "id": 4,
    "name": "Watches",
    "category": "Wearables",
    "brand": "FitTech",
    "price": 199.99,
    "stock": 20,
    "rating": 5,
    "image": "watch.png",
    "description": "Smartwatch with a 1.3-inch AMOLED display, water-resistant design, fitness tracking features, and a stylish silver color."
  },
  {
    "id": 5,
    "name": "Speakers",
    "category": "Audio",
    "brand": "SoundBeats",
    "price": 149.99,
    "stock": 30,
    "rating": 5,
    "image": "speakers.png",
    "description": "Portable wireless speakers with 360-degree sound, 12 hours battery life, and waterproof design."
  },
  {
    "id": 6,
    "name": "Television",
    "category": "Video",
    "brand": "Samsung",
    "price": 199.99,
    "stock": 20,
    "rating": 5,
    "image": "tv.png",
    "description": "4K UHD Smart TV with 55-inch display, built-in streaming apps, and voice control."
  }
];

// Function to get cart from localStorage
const getCartFromLocalStorage = () => {
  return JSON.parse(localStorage.getItem('cart')) || [];
};

// Function to save cart to localStorage
const saveCartToLocalStorage = (cart) => {
  localStorage.setItem('cart', JSON.stringify(cart));
};

// Function to update cart counter in navbar
const updateCartCounter = () => {
  const cart = getCartFromLocalStorage();
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const cartValueElement = document.getElementById('cartValue');
  if (cartValueElement) {
    cartValueElement.innerHTML = `<i class="fa-solid fa-cart-shopping"></i> ${totalItems}`;
  }
};

// Function to generate star rating HTML
const generateStarRating = (rating) => {
  let stars = '';
  for (let i = 1; i <= 5; i++) {
    stars += i <= rating ? '<i class="fa-solid fa-star"></i>' : '<i class="fa-regular fa-star"></i>';
  }
  return stars;
};

// Function to display products on products page
const displayProducts = () => {
  const productContainer = document.getElementById('productContainer');
  if (!productContainer) return;

  const productTemplate = document.getElementById('productTemplate');
  productContainer.innerHTML = '';

  products.forEach(product => {
    const productCard = productTemplate.content.cloneNode(true);
    productCard.querySelector('.category').textContent = product.category;
    productCard.querySelector('.productImage').src = product.image;
    productCard.querySelector('.productImage').alt = product.name;
    productCard.querySelector('.productName').textContent = product.name;
    productCard.querySelector('.productDescription').textContent = product.description;
    productCard.querySelector('.productPrice').textContent = `$${product.price}`;
    productCard.querySelector('.productActualPrice').textContent = `$${product.price}`;
    productCard.querySelector('.productStock').textContent = product.stock;
    productCard.querySelector('.productQuantity').textContent = '1';

    // Set dynamic rating
    const ratingContainer = productCard.querySelector('.productRating');
    if (ratingContainer) {
      ratingContainer.innerHTML = generateStarRating(product.rating || 0);
    }

    // Quantity buttons
    const incrementBtn = productCard.querySelector('.cartIncrement');
    const decrementBtn = productCard.querySelector('.cartDecrement');
    const quantityElem = productCard.querySelector('.productQuantity');

    incrementBtn.addEventListener('click', () => {
      let qty = parseInt(quantityElem.textContent);
      if (qty < product.stock) {
        qty++;
        quantityElem.textContent = qty;
      }
    });

    decrementBtn.addEventListener('click', () => {
      let qty = parseInt(quantityElem.textContent);
      if (qty > 1) {
        qty--;
        quantityElem.textContent = qty;
      }
    });

    // Add to cart button - adds the selected quantity in one click
    const addToCartBtn = productCard.querySelector('.add-to-cart-button');
    addToCartBtn.addEventListener('click', () => {
      const qty = parseInt(quantityElem.textContent);
      addToCart(product.id, qty);
    });

    productContainer.appendChild(productCard);
  });
};

// Function to add product to cart - adds the specified quantity
const addToCart = (productId, quantity) => {
  const cart = getCartFromLocalStorage();
  const product = products.find(p => p.id === productId);
  if (!product) return;

  const existingItem = cart.find(item => item.id === productId);
  if (existingItem) {
    if (existingItem.quantity + quantity <= product.stock) {
      existingItem.quantity += quantity;
    } else {
      alert('Not enough stock!');
      return;
    }
  } else {
    if (quantity <= product.stock) {
      cart.push({ id: productId, quantity });
    } else {
      alert('Not enough stock!');
      return;
    }
  }
  saveCartToLocalStorage(cart);
  updateCartCounter();
  alert(`${quantity} ${product.name}(s) added to cart!`);
};

// Function to display cart on addToCart.html
const displayCart = () => {
  const productCartContainer = document.getElementById('productCartContainer');
  if (!productCartContainer) return;

  const productCartTemplate = document.getElementById('productCartTemplate');
  productCartContainer.innerHTML = '';

  const cart = getCartFromLocalStorage();
  let subTotal = 0;

  cart.forEach(item => {
    const product = products.find(p => p.id === item.id);
    if (!product) return;

    const cartCard = productCartTemplate.content.cloneNode(true);
    cartCard.querySelector('.category').textContent = product.category;
    cartCard.querySelector('.productImage').src = product.image;
    cartCard.querySelector('.productImage').alt = product.name;
    cartCard.querySelector('.productName').textContent = product.name;
    cartCard.querySelector('.productPrice').textContent = `$${product.price}`;
    cartCard.querySelector('.productQuantity').textContent = item.quantity;

    subTotal += product.price * item.quantity;

    // Quantity buttons
    const incrementBtn = cartCard.querySelector('.cartIncrement');
    const decrementBtn = cartCard.querySelector('.cartDecrement');
    const quantityElem = cartCard.querySelector('.productQuantity');

    incrementBtn.addEventListener('click', () => {
      if (item.quantity < product.stock) {
        item.quantity++;
        quantityElem.textContent = item.quantity;
        saveCartToLocalStorage(cart);
        updateCartCounter();
        updateCartTotal();
      }
    });

    decrementBtn.addEventListener('click', () => {
      if (item.quantity > 1) {
        item.quantity--;
        quantityElem.textContent = item.quantity;
        saveCartToLocalStorage(cart);
        updateCartCounter();
        updateCartTotal();
      }
    });

    // Remove button
    const removeBtn = cartCard.querySelector('.remove-to-cart-button');
    removeBtn.addEventListener('click', () => {
      const index = cart.indexOf(item);
      cart.splice(index, 1);
      saveCartToLocalStorage(cart);
      updateCartCounter();
      displayCart();
      updateCartTotal();
    });

    productCartContainer.appendChild(cartCard);
  });

  updateCartTotal();
};

// Function to clear the entire cart
const clearCart = () => {
  if (confirm('Are you sure you want to clear the entire cart?')) {
    localStorage.removeItem('cart');
    updateCartCounter();
    displayCart(); // Re-render the cart (will be empty)
    updateCartTotal();
    alert('Cart cleared!');
  }
};

// Function to update cart total
const updateCartTotal = () => {
  const cart = getCartFromLocalStorage();
  let subTotal = 0;
  cart.forEach(item => {
    const product = products.find(p => p.id === item.id);
    if (product) {
      subTotal += product.price * item.quantity;
    }
  });

  const tax = 50; // Fixed tax as per HTML
  const finalTotal = subTotal + tax;

  const subTotalElem = document.querySelector('.productSubTotal');
  const taxElem = document.querySelector('.productTax');
  const finalTotalElem = document.querySelector('.productFinalTotal');

  if (subTotalElem) subTotalElem.textContent = `$${subTotal.toFixed(2)}`;
  if (taxElem) taxElem.textContent = `$${tax}`;
  if (finalTotalElem) finalTotalElem.textContent = `$${finalTotal.toFixed(2)}`;
};

// Initialize based on page
document.addEventListener('DOMContentLoaded', () => {
  updateCartCounter();

  // Display products on pages that have productContainer (home, about, products)
  if (document.getElementById('productContainer')) {
    displayProducts();
  }

  // Display cart on addToCart page and add clear cart button
  if (document.getElementById('productCartContainer')) {
    displayCart();
    // Add a clear cart button to the cart total section
    const cartTotalElement = document.querySelector('.productCartTotalElement');
    if (cartTotalElement) {
      const clearBtn = document.createElement('button');
      clearBtn.textContent = 'Clear Cart';
      clearBtn.className = 'btn clear-cart-button'; // Add CSS class if needed
      clearBtn.addEventListener('click', clearCart);
      cartTotalElement.appendChild(clearBtn);
    }
  }
});