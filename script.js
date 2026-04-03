// Auto-setup users if they don't exist
function setupUsersIfNotExists() {
    const users = JSON.parse(localStorage.getItem('ecom_users') || '[]');
    if (users.length === 0) {
        const defaultUsers = [
            {
                username: 'juan_user',
                email: 'juan@example.com',
                password: 'user123',
                full_name: 'Juan Dela Cruz',
                user_type: 'user'
            },
            {
                username: 'maria_admin',
                email: 'maria@example.com',
                password: 'admin123',
                full_name: 'Maria Santos',
                user_type: 'admin'
            },
            {
                username: 'test_user',
                email: 'test@example.com',
                password: 'test123',
                full_name: 'Test Account',
                user_type: 'user'
            }
        ];
        localStorage.setItem('ecom_users', JSON.stringify(defaultUsers));
        console.log('Default users setup complete!');
    }
}

// Modal functions
function showLoginModal() {
    hideRegisterModal(); // Hide register modal first
    hideAdminModal(); // Hide admin modal first
    document.getElementById('loginModal').style.display = 'block';
    document.body.style.overflow = 'hidden';
}

function hideLoginModal() {
    document.getElementById('loginModal').style.display = 'none';
    document.body.style.overflow = 'auto';
}

function showRegisterModal() {
    hideLoginModal(); // Hide login modal first
    hideAdminModal(); // Hide admin modal first
    document.getElementById('registerModal').style.display = 'block';
    document.body.style.overflow = 'hidden';
}

function hideRegisterModal() {
    document.getElementById('registerModal').style.display = 'none';
    document.body.style.overflow = 'auto';
}

function showAdminModal() {
    hideLoginModal(); // Hide login modal first
    hideRegisterModal(); // Hide register modal first
    document.getElementById('adminModal').style.display = 'block';
    document.body.style.overflow = 'hidden';
}

function hideAdminModal() {
    document.getElementById('adminModal').style.display = 'none';
    document.body.style.overflow = 'auto';
}

function closeAdminModal() {
    hideAdminModal();
}

// Check login and redirect
function checkLoginAndRedirect(event) {
    event.preventDefault();
    
    const userData = localStorage.getItem('sulitbuild_user') || sessionStorage.getItem('sulitbuild_user');
    if (userData) {
        const user = JSON.parse(userData);
        const loginTime = new Date(user.loginTime);
        const now = new Date();
        const hoursDiff = (now - loginTime) / (1000 * 60 * 60);
        
        if (hoursDiff < 24) {
            // User is logged in, proceed to shop
            window.location.href = '#shop';
        } else {
            // Session expired, show login modal
            localStorage.removeItem('sulitbuild_user');
            sessionStorage.removeItem('sulitbuild_user');
            showLoginModal();
        }
    } else {
        // User not logged in, show login modal
        showLoginModal();
    }
}

