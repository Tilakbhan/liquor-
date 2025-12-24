// Product data (from your provided code)
const brands = [
  { name: "Ruslan Vodka", origin: "Nepali", price: "NPR 1800", img: "https://img.drz.lazcdn.com/static/np/p/ad74bbbd8f267125644a6c4b559a5342.jpg_720x720q80.jpg", category: "vodka" },
  { name: "Khukuri Rum", origin: "Nepali", price: "NPR 1400", img: "https://img.drz.lazcdn.com/static/np/p/27d1aed71e451e7782e2f7e5cb4ba7a3.jpg_960x960q80.jpg_.webp", category: "rum" },
  { name: "Signature Whisky", origin: "Indian", price: "NPR 2500", img: "https://static-01.daraz.com.np/p/1be5bba19d47d296a916c0c715c5ff97.jpg", category: "whisky" },
  { name: "Johnnie Walker Red Label", origin: "International", price: "NPR 6000", img: "https://static-01.daraz.com.np/p/4ddddffa4d6709cd3031f7108dec3b18.jpg", category: "whisky" },
  { name: "Gorkha Beer", origin: "Nepali", price: "NPR 300", img: "https://static-01.daraz.com.np/p/4ec575ec762cc120087b31aa5b50cbeb.png", category: "beer" },
  { name: "Old Durbar", origin: "Nepali", price: "NPR 2200", img: "https://static-01.daraz.com.np/p/3971bc820842827b42ebdbb2d2883153.jpg", category: "whisky" },
  { name: "Bacardi White Rum", origin: "International", price: "NPR 2000", img: "https://static-01.daraz.com.np/p/346886115b4120d2b6936d012767fbbf.jpg", category: "rum" },
  { name: "Golden Oak", origin: "Nepali", price: "NPR 1200", img: "https://img.drz.lazcdn.com/static/np/p/3af2965844b5d0c04837bb6475453cc4.jpg_720x720q80.jpg_.webp", category: "whisky" },
  { name: "Red Label Wine", origin: "Nepali", price: "NPR 1500", img: "https://static-01.daraz.com.np/p/7d3316a23ab0ed3990cabca5319051c2.jpg", category: "wine" },
  { name: "San Miguel Beer", origin: "International", price: "NPR 400", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR7RuwFOVvXAFQoSZiGElK0BqhlBK-VXItv9Q&s", category: "beer" },
  { name: "Teacher's Whisky", origin: "International", price: "NPR 4500", img: "https://static-01.daraz.com.np/p/d54a77cb6efbe3d9cc8499d63221813e.jpg", category: "whisky" },
  { name: "Royal Stag", origin: "Indian", price: "NPR 1700", img: "https://static-01.daraz.com.np/p/945efca83bdc9b7c6682a9fc566ee1ad.jpg", category: "whisky" },
  { name: "Jack Daniel's", origin: "International", price: "NPR 9000", img: "https://static-01.daraz.com.np/p/a29055130a7670008bf0c6e2a39d6d25.jpg", category: "whisky" },
  { name: "Black Oak", origin: "Nepali", price: "NPR 1300", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR1hnhZEcBqNHLYit0uVCsAjPVEBO9Xhz2jPA&s", category: "whisky" },
];

// Expensive/rare collection
const expensiveLiquors = [
  { name: "Remy Martin Louis XIII", origin: "France", price: "NPR 450,000", img: "https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcTPeCFkaQAs1nFybWW5UFveUeD5sCKlExC-FXPkz8xEGZrxk6gBhJAugskPlOtuxlp1HJaqf3c8WE62JZvKuZ9LqLRfcOWfpefPpNXqamI", category: "cognac" },
  { name: "Dalmore 25 Year Old", origin: "Scotland", price: "NPR 175,000", img: "https://www.wine-searcher.com/images/labels/95/57/11749557.jpg?width=175&height=234&fit=bounds&canvas=360%2C480&format=auto&auto=compress&dpr=2&quality=60", category: "whisky" },
  { name: "Macallan Sherry Oak 25 Years", origin: "Scotland", price: "NPR 410,000", img: "https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcQ6_5wJ13HsnBjQFlfs_eWio2W1QuYhqk5_Bq4klb_84X39J0LyHmKcjHtaWqXVTcVSp9U7GV3lq3FPZQvt7ukc5iPc3eOYfMlf285DHg00UsUe8895lhcXrQ", category: "whisky" },
  { name: "Chivas Regal Royal Salute 38 Year", origin: "Scotland", price: "NPR 340,000", img: "https://www.wine-searcher.com/images/labels/50/02/10485002.jpg?width=175&height=234&fit=bounds&canvas=360%2C480&format=auto&auto=compress&dpr=2&quality=60", category: "whisky" },
  { name: "Old Durbar Black Chimney XO", origin: "Nepali", price: "NPR 25,000", img: "https://m.media-amazon.com/images/I/417SRjAxdpL._AC_.jpg", category: "whisky" },
  { name: "Johnnie Walker Blue Label", origin: "Scotland", price: "NPR 32,000", img: "https://www.whiskymarket.jp/image/2/0/800/2/images/shops/www.masterofmalt.com/johnnie-walker-blue-label-whisky.jpg", category: "whisky" },
  { name: "Hennessy XO Cognac", origin: "France", price: "NPR 40,000", img: "https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcQTIOh4Jj16-Hk8wszcoS0FY2PxgVyBwOQm92Oao9aCxj5H6BRp_4DyCRXwOA4KmshViWN3kZ_KglkOOUm0NyRchomc7RY79Rre8CERi3cs-wGqUqVMqUGmdw", category: "cognac" },
];

// Global variables for cart and user session
let cart = JSON.parse(localStorage.getItem('bizenCart')) || [];
let currentUser = localStorage.getItem('bizenCurrentUser') || null;

// Age verification
function checkAgeVerification() {
  const ageVerified = localStorage.getItem('ageVerified');
  if (!ageVerified) {
    document.getElementById('ageGate').style.display = 'flex';
  }
}

function verifyAge(is21) {
  if (is21) {
    localStorage.setItem('ageVerified', 'true');
    document.getElementById('ageGate').style.display = 'none';
  } else {
    alert('You must be 21+ to access this site.');
    window.location.href = 'https://www.google.com'; // Redirect or block access
  }
}

// Render brand lists
function renderBrands(filter = 'all') {
  const brandList = document.getElementById('brandList');
  const filteredBrands = filter === 'all' ? brands : brands.filter(b => b.category === filter);
  brandList.innerHTML = filteredBrands.map(b => `
    <li class="product-item" data-category="${b.category}">
      <img src="${b.img}" alt="${b.name}" loading="lazy" onerror="this.src='img/placeholder.png'">
      <h3>${b.name}</h3>
      <p>Origin: ${b.origin}</p>
      <p>${b.price}</p>
      <button onclick="viewProduct('${b.name}')">View Details</button>
      <button onclick="addToCart('${b.name}')">Add to Cart</button>
    </li>
  `).join('');
}

function renderExpensive() {
  const expensiveList = document.getElementById('expensiveList');
  expensiveList.innerHTML = expensiveLiquors.map(b => `
    <li class="product-item">
      <img src="${b.img}" alt="${b.name}" loading="lazy" onerror="this.src='img/placeholder.png'">
      <h3>${b.name}</h3>
      <p>Origin: ${b.origin}</p>
      <p>${b.price}</p>
      <button onclick="viewProduct('${b.name}')">View Details</button>
      <button onclick="addToCart('${b.name}')">Add to Cart</button>
    </li>
  `).join('');
}

// Category filtering
function filterCategory(category) {
  renderBrands(category);
  document.querySelectorAll('.filters button').forEach(btn => btn.classList.remove('active'));
  event.target.classList.add('active');
}

// Search functionality
function searchProducts() {
  const query = document.getElementById('searchInput').value.toLowerCase();
  const allProducts = [...brands, ...expensiveLiquors];
  const filtered = allProducts.filter(p => p.name.toLowerCase().includes(query));
  const brandList = document.getElementById('brandList');
  brandList.innerHTML = filtered.map(b => `
    <li class="product-item">
      <img src="${b.img}" alt="${b.name}" loading="lazy" onerror="this.src='img/placeholder.png'">
      <h3>${b.name}</h3>
      <p>Origin: ${b.origin}</p>
      <p>${b.price}</p>
      <button onclick="viewProduct('${b.name}')">View Details</button>
      <button onclick="addToCart('${b.name}')">Add to Cart</button>
    </li>
  `).join('');
}

// Cart functions
function addToCart(productName) {
  const allProducts = [...brands, ...expensiveLiquors];
  const product = allProducts.find(p => p.name === productName);
  if (product) {
    cart.push(product);
    localStorage.setItem('bizenCart', JSON.stringify(cart));
    updateCartCount();
    alert(`${productName} added to cart!`);
  }
}

function updateCartCount() {
  document.getElementById('cartCount').innerText = cart.length;
}

function showCart() {
  const cartItems = document.getElementById('cartItems');
  const cartTotal = document.getElementById('cartTotal');
  cartItems.innerHTML = cart.map((item, index) => `
    <li>${item.name} - ${item.price} <button onclick="removeFromCart(${index})">Remove</button></li>
  `).join('');
  const total = cart.reduce((sum, item) => sum + parseInt(item.price.replace('NPR ', '').replace(',', '')), 0);
  cartTotal.innerText = total;
  document.getElementById('cartModal').style.display = 'flex';
}

function removeFromCart(index) {
  cart.splice(index, 1);
  localStorage.setItem('bizenCart', JSON.stringify(cart));
  updateCartCount();
  showCart();
}

function showCheckout() {
  document.getElementById('cartModal').style.display = 'none';
  document.getElementById('checkoutModal').style.display = 'flex';
}

// Checkout form
document.getElementById('checkoutForm').onsubmit = function(e) {
  e.preventDefault();
  alert('Order placed successfully! (Demo - integrate payment gateway)');
  cart = [];
  localStorage.setItem('bizenCart', JSON.stringify(cart));
  updateCartCount();
  closeModal('checkoutModal');
};

// Product details modal
function viewProduct(productName) {
  const allProducts = [...brands, ...expensiveLiquors];
  const product = allProducts.find(p => p.name === productName);
  if (product) {
    document.getElementById('productTitle').innerText = product.name;
    document.getElementById('productImage').src = product.img;
    document.getElementById('productDescription').innerText = `A premium ${product.category} from ${product.origin}. Enjoy responsibly.`;
    document.getElementById('productPrice').innerText = product.price;
    document.getElementById('productModal').style.display = 'flex';
  }
}

// Close modals
function closeModal(modalId) {
  document.getElementById(modalId).style.display = 'none';
}

// Modal logic for forms
function showForm(form) {
  document.getElementById(form + 'Form').style.display = 'flex';
  if (form === 'login') document.getElementById('loginError').innerText = '';
  if (form === 'signup') document.getElementById('signupError').innerText = '';
}

function hideForm(form) {
  document.getElementById(form + 'Form').style.display = 'none';
}

// Signup logic
document.getElementById('signupFormEl').onsubmit = function(e) {
  e.preventDefault();
  const email = document.getElementById('semail').value.trim().toLowerCase();
  const password = document.getElementById('spassword').value;
  let error = '';
  if (!validateEmail(email)) error = 'Please enter a valid email address.';
  else if (password.length < 5) error = 'Password must be at least 5 characters.';
  const users = JSON.parse(localStorage.getItem('bizenUsers') || '{}');
  if (users[email]) error = 'User already exists!';
  if (error) {
    document.getElementById('signupError').innerText = error;
    return false;
  }
  users[email] = password;
  localStorage.setItem('bizenUsers', JSON.stringify(users));
  alert('Signup successful! You can now login.');
  hideForm('signup');
  return false;
};

// Login logic
document.getElementById('loginFormEl').onsubmit = function(e) {
  e.preventDefault();
  const email = document.getElementById('lemail').value.trim().toLowerCase();
  const password = document.getElementById('lpassword').value;
  const users = JSON.parse(localStorage.getItem('bizenUsers') || '{}');
  if (users[email] && users[email] === password) {
    currentUser = email;
    localStorage.setItem('bizenCurrentUser', currentUser);
    alert('Login successful! Welcome ' + email);
    hideForm('login');
  } else {
    document.getElementById('loginError').innerText = 'Wrong email or password!';
  }
  return false;
};

// Dashboard
function showDashboard() {
  if (!currentUser) {
    alert('Please login first.');
    return;
  }
  // Simulate order history and wishlist (in real app, fetch from backend)
  document.getElementById('orderHistory').innerHTML = '<li>Order #123 - Delivered</li>';
  document.getElementById('wishlist').innerHTML = '<li>Johnnie Walker Red Label</li>';
  document.getElementById('dashboardModal').style.display = 'flex';
}

function logout() {
  currentUser = null;
  localStorage.removeItem('bizenCurrentUser');
  closeModal('dashboardModal');
  alert('Logged out.');
}

// Contact form
document.getElementById('contactForm').onsubmit = function(e) {
  e.preventDefault();
  alert('Message sent! (Demo - integrate email service)');
  this.reset();
};

// Newsletter
document.getElementById('newsletterForm').onsubmit = function(e) {
  e.preventDefault();
  alert('Subscribed! (Demo)');
  this.reset();
};

// Email validation
function validateEmail(email) {
  return email.match(/^[^@\s]+@[^@\s]+\.[a-zA-Z]{2,}$/);
}

// Close modals on background click
document.querySelectorAll('.modal, .form-popup').forEach(modal => {
  modal.addEventListener('click', e => {
    if (e.target === modal) modal.style.display = 'none';
  });
});

// Initialize on load
window.onload = function() {
  checkAgeVerification();
  renderBrands();
  renderExpensive();
  updateCartCount();
};