/* ========================================
   BYWAY - Main JavaScript File
   University Assignment - JavaScript Course

   This file demonstrates:
   - Variables and Constants
   - Data Types
   - Operators
   - Functions with Parameters
   - Conditional Statements
   - Loops (for, while, do-while)
   - Events and Event Listeners
   - SetTimeout and SetInterval
   - JSON and LocalStorage
   - Regular Expressions
   ======================================== */

// ========================================
// DATA FETCHING FUNCTIONS
// ========================================

// Function to fetch data from JSON file
async function fetchData() {
    try {
        // Fetch from root (Vite serves public/ folder at root level)
        // This works for both local dev (npm run dev) and deployed (Vercel)
        const response = await fetch('/data.json');

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();
        coursesData = data.courses;
        mentorsData = data.mentors;

        // Initialize filtered courses after fetching
        filteredCourses = [...coursesData];

        // Render initial content after data is loaded
        if (document.getElementById('courses-grid')) {
            renderPaginatedCourses();
            renderMentors('mentors-grid');
            renderCourses(coursesData.slice(0, 4), 'featured-grid');
        }

        // Initialize course details page
        if (document.getElementById('course-details-title')) {
            renderCourseDetails();
        }
    } catch (error) {
        console.error('Error fetching data:', error);
        // Fallback or error message on UI
        const grid = document.getElementById('courses-grid');
        if (grid) {
            grid.innerHTML = '<p style="grid-column: 1/-1; text-align: center; color: red;">Error loading courses. Please ensure you are running this on a local server (npm run dev) or hosted environment.</p>';
        }
    }
}

// ========================================
// CONSTANTS AND VARIABLES
// ========================================

// Course data stored as array of objects
// Course data and Mentors data will be fetched from JSON
let coursesData = [];
let mentorsData = [];

// Variables for state management
let cart = [];
let currentUser = null;
let filteredCourses = [...coursesData];
let currentPage = 1;
const coursesPerPage = 6;

// ========================================
// LOCALSTORAGE FUNCTIONS
// ========================================

// Function to save cart to localStorage
function saveCartToStorage() {
  // Convert cart array to JSON string
  const cartJSON = JSON.stringify(cart);
  localStorage.setItem("byway_cart", cartJSON);
}

// Function to load cart from localStorage
function loadCartFromStorage() {
  const cartJSON = localStorage.getItem("byway_cart");
  // Check if cart exists in storage
  if (cartJSON !== null) {
    cart = JSON.parse(cartJSON);
  } else {
    cart = [];
  }
}

// Function to save user to localStorage
function saveUserToStorage(user) {
  localStorage.setItem("byway_user", JSON.stringify(user));
}

// Function to load user from localStorage
function loadUserFromStorage() {
  const userJSON = localStorage.getItem("byway_user");
  if (userJSON !== null) {
    currentUser = JSON.parse(userJSON);
  }
}

// Function to clear user from storage (logout)
function clearUserFromStorage() {
  localStorage.removeItem("byway_user");
  currentUser = null;
}

// ========================================
// UTILITY FUNCTIONS
// ========================================

// Function to generate star rating HTML
function generateStars(rating) {
  let stars = "";
  // Using for loop to create stars
  for (let i = 0; i < 5; i++) {
    if (i < Math.floor(rating)) {
      stars += "★";
    } else {
      stars += "☆";
    }
  }
  return stars;
}

// Function to format price with 2 decimal places
function formatPrice(price) {
  return "$" + price.toFixed(2);
}

// Function to show toast notification
function showToast(message, type = "success") {
  // Create toast element
  const toast = document.createElement("div");
  toast.className = "toast " + type;
  toast.textContent = message;

  // Add to document
  document.body.appendChild(toast);

  // Show toast after small delay (for animation)
  setTimeout(function () {
    toast.classList.add("show");
  }, 100);

  // Remove toast after 3 seconds
  setTimeout(function () {
    toast.classList.remove("show");
    // Remove from DOM after animation
    setTimeout(function () {
      toast.remove();
    }, 300);
  }, 3000);
}

// ========================================
// VALIDATION FUNCTIONS (using RegEx)
// ========================================

// Email validation using Regular Expression
function validateEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

// Password validation (at least 6 characters)
function validatePassword(password) {
  const passwordRegex = /^.{6,}$/;
  return passwordRegex.test(password);
}

// Username validation (letters, numbers, underscore only)
function validateUsername(username) {
  const usernameRegex = /^[a-zA-Z0-9_]{3,20}$/;
  return usernameRegex.test(username);
}

// Name validation (letters and spaces only)
function validateName(name) {
  const nameRegex = /^[a-zA-Z\s]{2,}$/;
  return nameRegex.test(name);
}

// Card number validation (16 digits)
function validateCardNumber(cardNumber) {
  const cardRegex = /^\d{16}$/;
  // Remove spaces before validating
  const cleanNumber = cardNumber.replace(/\s/g, "");
  return cardRegex.test(cleanNumber);
}