// Modal event listeners
document.addEventListener('DOMContentLoaded', function() {
    // Close modal when clicking on close button
    const closeButton = document.querySelector('.close-button');
    if (closeButton) {
        closeButton.addEventListener('click', hideLoginModal);
    }
    
    const closeButtonRegister = document.querySelector('.close-button-register');
    if (closeButtonRegister) {
        closeButtonRegister.addEventListener('click', hideRegisterModal);
    }
    
    const closeButtonAdmin = document.querySelector('.close-button-admin');
    if (closeButtonAdmin) {
        closeButtonAdmin.addEventListener('click', hideAdminModal);
    }
    
    // Close modal when clicking outside the modal
    window.addEventListener('click', function(event) {
        const loginModal = document.getElementById('loginModal');
        const registerModal = document.getElementById('registerModal');
        const adminModal = document.getElementById('adminModal');
        
        if (event.target === loginModal) {
            hideLoginModal();
        }
        if (event.target === registerModal) {
            hideRegisterModal();
        }
        if (event.target === adminModal) {
            hideAdminModal();
        }
    });
    
    // Close modal when pressing Escape key
    document.addEventListener('keydown', function(event) {
        if (event.key === 'Escape') {
            hideLoginModal();
            hideRegisterModal();
            hideAdminModal();
        }
    });
    
    // Handle modal login form submission
    const modalLoginForm = document.getElementById('loginFormModal');
    if (modalLoginForm) {
        modalLoginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const email = document.getElementById('emailModal').value;
            const password = document.getElementById('passwordModal').value;
            const remember = document.getElementById('rememberModal').checked;
            
            // Simple validation
            if (!email || !password) {
                showMessage('Please fill in all fields', 'error');
                return;
            }
            
            // Email/Username validation
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            const phoneRegex = /^[\d\s\-\+\(\)]+$/;
            
            // Allow username, email, or phone
            if (!emailRegex.test(email) && !phoneRegex.test(email.replace(/\s/g, '')) && email.length < 3) {
                showMessage('Please enter a valid username, email, or phone number', 'error');
                return;
            }
            
            // Password validation
            if (password.length < 6) {
                showMessage('Password must be at least 6 characters', 'error');
                return;
            }
            
            // Send login request to localStorage
            const loginBtn = modalLoginForm.querySelector('.login-btn');
            loginBtn.textContent = 'Logging in...';
            loginBtn.disabled = true;
            
            // Simulate processing time
            setTimeout(() => {
                // Check credentials against localStorage users
                const users = JSON.parse(localStorage.getItem('ecom_users') || '[]');
                console.log('Available users:', users);
                console.log('Trying to login with:', { username: email, password: password });
                
                // Debug each user comparison
                users.forEach((user, index) => {
                    console.log(`User ${index}:`, user);
                    console.log(`Username match: ${user.username} === ${email} = ${user.username === email}`);
                    console.log(`Password match: ${user.password} === ${password} = ${user.password === password}`);
                });
                
                const user = users.find(u => u.username === email && u.password === password);
                console.log('Found user:', user);
                
                if (user) {
                    // Store user session
                    const userData = {
                        username: user.username,
                        email: user.email,
                        full_name: user.full_name,
                        user_type: user.user_type,
                        loginTime: new Date().toISOString(),
                        remember: remember
                    };
                    
                    if (remember) {
                        localStorage.setItem('sulitbuild_user', JSON.stringify(userData));
                    } else {
                        sessionStorage.setItem('sulitbuild_user', JSON.stringify(userData));
                    }
                    
                    showMessage('Login successful! Redirecting to dashboard...', 'success');
                    hideLoginModal();
                    
                    setTimeout(() => {
                        window.location.href = 'dashboard.html';
                    }, 2000);
                } else {
                    showMessage('Invalid username or password', 'error');
                    loginBtn.textContent = 'Login';
                    loginBtn.disabled = false;
                }
            }, 1000);
        });
    }
    
    // Handle modal footer links
    const guestLink = document.querySelector('.guest-link');
    if (guestLink) {
        guestLink.addEventListener('click', function(e) {
            e.preventDefault();
            hideLoginModal();
            window.location.href = '#shop';
        });
    }
    
    const registerLink = document.querySelector('.register-link');
    if (registerLink) {
        registerLink.addEventListener('click', function(e) {
            e.preventDefault();
            showRegisterModal();
        });
    }
    
    const loginLink = document.querySelector('.login-link');
    if (loginLink) {
        loginLink.addEventListener('click', function(e) {
            e.preventDefault();
            showLoginModal();
        });
    }
    
    // Handle register form submission
    const registerForm = document.getElementById('registerFormModal');
    if (registerForm) {
        registerForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const fullName = document.getElementById('fullName').value;
            const email = document.getElementById('emailRegister').value;
            const username = document.getElementById('usernameRegister').value;
            const password = document.getElementById('passwordRegister').value;
            const confirmPassword = document.getElementById('confirmPassword').value;
            const agreeTerms = document.getElementById('agreeTerms').checked;
            
            // Validation
            if (!fullName || !email || !username || !password || !confirmPassword) {
                showMessage('Please fill in all fields', 'error');
                return;
            }
            
            if (!agreeTerms) {
                showMessage('Please agree to the Terms & Conditions', 'error');
                return;
            }
            
            // Email validation
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                showMessage('Please enter a valid email address', 'error');
                return;
            }
            
            // Username validation
            if (username.length < 3) {
                showMessage('Username must be at least 3 characters', 'error');
                return;
            }
            
            const usernameRegex = /^[a-zA-Z0-9_]+$/;
            if (!usernameRegex.test(username)) {
                showMessage('Username can only contain letters, numbers, and underscores', 'error');
                return;
            }
            
            // Password validation
            if (password.length < 6) {
                showMessage('Password must be at least 6 characters', 'error');
                return;
            }
            
            if (password !== confirmPassword) {
                showMessage('Passwords do not match', 'error');
                return;
            }
            
            // Simulate registration process
            const registerBtn = registerForm.querySelector('.login-btn');
            registerBtn.textContent = 'Creating Account...';
            registerBtn.disabled = true;
            
            // Check if email already exists
            setTimeout(() => {
                const users = JSON.parse(localStorage.getItem('ecom_users') || '[]');
                const existingUser = users.find(u => u.email === email);
                
                if (existingUser) {
                    showMessage('Email already registered. Please use a different email.', 'error');
                    registerBtn.textContent = 'Create Account';
                    registerBtn.disabled = false;
                    return;
                }
                
                // Create new user
                const newUser = {
                    username: username,
                    email: email,
                    password: password,
                    full_name: fullName,
                    user_type: 'user'
                };
                
                // Add to users array
                users.push(newUser);
                localStorage.setItem('ecom_users', JSON.stringify(users));
                
                showMessage(`Account created successfully! Your username is: ${username}`, 'success');
                
                // Clear form
                registerForm.reset();
                
                // Show login modal after successful registration
                setTimeout(() => {
                    hideRegisterModal();
                    showLoginModal();
                }, 2000);
                
                registerBtn.textContent = 'Create Account';
                registerBtn.disabled = false;
            }, 1500);
        });
    }
    
    // Handle admin login form submission
    const adminLoginForm = document.getElementById('adminLoginForm');
    if (adminLoginForm) {
        adminLoginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const username = document.getElementById('adminUsername').value;
            const password = document.getElementById('adminPassword').value;
            const remember = document.getElementById('rememberAdmin').checked;
            
            // Simple validation
            if (!username || !password) {
                showMessage('Please fill in all fields', 'error');
                return;
            }
            
            // Admin credentials validation (local storage based)
            if (username === 'carlo' && password === 'carlo') {
                // Simulate admin login process
                const loginBtn = adminLoginForm.querySelector('.login-btn');
                loginBtn.textContent = 'Accessing Admin Panel...';
                loginBtn.disabled = true;
                
                setTimeout(() => {
                    // Store admin session in local storage
                    const adminData = {
                        username: username,
                        isAdmin: true,
                        loginTime: new Date().toISOString(),
                        remember: remember
                    };
                    
                    localStorage.setItem('sulitbuild_admin', JSON.stringify(adminData));
                    
                    showMessage('Admin login successful! Redirecting to admin dashboard...', 'success');
                    
                    setTimeout(() => {
                        hideAdminModal();
                        // Redirect to admin dashboard
                        window.location.href = 'dashboard.html';
                    }, 1500);
                }, 1500);
            } else {
                showMessage('Invalid admin credentials', 'error');
                // Shake animation for error
                adminLoginForm.style.animation = 'shake 0.5s';
                setTimeout(() => {
                    adminLoginForm.style.animation = '';
                }, 500);
            }
        });
    }
    
    const forgotPassword = document.querySelector('.forgot-password');
    if (forgotPassword) {
        forgotPassword.addEventListener('click', function(e) {
            e.preventDefault();
            const email = document.getElementById('emailModal').value;
            if (email) {
                showMessage(`Password reset link sent to ${email}`, 'success');
            } else {
                showMessage('Please enter your email or phone number first', 'error');
            }
        });
    }
});

