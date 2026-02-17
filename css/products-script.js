// Products Page JavaScript

// Product data
const products = {
    'school-shirts': {
        name: 'School Shirts',
        image: 'https://via.placeholder.com/300x300?text=School+Shirt',
        description: 'Premium cotton school shirts available in various colors. Durable, comfortable, and perfect for daily school use.',
        minOrder: 50,
        category: 'uniforms'
    },
    'school-pants': {
        name: 'School Pants',
        image: 'https://via.placeholder.com/300x300?text=School+Pants',
        description: 'Durable formal pants for schools. Made with high-quality fabric that maintains shape and color.',
        minOrder: 50,
        category: 'uniforms'
    },
    'sports-jersey': {
        name: 'Sports Jersey',
        image: 'https://via.placeholder.com/300x300?text=Sports+Jersey',
        description: 'Breathable sports uniforms for various sports activities. Moisture-wicking fabric for comfort.',
        minOrder: 25,
        category: 'sportswear'
    },
    'custom-tshirts': {
        name: 'Custom T-Shirts',
        image: 'https://via.placeholder.com/300x300?text=Custom+T-Shirt',
        description: 'Personalized t-shirts with custom logo printing or embroidery. Various colors and sizes available.',
        minOrder: 100,
        category: 'tshirts'
    },
    'school-skirts': {
        name: 'School Skirts',
        image: 'https://via.placeholder.com/300x300?text=School+Skirt',
        description: 'Comfortable pleated skirts for school uniforms. Available in various lengths and colors.',
        minOrder: 50,
        category: 'uniforms'
    },
    'school-ties': {
        name: 'School Ties',
        image: 'https://via.placeholder.com/300x300?text=School+Tie',
        description: 'Premium quality school ties with custom patterns and colors. Durable and elegant design.',
        minOrder: 25,
        category: 'accessories'
    },
    'track-suits': {
        name: 'Track Suits',
        image: 'https://via.placeholder.com/300x300?text=Track+Suit',
        description: 'Complete sports track suits for schools and sports teams. Comfortable and durable material.',
        minOrder: 30,
        category: 'sportswear'
    },
    'school-bags': {
        name: 'School Bags',
        image: 'https://via.placeholder.com/300x300?text=School+Bag',
        description: 'Durable school backpacks with multiple compartments. Water-resistant and ergonomic design.',
        minOrder: 20,
        category: 'accessories'
    }
};

// Initialize page
document.addEventListener('DOMContentLoaded', function() {
    initializeFilters();
    setupInquiryForm();
    addAnimations();
});

// Filter products function
function filterProducts(category) {
    const productItems = document.querySelectorAll('.product-item');
    const filterButtons = document.querySelectorAll('.filter-buttons .btn');
    
    // Update active button
    filterButtons.forEach(btn => {
        btn.classList.remove('active');
    });
    document.querySelector(`[data-filter="${category}"]`).classList.add('active');
    
    // Filter products with animation
    productItems.forEach(item => {
        const itemCategory = item.getAttribute('data-category');
        
        if (category === 'all' || itemCategory === category) {
            item.style.display = 'block';
            setTimeout(() => {
                item.classList.add('animate-fade-in');
            }, 100);
        } else {
            item.classList.add('fade-out');
            setTimeout(() => {
                item.style.display = 'none';
                item.classList.remove('fade-out');
            }, 300);
        }
    });
}

// Open product inquiry modal
function openProductInquiry(productId) {
    const product = products[productId];
    if (!product) return;
    
    // Populate modal with product data
    document.getElementById('modalProductImage').src = product.image;
    document.getElementById('modalProductName').textContent = product.name;
    document.getElementById('modalProductDescription').textContent = product.description;
    document.getElementById('productName').value = product.name;
    document.getElementById('quantity').min = product.minOrder;
    document.getElementById('quantity').placeholder = `Minimum ${product.minOrder} pieces`;
    
    // Set current date as minimum delivery date
    const today = new Date();
    const minDate = new Date(today.getTime() + (7 * 24 * 60 * 60 * 1000)); // 7 days from now
    document.getElementById('deliveryDate').min = minDate.toISOString().split('T')[0];
    
    // Show modal
    const modal = new bootstrap.Modal(document.getElementById('productInquiryModal'));
    modal.show();
    
    // Store current product ID
    window.currentProductId = productId;
}

// Setup inquiry form
function setupInquiryForm() {
    const form = document.getElementById('productInquiryForm');
    if (!form) return;
    
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        submitInquiryForm();
    });
}

// Submit inquiry form
function submitInquiryForm() {
    const form = document.getElementById('productInquiryForm');
    const formData = new FormData(form);
    
    // Validate form
    if (!form.checkValidity()) {
        form.reportValidity();
        return;
    }
    
    // Get form data
    const inquiryData = {
        productName: document.getElementById('productName').value,
        quantity: document.getElementById('quantity').value,
        sizes: Array.from(document.getElementById('sizes').selectedOptions).map(option => option.value),
        customBranding: document.getElementById('customBranding').value,
        organizationName: document.getElementById('organizationName').value,
        contactPerson: document.getElementById('contactPerson').value,
        phoneNumber: document.getElementById('phoneNumber').value,
        emailAddress: document.getElementById('emailAddress').value,
        deliveryAddress: document.getElementById('deliveryAddress').value,
        deliveryDate: document.getElementById('deliveryDate').value,
        budgetRange: document.getElementById('budgetRange').value,
        additionalRequirements: document.getElementById('additionalRequirements').value
    };
    
    // Show loading state
    const submitBtn = form.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin me-2"></i>Sending...';
    submitBtn.disabled = true;
    
    // Simulate form submission (replace with actual API call)
    setTimeout(() => {
        // Reset button
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
        
        // Show success message
        showSuccessMessage('Inquiry sent successfully! We will contact you within 24 hours.');
        
        // Close modal
        const modal = bootstrap.Modal.getInstance(document.getElementById('productInquiryModal'));
        modal.hide();
        
        // Reset form
        form.reset();
        
        // Log inquiry data (in real implementation, send to server)
        console.log('Inquiry Data:', inquiryData);
        
        // Send email notification (placeholder)
        sendEmailInquiry(inquiryData);
        
    }, 2000);
}