// ========================================
// CART FUNCTIONS
// ========================================

// Function to add course to cart
function addToCart(courseId) {
  // Find course by id using find method
  const course = coursesData.find(function (c) {
    return c.id === courseId;
  });

  // Check if course already in cart
  const existsInCart = cart.some(function (item) {
    return item.id === courseId;
  });

  if (existsInCart) {
    showToast("Course already in cart!", "error");
    return;
  }

  if (course) {
    cart.push(course);
    saveCartToStorage();
    updateCartCount();
    showToast("Course added to cart!");
    createConfetti();
  }
}

// Function to remove course from cart
function removeFromCart(courseId) {
  // Filter out the course
  cart = cart.filter(function (item) {
    return item.id !== courseId;
  });
  saveCartToStorage();
  updateCartCount();

  // Re-render cart if on cart page
  if (document.getElementById("cart-items")) {
    renderCartItems();
  }
}

// Function to update cart count in header
function updateCartCount() {
  const cartCountElements = document.querySelectorAll(".cart-count");
  // Using forEach to update all cart count elements
  cartCountElements.forEach(function (element) {
    if (cart.length > 0) {
      element.textContent = cart.length;
      element.style.display = "block";
    } else {
      element.style.display = "none";
    }
  });
}

// Function to calculate cart totals using reduce
function calculateCartTotals() {
  // Calculate subtotal using reduce
  const subtotal = cart.reduce(function (total, item) {
    return total + item.price;
  }, 0);

  // Calculate discount (example: 10 dollars off if more than 2 items)
  let discount = 0;
  if (cart.length >= 2) {
    discount = 10;
  }

  // Calculate tax (example: 7%)
  const tax = (subtotal - discount) * 0.07;

  // Calculate total
  const total = subtotal - discount + tax;

  return {
    subtotal: subtotal,
    discount: discount,
    tax: tax,
    total: total,
  };
}

// ========================================
// RENDER FUNCTIONS
// ========================================

// Function to render course cards
function renderCourses(courses, containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;

  // Clear existing content
  container.innerHTML = "";

  // Using forEach to create course cards
  courses.forEach(function (course) {
    const card = document.createElement("div");
    card.className = "course-card";
    // Navigate to details page on click
    card.onclick = function (e) {
      // Prevent navigation if clicking directly on a button (if any)
      if (e.target.tagName !== "BUTTON") {
        window.location.href = `course-details.html?id=${course.id}`;
      }
    };

    card.innerHTML = `
            <img src="${course.image}" alt="${
      course.title
    }" class="course-image">
            <div class="course-info">
                <h3 class="course-title">${course.title}</h3>
                <p class="course-author">By ${course.author}</p>
                <div class="course-rating">
                    <span class="stars">${generateStars(course.rating)}</span>
                    <span>${course.rating}</span>
                    <span class="count">(${course.ratingCount} Ratings)</span>
                </div>
                <p class="course-meta">${course.hours} Total Hours. ${
      course.lectures
    } Lectures. ${course.level}</p>
                <div style="display: flex; justify-content: space-between; align-items: center;">
                    <p class="course-price">${formatPrice(course.price)}</p>
                    <button class="add-cart-btn" onclick="event.stopPropagation(); addToCart(${
                      course.id
                    })">Add to Cart</button>
                </div>
            </div>
        `;

    container.appendChild(card);
  });
}

// Function to render mentors
function renderMentors(containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;

  container.innerHTML = "";

  // Using for loop to create mentor cards
  for (let i = 0; i < mentorsData.length; i++) {
    const mentor = mentorsData[i];
    const card = document.createElement("div");
    card.className = "mentor-card";

    card.innerHTML = `
            <img src="${mentor.image}" alt="${mentor.name}" class="mentor-avatar">
            <h4 class="mentor-name">${mentor.name}</h4>
            <p class="mentor-role">${mentor.role}</p>
            <div class="mentor-stats">
                <span>★ ${mentor.rating}</span>
                <span>${mentor.students} Students</span>
            </div>
        `;

    container.appendChild(card);
  }
}

// ========================================
// COURSE DETAILS PAGE FUNCTIONS
// ========================================

// Function to get course ID from URL
function getCourseIdFromUrl() {
  const params = new URLSearchParams(window.location.search);
  return parseInt(params.get("id"));
}

