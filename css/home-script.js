/* A.K. School Uniforms - Home Page JavaScript */

document.addEventListener('DOMContentLoaded', function() {
    initHomeSlider();
    initCounterAnimation();
    loadFeaturedProducts();
    initProductCards();
});

// Initialize home page slider
function initHomeSlider() {
    const carousel = document.getElementById('heroCarousel');
    if (carousel) {
        // Auto-play carousel
        const bsCarousel = new bootstrap.Carousel(carousel, {
            interval: 5000,
            ride: 'carousel'
        });
        
        // Pause on hover
        carousel.addEventListener('mouseenter', () => {
            bsCarousel.pause();
        });
        
        carousel.addEventListener('mouseleave', () => {
            bsCarousel.cycle();
        });
    }
}

// Initialize counter animation for statistics
function initCounterAnimation() {
    const counters = document.querySelectorAll('.stat-number');
    const speed = 200;
    
    const observerOptions = {
        threshold: 0.7
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counter = entry.target;
                const target = parseInt(counter.getAttribute('data-target'));
                let count = 0;
                const increment = target / speed;
                
                const updateCount = () => {
                    count += increment;
                    if (count < target) {
                        counter.textContent = Math.ceil(count).toLocaleString();
                        requestAnimationFrame(updateCount);
                    } else {
                        counter.textContent = target.toLocaleString();
                        if (target === 98) {
                            counter.textContent = target + '%';
                        }
                    }
                };
                
                updateCount();
                observer.unobserve(counter);
            }
        });
    }, observerOptions);
    
    counters.forEach(counter => {
        observer.observe(counter);
    });
}

// Load featured products data
function loadFeaturedProducts() {
    const featuredProducts = [
        {
            id: 'shirt-boys',
            name: 'Boys School Shirt',
            price: '₹180 - ₹220',
            minOrder: 50,
            image: 'https://images.unsplash.com/photo-1594736797933-d0401ba2fe65?w=300&h=200&fit=crop',
            category: 'school-uniforms'
        },
        {
            id: 'shirt-girls',
            name: 'Girls School Shirt',
            price: '₹160 - ₹200',
            minOrder: 50,
            image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=300&h=200&fit=crop',
            category: 'school-uniforms'
        },
        {
            id: 'trousers',
            name: 'School Trousers',
            price: '₹250 - ₹320',
            minOrder: 50,
            image: 'https://images.unsplash.com/photo-1556740749-887f6717d7e4?w=300&h=200&fit=crop',
            category: 'school-uniforms'
        },
        {
            id: 'skirts',
            name: 'School Skirts',
            price: '₹200 - ₹280',
            minOrder: 50,
            image: 'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=300&h=200&fit=crop',
            category: 'school-uniforms'
        },
        {
            id: 'sports-tshirt',
            name: 'Sports T-Shirts',
            price: '₹120 - ₹180',
            minOrder: 30,
            image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=300&h=200&fit=crop',
            category: 'sports-wear'
        },
        {
            id: 'tracksuits',
            name: 'Track Suits',
            price: '₹450 - ₹600',
            minOrder: 25,
            image: 'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=300&h=200&fit=crop',
            category: 'sports-wear'
        },
        {
            id: 'polo-tshirt',
            name: 'Polo T-Shirts',
            price: '₹140 - ₹200',
            minOrder: 30,
            image: 'https://images.unsplash.com/photo-1556740749-887f6717d7e4?w=300&h=200&fit=crop',
            category: 'custom-tshirts'
        },
        {
            id: 'custom-tshirt',
            name: 'Custom T-Shirts',
            price: '₹100 - ₹160',
            minOrder: 25,
            image: 'https://images.unsplash.com/photo-1594736797933-d0401ba2fe65?w=300&h=200&fit=crop',
            category: 'custom-tshirts'
        }
    ];
    
    // Store products data globally for use in other functions
    window.featuredProducts = featuredProducts;
    
    // Log products data (for development)
    console.log('Featured Products Loaded:', featuredProducts);
}