// Send WhatsApp inquiry
function sendWhatsAppInquiry() {
    const productName = document.getElementById('productName').value;
    const quantity = document.getElementById('quantity').value;
    const organizationName = document.getElementById('organizationName').value;
    const contactPerson = document.getElementById('contactPerson').value;
    
    const message = `Hi! I'm interested in wholesale inquiry:
Product: ${productName}
Quantity: ${quantity} pieces
Organization: ${organizationName}
Contact Person: ${contactPerson}

Please send me more details and pricing.`;
    
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/9199583802690?text=${encodedMessage}`;
    
    window.open(whatsappUrl, '_blank');
}

// Initialize filters
function initializeFilters() {
    const filterButtons = document.querySelectorAll('.filter-buttons .btn');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            const filter = this.getAttribute('data-filter');
            filterProducts(filter);
        });
    });
}

// Add animations to elements
function addAnimations() {
    // Animate product cards on scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-slide-up');
            }
        });
    }, observerOptions);
    
    // Observe all product cards
    const productCards = document.querySelectorAll('.product-card');
    productCards.forEach(card => {
        observer.observe(card);
    });
}

// Send email inquiry (placeholder function)
function sendEmailInquiry(inquiryData) {
    // In a real implementation, this would make an API call to send email
    const emailData = {
        to: 'a.k.schooluniformstm@gmail.com',
        subject: `Wholesale Inquiry - ${inquiryData.productName}`,
        body: `
New wholesale inquiry received:

Product: ${inquiryData.productName}
Quantity: ${inquiryData.quantity} pieces
Organization: ${inquiryData.organizationName}
Contact Person: ${inquiryData.contactPerson}
Phone: ${inquiryData.phoneNumber}
Email: ${inquiryData.emailAddress}
Sizes: ${inquiryData.sizes.join(', ')}
Custom Branding: ${inquiryData.customBranding}
Delivery Address: ${inquiryData.deliveryAddress}
Expected Delivery: ${inquiryData.deliveryDate}
Budget Range: ${inquiryData.budgetRange}
Additional Requirements: ${inquiryData.additionalRequirements}

Please respond promptly to this wholesale inquiry.
        `
    };
    
    console.log('Email would be sent:', emailData);
}

// Handle modal close event
document.getElementById('productInquiryModal').addEventListener('hidden.bs.modal', function() {
    // Reset form when modal is closed
    const form = document.getElementById('productInquiryForm');
    form.reset();
    
    // Clear any validation states
    const inputs = form.querySelectorAll('.form-control, .form-select');
    inputs.forEach(input => {
        input.classList.remove('is-valid', 'is-invalid');
    });
});

// Real-time form validation
function setupRealTimeValidation() {
    const requiredFields = document.querySelectorAll('input[required], select[required], textarea[required]');
    
    requiredFields.forEach(field => {
        field.addEventListener('blur', function() {
            validateField(this);
        });
        
        field.addEventListener('input', function() {
            if (this.classList.contains('is-invalid')) {
                validateField(this);
            }
        });
    });
}

// Validate individual field
function validateField(field) {
    const isValid = field.checkValidity();
    
    if (isValid) {
        field.classList.remove('is-invalid');
        field.classList.add('is-valid');
    } else {
        field.classList.remove('is-valid');
        field.classList.add('is-invalid');
    }
    
    return isValid;
}

// Phone number formatting
function formatPhoneNumber(input) {
    let value = input.value.replace(/\D/g, '');
    if (value.length >= 10) {
        value = value.substring(0, 10);
        value = value.replace(/(\d{3})(\d{3})(\d{4})/, '$1-$2-$3');
    }
    input.value = value;
}

// Setup phone formatting
document.addEventListener('DOMContentLoaded', function() {
    const phoneInput = document.getElementById('phoneNumber');
    if (phoneInput) {
        phoneInput.addEventListener('input', function() {
            formatPhoneNumber(this);
        });
    }
    
    // Setup real-time validation
    setupRealTimeValidation();
});

// Search functionality (bonus feature)
function setupProductSearch() {
    const searchInput = document.createElement('input');
    searchInput.type = 'text';
    searchInput.className = 'form-control mb-3';
    searchInput.placeholder = 'Search products...';
    
    const filtersContainer = document.querySelector('.product-filters .container .row .col-12');
    filtersContainer.insertBefore(searchInput, filtersContainer.firstChild);
    
    searchInput.addEventListener('input', function() {
        const searchTerm = this.value.toLowerCase();
        const productItems = document.querySelectorAll('.product-item');
        
        productItems.forEach(item => {
            const productTitle = item.querySelector('.card-title').textContent.toLowerCase();
            const productDescription = item.querySelector('.card-text').textContent.toLowerCase();
            
            if (productTitle.includes(searchTerm) || productDescription.includes(searchTerm)) {
                item.style.display = 'block';
            } else {
                item.style.display = 'none';
            }
        });
    });
}

// Initialize search (uncomment to enable)
// document.addEventListener('DOMContentLoaded', setupProductSearch);