// Function to render course details
function renderCourseDetails() {
  const courseId = getCourseIdFromUrl();
  if (!courseId) return; // Should probably redirect or show 404

  const course = coursesData.find((c) => c.id === courseId);

  if (course) {
    // Update Meta Title
    document.title = `${course.title} - Byway`;

    // Use a generic placeholder if author is string
    let instructor = {
      name: course.author,
      role: "Instructor",
      image:
        "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150",
      students: 1200,
    };

    // Try to find real mentor data if name matches
    const foundMentor = mentorsData.find((m) => m.name === course.author);
    if (foundMentor) instructor = foundMentor;

    // Populate HTML Elements
    document.getElementById("breadcrumb-title").textContent = course.title;
    document.getElementById("course-details-title").textContent = course.title;
    document.getElementById("course-stars").innerHTML = generateStars(
      course.rating
    );
    document.getElementById("course-rating-val").textContent = course.rating;
    document.getElementById(
      "course-rating-count"
    ).textContent = `(${course.ratingCount} rating)`;
    document.getElementById(
      "course-meta-info"
    ).textContent = `${course.hours} Total Hours. ${course.lectures} Lectures. ${course.level}`;

    document.getElementById("instructor-avatar-small").src = instructor.image;
    document.getElementById("instructor-name-link").textContent =
      instructor.name;

    document.getElementById("course-preview-img").src = course.image;
    document.getElementById("course-price").textContent = formatPrice(
      course.price
    );
    document.getElementById("course-original-price").textContent = formatPrice(
      course.price * 2
    );

    // Update Instructor Tab Info
    document.getElementById("instructor-name-large").textContent =
      instructor.name;
    document.getElementById("instructor-role").textContent = instructor.role;
    document.getElementById("instructor-avatar-large").src = instructor.image;
    document.getElementById(
      "instructor-students"
    ).textContent = `${instructor.students} Students`;

    // Add specific onclick for adding to cart
    const addBtn = document.getElementById("btn-add-to-cart");
    if (addBtn) {
      addBtn.onclick = function () {
        addToCart(course.id);
      };
    }

    // Add onclick for Buy Now button
    const buyNowBtn = document.getElementById("btn-buy-now");
    if (buyNowBtn) {
      buyNowBtn.onclick = function () {
        addToCart(course.id);
        setTimeout(function() {
          window.location.href = "checkout.html";
        }, 500);
      };
    }
  }
}

// Function to render cart items
function renderCartItems() {
  const container = document.getElementById("cart-items");
  const summaryContainer = document.getElementById("order-summary");

  if (!container) return;

  // Check if cart is empty
  if (cart.length === 0) {
    container.innerHTML = `
            <div class="empty-cart">
                <h2>Your cart is empty</h2>
                <p>Looks like you haven't added any courses yet.</p>
                <a href="index.html" class="btn-primary">Browse Courses</a>
            </div>
        `;
    if (summaryContainer) {
      summaryContainer.innerHTML = "";
    }
    return;
  }

  // Update cart count label
  const countLabel = document.getElementById("cart-count-label");
  if (countLabel) {
    countLabel.textContent =
      cart.length + " Course" + (cart.length > 1 ? "s" : "") + " in cart";
  }

  // Clear and render cart items
  container.innerHTML = "";

  // Using forEach to render each cart item
  cart.forEach(function (item) {
    const cartItem = document.createElement("div");
    cartItem.className = "cart-item";

    cartItem.innerHTML = `
            <img src="${item.image}" alt="${
      item.title
    }" class="cart-item-image">
            <div class="cart-item-info">
                <h3 class="cart-item-title">${item.title}</h3>
                <p class="cart-item-author">By ${item.author}</p>
                <div class="cart-item-rating">
                    <span style="color: #f59e0b">${item.rating}</span>
                    <span class="stars" style="color: #f59e0b">${generateStars(
                      item.rating
                    )}</span>
                    <span>(${item.ratingCount} rating)</span>
                </div>
                <p class="cart-item-meta">${item.hours} Total Hours. ${
      item.lectures
    } Lectures. ${item.level}</p>
                <div class="cart-item-actions">
                    <a>Save for later</a>
                    <a class="remove" onclick="removeFromCart(${
                      item.id
                    })">Remove</a>
                </div>
            </div>
            <p class="cart-item-price">${formatPrice(item.price)}</p>
        `;

    container.appendChild(cartItem);
  });

  // Render order summary
  renderOrderSummary();
}

// Function to render order summary
function renderOrderSummary() {
  const container = document.getElementById("order-summary");
  if (!container) return;

  const totals = calculateCartTotals();

  container.innerHTML = `
        <h2>Order Details</h2>
        <div class="summary-row">
            <span>Price</span>
            <span>${formatPrice(totals.subtotal)}</span>
        </div>
        <div class="summary-row discount-row">
            <span>Discount</span>
            <span>-${formatPrice(totals.discount)}</span>
        </div>
        <div class="summary-row">
            <span>Tax</span>
            <span>${formatPrice(totals.tax)}</span>
        </div>
        <div class="summary-row total">
            <span>Total</span>
            <span>${formatPrice(totals.total)}</span>
        </div>
        <button class="btn-checkout" onclick="goToCheckout()">Proceed to Checkout</button>
    `;
}

