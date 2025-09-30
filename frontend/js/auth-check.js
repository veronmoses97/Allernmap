// Check authentication status for protected pages
document.addEventListener('DOMContentLoaded', function() {
    // List of pages where authentication is required
    const protectedPages = ['dashboard.html', 'profile.html', 'settings.html'];
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    
    // Check if current page requires authentication
    if (protectedPages.includes(currentPage)) {
        const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
        
        if (!isLoggedIn) {
            // Store the current URL to redirect back after login
            sessionStorage.setItem('redirectAfterLogin', window.location.href);
            // Redirect to login page
            window.location.href = 'login.html';
        }
    }
    
    // If on login/signup page and already logged in, redirect to dashboard
    if (['login.html', 'signup.html'].includes(currentPage)) {
        const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
        const redirectAfterLogin = sessionStorage.getItem('redirectAfterLogin');
        
        if (isLoggedIn) {
            if (redirectAfterLogin) {
                sessionStorage.removeItem('redirectAfterLogin');
                window.location.href = redirectAfterLogin;
            } else {
                window.location.href = 'dashboard.html';
            }
        }
    }
});
