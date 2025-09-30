// Authentication JavaScript
document.addEventListener('DOMContentLoaded', function() {
    // Add fade-in animation to auth card
    const authCard = document.querySelector('.auth-card');
    if (authCard) {
        authCard.classList.add('fade-in');
    }

    // Initialize form handlers
    initializeLoginForm();
    initializeSignupForm();
    initializePasswordStrength();
    initializeNewsletterForm();
});

    // Login Form Handler
    function initializeLoginForm() {
        const loginForm = document.getElementById('loginForm');
        if (!loginForm) return;

        loginForm.addEventListener('submit', async function(e) {
            e.preventDefault();
            
            const email = document.getElementById('email').value.trim();
            const password = document.getElementById('password').value;
            const remember = document.getElementById('remember').checked;
            const submitBtn = this.querySelector('button[type="submit"]');

            // Clear previous errors
            clearErrors();

            // Basic validation
            if (!email || !password) {
                showError('general', 'Please fill in all fields');
                return;
            }

            if (!validateEmail(email)) {
                showError('email', 'Please enter a valid email address');
                return;
            }

            // Show loading state
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Signing in...';
            submitBtn.disabled = true;

            try {
                // Simulate API call (replace with actual backend integration)
                await simulateLogin(email, password, remember);
                
                // Store login state in localStorage
                localStorage.setItem('isLoggedIn', 'true');
                localStorage.setItem('userEmail', email);
                
                // Show success message
                showSuccess('Login successful! Redirecting to dashboard...');
                
                // Redirect after a short delay
                setTimeout(() => {
                    window.location.href = 'dashboard.html';
                }, 1500);

            } catch (error) {
                showError('general', error.message || 'Login failed. Please try again.');
                submitBtn.innerHTML = '<span>Sign In</span><i class="fas fa-arrow-right"></i>';
                submitBtn.disabled = false;
            }
        });
    }

// Signup Form Handler
function initializeSignupForm() {
    const signupForm = document.getElementById('signupForm');
    if (!signupForm) return;

    signupForm.addEventListener('submit', async function(e) {
        e.preventDefault();
        
        const submitBtn = signupForm.querySelector('button[type="submit"]');
        const formData = new FormData(signupForm);
        const data = Object.fromEntries(formData.entries());

        // Validate form
        if (!validateSignupForm(data)) return;

        // Show loading state
        submitBtn.classList.add('loading');
        submitBtn.disabled = true;

        try {
            // Simulate API call (replace with actual backend integration)
            await simulateSignup(data);
            
            // Success - redirect to login
            showSuccess('Account created successfully! Please check your email to verify your account.');
            setTimeout(() => {
                window.location.href = 'login.html';
            }, 2000);

        } catch (error) {
            showError('general', error.message);
        } finally {
            submitBtn.classList.remove('loading');
            submitBtn.disabled = false;
        }
    });
}

// Password Toggle Functionality
function togglePassword(inputId = 'password') {
    const input = document.getElementById(inputId);
    const icon = inputId === 'password' ? document.getElementById('toggleIcon') : 
                 inputId === 'confirmPassword' ? document.getElementById('toggleIcon2') : 
                 document.getElementById('toggleIcon1');
    
    if (input.type === 'password') {
        input.type = 'text';
        icon.classList.remove('fa-eye');
        icon.classList.add('fa-eye-slash');
    } else {
        input.type = 'password';
        icon.classList.remove('fa-eye-slash');
        icon.classList.add('fa-eye');
    }
}

// Password Strength Checker
function initializePasswordStrength() {
    const passwordInput = document.getElementById('password');
    const strengthFill = document.getElementById('strengthFill');
    const strengthText = document.getElementById('strengthText');
    
    if (!passwordInput || !strengthFill || !strengthText) return;

    passwordInput.addEventListener('input', function() {
        const password = this.value;
        const strength = calculatePasswordStrength(password);
        
        updatePasswordStrengthUI(strength, strengthFill, strengthText);
    });
}

function calculatePasswordStrength(password) {
    let score = 0;
    let feedback = [];

    if (password.length >= 8) score += 25;
    else feedback.push('At least 8 characters');

    if (/[a-z]/.test(password)) score += 25;
    else feedback.push('Lowercase letter');

    if (/[A-Z]/.test(password)) score += 25;
    else feedback.push('Uppercase letter');

    if (/[0-9]/.test(password)) score += 25;
    else feedback.push('Number');

    if (/[^A-Za-z0-9]/.test(password)) score += 25;
    else feedback.push('Special character');

    return { score: Math.min(score, 100), feedback };
}

function updatePasswordStrengthUI(strength, fillElement, textElement) {
    const { score, feedback } = strength;
    
    fillElement.style.width = `${score}%`;
    
    if (score < 25) {
        fillElement.style.background = '#f56565';
        textElement.textContent = 'Weak password';
        textElement.style.color = '#f56565';
    } else if (score < 50) {
        fillElement.style.background = '#ed8936';
        textElement.textContent = 'Fair password';
        textElement.style.color = '#ed8936';
    } else if (score < 75) {
        fillElement.style.background = '#38b2ac';
        textElement.textContent = 'Good password';
        textElement.style.color = '#38b2ac';
    } else {
        fillElement.style.background = '#48bb78';
        textElement.textContent = 'Strong password';
        textElement.style.color = '#48bb78';
    }
}

