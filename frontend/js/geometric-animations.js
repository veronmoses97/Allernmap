// Geometric Animations for AllerMap
document.addEventListener('DOMContentLoaded', function() {
    initializeCubePatterns();
    initializeCubesGrid();
    initializeScrollAnimations();
    initializeNewsletterForm();
});

// Initialize geometric patterns for feature pages
function initializeGeometricPatterns(leftId, rightId) {
    const leftPattern = document.getElementById(leftId);
    const rightPattern = document.getElementById(rightId);
    
    if (leftPattern) createCubePattern(leftPattern, 'left');
    if (rightPattern) createCubePattern(rightPattern, 'right');
}

// Initialize floating particles for feature hero sections
function initializeFloatingParticles(containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;
    
    const particleCount = 20;
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        
        // Random size between 4px and 12px
        const size = Math.random() * 8 + 4;
        particle.style.width = `${size}px`;
        particle.style.height = `${size}px`;
        
        // Random horizontal position
        particle.style.left = `${Math.random() * 100}%`;
        
        // Random animation delay
        particle.style.animationDelay = `${Math.random() * 15}s`;
        
        // Random animation duration between 12-18 seconds
        particle.style.animationDuration = `${Math.random() * 6 + 12}s`;
        
        container.appendChild(particle);
    }
    
    // Initialize feature-specific animations
    initializeFeatureAnimations(containerId);
}

// Initialize feature-specific organic animations
function initializeFeatureAnimations(containerId) {
    const heroSection = document.querySelector('.feature-hero');
    const shapesContainer = heroSection?.querySelector('.hero-shapes');
    
    if (!shapesContainer) return;
    
    // Protein Analysis - DNA Helix & Protein Chains
    if (containerId === 'proteinParticles') {
        createDNAHelix(shapesContainer);
        createProteinChains(shapesContainer);
    }
    
    // Regional Analysis - Wave Lines & Map Markers
    if (containerId === 'regionalParticles') {
        createWaveLines(shapesContainer);
        createMapMarkers(shapesContainer);
    }
    
    // Batch Processing - Data Bits & Progress Lines
    if (containerId === 'batchParticles') {
        createDataBits(shapesContainer);
        createProgressLines(shapesContainer);
    }
    
    // Community - Connection Nodes & Lines
    if (containerId === 'communityParticles') {
        createConnectionNetwork(shapesContainer);
    }
}

function createDNAHelix(container) {
    for (let i = 0; i < 15; i++) {
        const strand = document.createElement('div');
        strand.className = 'dna-strand';
        strand.style.top = `${i * 50}px`;
        strand.style.right = `${Math.sin(i) * 50 + 50}px`;
        strand.style.animationDelay = `${i * 0.2}s`;
        container.appendChild(strand);
    }
    
    for (let i = 0; i < 10; i++) {
        const chain = document.createElement('div');
        chain.className = 'protein-chain';
        chain.style.top = `${Math.random() * 80 + 10}%`;
        chain.style.right = `${Math.random() * 300}px`;
        chain.style.animationDelay = `${Math.random() * 4}s`;
        container.appendChild(chain);
    }
}

function createWaveLines(container) {
    for (let i = 0; i < 4; i++) {
        const wave = document.createElement('div');
        wave.className = 'wave-line';
        container.appendChild(wave);
    }
    
    for (let i = 0; i < 8; i++) {
        const marker = document.createElement('div');
        marker.className = 'map-marker';
        marker.style.left = `${Math.random() * 80 + 10}%`;
        marker.style.top = `${Math.random() * 80 + 10}%`;
        marker.style.animationDelay = `${Math.random() * 2}s`;
        container.appendChild(marker);
    }
}

function createDataBits(container) {
    for (let i = 0; i < 12; i++) {
        const bit = document.createElement('div');
        bit.className = 'data-bit';
        bit.style.left = `${Math.random() * 20}%`;
        bit.style.top = `${Math.random() * 100}%`;
        bit.style.animationDelay = `${i * 0.5}s`;
        container.appendChild(bit);
    }
}