// Function to render checkout page order details
function renderCheckoutOrderDetails() {
  const container = document.getElementById("checkout-order-details");
  if (!container) return;

  // Check if cart has items
  if (cart.length === 0) {
    window.location.href = "cart.html";
    return;
  }

  const totals = calculateCartTotals();

  // Show first item in order
  const firstItem = cart[0];

  container.innerHTML = `
        <h2>Order Details</h2>
        <div class="order-item">
            <img src="${firstItem.image}" alt="${
    firstItem.title
  }" class="order-item-image">
            <div class="order-item-info">
                <p class="order-item-category">${
                  firstItem.category.charAt(0).toUpperCase() +
                  firstItem.category.slice(1)
                }</p>
                <h3 class="order-item-title">${firstItem.title}</h3>
                <p class="order-item-meta">${firstItem.lectures} Lectures . ${
    firstItem.hours
  } Total Hours</p>
            </div>
            <p class="order-item-price">${formatPrice(firstItem.price)}</p>
        </div>
        ${
          cart.length > 1
            ? '<p style="font-size: 13px; color: #666; margin-bottom: 20px;">+ ' +
              (cart.length - 1) +
              " more course(s)</p>"
            : ""
        }
        
        <div class="coupon-section">
            <span>🎫</span>
            <input type="text" id="coupon-input" placeholder="Enter coupon code">
            <button onclick="applyCoupon()">Apply</button>
        </div>
        
        <div class="summary-row">
            <span>Price</span>
            <span>${formatPrice(totals.subtotal)}</span>
        </div>
        <div class="summary-row discount-row">
            <span>Discount</span>
            <span>-${formatPrice(totals.discount)}</span>
        </div>
        <div class="summary-row">
            <span>Tax</span>
            <span>${formatPrice(totals.tax)}</span>
        </div>
        <div class="summary-row total">
            <span>Total</span>
            <span>${formatPrice(totals.total)}</span>
        </div>
        <button class="btn-checkout" onclick="processPayment()">Proceed to Checkout</button>
    `;
}

// ========================================
// FILTER FUNCTIONS
// ========================================

// Function to filter courses
function filterCourses() {
  // Get selected rating filter
  const ratingFilters = document.querySelectorAll(
    'input[name="rating"]:checked'
  );
  const chapterFilters = document.querySelectorAll(
    'input[name="chapters"]:checked'
  );

  // Start with all courses
  filteredCourses = [...coursesData];

  // Filter by rating if selected
  if (ratingFilters.length > 0) {
    const selectedRatings = [];
    ratingFilters.forEach(function (filter) {
      selectedRatings.push(parseInt(filter.value));
    });

    // Get the minimum rating selected (if user selects 4, show 4+ stars)
    const minRating = Math.min(...selectedRatings);

    filteredCourses = filteredCourses.filter(function (course) {
      return course.rating >= minRating;
    });
  }

  // Filter by chapters if selected
  if (chapterFilters.length > 0) {
    filteredCourses = filteredCourses.filter(function (course) {
      let matches = false;
      chapterFilters.forEach(function (filter) {
        const range = filter.value.split("-");
        const min = parseInt(range[0]);
        const max = parseInt(range[1]);
        if (course.chapters >= min && course.chapters <= max) {
          matches = true;
        }
      });
      return matches;
    });
  }

  // Reset to page 1 and render
  currentPage = 1;
  renderPaginatedCourses();

  // Show feedback
  const resultCount = document.createElement('div');
  resultCount.textContent = `Found ${filteredCourses.length} courses`;
  resultCount.style.textAlign = 'center';
  resultCount.style.marginBottom = '10px';
  resultCount.style.fontWeight = '600';
  resultCount.style.color = '#3b82f6';
}

// Function to sort courses
function sortCourses(sortBy) {
  // Using different sorting based on selection
  if (sortBy === "price-low") {
    filteredCourses.sort(function (a, b) {
      return a.price - b.price;
    });
  } else if (sortBy === "price-high") {
    filteredCourses.sort(function (a, b) {
      return b.price - a.price;
    });
  } else if (sortBy === "rating") {
    filteredCourses.sort(function (a, b) {
      return b.rating - a.rating;
    });
  } else {
    // Default: relevance (by id)
    filteredCourses.sort(function (a, b) {
      return a.id - b.id;
    });
  }

  renderPaginatedCourses();
}

// ========================================
// PAGINATION FUNCTIONS
// ========================================

// Function to render paginated courses
function renderPaginatedCourses() {
  // Calculate start and end index
  const startIndex = (currentPage - 1) * coursesPerPage;
  const endIndex = startIndex + coursesPerPage;

  // Get courses for current page using slice
  const coursesToShow = filteredCourses.slice(startIndex, endIndex);

  // Render courses
  renderCourses(coursesToShow, "courses-grid");

  // Render pagination
  renderPagination();
}