// Form Validation
function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function validateSignupForm(data) {
    let isValid = true;

    // Clear previous errors
    clearErrors();

    // Validate required fields
    if (!data.firstName.trim()) {
        showError('firstName', 'First name is required');
        isValid = false;
    }

    if (!data.lastName.trim()) {
        showError('lastName', 'Last name is required');
        isValid = false;
    }

    if (!validateEmail(data.email)) {
        showError('email', 'Please enter a valid email address');
        isValid = false;
    }

    if (data.password.length < 8) {
        showError('password', 'Password must be at least 8 characters');
        isValid = false;
    }

    if (data.password !== data.confirmPassword) {
        showError('confirmPassword', 'Passwords do not match');
        isValid = false;
    }

    if (!document.getElementById('terms').checked) {
        showError('terms', 'You must agree to the terms and conditions');
        isValid = false;
    }

    return isValid;
}

// Error Handling
function showError(fieldId, message) {
    const field = document.getElementById(fieldId);
    if (!field) return;

    // Add error class to input
    field.classList.add('error');

    // Remove existing error message
    const existingError = field.parentNode.querySelector('.error-message');
    if (existingError) {
        existingError.remove();
    }

    // Add new error message
    const errorDiv = document.createElement('div');
    errorDiv.className = 'error-message';
    errorDiv.innerHTML = `<i class="fas fa-exclamation-circle"></i> ${message}`;
    
    if (field.parentNode.classList.contains('input-wrapper')) {
        field.parentNode.parentNode.appendChild(errorDiv);
    } else {
        field.parentNode.appendChild(errorDiv);
    }

    // Remove error on input
    field.addEventListener('input', function() {
        this.classList.remove('error');
        const errorMsg = this.parentNode.querySelector('.error-message') || 
                        this.parentNode.parentNode.querySelector('.error-message');
        if (errorMsg) {
            errorMsg.remove();
        }
    }, { once: true });
}

function showSuccess(message) {
    // Create success notification
    const notification = document.createElement('div');
    notification.className = 'success-notification';
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas fa-check-circle"></i>
            <span>${message}</span>
        </div>
    `;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: #48bb78;
        color: white;
        padding: 15px 20px;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        z-index: 10000;
        animation: slideIn 0.3s ease-out;
    `;
    
    document.body.appendChild(notification);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease-out';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

function clearErrors() {
    const errorInputs = document.querySelectorAll('.error');
    const errorMessages = document.querySelectorAll('.error-message');
    
    errorInputs.forEach(input => input.classList.remove('error'));
    errorMessages.forEach(msg => msg.remove());
}

// Newsletter Form
function initializeNewsletterForm() {
    const newsletterForm = document.querySelector('.newsletter-form');
    if (!newsletterForm) return;

    const input = newsletterForm.querySelector('.newsletter-input');
    const button = newsletterForm.querySelector('.newsletter-btn');

    button.addEventListener('click', async function() {
        const email = input.value.trim();
        
        if (!validateEmail(email)) {
            input.style.borderColor = '#f56565';
            return;
        }

        button.textContent = 'Subscribing...';
        button.disabled = true;

        try {
            // Simulate API call
            await new Promise(resolve => setTimeout(resolve, 1000));
            
            input.value = '';
            button.textContent = 'Subscribed!';
            button.style.background = '#48bb78';
            
            setTimeout(() => {
                button.textContent = 'Subscribe';
                button.style.background = '';
                button.disabled = false;
            }, 2000);
            
        } catch (error) {
            button.textContent = 'Try Again';
            button.disabled = false;
        }
    });

    input.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            button.click();
        }
    });
}

// Social Login Handlers
document.addEventListener('click', function(e) {
    if (e.target.closest('.social-btn.google')) {
        handleGoogleLogin();
    } else if (e.target.closest('.social-btn.github')) {
        handleGithubLogin();
    }
});

function handleGoogleLogin() {
    // Simulate Google OAuth (replace with actual implementation)
    showSuccess('Google login will be implemented with backend integration');
}

function handleGithubLogin() {
    // Simulate GitHub OAuth (replace with actual implementation)
    showSuccess('GitHub login will be implemented with backend integration');
}

// Simulate API calls (replace with actual backend integration)
async function simulateLogin(email, password, remember) {
    return new Promise((resolve, reject) => {
        // Simulate API call delay
        setTimeout(() => {
            // Demo credentials
            if ((email === 'demo@allermap.com' || email === 'demo') && password === 'demo123') {
                // Store user data in localStorage
                localStorage.setItem('isLoggedIn', 'true');
                localStorage.setItem('userEmail', email);
                localStorage.setItem('allermap_user', JSON.stringify({
                    email: email,
                    name: email.split('@')[0],
                    remember: remember
                }));
                
                if (remember) {
                    localStorage.setItem('rememberMe', 'true');
                }
                resolve({ success: true });
            } else {
                reject(new Error('Invalid email or password. Try demo@allermap.com / demo123'));
            }
        }, 1000);
    });
}

async function simulateSignup(data) {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Simulate email already exists
    if (data.email === 'existing@test.com') {
        throw new Error('An account with this email already exists.');
    }
    
    // Success
    return { success: true, message: 'Account created successfully' };
}

// Add CSS animations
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
    
    .notification-content {
        display: flex;
        align-items: center;
        gap: 10px;
    }
`;
document.head.appendChild(style);