function createProgressLines(container) {
    for (let i = 0; i < 5; i++) {
        const line = document.createElement('div');
        line.className = 'progress-line';
        line.style.top = `${20 + i * 15}%`;
        line.style.animationDelay = `${i * 0.8}s`;
        container.appendChild(line);
    }
}

function createConnectionNetwork(container) {
    // Create nodes
    const nodePositions = [];
    for (let i = 0; i < 10; i++) {
        const node = document.createElement('div');
        node.className = 'connection-node';
        const x = Math.random() * 90 + 5;
        const y = Math.random() * 90 + 5;
        node.style.left = `${x}%`;
        node.style.top = `${y}%`;
        node.style.animationDelay = `${Math.random() * 3}s`;
        container.appendChild(node);
        nodePositions.push({x, y});
    }
    
    // Create connecting lines
    for (let i = 0; i < 6; i++) {
        const line = document.createElement('div');
        line.className = 'connection-line';
        line.style.left = `${Math.random() * 80}%`;
        line.style.top = `${Math.random() * 80}%`;
        line.style.transform = `rotate(${Math.random() * 360}deg)`;
        line.style.animationDelay = `${Math.random() * 5}s`;
        container.appendChild(line);
    }
}

// Initialize cube patterns in background
function initializeCubePatterns() {
    const leftPattern = document.getElementById('leftPattern');
    const rightPattern = document.getElementById('rightPattern');
    const newsletterPattern = document.getElementById('newsletterPattern');
    const newsletterPatternRight = document.getElementById('newsletterPatternRight');

    if (leftPattern) createCubePattern(leftPattern, 'left');
    if (rightPattern) createCubePattern(rightPattern, 'right');
    if (newsletterPattern) createCubePattern(newsletterPattern, 'newsletter-left');
    if (newsletterPatternRight) createCubePattern(newsletterPatternRight, 'newsletter-right');
}

function createCubePattern(container, type) {
    const cubeCount = 50;
    const colors = ['white', 'accent', 'accent-green', 'gray'];
    
    for (let i = 0; i < cubeCount; i++) {
        const cube = document.createElement('div');
        cube.className = 'cube';
        
        // Random positioning
        const x = Math.random() * 100;
        const y = Math.random() * 100;
        const size = Math.random() * 20 + 20; // 20-40px
        const rotation = Math.random() * 360;
        const delay = Math.random() * 10;
        
        cube.style.cssText = `
            left: ${x}%;
            top: ${y}%;
            width: ${size}px;
            height: ${size}px;
            transform: rotate(${rotation}deg);
            animation-delay: ${delay}s;
        `;
        
        // Add random color class
        if (Math.random() < 0.2) {
            cube.classList.add(colors[Math.floor(Math.random() * colors.length)]);
        }
        
        // Create cube faces
        const faces = ['front', 'back', 'right', 'left', 'top', 'bottom'];
        faces.forEach(face => {
            const faceDiv = document.createElement('div');
            faceDiv.className = `cube-face ${face}`;
            cube.appendChild(faceDiv);
        });
        
        container.appendChild(cube);
    }
}

// Initialize main cubes grid
function initializeCubesGrid() {
    const cubesGrid = document.getElementById('cubesGrid');
    if (!cubesGrid) return;
    
    const gridSize = 8;
    const totalCubes = gridSize * gridSize;
    
    // Define accent positions (similar to Coding Bio pattern)
    const accentPositions = [
        9, 10, 17, 18, 25, 26, 33, 34, // Yellow accents
        13, 14, 21, 22, 29, 30, 37, 38, // Green accents
        5, 6, 41, 42, 45, 46, 53, 54 // Gray accents
    ];
    
    for (let i = 0; i < totalCubes; i++) {
        const cube = document.createElement('div');
        cube.className = 'grid-cube';
        
        // Add accent classes based on position
        if (accentPositions.includes(i)) {
            if (i < 20) {
                cube.classList.add('accent');
            } else if (i < 40) {
                cube.classList.add('accent-green');
            } else {
                cube.classList.add('gray');
            }
        }
        
        // Add hover animation delay
        cube.style.animationDelay = `${Math.random() * 2}s`;
        
        cubesGrid.appendChild(cube);
    }
    
    // Add interactive hover effects
    const gridCubes = cubesGrid.querySelectorAll('.grid-cube');
    gridCubes.forEach((cube, index) => {
        cube.addEventListener('mouseenter', () => {
            // Animate neighboring cubes
            const row = Math.floor(index / gridSize);
            const col = index % gridSize;
            
            animateNeighbors(gridCubes, row, col, gridSize);
        });
    });
}