// Function to render pagination buttons
function renderPagination() {
  const container = document.getElementById("pagination");
  if (!container) return;

  // Calculate total pages
  const totalPages = Math.ceil(filteredCourses.length / coursesPerPage);

  container.innerHTML = "";

  // Previous button
  const prevBtn = document.createElement("button");
  prevBtn.textContent = "<";
  prevBtn.onclick = function () {
    if (currentPage > 1) {
      currentPage--;
      renderPaginatedCourses();
    }
  };
  container.appendChild(prevBtn);

  // Page buttons using while loop
  let page = 1;
  while (page <= totalPages) {
    const pageBtn = document.createElement("button");
    pageBtn.textContent = page;
    if (page === currentPage) {
      pageBtn.className = "active";
    }
    // Using closure to capture page value
    (function (p) {
      pageBtn.onclick = function () {
        currentPage = p;
        renderPaginatedCourses();
      };
    })(page);
    container.appendChild(pageBtn);
    page++;
  }

  // Next button
  const nextBtn = document.createElement("button");
  nextBtn.textContent = ">";
  nextBtn.onclick = function () {
    if (currentPage < totalPages) {
      currentPage++;
      renderPaginatedCourses();
    }
  };
  container.appendChild(nextBtn);
}

// ========================================
// NAVIGATION FUNCTIONS
// ========================================

// ========================================
// NAVIGATION FUNCTIONS
// ========================================

// Expose functions to window for onclick attributes
window.goToCheckout = function () {
  if (cart.length === 0) {
    showToast("Your cart is empty!", "error");
    return;
  }
  window.location.href = "checkout.html";
};

window.goToCart = function () {
  window.location.href = "cart.html";
};

window.applyCoupon = function () {
  const couponInput = document.getElementById("coupon-input");
  if (couponInput && couponInput.value.trim() !== "") {
    showToast("Coupon applied!", "success");
  } else {
    showToast("Please enter a coupon code", "error");
  }
};

window.handleLogout = function () {
  clearUserFromStorage();
  showToast("Logged out successfully");
  setTimeout(function () {
    window.location.href = "login.html";
  }, 1000);
};

window.addToCart = addToCart;
window.removeFromCart = removeFromCart;
window.processPayment = processPayment;

// ========================================
// AUTHENTICATION FUNCTIONS
// ========================================

// Function to handle login
function handleLogin(event) {
  event.preventDefault();

  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  let isValid = true;

  // Validate email
  if (!validateEmail(email)) {
    showError("email", "Please enter a valid email address");
    isValid = false;
  } else {
    hideError("email");
  }

  // Validate password
  if (!validatePassword(password)) {
    showError("password", "Password must be at least 6 characters");
    isValid = false;
  } else {
    hideError("password");
  }

  if (isValid) {
    // Simulate login (in real app, this would call API)
    const user = {
      email: email,
      name: email.split("@")[0],
      loggedIn: true,
    };

    saveUserToStorage(user);
    showToast("Login successful!");

    // Redirect after delay using setTimeout
    setTimeout(function () {
      window.location.href = "index.html";
    }, 1500);
  }
}

// Function to handle signup
function handleSignup(event) {
  event.preventDefault();

  const firstName = document.getElementById("firstName").value;
  const lastName = document.getElementById("lastName").value;
  const username = document.getElementById("username").value;
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;
  const confirmPassword = document.getElementById("confirmPassword").value;

  let isValid = true;

  // Validate first name
  if (!validateName(firstName)) {
    showError("firstName", "Please enter a valid first name");
    isValid = false;
  } else {
    hideError("firstName");
  }

  // Validate last name
  if (!validateName(lastName)) {
    showError("lastName", "Please enter a valid last name");
    isValid = false;
  } else {
    hideError("lastName");
  }

  // Validate username
  if (!validateUsername(username)) {
    showError(
      "username",
      "Username must be 3-20 characters (letters, numbers, underscore)"
    );
    isValid = false;
  } else {
    hideError("username");
  }

  // Validate email
  if (!validateEmail(email)) {
    showError("email", "Please enter a valid email address");
    isValid = false;
  } else {
    hideError("email");
  }

  // Validate password
  if (!validatePassword(password)) {
    showError("password", "Password must be at least 6 characters");
    isValid = false;
  } else {
    hideError("password");
  }

  // Validate confirm password
  if (password !== confirmPassword) {
    showError("confirmPassword", "Passwords do not match");
    isValid = false;
  } else {
    hideError("confirmPassword");
  }

  if (isValid) {
    // Simulate signup
    const user = {
      firstName: firstName,
      lastName: lastName,
      username: username,
      email: email,
      loggedIn: true,
    };

    saveUserToStorage(user);
    showToast("Account created successfully!");

    // Redirect after delay
    setTimeout(function () {
      window.location.href = "index.html";
    }, 1500);
  }
}

// Function to show error message
function showError(fieldId, message) {
  const input = document.getElementById(fieldId);
  const errorElement = document.getElementById(fieldId + "-error");

  if (input) {
    input.classList.add("error");
  }

  if (errorElement) {
    errorElement.textContent = message;
    errorElement.style.display = "block";
  }
}

