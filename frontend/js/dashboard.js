/**
 * Dashboard JavaScript - Handle feature navigation and interactions
 */

document.addEventListener('DOMContentLoaded', function() {
    // Initialize dashboard
    initializeDashboard();
    
    // Add hover effects to feature cards
    addFeatureCardEffects();
    
    // Load user activity data
    loadRecentActivity();
    
    // Initialize scroll animations
    initializeScrollAnimations();
});

/**
 * Initialize dashboard functionality
 */
function initializeDashboard() {
    // Check if user is logged in (in a real app, this would check authentication)
    const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
    
    if (!isLoggedIn) {
        // Redirect to login if not authenticated
        window.location.href = 'login.html';
        return;
    }
    
    // Welcome message
    const userName = localStorage.getItem('userName') || 'User';
    console.log(`Welcome back, ${userName}!`);
    
    // Initialize tooltips and interactive elements
    initializeTooltips();
}

/**
 * Navigate to specific feature page
 */
function navigateToFeature(featureName) {
    // Add loading animation
    const card = event.currentTarget;
    card.style.transform = 'scale(0.95)';
    card.style.transition = 'transform 0.2s ease';
    
    setTimeout(() => {
        switch(featureName) {
            case 'protein-analysis':
                window.location.href = 'protein-analysis.html';
                break;
            case 'regional-analysis':
                window.location.href = 'regional-analysis.html';
                break;
            case 'batch-processing':
                window.location.href = 'batch-processing.html';
                break;
            case 'community':
                window.location.href = 'community.html';
                break;
            case '3d-modeling':
                showNotification('3D Modeling feature coming soon!', 'info');
                break;
            default:
                console.log(`Feature ${featureName} not implemented yet`);
                showNotification('Feature coming soon!', 'info');
        }
    }, 200);
}

/**
 * Add interactive effects to feature cards
 */
function addFeatureCardEffects() {
    const featureCards = document.querySelectorAll('.feature-card');
    
    featureCards.forEach(card => {
        // Add hover effect
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-8px)';
            this.style.boxShadow = '0 20px 40px rgba(0, 0, 0, 0.1)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
            this.style.boxShadow = '0 4px 6px rgba(0, 0, 0, 0.05)';
        });
        
        // Add click animation
        card.addEventListener('mousedown', function() {
            this.style.transform = 'translateY(-4px) scale(0.98)';
        });
        
        card.addEventListener('mouseup', function() {
            this.style.transform = 'translateY(-8px) scale(1)';
        });
    });
}

/**
 * Show tutorial modal
 */
