// About Page JavaScript

// Initialize page functionality
document.addEventListener('DOMContentLoaded', function() {
    initScrollAnimations();
    initCounters();
    initTeamCardAnimations();
});

// Initialize scroll-based animations
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.2,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in-up');
                
                // Trigger counter animation for statistics
                if (entry.target.classList.contains('statistics-section')) {
                    animateCounters();
                }
                
                // Add staggered animation for team cards
                if (entry.target.classList.contains('our-team')) {
                    animateTeamCards();
                }
                
                // Add staggered animation for feature cards
                if (entry.target.classList.contains('why-different')) {
                    animateFeatureCards();
                }
            }
        });
    }, observerOptions);

    // Observe sections for animation
    const sections = document.querySelectorAll('.company-story, .mission-vision, .our-team, .statistics-section, .why-different, .testimonials');
    sections.forEach(section => {
        observer.observe(section);
    });
}

// Initialize counter animations
function initCounters() {
    // This will be triggered by the intersection observer
}

// Animate counter numbers
function animateCounters() {
    const counters = document.querySelectorAll('.counter');
    
    counters.forEach(counter => {
        const target = parseInt(counter.getAttribute('data-target'));
        const duration = 2000; // 2 seconds
        const increment = target / (duration / 16); // 60 FPS
        let current = 0;
        
        const updateCounter = () => {
            current += increment;
            if (current < target) {
                counter.textContent = Math.floor(current).toLocaleString();
                requestAnimationFrame(updateCounter);
            } else {
                counter.textContent = target.toLocaleString();
                if (target >= 1000) {
                    counter.textContent = formatNumber(target);
                }
            }
        };
        
        counter.classList.add('animate-counter');
        updateCounter();
    });
}

// Format large numbers
function formatNumber(num) {
    if (num >= 100000) {
        return Math.floor(num / 1000) + 'K+';
    } else if (num >= 1000) {
        return (num / 1000).toFixed(0) + 'K+';
    }
    return num.toLocaleString();
}

// Animate team cards with stagger effect
function animateTeamCards() {
    const teamCards = document.querySelectorAll('.team-card');
    
    teamCards.forEach((card, index) => {
        setTimeout(() => {
            card.style.opacity = '0';
            card.style.transform = 'translateY(30px)';
            card.style.transition = 'all 0.6s ease';
            
            setTimeout(() => {
                card.style.opacity = '1';
                card.style.transform = 'translateY(0)';
            }, 50);
        }, index * 150);
    });
}

// Animate feature cards with stagger effect
function animateFeatureCards() {
    const featureCards = document.querySelectorAll('.feature-card');
    
    featureCards.forEach((card, index) => {
        setTimeout(() => {
            card.style.opacity = '0';
            card.style.transform = 'translateY(30px) scale(0.9)';
            card.style.transition = 'all 0.6s ease';
            
            setTimeout(() => {
                card.style.opacity = '1';
                card.style.transform = 'translateY(0) scale(1)';
            }, 50);
        }, index * 100);
    });
}

// Initialize team card hover effects
function initTeamCardAnimations() {
    const teamCards = document.querySelectorAll('.team-card');
    
    teamCards.forEach(card => {
        const img = card.querySelector('.team-image img');
        const socialLinks = card.querySelectorAll('.social-links a');
        
        card.addEventListener('mouseenter', function() {
            // Add pulse effect to image
            img.style.animation = 'pulse 0.6s ease';
            
            // Animate social links
            socialLinks.forEach((link, index) => {
                setTimeout(() => {
                    link.style.transform = 'translateY(-3px) scale(1.1)';
                    link.style.transition = 'all 0.3s ease';
                }, index * 50);
            });
        });
        
        card.addEventListener('mouseleave', function() {
            // Reset image animation
            img.style.animation = '';
            
            // Reset social links
            socialLinks.forEach(link => {
                link.style.transform = '';
            });
        });
    });
}

// Testimonial carousel functionality (if needed)
function initTestimonialCarousel() {
    const testimonials = document.querySelectorAll('.testimonial-card');
    let currentTestimonial = 0;
    
    // Auto-rotate testimonials every 5 seconds (optional)
    setInterval(() => {
        testimonials[currentTestimonial].style.opacity = '0.7';
        currentTestimonial = (currentTestimonial + 1) % testimonials.length;
        testimonials[currentTestimonial].style.opacity = '1';
    }, 5000);
}

// Smooth scroll to sections
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }
}

// Add click handlers for internal navigation (if any)
function initInternalNavigation() {
    const navLinks = document.querySelectorAll('a[href^="#"]');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            scrollToSection(targetId);
        });
    });
}

// Mission/Vision card interactions
function initMissionVisionCards() {
    const cards = document.querySelectorAll('.mission-vision .card');
    
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            // Add subtle scale and glow effect
            this.style.transform = 'translateY(-8px) scale(1.02)';
            this.style.boxShadow = '0 25px 50px rgba(59, 130, 246, 0.15)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = '';
            this.style.boxShadow = '';
        });
    });
}

// Statistics section enhancements
function enhanceStatisticsSection() {
    const statsSection = document.querySelector('.statistics-section');
    
    if (statsSection) {
        // Add subtle parallax effect
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            const sectionTop = statsSection.offsetTop;
            const sectionHeight = statsSection.offsetHeight;
            const windowHeight = window.innerHeight;
            
            if (scrolled > sectionTop - windowHeight && scrolled < sectionTop + sectionHeight) {
                const parallax = (scrolled - sectionTop) * 0.5;
                statsSection.style.backgroundPosition = `center ${parallax}px`;
            }
        });
    }
}

// Add pulse animation keyframes dynamically
function addPulseAnimation() {
    const style = document.createElement('style');
    style.textContent = `
        @keyframes pulse {
            0% { transform: scale(1); }
            50% { transform: scale(1.05); }
            100% { transform: scale(1); }
        }
        
        .pulse {
            animation: pulse 0.6s ease;
        }
    `;
    document.head.appendChild(style);
}

// Initialize all enhancements
function initAllEnhancements() {
    addPulseAnimation();
    initInternalNavigation();
    initMissionVisionCards();
    enhanceStatisticsSection();
    
    // Optional: Initialize testimonial carousel
    // initTestimonialCarousel();
}

// Call enhancements after DOM load
document.addEventListener('DOMContentLoaded', initAllEnhancements);

// Handle window resize for responsive adjustments
window.addEventListener('resize', function() {
    // Reset any transforms on mobile
    if (window.innerWidth <= 768) {
        const cards = document.querySelectorAll('.team-card, .feature-card, .testimonial-card');
        cards.forEach(card => {
            card.style.transform = '';
        });
    }
});

// Export functions for potential external use
window.AboutPageFunctions = {
    scrollToSection,
    animateCounters,
    animateTeamCards,
    animateFeatureCards
};