// Function to hide error message
function hideError(fieldId) {
  const input = document.getElementById(fieldId);
  const errorElement = document.getElementById(fieldId + "-error");

  if (input) {
    input.classList.remove("error");
  }

  if (errorElement) {
    errorElement.style.display = "none";
  }
}

// Function to handle logout
// Logout is now handled by window.handleLogout above

// ========================================
// PAYMENT FUNCTIONS
// ========================================

function processPayment() {
  const country = document.getElementById("country").value;
  const state = document.getElementById("state").value;
  const paymentMethod = document.querySelector('input[name="payment"]:checked');

  let isValid = true;

  if (!country.trim()) {
    showToast("Please enter your country", "error");
    isValid = false;
  }

  if (!state.trim()) {
    showToast("Please enter your state", "error");
    isValid = false;
  }

  if (!paymentMethod) {
    showToast("Please select a payment method", "error");
    isValid = false;
  }

  // If credit card is selected, validate card fields
  if (paymentMethod && paymentMethod.value === "card") {
    const cardName = document.getElementById("cardName").value;
    const cardNumber = document.getElementById("cardNumber").value;
    const expiry = document.getElementById("expiry").value;
    const cvv = document.getElementById("cvv").value;

    if (!cardName.trim()) {
      showToast("Please enter cardholder name", "error");
      isValid = false;
    }

    if (!validateCardNumber(cardNumber)) {
      showToast("Please enter a valid 16-digit card number", "error");
      isValid = false;
    }

    if (!expiry.trim()) {
      showToast("Please enter expiry date", "error");
      isValid = false;
    }

    if (!cvv.trim() || cvv.length < 3) {
      showToast("Please enter a valid CVV", "error");
      isValid = false;
    }
  }

  if (isValid) {
    // Show loading state
    const btn = document.querySelector(".btn-checkout");
    btn.textContent = "Processing...";
    btn.disabled = true;

    // Simulate payment processing with setTimeout
    setTimeout(function () {
      // Clear cart after successful payment
      cart = [];
      saveCartToStorage();

      // Show confetti
      createConfetti();

      // Redirect to order complete page
      setTimeout(function() {
        window.location.href = "order-complete.html";
      }, 1000);
    }, 2000);
  }
}

// Function to toggle payment fields
function togglePaymentFields() {
  const cardFields = document.getElementById("card-fields");
  const selectedMethod = document.querySelector(
    'input[name="payment"]:checked'
  );

  if (selectedMethod && selectedMethod.value === "card") {
    cardFields.classList.add("active");
  } else {
    cardFields.classList.remove("active");
  }
}

// ========================================
// HEADER UPDATE FUNCTION
// ========================================

function updateHeader() {
  loadUserFromStorage();

  const authButtons = document.getElementById("auth-buttons");
  const userSection = document.getElementById("user-section");

  if (currentUser && currentUser.loggedIn) {
    // User is logged in - show user avatar
    if (authButtons) authButtons.style.display = "none";
    if (userSection) {
      userSection.style.display = "flex";
      const avatar = userSection.querySelector(".user-avatar");
      if (avatar) {
        // Get first letter of name or email
        const initial = (currentUser.firstName ||
          currentUser.name ||
          currentUser.email)[0].toUpperCase();
        avatar.textContent = initial;
      }
    }
  } else {
    // User is not logged in - show login/signup buttons
    if (authButtons) authButtons.style.display = "flex";
    if (userSection) userSection.style.display = "none";
  }
}

// ========================================
// NEW FEATURES
// ========================================

// Wishlist management
let wishlist = [];

function loadWishlistFromStorage() {
  const wishlistJSON = localStorage.getItem("byway_wishlist");
  if (wishlistJSON !== null) {
    wishlist = JSON.parse(wishlistJSON);
  }
}

function saveWishlistToStorage() {
  localStorage.setItem("byway_wishlist", JSON.stringify(wishlist));
}

function toggleWishlist(courseId) {
  const index = wishlist.indexOf(courseId);
  if (index > -1) {
    wishlist.splice(index, 1);
    showToast("Removed from wishlist", "error");
  } else {
    wishlist.push(courseId);
    showToast("Added to wishlist!");
  }
  saveWishlistToStorage();
  updateWishlistCount();
}

function updateWishlistCount() {
  const wishlistCountElements = document.querySelectorAll(".wishlist-count");
  wishlistCountElements.forEach(function (element) {
    if (wishlist.length > 0) {
      element.textContent = wishlist.length;
      element.style.display = "flex";
    } else {
      element.style.display = "none";
    }
  });
}

// Dark Mode Toggle
function toggleDarkMode() {
  document.body.classList.toggle("dark-mode");
  const isDarkMode = document.body.classList.contains("dark-mode");
  localStorage.setItem("darkMode", isDarkMode);
}

function loadDarkModePreference() {
  const isDarkMode = localStorage.getItem("darkMode") === "true";
  if (isDarkMode) {
    document.body.classList.add("dark-mode");
  }
}