// Initialize product cards functionality
function initProductCards() {
    const productCards = document.querySelectorAll('.product-card');
    
    productCards.forEach(card => {
        // Add hover effects
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-8px)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
        
        // Add click tracking
        const getProductBtn = card.querySelector('.btn-get-product');
        if (getProductBtn) {
            getProductBtn.addEventListener('click', function(e) {
                e.preventDefault();
                
                // Get product details from the card
                const productName = card.querySelector('.card-title').textContent;
                const productPrice = card.querySelector('.price').textContent;
                const productImage = card.querySelector('.card-img-top').src;
                
                // Track the click
                trackProductInquiry(productName);
                
                // The openProductInquiry function is called via onclick attribute
            });
        }
    });
}

// Track product inquiry for analytics
function trackProductInquiry(productName) {
    console.log('Product Inquiry Tracked:', productName);
    
    // Here you can add analytics tracking code
    // Example: Google Analytics, Facebook Pixel, etc.
    
    if (typeof gtag !== 'undefined') {
        gtag('event', 'product_inquiry', {
            'event_category': 'engagement',
            'event_label': productName,
            'value': 1
        });
    }
}

// Handle service card clicks
function handleServiceClick(serviceName) {
    console.log('Service Clicked:', serviceName);
    
    // Redirect to products page with filter
    const serviceUrls = {
        'School Uniforms': 'products.html?filter=school-uniforms',
        'Sports Wear': 'products.html?filter=sports-wear',
        'Custom T-Shirts': 'products.html?filter=custom-tshirts',
        'Bulk Orders': 'contact.html'
    };
    
    const url = serviceUrls[serviceName] || 'products.html';
    window.location.href = url;
}

// Newsletter subscription
function subscribeNewsletter() {
    const emailInput = document.getElementById('newsletterEmail');
    if (!emailInput) return;
    
    const email = emailInput.value.trim();
    
    if (!email) {
        showErrorMessage('Please enter your email address');
        return;
    }
    
    if (!isValidEmail(email)) {
        showErrorMessage('Please enter a valid email address');
        return;
    }
    
    // Show loading state
    const submitBtn = document.querySelector('#newsletterForm button[type="submit"]');
    if (submitBtn) {
        const originalText = submitBtn.innerHTML;
        submitBtn.innerHTML = '<span class="loading"></span> Subscribing...';
        submitBtn.disabled = true;
        
        // Simulate subscription (replace with actual API call)
        setTimeout(() => {
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
            emailInput.value = '';
            showSuccessMessage('Thank you for subscribing to our newsletter!');
        }, 2000);
    }
}

// Quick inquiry functionality
function openQuickInquiry() {
    const quickInquiryModal = document.getElementById('quickInquiryModal');
    if (!quickInquiryModal) {
        createQuickInquiryModal();
    }
    
    const modal = new bootstrap.Modal(document.getElementById('quickInquiryModal'));
    modal.show();
}

