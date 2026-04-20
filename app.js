document.addEventListener('DOMContentLoaded', () => {
  const menuContainer = document.getElementById('menu-container');
  const API_URL = 'http://localhost:5000/api/menu';
  const ORDERS_API_URL = 'http://localhost:5000/api/orders';

  // Cart State Let
  let cart = [];
  
  // DOM Elements
  const cartBtn = document.getElementById('cart-btn');
  const cartBadge = document.getElementById('cart-badge');
  const cartOverlay = document.getElementById('cart-overlay');
  const closeCartBtn = document.getElementById('close-cart');
  const cartItemsContainer = document.getElementById('cart-items');
  const cartSubtotaltEl = document.getElementById('cart-subtotal');
  const cartTaxEl = document.getElementById('cart-tax');
  const cartTotalPriceEl = document.getElementById('cart-total-price');
  const checkoutBtn = document.getElementById('checkout-btn');

  // Fetch Menu Items from backend
  const fetchMenu = async () => {
    try {
      const response = await fetch(API_URL);
      if (!response.ok) {
        throw new Error('Failed to fetch menu. Make sure the backend server is running!');
      }
      
      const data = await response.json();
      renderMenu(data);
    } catch (error) {
      console.warn('Backend unavailable, using fallback menu data:', error.message);
      const fallbackMenu = [
        { _id: '1', name: 'Caramel Macchiato', price: 400, category: 'Hot Coffee', description: 'Freshly steamed milk with vanilla-flavored syrup marked with espresso and topped with a caramel drizzle.', imageUrl: 'https://images.unsplash.com/photo-1541167760496-1628856ab772?q=80&w=600&auto=format&fit=crop' },
        { _id: '2', name: 'Iced Americano', price: 300, category: 'Cold Coffee', description: 'Espresso shots topped with cold water produce a light layer of crema, then served over ice.', imageUrl: 'https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?q=80&w=600&auto=format&fit=crop' },
        { _id: '3', name: 'Mocha Frappuccino', price: 450, category: 'Cold Coffee', description: 'Roast coffee, milk and ice all come together for a mocha flavor that leaves you wanting more.', imageUrl: 'https://images.unsplash.com/photo-1579992357154-faf4bde95b3d?q=80&w=600&auto=format&fit=crop' },
        { _id: '4', name: 'Chocolate Croissant', price: 350, category: 'Pastry', description: 'A light, flaky, buttery crescent-shaped pastry filled with rich chocolate.', imageUrl: 'https://images.unsplash.com/photo-1608198093002-ad4e005484ec?q=80&w=600&auto=format&fit=crop' },
        { _id: '5', name: 'Espresso', price: 200, category: 'Hot Coffee', description: 'Our smooth signature Espresso Roast with rich flavor and caramelly sweetness.', imageUrl: 'https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?q=80&w=600&auto=format&fit=crop' },
        { _id: '6', name: 'Matcha Latte', price: 380, category: 'Hot Tea', description: 'Smooth and creamy matcha sweetened just right and served with steamed milk.', imageUrl: 'https://images.unsplash.com/photo-1515823662972-da6a2e4d3002?q=80&w=600&auto=format&fit=crop' },
        { _id: '7', name: 'Virgin Mojito', price: 250, category: 'Cold Beverage', description: 'Refreshing blend of mint leaves, fresh lime juice, and sparkling soda.', imageUrl: 'https://images.unsplash.com/photo-1551538827-9c037cb4f32a?q=80&w=600&auto=format&fit=crop' },
        { _id: '8', name: 'Sunrise Cocktail', price: 320, category: 'Cold Beverage', description: 'A vibrant non-alcoholic mix of orange juice, grenadine, and sparkling water garnished with an orange slice.', imageUrl: 'https://images.unsplash.com/photo-1536935338788-846bb9981813?q=80&w=600&auto=format&fit=crop' },
        { _id: '9', name: 'Red Velvet Cake', price: 450, category: 'Bakery', description: 'Classic red velvet layered with rich cream cheese frosting.', imageUrl: 'https://images.unsplash.com/photo-1616541823729-00fe0aacd32c?q=80&w=600&auto=format&fit=crop' },
        { _id: '10', name: 'Strawberry Tart', price: 320, category: 'Pastry', description: 'A delicious tart filled with fresh strawberries and vanilla cream.', imageUrl: 'https://images.unsplash.com/photo-1519915028121-7d3463d20b13?q=80&w=600&auto=format&fit=crop' },
        { _id: '11', name: 'Club Sandwich', price: 350, category: 'Food', description: 'Classic triple-decker sandwich with roasted turkey, bacon, lettuce, and tomato.', imageUrl: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?q=80&w=600&auto=format&fit=crop' },
        { _id: '12', name: 'Iced Lemon Tea', price: 200, category: 'Cold Beverage', description: 'Freshly brewed black tea served over ice with a bright squeeze of lemon.', imageUrl: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?q=80&w=600&auto=format&fit=crop' }
      ];
      renderMenu(fallbackMenu);
    }
  };

  // Render HTML for menu items
  const renderMenu = (items) => {
    if (!items || items.length === 0) {
      menuContainer.innerHTML = `
        <div class="error-state">
          <h3>No items found</h3>
          <p>The menu is currently empty or database seeding failed.</p>
        </div>
      `;
      return;
    }

    // Clear loading state
    menuContainer.innerHTML = '';
    
    // Create elements
    items.forEach(item => {
      const card = document.createElement('div');
      card.className = 'menu-card';
      
      card.innerHTML = `
        <span class="card-badge">${item.category}</span>
        <div class="card-img-wrapper">
          <img src="${item.imageUrl}" alt="${item.name}" class="card-img">
        </div>
        <div class="card-content">
          <div class="card-header">
            <h3 class="card-title">${item.name}</h3>
            <span class="card-price">₹${item.price.toFixed(2)}</span>
          </div>
          <p class="card-desc">${item.description}</p>
          <div class="card-footer">
            <button class="btn-add-cart" data-id="${item._id}" data-name="${item.name}" data-price="${item.price}">
              Add to Cart
            </button>
          </div>
        </div>
      `;
      
      menuContainer.appendChild(card);
    });

    // Add event listeners to "Add to Cart" buttons
    document.querySelectorAll('.btn-add-cart').forEach(button => {
      button.addEventListener('click', (e) => {
        const id = e.target.dataset.id;
        const name = e.target.dataset.name;
        const price = parseFloat(e.target.dataset.price);
        addToCart(id, name, price);
      });
    });
  };

  // --- Cart Functionality ---

  const formatCurrency = (amount) => `₹${amount.toFixed(2)}`;

  const updateCartUI = () => {
    // Total items for badge
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    if (totalItems > 0) {
      cartBadge.textContent = totalItems;
      cartBadge.style.display = 'inline-block';
    } else {
      cartBadge.style.display = 'none';
    }

    // Render items in modal
    cartItemsContainer.innerHTML = '';
    
    if (cart.length === 0) {
      cartItemsContainer.innerHTML = '<p style="text-align:center; color: #a0a0a0; margin-top:2rem;">Your cart is empty.</p>';
      cartSubtotaltEl.textContent = formatCurrency(0);
      cartTaxEl.textContent = formatCurrency(0);
      cartTotalPriceEl.textContent = formatCurrency(0);
      checkoutBtn.disabled = true;
      checkoutBtn.style.opacity = '0.5';
      return;
    }

    checkoutBtn.disabled = false;
    checkoutBtn.style.opacity = '1';

    let subtotal = 0;

    cart.forEach(item => {
      subtotal += (item.price * item.quantity);
      
      const cartItemEl = document.createElement('div');
      cartItemEl.className = 'cart-item';
      cartItemEl.innerHTML = `
        <div class="cart-item-info">
          <h4>${item.name}</h4>
          <span class="cart-item-price">${formatCurrency(item.price)}</span>
        </div>
        <div class="cart-item-actions">
          <button class="qty-btn minus-btn" data-id="${item.menuItemId}">-</button>
          <span>${item.quantity}</span>
          <button class="qty-btn plus-btn" data-id="${item.menuItemId}">+</button>
        </div>
      `;
      cartItemsContainer.appendChild(cartItemEl);
    });

    // Listeners for + / - buttons
    document.querySelectorAll('.minus-btn').forEach(btn => {
      btn.addEventListener('click', (e) => updateQuantity(e.target.dataset.id, -1));
    });
    document.querySelectorAll('.plus-btn').forEach(btn => {
      btn.addEventListener('click', (e) => updateQuantity(e.target.dataset.id, 1));
    });

    // Calculate totals
    const tax = subtotal * 0.08; // 8% tax
    const total = subtotal + tax;

    cartSubtotaltEl.textContent = formatCurrency(subtotal);
    cartTaxEl.textContent = formatCurrency(tax);
    cartTotalPriceEl.textContent = formatCurrency(total);
  };

  const addToCart = (menuItemId, name, price) => {
    const existingItem = cart.find(i => i.menuItemId === menuItemId);
    if (existingItem) {
      existingItem.quantity += 1;
    } else {
      cart.push({ menuItemId, name, price, quantity: 1 });
    }
    updateCartUI();

    // Pulse the cart button to notify user without disrupting the cart state
    cartBtn.classList.add('pulse');
    setTimeout(() => { cartBtn.classList.remove('pulse'); }, 600);
  };

  const updateQuantity = (menuItemId, delta) => {
    const existingItem = cart.find(i => i.menuItemId === menuItemId);
    if (existingItem) {
      existingItem.quantity += delta;
      if (existingItem.quantity <= 0) {
        cart = cart.filter(i => i.menuItemId !== menuItemId);
      }
    }
    updateCartUI();
  };

  // --- Checkout Functionality ---
  checkoutBtn.addEventListener('click', async () => {
    if (cart.length === 0) return;

    // Get selected payment method
    const paymentMethodInput = document.querySelector('input[name="payment"]:checked');
    const paymentMethodSelect = document.getElementById('payment-select');
    const paymentMethod = paymentMethodInput ? paymentMethodInput.value : (paymentMethodSelect ? paymentMethodSelect.value : 'Credit Card');

    // Simulate Payment Processing
    const originalText = checkoutBtn.textContent;
    checkoutBtn.textContent = 'Processing Payment...';
    checkoutBtn.disabled = true;

    try {
      // Calculate final total again
      const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
      const totalAmount = subtotal + (subtotal * 0.08);

      // Send to Backend
      try {
        const response = await fetch(ORDERS_API_URL, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ items: cart, totalAmount, paymentMethod })
        });
        if (!response.ok) console.warn('Backend returned an error. Proceeding with simulated checkout.');
      } catch (err) {
        console.warn('Backend unavailable, simulating successful checkout.');
      }

      // Success
      alert(`Payment of ${formatCurrency(totalAmount)} using ${paymentMethod} was Successful! Thank you for your order.`);
      cart = []; // Empty cart
      updateCartUI();
      cartOverlay.classList.remove('active');

    } catch (err) {
      alert('Error during checkout: ' + err.message);
    } finally {
      checkoutBtn.textContent = originalText;
      checkoutBtn.disabled = false;
    }
  });

  // --- Payment Method UI Logic ---
  const paymentInputs = document.querySelectorAll('input[name="payment"]');
  const cardDetails = document.getElementById('card-details-wrapper');
  const upiDetails = document.getElementById('upi-details-wrapper');

  paymentInputs.forEach(input => {
    input.addEventListener('change', () => {
      if (input.value === 'Credit Card' || input.value === 'Debit Card') {
        if(cardDetails) cardDetails.style.display = 'block';
        if(upiDetails) upiDetails.style.display = 'none';
      } else if (input.value === 'UPI') {
        if(cardDetails) cardDetails.style.display = 'none';
        if(upiDetails) upiDetails.style.display = 'block';
      }
    });
  });

  // --- Modal Visibility Logic ---
  cartBtn.addEventListener('click', (e) => {
    e.preventDefault();
    cartOverlay.classList.add('active');
  });

  closeCartBtn.addEventListener('click', () => {
    cartOverlay.classList.remove('active');
  });

  cartOverlay.addEventListener('click', (e) => {
    if (e.target === cartOverlay) {
      cartOverlay.classList.remove('active');
    }
  });

  // --- Init ---
  fetchMenu();
  updateCartUI();
  
  // Smooth App Navigation Header Effect
  const navbar = document.querySelector('.navbar');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.style.background = 'rgba(10, 10, 10, 0.85)';
      navbar.style.padding = '0.8rem 2.5rem';
      navbar.style.border = '1px solid rgba(212, 175, 55, 0.4)';
      navbar.style.boxShadow = '0 15px 35px rgba(0, 0, 0, 0.5)';
      navbar.style.top = '1rem';
    } else {
      navbar.style.background = 'rgba(18, 18, 18, 0.6)';
      navbar.style.padding = '1.2rem 2.5rem';
      navbar.style.border = '1px solid rgba(212, 175, 55, 0.15)';
      navbar.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.3)';
      navbar.style.top = '1.5rem';
    }
  });
});
