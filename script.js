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
   - Objects and Arrays
   - Array Methods (map, filter, reduce, forEach)
   - DOM Manipulation
   - Events and Event Listeners
   - SetTimeout and SetInterval
   - JSON and LocalStorage
   - Regular Expressions
   ======================================== */

// ========================================
// CONSTANTS AND VARIABLES
// ========================================

// Course data stored as array of objects
const coursesData = [
    {
        id: 1,
        title: "Beginner's Guide to Design",
        author: "Ronald Richards",
        rating: 5.0,
        ratingCount: 1200,
        hours: 22,
        lectures: 155,
        level: "Beginner",
        price: 149.9,
        category: "design",
        chapters: 18,
        image: "https://images.unsplash.com/photo-1626785774573-4b799315345d?w=400"
    },
    {
        id: 2,
        title: "Introduction to User Experience Design",
        author: "John Doe",
        rating: 4.6,
        ratingCount: 250,
        hours: 22,
        lectures: 155,
        level: "All levels",
        price: 45.00,
        category: "design",
        chapters: 15,
        image: "https://images.unsplash.com/photo-1559028012-481c04fa702d?w=400"
    },
    {
        id: 3,
        title: "Web Development Bootcamp",
        author: "Sarah Johnson",
        rating: 4.8,
        ratingCount: 890,
        hours: 45,
        lectures: 320,
        level: "Beginner",
        price: 199.9,
        category: "development",
        chapters: 25,
        image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=400"
    },
    {
        id: 4,
        title: "Advanced JavaScript Patterns",
        author: "Mike Chen",
        rating: 4.9,
        ratingCount: 567,
        hours: 18,
        lectures: 95,
        level: "Advanced",
        price: 129.9,
        category: "development",
        chapters: 12,
        image: "https://images.unsplash.com/photo-1579468118864-1b9ea3c0db4a?w=400"
    },
    {
        id: 5,
        title: "Digital Marketing Mastery",
        author: "Emily Brown",
        rating: 4.5,
        ratingCount: 430,
        hours: 30,
        lectures: 180,
        level: "Intermediate",
        price: 89.9,
        category: "marketing",
        chapters: 20,
        image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400"
    },
    {
        id: 6,
        title: "UI/UX Design Fundamentals",
        author: "Ronald Richards",
        rating: 4.7,
        ratingCount: 780,
        hours: 25,
        lectures: 140,
        level: "Beginner",
        price: 119.9,
        category: "design",
        chapters: 16,
        image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=400"
    },
    {
        id: 7,
        title: "Python for Data Science",
        author: "Alex Turner",
        rating: 4.8,
        ratingCount: 1100,
        hours: 40,
        lectures: 250,
        level: "Intermediate",
        price: 159.9,
        category: "development",
        chapters: 22,
        image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=400"
    },
    {
        id: 8,
        title: "Photography Masterclass",
        author: "Lisa White",
        rating: 4.6,
        ratingCount: 340,
        hours: 15,
        lectures: 85,
        level: "All levels",
        price: 79.9,
        category: "photography",
        chapters: 10,
        image: "https://images.unsplash.com/photo-1542038784456-1ea8e935640e?w=400"
    },
    {
        id: 9,
        title: "Mobile App Development with React Native",
        author: "David Kim",
        rating: 4.7,
        ratingCount: 620,
        hours: 35,
        lectures: 200,
        level: "Intermediate",
        price: 179.9,
        category: "development",
        chapters: 24,
        image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=400"
    }
];