// Create quick inquiry modal
function createQuickInquiryModal() {
    const modalHTML = `
        <div class="modal fade" id="quickInquiryModal" tabindex="-1" aria-labelledby="quickInquiryModalLabel" aria-hidden="true">
            <div class="modal-dialog">
                <div class="modal-content">
                    <div class="modal-header bg-primary-custom text-white">
                        <h5 class="modal-title" id="quickInquiryModalLabel">Quick Inquiry</h5>
                        <button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal" aria-label="Close"></button>
                    </div>
                    <div class="modal-body">
                        <form id="quickInquiryForm">
                            <div class="mb-3">
                                <label for="quickInquiryName" class="form-label">Your Name *</label>
                                <input type="text" class="form-control" id="quickInquiryName" required>
                            </div>
                            <div class="mb-3">
                                <label for="quickInquiryPhone" class="form-label">Phone Number *</label>
                                <input type="tel" class="form-control" id="quickInquiryPhone" required>
                            </div>
                            <div class="mb-3">
                                <label for="quickInquiryEmail" class="form-label">Email Address</label>
                                <input type="email" class="form-control" id="quickInquiryEmail">
                            </div>
                            <div class="mb-3">
                                <label for="quickInquiryRequirement" class="form-label">Your Requirement *</label>
                                <select class="form-select" id="quickInquiryRequirement" required>
                                    <option value="">Select Requirement</option>
                                    <option value="school-uniforms">School Uniforms</option>
                                    <option value="sports-wear">Sports Wear</option>
                                    <option value="custom-tshirts">Custom T-Shirts</option>
                                    <option value="bulk-orders">Bulk Orders</option>
                                </select>
                            </div>
                            <div class="mb-3">
                                <label for="quickInquiryMessage" class="form-label">Message</label>
                                <textarea class="form-control" id="quickInquiryMessage" rows="3" placeholder="Tell us about your requirements..."></textarea>
                            </div>
                        </form>
                    </div>
                    <div class="modal-footer">
                        <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Close</button>
                        <button type="button" class="btn btn-primary" onclick="submitQuickInquiry()">Send Inquiry</button>
                        <button type="button" class="btn btn-accent" onclick="openWhatsAppQuickInquiry()">
                            <i class="fab fa-whatsapp"></i> WhatsApp
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    document.body.insertAdjacentHTML('beforeend', modalHTML);
}

// Submit quick inquiry
function submitQuickInquiry() {
    const form = document.getElementById('quickInquiryForm');
    if (!validateForm('quickInquiryForm')) {
        return;
    }
    
    const formData = new FormData(form);
    const inquiryData = {};
    
    for (let [key, value] of formData.entries()) {
        inquiryData[key] = value;
    }
    
    const submitBtn = document.querySelector('#quickInquiryModal .btn-primary');
    const originalText = submitBtn.innerHTML;
    submitBtn.innerHTML = '<span class="loading"></span> Sending...';
    submitBtn.disabled = true;
    
    // Simulate form submission
    setTimeout(() => {
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
        
        showSuccessMessage('Your inquiry has been sent successfully!');
        
        const modal = bootstrap.Modal.getInstance(document.getElementById('quickInquiryModal'));
        modal.hide();
        form.reset();
        
        console.log('Quick Inquiry Data:', inquiryData);
    }, 2000);
}

// Open WhatsApp quick inquiry
function openWhatsAppQuickInquiry() {
    const form = document.getElementById('quickInquiryForm');
    const name = form.querySelector('#quickInquiryName').value || 'Customer';
    const requirement = form.querySelector('#quickInquiryRequirement').value || 'General Inquiry';
    const message = form.querySelector('#quickInquiryMessage').value || '';
    
    const whatsappMessage = `Hi! I'm ${name} and I'm interested in ${requirement}. ${message ? message : 'Please share more details about your products and pricing.'}`;
    
    const whatsappURL = `https://wa.me/9199583802690?text=${encodeURIComponent(whatsappMessage)}`;
    window.open(whatsappURL, '_blank');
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

// Initialize lazy loading for images
function initLazyLoading() {
    const images = document.querySelectorAll('img[data-src]');
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('lazy');
                imageObserver.unobserve(img);
            }
        });
    });
    
    images.forEach(img => imageObserver.observe(img));
}

// Handle CTA button clicks
function handleCTAClick(action) {
    switch(action) {
        case 'get-quote':
            window.location.href = 'contact.html';
            break;
        case 'view-products':
            window.location.href = 'products.html';
            break;
        case 'whatsapp':
            openWhatsAppChat();
            break;
        default:
            console.log('Unknown CTA action:', action);
    }
}

// Initialize testimonials carousel (if added)
function initTestimonialsCarousel() {
    const testimonialsCarousel = document.getElementById('testimonialsCarousel');
    if (testimonialsCarousel) {
        new bootstrap.Carousel(testimonialsCarousel, {
            interval: 4000,
            ride: 'carousel'
        });
    }
}

// Preload critical images
function preloadCriticalImages() {
    const criticalImages = [
        'https://images.unsplash.com/photo-1594736797933-d0401ba2fe65?w=600&h=400&fit=crop',
        'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600&h=400&fit=crop',
        'https://images.unsplash.com/photo-1556740749-887f6717d7e4?w=600&h=400&fit=crop'
    ];
    
    criticalImages.forEach(imageSrc => {
        const img = new Image();
        img.src = imageSrc;
    });
}