// Back to Top Button
function initBackToTop() {
  const backToTopBtn = document.querySelector(".back-to-top");
  if (!backToTopBtn) return;

  window.addEventListener("scroll", function () {
    if (window.pageYOffset > 300) {
      backToTopBtn.classList.add("show");
    } else {
      backToTopBtn.classList.remove("show");
    }
  });

  backToTopBtn.addEventListener("click", function () {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  });
}

// Countdown Timer using setInterval
function initCountdownTimer() {
  const countdownElement = document.getElementById("countdown-timer");
  if (!countdownElement) return;

  // Set end date (24 hours from now)
  const endDate = new Date();
  endDate.setHours(endDate.getHours() + 24);

  const countdownInterval = setInterval(function () {
    const now = new Date().getTime();
    const distance = endDate - now;

    if (distance < 0) {
      clearInterval(countdownInterval);
      countdownElement.innerHTML = "Offer Ended!";
      return;
    }

    const hours = Math.floor(
      (distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
    );
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    countdownElement.innerHTML = `
            <div class="countdown-item">
                <span class="countdown-value">${hours.toString().padStart(2, "0")}</span>
                <span class="countdown-label">Hours</span>
            </div>
            <div class="countdown-item">
                <span class="countdown-value">${minutes.toString().padStart(2, "0")}</span>
                <span class="countdown-label">Minutes</span>
            </div>
            <div class="countdown-item">
                <span class="countdown-value">${seconds.toString().padStart(2, "0")}</span>
                <span class="countdown-label">Seconds</span>
            </div>
        `;
  }, 1000);
}

// Password Strength Indicator
function checkPasswordStrength(password) {
  let strength = 0;
  if (password.length >= 8) strength++;
  if (password.match(/[a-z]/) && password.match(/[A-Z]/)) strength++;
  if (password.match(/[0-9]/)) strength++;
  if (password.match(/[^a-zA-Z0-9]/)) strength++;

  return strength;
}

function updatePasswordStrength(password) {
  const strengthBar = document.querySelector(".password-strength-bar");
  const strengthText = document.querySelector(".password-strength-text");

  if (!strengthBar || !password) return;

  const strength = checkPasswordStrength(password);

  strengthBar.className = "password-strength-bar";

  if (strength <= 1) {
    strengthBar.classList.add("weak");
    if (strengthText) strengthText.textContent = "Weak password";
  } else if (strength <= 2) {
    strengthBar.classList.add("medium");
    if (strengthText) strengthText.textContent = "Medium password";
  } else {
    strengthBar.classList.add("strong");
    if (strengthText) strengthText.textContent = "Strong password";
  }
}

// Live Search with Dropdown
function initLiveSearch() {
  const searchInput = document.getElementById("search-input");
  if (!searchInput) return;

  // Create dropdown element
  const dropdown = document.createElement("div");
  dropdown.className = "search-dropdown";
  searchInput.parentElement.appendChild(dropdown);

  let searchTimeout;

  searchInput.addEventListener("input", function () {
    const query = this.value.trim();

    clearTimeout(searchTimeout);

    if (!query) {
      dropdown.classList.remove("show");
      return;
    }

    searchTimeout = setTimeout(function () {
      const results = coursesData.filter(function (course) {
        return (
          course.title.toLowerCase().includes(query.toLowerCase()) ||
          course.author.toLowerCase().includes(query.toLowerCase()) ||
          course.category.toLowerCase().includes(query.toLowerCase())
        );
      });

      if (results.length === 0) {
        dropdown.innerHTML =
          '<div class="search-no-results">No courses found</div>';
        dropdown.classList.add("show");
        return;
      }

      dropdown.innerHTML = "";
      results.slice(0, 5).forEach(function (course) {
        const item = document.createElement("div");
        item.className = "search-dropdown-item";
        item.innerHTML = `
                    <img src="${course.image}" class="search-dropdown-img" alt="${course.title}">
                    <div class="search-dropdown-info">
                        <div class="search-dropdown-title">${course.title}</div>
                        <div class="search-dropdown-meta">By ${course.author} · ${formatPrice(course.price)}</div>
                    </div>
                `;
        item.onclick = function () {
          window.location.href = `course-details.html?id=${course.id}`;
        };
        dropdown.appendChild(item);
      });

      dropdown.classList.add("show");
    }, 300);
  });

  // Close dropdown when clicking outside
  document.addEventListener("click", function (e) {
    if (!searchInput.parentElement.contains(e.target)) {
      dropdown.classList.remove("show");
    }
  });
}

// Confetti Animation
function createConfetti() {
  const confettiContainer = document.createElement("div");
  confettiContainer.className = "confetti-container";
  document.body.appendChild(confettiContainer);

  const colors = ["#ff0000", "#00ff00", "#0000ff", "#ffff00", "#ff00ff", "#00ffff"];
  const confettiCount = 50;

  for (let i = 0; i < confettiCount; i++) {
    const confetti = document.createElement("div");
    confetti.style.position = "absolute";
    confetti.style.width = "10px";
    confetti.style.height = "10px";
    confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
    confetti.style.left = Math.random() * 100 + "%";
    confetti.style.top = "-10px";
    confetti.style.opacity = "1";
    confetti.style.transform = `rotate(${Math.random() * 360}deg)`;

    confettiContainer.appendChild(confetti);

    // Animate confetti
    const duration = 3000 + Math.random() * 2000;
    const targetY = window.innerHeight + 10;
    const targetX = parseFloat(confetti.style.left) + (Math.random() - 0.5) * 100;

    confetti.animate(
      [
        { top: "-10px", opacity: 1 },
        { top: targetY + "px", left: targetX + "%", opacity: 0 },
      ],
      {
        duration: duration,
        easing: "cubic-bezier(0.25, 0.46, 0.45, 0.94)",
      }
    );
  }

  // Remove container after animation
  setTimeout(function () {
    confettiContainer.remove();
  }, 5000);
}

// Expose functions to window
window.toggleDarkMode = toggleDarkMode;
window.toggleWishlist = toggleWishlist;
window.updatePasswordStrength = updatePasswordStrength;

// ========================================
// INITIALIZATION
// ========================================

// Initialize when page loads
document.addEventListener("DOMContentLoaded", function () {
  // Load cart from storage
  loadCartFromStorage();
  updateCartCount();
  updateHeader();

  // Initialize new features
  loadDarkModePreference();
  loadWishlistFromStorage();
  updateWishlistCount();
  initBackToTop();
  initLiveSearch();

  // Initialize courses page (Home)
  if (document.getElementById("courses-grid")) {
    fetchData();

    // Add event listeners to filter checkboxes
    const filterCheckboxes = document.querySelectorAll(".filter-option input");
    filterCheckboxes.forEach(function (checkbox) {
      checkbox.addEventListener("change", filterCourses);
    });

    // Add event listener to sort dropdown
    const sortSelect = document.getElementById("sort-select");
    if (sortSelect) {
      sortSelect.addEventListener("change", function () {
        sortCourses(this.value);
      });
    }
  }

  // Initialize Course Details Page
  if (document.getElementById("course-details-title")) {
    fetchData();
  }

  // Initialize cart page
  if (document.getElementById("cart-items")) {
    renderCartItems();
  }

  // Initialize checkout page
  if (document.getElementById("checkout-order-details")) {
    renderCheckoutOrderDetails();

    // Add event listeners to payment method radios
    const paymentRadios = document.querySelectorAll('input[name="payment"]');
    paymentRadios.forEach(function (radio) {
      radio.addEventListener("change", togglePaymentFields);
    });
  }

  // Initialize login form
  const loginForm = document.getElementById("login-form");
  if (loginForm) {
    loginForm.addEventListener("submit", handleLogin);
  }

  // Initialize signup form
  const signupForm = document.getElementById("signup-form");
  if (signupForm) {
    signupForm.addEventListener("submit", handleSignup);
  }
});

// ========================================
// SEARCH FUNCTIONALITY
// ========================================

function searchCourses(query) {
  if (!query.trim()) {
    filteredCourses = [...coursesData];
  } else {
    // Convert to lowercase for case-insensitive search
    const searchTerm = query.toLowerCase();

    // Filter courses using filter method
    filteredCourses = coursesData.filter(function (course) {
      // Check if title or author contains search term
      const titleMatch = course.title.toLowerCase().indexOf(searchTerm) !== -1;
      const authorMatch =
        course.author.toLowerCase().indexOf(searchTerm) !== -1;
      const categoryMatch =
        course.category.toLowerCase().indexOf(searchTerm) !== -1;

      return titleMatch || authorMatch || categoryMatch;
    });
  }

  currentPage = 1;
  renderPaginatedCourses();
}

// ========================================
// JQUERY FUNCTIONALITY (if jQuery is loaded)
// ========================================

// Using jQuery for some interactions (checking if jQuery exists)
if (typeof jQuery !== "undefined") {
  $(document).ready(function () {
    // Smooth scroll for navigation
    $('a[href^="#"]').on("click", function (e) {
      e.preventDefault();
      var target = $(this.getAttribute("href"));
      if (target.length) {
        $("html, body").animate(
          {
            scrollTop: target.offset().top - 80,
          },
          500
        );
      }
    });

    // Search input with debounce using setTimeout
    var searchTimeout;
    $("#search-input").on("keyup", function () {
      var query = $(this).val();
      clearTimeout(searchTimeout);
      searchTimeout = setTimeout(function () {
        searchCourses(query);
      }, 300);
    });

    // Hover effect on course cards
    $(".course-card").hover(
      function () {
        $(this).css("transform", "translateY(-5px)");
      },
      function () {
        $(this).css("transform", "translateY(0)");
      }
    );
  });
}