// Mentors data
const mentorsData = [
    { id: 1, name: "Ronald Richards", role: "UI/UX Designer", rating: 4.9, students: 2400, image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150" },
    { id: 2, name: "Sarah Johnson", role: "Web Developer", rating: 4.9, students: 2400, image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150" },
    { id: 3, name: "Mike Chen", role: "Software Engineer", rating: 4.9, students: 2400, image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150" },
    { id: 4, name: "Emily Brown", role: "Marketing Expert", rating: 4.9, students: 2400, image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150" },
    { id: 5, name: "Alex Turner", role: "Data Scientist", rating: 4.9, students: 2400, image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150" }
];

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
    localStorage.setItem('byway_cart', cartJSON);
}

// Function to load cart from localStorage
function loadCartFromStorage() {
    const cartJSON = localStorage.getItem('byway_cart');
    // Check if cart exists in storage
    if (cartJSON !== null) {
        cart = JSON.parse(cartJSON);
    } else {
        cart = [];
    }
}

// Function to save user to localStorage
function saveUserToStorage(user) {
    localStorage.setItem('byway_user', JSON.stringify(user));
}

// Function to load user from localStorage
function loadUserFromStorage() {
    const userJSON = localStorage.getItem('byway_user');
    if (userJSON !== null) {
        currentUser = JSON.parse(userJSON);
    }
}

// Function to clear user from storage (logout)
function clearUserFromStorage() {
    localStorage.removeItem('byway_user');
    currentUser = null;
}

// ========================================
// UTILITY FUNCTIONS
// ========================================

// Function to generate star rating HTML
function generateStars(rating) {
    let stars = '';
    // Using for loop to create stars
    for (let i = 0; i < 5; i++) {
        if (i < Math.floor(rating)) {
            stars += '★';
        } else {
            stars += '☆';
        }
    }
    return stars;
}

// Function to format price with 2 decimal places
function formatPrice(price) {
    return '$' + price.toFixed(2);
}

// Function to show toast notification
function showToast(message, type = 'success') {
    // Create toast element
    const toast = document.createElement('div');
    toast.className = 'toast ' + type;
    toast.textContent = message;
    
    // Add to document
    document.body.appendChild(toast);
    
    // Show toast after small delay (for animation)
    setTimeout(function() {
        toast.classList.add('show');
    }, 100);
    
    // Remove toast after 3 seconds
    setTimeout(function() {
        toast.classList.remove('show');
        // Remove from DOM after animation
        setTimeout(function() {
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
    const cleanNumber = cardNumber.replace(/\s/g, '');
    return cardRegex.test(cleanNumber);
}

// ========================================
// CART FUNCTIONS
// ========================================

// Function to add course to cart
function addToCart(courseId) {
    // Find course by id using find method
    const course = coursesData.find(function(c) {
        return c.id === courseId;
    });
    
    // Check if course already in cart
    const existsInCart = cart.some(function(item) {
        return item.id === courseId;
    });
    
    if (existsInCart) {
        showToast('Course already in cart!', 'error');
        return;
    }
    
    if (course) {
        cart.push(course);
        saveCartToStorage();
        updateCartCount();
        showToast('Course added to cart!');
    }
}

// Function to remove course from cart
function removeFromCart(courseId) {
    // Filter out the course
    cart = cart.filter(function(item) {
        return item.id !== courseId;
    });
    saveCartToStorage();
    updateCartCount();
    
    // Re-render cart if on cart page
    if (document.getElementById('cart-items')) {
        renderCartItems();
    }
}

// Function to update cart count in header
function updateCartCount() {
    const cartCountElements = document.querySelectorAll('.cart-count');
    // Using forEach to update all cart count elements
    cartCountElements.forEach(function(element) {
        if (cart.length > 0) {
            element.textContent = cart.length;
            element.style.display = 'block';
        } else {
            element.style.display = 'none';
        }
    });
}

// Function to calculate cart totals using reduce
function calculateCartTotals() {
    // Calculate subtotal using reduce
    const subtotal = cart.reduce(function(total, item) {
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
        total: total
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
    container.innerHTML = '';
    
    // Using forEach to create course cards
    courses.forEach(function(course) {
        const card = document.createElement('div');
        card.className = 'course-card';
        card.onclick = function() {
            addToCart(course.id);
        };
        
        card.innerHTML = `
            <img src="${course.image}" alt="${course.title}" class="course-image">
            <div class="course-info">
                <h3 class="course-title">${course.title}</h3>
                <p class="course-author">By ${course.author}</p>
                <div class="course-rating">
                    <span class="stars">${generateStars(course.rating)}</span>
                    <span>${course.rating}</span>
                    <span class="count">(${course.ratingCount} Ratings)</span>
                </div>
                <p class="course-meta">${course.hours} Total Hours. ${course.lectures} Lectures. ${course.level}</p>
                <p class="course-price">${formatPrice(course.price)}</p>
            </div>
        `;
        
        container.appendChild(card);
    });
}

// Function to render mentors
function renderMentors(containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;
    
    container.innerHTML = '';
    
    // Using for loop to create mentor cards
    for (let i = 0; i < mentorsData.length; i++) {
        const mentor = mentorsData[i];
        const card = document.createElement('div');
        card.className = 'mentor-card';
        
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

// Function to render cart items
function renderCartItems() {
    const container = document.getElementById('cart-items');
    const summaryContainer = document.getElementById('order-summary');
    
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
            summaryContainer.innerHTML = '';
        }
        return;
    }
    
    // Update cart count label
    const countLabel = document.getElementById('cart-count-label');
    if (countLabel) {
        countLabel.textContent = cart.length + ' Course' + (cart.length > 1 ? 's' : '') + ' in cart';
    }
    
    // Clear and render cart items
    container.innerHTML = '';
    
    // Using forEach to render each cart item
    cart.forEach(function(item) {
        const cartItem = document.createElement('div');
        cartItem.className = 'cart-item';
        
        cartItem.innerHTML = `
            <img src="${item.image}" alt="${item.title}" class="cart-item-image">
            <div class="cart-item-info">
                <h3 class="cart-item-title">${item.title}</h3>
                <p class="cart-item-author">By ${item.author}</p>
                <div class="cart-item-rating">
                    <span style="color: #f59e0b">${item.rating}</span>
                    <span class="stars" style="color: #f59e0b">${generateStars(item.rating)}</span>
                    <span>(${item.ratingCount} rating)</span>
                </div>
                <p class="cart-item-meta">${item.hours} Total Hours. ${item.lectures} Lectures. ${item.level}</p>
                <div class="cart-item-actions">
                    <a>Save for later</a>
                    <a class="remove" onclick="removeFromCart(${item.id})">Remove</a>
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
    const container = document.getElementById('order-summary');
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
    const container = document.getElementById('checkout-order-details');
    if (!container) return;
    
    // Check if cart has items
    if (cart.length === 0) {
        window.location.href = 'cart.html';
        return;
    }
    
    const totals = calculateCartTotals();
    
    // Show first item in order
    const firstItem = cart[0];
    
    container.innerHTML = `
        <h2>Order Details</h2>
        <div class="order-item">
            <img src="${firstItem.image}" alt="${firstItem.title}" class="order-item-image">
            <div class="order-item-info">
                <p class="order-item-category">${firstItem.category.charAt(0).toUpperCase() + firstItem.category.slice(1)}</p>
                <h3 class="order-item-title">${firstItem.title}</h3>
                <p class="order-item-meta">${firstItem.lectures} Lectures . ${firstItem.hours} Total Hours</p>
            </div>
            <p class="order-item-price">${formatPrice(firstItem.price)}</p>
        </div>
        ${cart.length > 1 ? '<p style="font-size: 13px; color: #666; margin-bottom: 20px;">+ ' + (cart.length - 1) + ' more course(s)</p>' : ''}
        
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
    const ratingFilters = document.querySelectorAll('input[name="rating"]:checked');
    const chapterFilters = document.querySelectorAll('input[name="chapters"]:checked');
    
    // Start with all courses
    filteredCourses = [...coursesData];
    
    // Filter by rating if selected
    if (ratingFilters.length > 0) {
        const selectedRatings = [];
        ratingFilters.forEach(function(filter) {
            selectedRatings.push(parseInt(filter.value));
        });
        
        filteredCourses = filteredCourses.filter(function(course) {
            // Check if course rating matches any selected rating
            let matches = false;
            for (let i = 0; i < selectedRatings.length; i++) {
                if (Math.floor(course.rating) >= selectedRatings[i]) {
                    matches = true;
                    break;
                }
            }
            return matches;
        });
    }
    
    // Filter by chapters if selected
    if (chapterFilters.length > 0) {
        filteredCourses = filteredCourses.filter(function(course) {
            let matches = false;
            chapterFilters.forEach(function(filter) {
                const range = filter.value.split('-');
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
}

// Function to sort courses
function sortCourses(sortBy) {
    // Using different sorting based on selection
    if (sortBy === 'price-low') {
        filteredCourses.sort(function(a, b) {
            return a.price - b.price;
        });
    } else if (sortBy === 'price-high') {
        filteredCourses.sort(function(a, b) {
            return b.price - a.price;
        });
    } else if (sortBy === 'rating') {
        filteredCourses.sort(function(a, b) {
            return b.rating - a.rating;
        });
    } else {
        // Default: relevance (by id)
        filteredCourses.sort(function(a, b) {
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
    renderCourses(coursesToShow, 'courses-grid');
    
    // Render pagination
    renderPagination();
}

// Function to render pagination buttons
function renderPagination() {
    const container = document.getElementById('pagination');
    if (!container) return;
    
    // Calculate total pages
    const totalPages = Math.ceil(filteredCourses.length / coursesPerPage);
    
    container.innerHTML = '';
    
    // Previous button
    const prevBtn = document.createElement('button');
    prevBtn.textContent = '<';
    prevBtn.onclick = function() {
        if (currentPage > 1) {
            currentPage--;
            renderPaginatedCourses();
        }
    };
    container.appendChild(prevBtn);
    
    // Page buttons using while loop
    let page = 1;
    while (page <= totalPages) {
        const pageBtn = document.createElement('button');
        pageBtn.textContent = page;
        if (page === currentPage) {
            pageBtn.className = 'active';
        }
        // Using closure to capture page value
        (function(p) {
            pageBtn.onclick = function() {
                currentPage = p;
                renderPaginatedCourses();
            };
        })(page);
        container.appendChild(pageBtn);
        page++;
    }
    
    // Next button
    const nextBtn = document.createElement('button');
    nextBtn.textContent = '>';
    nextBtn.onclick = function() {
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

function goToCheckout() {
    if (cart.length === 0) {
        showToast('Your cart is empty!', 'error');
        return;
    }
    window.location.href = 'checkout.html';
}

function goToCart() {
    window.location.href = 'cart.html';
}

function applyCoupon() {
    const couponInput = document.getElementById('coupon-input');
    if (couponInput && couponInput.value.trim() !== '') {
        showToast('Coupon applied!', 'success');
    } else {
        showToast('Please enter a coupon code', 'error');
    }
}

// ========================================
// AUTHENTICATION FUNCTIONS
// ========================================

// Function to handle login
function handleLogin(event) {
    event.preventDefault();
    
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    
    let isValid = true;
    
    // Validate email
    if (!validateEmail(email)) {
        showError('email', 'Please enter a valid email address');
        isValid = false;
    } else {
        hideError('email');
    }
    
    // Validate password
    if (!validatePassword(password)) {
        showError('password', 'Password must be at least 6 characters');
        isValid = false;
    } else {
        hideError('password');
    }
    
    if (isValid) {
        // Simulate login (in real app, this would call API)
        const user = {
            email: email,
            name: email.split('@')[0],
            loggedIn: true
        };
        
        saveUserToStorage(user);
        showToast('Login successful!');
        
        // Redirect after delay using setTimeout
        setTimeout(function() {
            window.location.href = 'index.html';
        }, 1500);
    }
}

// Function to handle signup
function handleSignup(event) {
    event.preventDefault();
    
    const firstName = document.getElementById('firstName').value;
    const lastName = document.getElementById('lastName').value;
    const username = document.getElementById('username').value;
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const confirmPassword = document.getElementById('confirmPassword').value;
    
    let isValid = true;
    
    // Validate first name
    if (!validateName(firstName)) {
        showError('firstName', 'Please enter a valid first name');
        isValid = false;
    } else {
        hideError('firstName');
    }
    
    // Validate last name
    if (!validateName(lastName)) {
        showError('lastName', 'Please enter a valid last name');
        isValid = false;
    } else {
        hideError('lastName');
    }
    
    // Validate username
    if (!validateUsername(username)) {
        showError('username', 'Username must be 3-20 characters (letters, numbers, underscore)');
        isValid = false;
    } else {
        hideError('username');
    }
    
    // Validate email
    if (!validateEmail(email)) {
        showError('email', 'Please enter a valid email address');
        isValid = false;
    } else {
        hideError('email');
    }
    
    // Validate password
    if (!validatePassword(password)) {
        showError('password', 'Password must be at least 6 characters');
        isValid = false;
    } else {
        hideError('password');
    }
    
    // Validate confirm password
    if (password !== confirmPassword) {
        showError('confirmPassword', 'Passwords do not match');
        isValid = false;
    } else {
        hideError('confirmPassword');
    }
    
    if (isValid) {
        // Simulate signup
        const user = {
            firstName: firstName,
            lastName: lastName,
            username: username,
            email: email,
            loggedIn: true
        };
        
        saveUserToStorage(user);
        showToast('Account created successfully!');
        
        // Redirect after delay
        setTimeout(function() {
            window.location.href = 'index.html';
        }, 1500);
    }
}

// Function to show error message
function showError(fieldId, message) {
    const input = document.getElementById(fieldId);
    const errorElement = document.getElementById(fieldId + '-error');
    
    if (input) {
        input.classList.add('error');
    }
    
    if (errorElement) {
        errorElement.textContent = message;
        errorElement.style.display = 'block';
    }
}

// Function to hide error message
function hideError(fieldId) {
    const input = document.getElementById(fieldId);
    const errorElement = document.getElementById(fieldId + '-error');
    
    if (input) {
        input.classList.remove('error');
    }
    
    if (errorElement) {
        errorElement.style.display = 'none';
    }
}

// Function to handle logout
function handleLogout() {
    clearUserFromStorage();
    showToast('Logged out successfully');
    setTimeout(function() {
        window.location.href = 'login.html';
    }, 1000);
}

// ========================================
// PAYMENT FUNCTIONS
// ========================================

function processPayment() {
    const country = document.getElementById('country').value;
    const state = document.getElementById('state').value;
    const paymentMethod = document.querySelector('input[name="payment"]:checked');
    
    let isValid = true;
    
    if (!country.trim()) {
        showToast('Please enter your country', 'error');
        isValid = false;
    }
    
    if (!state.trim()) {
        showToast('Please enter your state', 'error');
        isValid = false;
    }
    
    if (!paymentMethod) {
        showToast('Please select a payment method', 'error');
        isValid = false;
    }
    
    // If credit card is selected, validate card fields
    if (paymentMethod && paymentMethod.value === 'card') {
        const cardName = document.getElementById('cardName').value;
        const cardNumber = document.getElementById('cardNumber').value;
        const expiry = document.getElementById('expiry').value;
        const cvv = document.getElementById('cvv').value;
        
        if (!cardName.trim()) {
            showToast('Please enter cardholder name', 'error');
            isValid = false;
        }
        
        if (!validateCardNumber(cardNumber)) {
            showToast('Please enter a valid 16-digit card number', 'error');
            isValid = false;
        }
        
        if (!expiry.trim()) {
            showToast('Please enter expiry date', 'error');
            isValid = false;
        }
        
        if (!cvv.trim() || cvv.length < 3) {
            showToast('Please enter a valid CVV', 'error');
            isValid = false;
        }
    }
    
    if (isValid) {
        // Show loading state
        const btn = document.querySelector('.btn-checkout');
        btn.textContent = 'Processing...';
        btn.disabled = true;
        
        // Simulate payment processing with setTimeout
        setTimeout(function() {
            // Clear cart after successful payment
            cart = [];
            saveCartToStorage();
            
            // Redirect to order complete page
            window.location.href = 'order-complete.html';
        }, 2000);
    }
}

// Function to toggle payment fields
function togglePaymentFields() {
    const cardFields = document.getElementById('card-fields');
    const selectedMethod = document.querySelector('input[name="payment"]:checked');
    
    if (selectedMethod && selectedMethod.value === 'card') {
        cardFields.classList.add('active');
    } else {
        cardFields.classList.remove('active');
    }
}

// ========================================
// HEADER UPDATE FUNCTION
// ========================================

function updateHeader() {
    loadUserFromStorage();
    
    const authButtons = document.getElementById('auth-buttons');
    const userSection = document.getElementById('user-section');
    
    if (currentUser && currentUser.loggedIn) {
        // User is logged in - show user avatar
        if (authButtons) authButtons.style.display = 'none';
        if (userSection) {
            userSection.style.display = 'flex';
            const avatar = userSection.querySelector('.user-avatar');
            if (avatar) {
                // Get first letter of name or email
                const initial = (currentUser.firstName || currentUser.name || currentUser.email)[0].toUpperCase();
                avatar.textContent = initial;
            }
        }
    } else {
        // User is not logged in - show login/signup buttons
        if (authButtons) authButtons.style.display = 'flex';
        if (userSection) userSection.style.display = 'none';
    }
}

// ========================================
// INITIALIZATION
// ========================================

// Initialize when page loads
document.addEventListener('DOMContentLoaded', function() {
    // Load cart from storage
    loadCartFromStorage();
    updateCartCount();
    updateHeader();
    
    // Initialize courses page
    if (document.getElementById('courses-grid')) {
        renderPaginatedCourses();
        renderMentors('mentors-grid');
        renderCourses(coursesData.slice(0, 4), 'featured-grid');
        
        // Add event listeners to filter checkboxes
        const filterCheckboxes = document.querySelectorAll('.filter-option input');
        filterCheckboxes.forEach(function(checkbox) {
            checkbox.addEventListener('change', filterCourses);
        });
        
        // Add event listener to sort dropdown
        const sortSelect = document.getElementById('sort-select');
        if (sortSelect) {
            sortSelect.addEventListener('change', function() {
                sortCourses(this.value);
            });
        }
    }
    
    // Initialize cart page
    if (document.getElementById('cart-items')) {
        renderCartItems();
    }
    
    // Initialize checkout page
    if (document.getElementById('checkout-order-details')) {
        renderCheckoutOrderDetails();
        
        // Add event listeners to payment method radios
        const paymentRadios = document.querySelectorAll('input[name="payment"]');
        paymentRadios.forEach(function(radio) {
            radio.addEventListener('change', togglePaymentFields);
        });
    }
    
    // Initialize login form
    const loginForm = document.getElementById('login-form');
    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }
    
    // Initialize signup form
    const signupForm = document.getElementById('signup-form');
    if (signupForm) {
        signupForm.addEventListener('submit', handleSignup);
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
        filteredCourses = coursesData.filter(function(course) {
            // Check if title or author contains search term
            const titleMatch = course.title.toLowerCase().indexOf(searchTerm) !== -1;
            const authorMatch = course.author.toLowerCase().indexOf(searchTerm) !== -1;
            const categoryMatch = course.category.toLowerCase().indexOf(searchTerm) !== -1;
            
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
if (typeof jQuery !== 'undefined') {
    $(document).ready(function() {
        // Smooth scroll for navigation
        $('a[href^="#"]').on('click', function(e) {
            e.preventDefault();
            var target = $(this.getAttribute('href'));
            if (target.length) {
                $('html, body').animate({
                    scrollTop: target.offset().top - 80
                }, 500);
            }
        });
        
        // Search input with debounce using setTimeout
        var searchTimeout;
        $('#search-input').on('keyup', function() {
            var query = $(this).val();
            clearTimeout(searchTimeout);
            searchTimeout = setTimeout(function() {
                searchCourses(query);
            }, 300);
        });
        
        // Hover effect on course cards
        $('.course-card').hover(
            function() {
                $(this).css('transform', 'translateY(-5px)');
            },
            function() {
                $(this).css('transform', 'translateY(0)');
            }
        );
    });
}