// Check login status and update UI
function checkLoginStatus() {
    fetch('check_session.php')
        .then(response => response.json())
        .then(data => {
            if (data.success) {
                // User is logged in
                updateUIForLoggedInUser(data.user.email, data.user);
            }
        })
        .catch(error => {
            console.log('Not logged in or session expired');
        });
}

// Update UI for logged in user
function updateUIForLoggedInUser(email, userData = null) {
    // Hide all sections first
    document.querySelectorAll('section').forEach(section => {
        section.style.display = 'none';
    });
    
    // Show dashboard
    const dashboard = document.getElementById('dashboard');
    if (dashboard) {
        dashboard.style.display = 'block';
    }
    
    // Update dashboard with user data
    if (userData) {
        // Update welcome message
        const displayName = document.getElementById('userDisplayName');
        if (displayName) {
            displayName.textContent = userData.full_name || userData.username;
        }
        
        // Update profile sidebar
        const profileName = document.getElementById('profileName');
        if (profileName) {
            profileName.textContent = userData.full_name || userData.username;
        }
        
        const profileEmail = document.getElementById('profileEmail');
        if (profileEmail) {
            profileEmail.textContent = userData.email;
        }
        
        const userType = document.getElementById('userType');
        if (userType) {
            userType.textContent = userData.user_type || 'User';
            if (userData.user_type === 'admin') {
                userType.style.background = 'linear-gradient(135deg, #ff6b6b, #ee5a24)';
            }
        }
        
        // Update profile form
        const profileFullName = document.getElementById('profileFullName');
        if (profileFullName) {
            profileFullName.value = userData.full_name || '';
        }
        
        const profileUsername = document.getElementById('profileUsername');
        if (profileUsername) {
            profileUsername.value = userData.username || '';
        }
        
        const profileEmailInput = document.getElementById('profileEmailInput');
        if (profileEmailInput) {
            profileEmailInput.value = userData.email || '';
        }
        
        const memberSince = document.getElementById('memberSince');
        if (memberSince) {
            const today = new Date();
            memberSince.value = today.toLocaleDateString('en-US', { 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric' 
            });
        }
    }
    
    // Setup dashboard navigation
    setupDashboardNavigation();
}