function animateNeighbors(cubes, row, col, gridSize) {
    const neighbors = [
        [-1, -1], [-1, 0], [-1, 1],
        [0, -1],           [0, 1],
        [1, -1],  [1, 0],  [1, 1]
    ];
    
    neighbors.forEach(([dRow, dCol]) => {
        const newRow = row + dRow;
        const newCol = col + dCol;
        
        if (newRow >= 0 && newRow < gridSize && newCol >= 0 && newCol < gridSize) {
            const neighborIndex = newRow * gridSize + newCol;
            const neighbor = cubes[neighborIndex];
            
            if (neighbor) {
                neighbor.style.transform = 'scale(1.1) rotateY(45deg)';
                setTimeout(() => {
                    neighbor.style.transform = '';
                }, 300);
            }
        }
    });
}

// Scroll animations
function initializeScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observe elements for scroll animations
    const animatedElements = document.querySelectorAll('.team-card, .about-content, .newsletter-content');
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
}

// Newsletter form handling
function initializeNewsletterForm() {
    const form = document.querySelector('.newsletter-form');
    if (!form) return;
    
    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const input = form.querySelector('.newsletter-input');
        const button = form.querySelector('.newsletter-btn');
        const email = input.value.trim();
        
        if (!isValidEmail(email)) {
            showNotification('Please enter a valid email address', 'error');
            return;
        }
        
        // Show loading state
        const originalText = button.textContent;
        button.textContent = 'Submitting...';
        button.disabled = true;
        
        try {
            // Simulate API call
            await new Promise(resolve => setTimeout(resolve, 1500));
            
            // Success
            input.value = '';
            button.textContent = 'Subscribed!';
            button.style.background = '#38a169';
            showNotification('Successfully subscribed to updates!', 'success');
            
            setTimeout(() => {
                button.textContent = originalText;
                button.style.background = '';
                button.disabled = false;
            }, 2000);
            
        } catch (error) {
            button.textContent = 'Try Again';
            button.disabled = false;
            showNotification('Something went wrong. Please try again.', 'error');
        }
    });
}

// Utility functions
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 16px 24px;
        border-radius: 8px;
        color: white;
        font-weight: 500;
        z-index: 10000;
        transform: translateX(100%);
        transition: transform 0.3s ease;
        ${type === 'success' ? 'background: #38a169;' : ''}
        ${type === 'error' ? 'background: #e53e3e;' : ''}
        ${type === 'info' ? 'background: #3182ce;' : ''}
    `;
    
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }, 3000);
}

// Smooth scrolling for navigation links
document.addEventListener('click', (e) => {
    if (e.target.matches('a[href^="#"]')) {
        e.preventDefault();
        const targetId = e.target.getAttribute('href').substring(1);
        const targetElement = document.getElementById(targetId);
        
        if (targetElement) {
            const offsetTop = targetElement.offsetTop - 80; // Account for fixed navbar
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    }
});

// Parallax effect for floating elements
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const parallaxElements = document.querySelectorAll('.floating-circle');
    
    parallaxElements.forEach((element, index) => {
        const speed = 0.5 + (index * 0.1);
        const yPos = -(scrolled * speed);
        element.style.transform = `translateY(${yPos}px)`;
    });
});

// Add dynamic cube animations on page load
window.addEventListener('load', () => {
    const cubes = document.querySelectorAll('.cube');
    cubes.forEach((cube, index) => {
        setTimeout(() => {
            cube.style.opacity = '1';
            cube.style.transform += ' scale(1)';
        }, index * 50);
    });
});

// Performance optimization: Pause animations when tab is not visible
document.addEventListener('visibilitychange', () => {
    const cubes = document.querySelectorAll('.cube, .grid-cube');
    cubes.forEach(cube => {
        if (document.hidden) {
            cube.style.animationPlayState = 'paused';
        } else {
            cube.style.animationPlayState = 'running';
        }
    });
});
