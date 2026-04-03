// Login form handling
document.getElementById('loginForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const remember = document.getElementById('remember').checked;
    
    // Simple validation
    if (!email || !password) {
        showMessage('Please fill in all fields', 'error');
        return;
    }
    
    // Username/Email validation (allow both)
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phoneRegex = /^[\d\s\-\+\(\)]+$/;
    
    // Allow username format (letters, numbers, underscore)
    const usernameRegex = /^[a-zA-Z0-9_]+$/;
    
    if (!emailRegex.test(email) && !phoneRegex.test(email.replace(/\s/g, '')) && !usernameRegex.test(email)) {
        showMessage('Please enter a valid username, email, or phone number', 'error');
        return;
    }
    
    // Password validation
    if (password.length < 6) {
        showMessage('Password must be at least 6 characters', 'error');
        return;
    }
    
    // Send login request to localStorage
    const loginBtn = document.querySelector('.login-btn');
    loginBtn.textContent = 'Logging in...';
    loginBtn.disabled = true;
    
    // Simulate processing time
    setTimeout(() => {
        // Check credentials against localStorage users
        const users = JSON.parse(localStorage.getItem('ecom_users') || '[]');
        console.log('Available users:', users);
        console.log('Trying to login with:', { username: email, password: password });
        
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

// Show message function
function showMessage(message, type) {
    // Remove existing messages
    const existingMessage = document.querySelector('.message');
    if (existingMessage) {
        existingMessage.remove();
    }
    
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${type}`;
    messageDiv.textContent = message;
    
    // Style based on type
    if (type === 'error') {
        messageDiv.style.background = 'rgba(244, 67, 54, 0.2)';
        messageDiv.style.border = '1px solid rgba(244, 67, 54, 0.5)';
        messageDiv.style.color = '#ff6b6b';
    } else {
        messageDiv.style.background = 'rgba(76, 175, 80, 0.2)';
        messageDiv.style.border = '1px solid rgba(76, 175, 80, 0.5)';
        messageDiv.style.color = '#4caf50';
    }
    
    messageDiv.style.padding = '1rem';
    messageDiv.style.borderRadius = '10px';
    messageDiv.style.marginTop = '1rem';
    messageDiv.style.textAlign = 'center';
    messageDiv.style.fontSize = '0.9rem';
    
    document.getElementById('loginForm').appendChild(messageDiv);
    
    // Auto remove after 3 seconds
    setTimeout(() => {
        messageDiv.remove();
    }, 3000);
}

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

// Check if user is already logged in
window.addEventListener('load', function() {
    // Auto-setup users if they don't exist
    setupUsersIfNotExists();
    
    const userData = localStorage.getItem('sulitbuild_user') || sessionStorage.getItem('sulitbuild_user');
    if (userData) {
        const user = JSON.parse(userData);
        const loginTime = new Date(user.loginTime);
        const now = new Date();
        const hoursDiff = (now - loginTime) / (1000 * 60 * 60);
        
        // Auto logout after 24 hours
        if (hoursDiff < 24) {
            showMessage('You are already logged in. Redirecting to dashboard...', 'success');
            setTimeout(() => {
                window.location.href = 'dashboard.html';
            }, 1500);
        } else {
            // Clear expired session
            localStorage.removeItem('sulitbuild_user');
            sessionStorage.removeItem('sulitbuild_user');
        }
    }
});

// Forgot password handler
document.querySelector('.forgot-password').addEventListener('click', function(e) {
    e.preventDefault();
    const email = document.getElementById('email').value;
    
    if (!email) {
        showMessage('Please enter your email or phone number first', 'error');
        return;
    }
    
    showMessage(`Password reset link sent to ${email}`, 'success');
});

// Register link handler
document.querySelector('.register-link').addEventListener('click', function(e) {
    e.preventDefault();
    showMessage('Registration page coming soon!', 'success');
});

// Guest link handler
document.querySelector('.guest-link').addEventListener('click', function(e) {
    e.preventDefault();
    window.location.href = 'index.html';
});