// Setup dashboard navigation
function setupDashboardNavigation() {
    const navLinks = document.querySelectorAll('.dashboard-nav .nav-link');
    const sections = document.querySelectorAll('.dashboard-section');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Remove active class from all links
            navLinks.forEach(l => l.classList.remove('active'));
            
            // Add active class to clicked link
            this.classList.add('active');
            
            // Hide all sections
            sections.forEach(section => {
                section.style.display = 'none';
            });
            
            // Show target section
            const targetId = this.getAttribute('href').substring(1);
            const targetSection = document.getElementById(targetId);
            if (targetSection) {
                targetSection.style.display = 'block';
            }
        });
    });
}

// Logout function
function logout() {
    fetch('logout.php', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        }
    })
    .then(response => response.json())
    .then(data => {
        showMessage('Logged out successfully!', 'success');
        setTimeout(() => {
            window.location.reload();
        }, 1000);
    })
    .catch(error => {
        console.error('Logout error:', error);
        // Force logout even if server error
        window.location.reload();
    });
}

// Show message function (reuse from login)
function showMessage(message, type) {
    const existingMessage = document.querySelector('.message');
    if (existingMessage) {
        existingMessage.remove();
    }
    
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${type}`;
    messageDiv.textContent = message;
    messageDiv.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 1rem 1.5rem;
        border-radius: 10px;
        z-index: 10000;
        font-size: 0.9rem;
        animation: slideIn 0.3s ease;
    `;
    
    if (type === 'error') {
        messageDiv.style.background = 'rgba(244, 67, 54, 0.9)';
        messageDiv.style.color = '#ffffff';
        messageDiv.style.border = '1px solid rgba(244, 67, 54, 0.5)';
    } else {
        messageDiv.style.background = 'rgba(76, 175, 80, 0.9)';
        messageDiv.style.color = '#ffffff';
        messageDiv.style.border = '1px solid rgba(76, 175, 80, 0.5)';
    }
    
    document.body.appendChild(messageDiv);
    
    setTimeout(() => {
        messageDiv.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => messageDiv.remove(), 300);
    }, 3000);
}

