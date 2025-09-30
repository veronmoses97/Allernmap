/**
 * AllerMap Animation Handler
 * Optimized for performance with requestAnimationFrame
 */

document.addEventListener('DOMContentLoaded', function() {
    // Add loaded class to body when page is fully loaded
    document.body.classList.add('loaded');
    
    // Check for reduced motion preference
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    
    // Only initialize heavy animations if user doesn't prefer reduced motion
    if (!prefersReducedMotion) {
        initializeAnimations();
    }
    
    // Handle visibility changes (tab switching)
    document.addEventListener('visibilitychange', handleVisibilityChange);
});

/**
 * Initialize animations with performance optimizations
 */
function initializeAnimations() {
    // Use requestAnimationFrame for smoother animations
    let lastTime = 0;
    const fps = 30;
    const interval = 1000 / fps;
    
    function animate(timestamp) {
        if (!timestamp) timestamp = 0;
        const deltaTime = timestamp - lastTime;
        
        if (deltaTime > interval) {
            // Update animations here if needed
            lastTime = timestamp - (deltaTime % interval);
        }
        
        // Only continue animating if page is visible
        if (!document.hidden) {
            requestAnimationFrame(animate);
        }
    }
    
    // Start the animation loop
    requestAnimationFrame(animate);
}

/**
 * Handle page visibility changes
 */
function handleVisibilityChange() {
    if (document.hidden) {
        // Page is hidden, pause heavy animations
        document.body.classList.remove('animating');
    } else {
        // Page is visible, resume animations
        document.body.classList.add('animating');
    }
}

// Handle window resize efficiently
let resizeTimeout;
window.addEventListener('resize', function() {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(function() {
        // Handle any responsive layout changes
    }, 100);
});

// Optimize animation performance for mobile devices
if ('connection' in navigator) {
    // If the user is on a slow connection, reduce animation intensity
    if (navigator.connection.effectiveType === 'slow-2g' || 
        navigator.connection.effectiveType === '2g' ||
        navigator.connection.saveData === true) {
        document.documentElement.classList.add('reduced-motion');
    }
}
