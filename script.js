// Simple analytics tracking
function trackClick(platform) {
    console.log('User clicked on:', platform);
    // You can add more tracking here (Google Analytics, etc)
}

// Add click tracking to affiliate buttons
document.querySelectorAll('.affiliate-btn').forEach(button => {
    button.addEventListener('click', function() {
        const platform = this.textContent.trim();
        trackClick(platform);
    });
});

// Smooth scroll for CTA button
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// Dynamic content loading example
window.addEventListener('load', function() {
    console.log('Website loaded successfully!');
    // You can add dynamic content updates here
});

// Mobile menu toggle (if needed)
function toggleMenu() {
    console.log('Menu toggled');
}

// Intersection Observer for lazy loading animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'fadeInUp 0.6s ease forwards';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

document.querySelectorAll('.product-card, .tip').forEach(el => {
    el.style.opacity = '0';
    observer.observe(el);
});