// Add message animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    @keyframes slideOut {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(100%); opacity: 0; }
    }
    @keyframes shake {
        0%, 100% { transform: translateX(0); }
        10%, 30%, 50%, 70%, 90% { transform: translateX(-5px); }
        20%, 40%, 60%, 80% { transform: translateX(5px); }
    }
`;
document.head.appendChild(style);

// Check login status on page load
window.addEventListener('load', function() {
    setupUsersIfNotExists();
    checkLoginStatus();
});

// Mobile Navigation Toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-link').forEach(n => n.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navMenu.classList.remove('active');
}));

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        
        // Skip if href is just "#" or empty
        if (!href || href === "#") {
            return;
        }
        
        e.preventDefault();
        const target = document.querySelector(href);
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Active navigation link based on scroll position
window.addEventListener('scroll', () => {
    let current = '';
    const sections = document.querySelectorAll('section');
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (scrollY >= (sectionTop - 200)) {
            current = section.getAttribute('id');
        }
    });

    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === current) {
            link.classList.add('active');
        }
    });
});

// Contact form submission
const contactForm = document.querySelector('.contact-form form');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form values
        const name = this.querySelector('input[type="text"]').value;
        const email = this.querySelector('input[type="email"]').value;
        const subject = this.querySelector('input[placeholder="Subject"]').value;
        const message = this.querySelector('textarea').value;
        
        // Simple validation
        if (!name || !email || !subject || !message) {
            alert('Please fill in all fields');
            return;
        }
        
        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            alert('Please enter a valid email address');
            return;
        }
        
        // Simulate form submission
        alert('Thank you for your message! We will get back to you soon.');
        this.reset();
    });
}

// Product card interactions
document.querySelectorAll('.product-card').forEach(card => {
    card.addEventListener('click', function() {
        const productName = this.querySelector('h3').textContent;
        const productPrice = this.querySelector('.product-price').textContent;
        
        // Scroll to product detail section
        const productDetail = document.querySelector('#product');
        if (productDetail) {
            productDetail.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Add to cart functionality
document.querySelectorAll('.btn-primary').forEach(button => {
    if (button.textContent.includes('Add to Cart') || button.textContent.includes('View Details')) {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            
            if (this.textContent.includes('Add to Cart')) {
                // Simulate adding to cart
                this.textContent = 'Added to Cart!';
                this.style.background = '#4caf50';
                
                setTimeout(() => {
                    this.textContent = 'Add to Cart';
                    this.style.background = '';
                }, 2000);
            } else if (this.textContent.includes('View Details')) {
                // Scroll to product detail
                const productDetail = document.querySelector('#product');
                if (productDetail) {
                    productDetail.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    }
});

// Buy now functionality
document.querySelectorAll('.btn-secondary').forEach(button => {
    if (button.textContent.includes('Buy Now')) {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Scroll to contact section for purchase inquiry
            const contactSection = document.querySelector('#contact');
            if (contactSection) {
                contactSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
                
                // Pre-fill contact form with purchase inquiry
                setTimeout(() => {
                    const subjectField = document.querySelector('input[placeholder="Subject"]');
                    if (subjectField) {
                        subjectField.value = 'Product Purchase Inquiry';
                    }
                }, 500);
            }
        });
    }
});

// Animate elements on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe all sections and cards
document.querySelectorAll('section, .product-card, .testimonial-card, .about-stats').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// Parallax effect for hero section - disabled to prevent overlap issues
// window.addEventListener('scroll', () => {
//     const scrolled = window.pageYOffset;
//     const hero = document.querySelector('.hero');
//     if (hero) {
//         hero.style.transform = `translateY(${scrolled * 0.5}px)`;
//     }
// });


// Dynamic year in footer
const footerYear = document.querySelector('.footer-bottom p');
if (footerYear) {
    const currentYear = new Date().getFullYear();
    footerYear.innerHTML = `&copy; ${currentYear} SulitBuild PH. All rights reserved.`;
}

// Password Toggle Function
function togglePassword(inputId, toggleElement) {
    const passwordInput = document.getElementById(inputId);
    const eyeIcon = toggleElement.querySelector('.eye-icon');
    
    if (passwordInput.type === 'password') {
        passwordInput.type = 'text';
        eyeIcon.textContent = '🙈'; // Closed eye icon
        toggleElement.classList.add('visible');
    } else {
        passwordInput.type = 'password';
        eyeIcon.textContent = '👁️'; // Open eye icon
        toggleElement.classList.remove('visible');
    }
}

// Gallery Carousel Functionality
function initGalleryCarousel() {
    const galleryImages = document.querySelectorAll('.gallery-image');
    const prevButton = document.querySelector('.nav-button.prev');
    const nextButton = document.querySelector('.nav-button.next');
    
    if (galleryImages.length === 0) return;
    
    let currentIndex = 0;
    
    function updateCarousel() {
        // Hide all images first
        galleryImages.forEach(img => {
            img.classList.remove('active', 'next');
            img.style.display = 'none';
        });
        
        // Show and set active image
        galleryImages[currentIndex].classList.add('active');
        galleryImages[currentIndex].style.display = 'block';
        
        // Show next image if it exists
        const nextIndex = (currentIndex + 1) % galleryImages.length;
        galleryImages[nextIndex].classList.add('next');
        galleryImages[nextIndex].style.display = 'block';
    }
    
    function nextImage() {
        currentIndex = (currentIndex + 1) % galleryImages.length;
        updateCarousel();
    }
    
    function prevImage() {
        currentIndex = (currentIndex - 1 + galleryImages.length) % galleryImages.length;
        updateCarousel();
    }
    
    // Add click events to images
    galleryImages.forEach((img, index) => {
        img.addEventListener('click', () => {
            currentIndex = index;
            updateCarousel();
        });
    });
    
    // Add click events to navigation buttons
    if (prevButton) {
        prevButton.addEventListener('click', prevImage);
    }
    
    if (nextButton) {
        nextButton.addEventListener('click', nextImage);
    }
    
    // Initialize
    updateCarousel();
}

// Initialize carousel when DOM is loaded
document.addEventListener('DOMContentLoaded', initGalleryCarousel);

// Reset home section animations on page load and navigation
function resetHomeAnimations() {
    const heroElements = document.querySelectorAll('.hero-content h1, .hero-content h2, .hero-content p, .hero-buttons, .hero-image');
    
    heroElements.forEach(element => {
        // Remove animation classes temporarily
        const animation = element.style.animation;
        element.style.animation = 'none';
        element.offsetHeight; // Trigger reflow
        element.style.animation = animation;
    });
}

// Reset services section animations
function resetServicesAnimations() {
    const servicesElements = document.querySelectorAll('.shop .section-title, .services-content, .services-description h3, .services-description p, .services-gallery, .gallery-image, .carousel-navigation');
    
    servicesElements.forEach(element => {
        const animation = element.style.animation;
        element.style.animation = 'none';
        element.offsetHeight; // Trigger reflow
        element.style.animation = animation;
    });
}

// Reset about section animations
function resetAboutAnimations() {
    const aboutElements = document.querySelectorAll('.about .section-title, .about-text, .about-text h3, .about-text p, .about-stats, .stat, .about-image');
    
    aboutElements.forEach(element => {
        const animation = element.style.animation;
        element.style.animation = 'none';
        element.offsetHeight; // Trigger reflow
        element.style.animation = animation;
    });
}

// Reset testimonial section animations
function resetTestimonialAnimations() {
    const testimonialElements = document.querySelectorAll('.testimonial .section-title, .testimonial-intro, .testimonial-card, .stars, .testimonial-text, .customer-info, .testimonial-stats, .stat-item, .rating-fill');
    
    testimonialElements.forEach(element => {
        const animation = element.style.animation;
        element.style.animation = 'none';
        element.offsetHeight; // Trigger reflow
        element.style.animation = animation;
    });
}

// Reset contact section animations
function resetContactAnimations() {
    const contactElements = document.querySelectorAll('.contact .section-title, .contact-info, .contact-info h3, .contact-item, .contact-icon, .contact-details h4, .contact-details p, .contact-form, .form-group, .form-group input, .form-group textarea, .contact-form .btn-primary');
    
    contactElements.forEach(element => {
        const animation = element.style.animation;
        element.style.animation = 'none';
        element.offsetHeight; // Trigger reflow
        element.style.animation = animation;
    });
}

// Reset animations when page loads
window.addEventListener('load', function() {
    resetHomeAnimations();
    resetServicesAnimations();
    resetAboutAnimations();
    resetTestimonialAnimations();
    resetContactAnimations();
});

// Reset animations when navigating to sections
document.addEventListener('DOMContentLoaded', function() {
    const homeLinks = document.querySelectorAll('.nav-link[href="#home"]');
    const serviceLinks = document.querySelectorAll('.nav-link[href="#shop"]');
    const aboutLinks = document.querySelectorAll('.nav-link[href="#about"]');
    const testimonialLinks = document.querySelectorAll('.nav-link[href="#testimonial"]');
    const contactLinks = document.querySelectorAll('.nav-link[href="#contact"]');
    
    homeLinks.forEach(link => {
        link.addEventListener('click', function() {
            setTimeout(resetHomeAnimations, 100);
        });
    });
    
    serviceLinks.forEach(link => {
        link.addEventListener('click', function() {
            setTimeout(resetServicesAnimations, 100);
        });
    });
    
    aboutLinks.forEach(link => {
        link.addEventListener('click', function() {
            setTimeout(resetAboutAnimations, 100);
        });
    });
    
    testimonialLinks.forEach(link => {
        link.addEventListener('click', function() {
            setTimeout(resetTestimonialAnimations, 100);
        });
    });
    
    contactLinks.forEach(link => {
        link.addEventListener('click', function() {
            setTimeout(resetContactAnimations, 100);
        });
    });
    
    // Also reset when scrolling to sections
    let scrollTimeout;
    window.addEventListener('scroll', function() {
        clearTimeout(scrollTimeout);
        scrollTimeout = setTimeout(function() {
            const homeSection = document.getElementById('home');
            const shopSection = document.getElementById('shop');
            const aboutSection = document.getElementById('about');
            const testimonialSection = document.getElementById('testimonial');
            const contactSection = document.getElementById('contact');
            
            if (homeSection) {
                const rect = homeSection.getBoundingClientRect();
                if (rect.top >= 0 && rect.top <= window.innerHeight / 2) {
                    resetHomeAnimations();
                }
            }
            
            if (shopSection) {
                const rect = shopSection.getBoundingClientRect();
                if (rect.top >= 0 && rect.top <= window.innerHeight / 2) {
                    resetServicesAnimations();
                }
            }
            
            if (aboutSection) {
                const rect = aboutSection.getBoundingClientRect();
                if (rect.top >= 0 && rect.top <= window.innerHeight / 2) {
                    resetAboutAnimations();
                }
            }
            
            if (testimonialSection) {
                const rect = testimonialSection.getBoundingClientRect();
                if (rect.top >= 0 && rect.top <= window.innerHeight / 2) {
                    resetTestimonialAnimations();
                }
            }
            
            if (contactSection) {
                const rect = contactSection.getBoundingClientRect();
                if (rect.top >= 0 && rect.top <= window.innerHeight / 2) {
                    resetContactAnimations();
                }
            }
        }, 100);
    });
});