function showTutorial() {
    // Create tutorial modal
    const modal = document.createElement('div');
    modal.className = 'tutorial-modal';
    modal.innerHTML = `
        <div class="modal-content">
            <div class="modal-header">
                <h3>AllerMap Tutorial</h3>
                <button class="close-btn" onclick="closeTutorial()">&times;</button>
            </div>
            <div class="modal-body">
                <h4>Getting Started</h4>
                <ol>
                    <li><strong>Protein Analysis:</strong> Upload protein sequences for allergenicity prediction</li>
                    <li><strong>Regional Analysis:</strong> Explore geographic allergen patterns</li>
                    <li><strong>3D Modeling:</strong> Visualize protein structures and binding sites</li>
                    <li><strong>Batch Processing:</strong> Analyze multiple sequences simultaneously</li>
                </ol>
                <p>Each feature provides detailed reports and visualization tools to help you understand allergen patterns and risks.</p>
            </div>
            <div class="modal-footer">
                <button class="btn btn-primary" onclick="closeTutorial()">Got it!</button>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    // Add modal styles
    const style = document.createElement('style');
    style.textContent = `
        .tutorial-modal {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.5);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 10000;
            animation: fadeIn 0.3s ease;
        }
        
        .modal-content {
            background: white;
            border-radius: 12px;
            max-width: 500px;
            width: 90%;
            max-height: 80vh;
            overflow-y: auto;
            box-shadow: 0 20px 40px rgba(0, 0, 0, 0.2);
        }
        
        .modal-header {
            padding: 24px 24px 0;
            display: flex;
            justify-content: space-between;
            align-items: center;
        }
        
        .modal-body {
            padding: 24px;
        }
        
        .modal-footer {
            padding: 0 24px 24px;
            text-align: right;
        }
        
        .close-btn {
            background: none;
            border: none;
            font-size: 24px;
            cursor: pointer;
            color: #666;
        }
        
        @keyframes fadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
        }
    `;
    document.head.appendChild(style);
}

/**
 * Close tutorial modal
 */
function closeTutorial() {
    const modal = document.querySelector('.tutorial-modal');
    if (modal) {
        modal.style.animation = 'fadeOut 0.3s ease';
        setTimeout(() => {
            modal.remove();
        }, 300);
    }
}

/**
 * Load recent activity data
 */
function loadRecentActivity() {
    // Simulate loading recent activity (in a real app, this would fetch from API)
    const activities = [
        { type: 'protein', count: 3, icon: 'fas fa-dna' },
        { type: 'regional', count: 1, icon: 'fas fa-map-marked-alt' },
        { type: 'batch', count: 2, icon: 'fas fa-layer-group' }
    ];
    
    // Update activity display
    const activityItems = document.querySelectorAll('.activity-item');
    activities.forEach((activity, index) => {
        if (activityItems[index]) {
            const countSpan = activityItems[index].querySelector('span');
            if (countSpan) {
                countSpan.textContent = `${activity.count} ${activity.type === 'protein' ? 'Protein Analyses' : 
                                                              activity.type === 'regional' ? 'Regional Study' : 
                                                              'Batch Jobs'}`;
            }
        }
    });
}

/**
 * Initialize tooltips
 */
function initializeTooltips() {
    const elements = document.querySelectorAll('[data-tooltip]');
    
    elements.forEach(element => {
        element.addEventListener('mouseenter', function() {
            const tooltip = document.createElement('div');
            tooltip.className = 'tooltip';
            tooltip.textContent = this.getAttribute('data-tooltip');
            document.body.appendChild(tooltip);
            
            const rect = this.getBoundingClientRect();
            tooltip.style.left = rect.left + (rect.width / 2) - (tooltip.offsetWidth / 2) + 'px';
            tooltip.style.top = rect.top - tooltip.offsetHeight - 10 + 'px';
        });
        
        element.addEventListener('mouseleave', function() {
            const tooltip = document.querySelector('.tooltip');
            if (tooltip) {
                tooltip.remove();
            }
        });
    });
}

/**
 * Logout function
 */
function logout() {
    // Clear authentication data
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('userName');
    
    // Show logout message
    showNotification('Logged out successfully', 'success');
    
    // Redirect to login page
    setTimeout(() => {
        window.location.href = 'login.html';
    }, 1000);
}

/**
 * Show notification
 */
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    
    // Add notification styles
    const style = document.createElement('style');
    style.textContent = `
        .notification {
            position: fixed;
            top: 20px;
            right: 20px;
            padding: 12px 24px;
            border-radius: 8px;
            color: white;
            font-weight: 500;
            z-index: 10000;
            animation: slideIn 0.3s ease;
        }
        
        .notification.success { background: #38a169; }
        .notification.info { background: #3182ce; }
        .notification.warning { background: #d69e2e; }
        .notification.error { background: #e53e3e; }
        
        @keyframes slideIn {
            from { transform: translateX(100%); opacity: 0; }
            to { transform: translateX(0); opacity: 1; }
        }
    `;
    
    if (!document.querySelector('style[data-notifications]')) {
        style.setAttribute('data-notifications', 'true');
        document.head.appendChild(style);
    }
    
    document.body.appendChild(notification);
    
    // Auto remove after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 3000);
}

/**
 * Initialize scroll animations for features
 */
function initializeScrollAnimations() {
    // Create intersection observer for scroll animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, observerOptions);

    // Observe all feature sections
    const featureSections = document.querySelectorAll('.feature-section');
    featureSections.forEach(section => {
        section.classList.add('animate-ready');
        observer.observe(section);
    });

    // Add smooth scroll behavior for feature navigation
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}
