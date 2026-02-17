/* A.K. School Uniforms - Common JavaScript */

// Global variables
let currentModal = null;
let formSubmitting = false;

// Initialize common functionality when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initNavigation();
    initFadeInAnimation();
    initFormValidation();
    initWhatsAppIntegration();
    setActiveNavLink();
});

// Navigation functionality
// function initNavigation() {
//     const navbarToggler = document.querySelector('.navbar-toggler');
//     const navbarCollapse = document.querySelector('.navbar-collapse');
    
//     if (navbarToggler && navbarCollapse) {
//         navbarToggler.addEventListener('click', function() {
//             navbarCollapse.classList.toggle('show');
//         });
        
//         // Close mobile menu when clicking outside
//         document.addEventListener('click', function(event) {
//             if (!navbarToggler.contains(event.target) && !navbarCollapse.contains(event.target)) {
//                 navbarCollapse.classList.remove('show');
//             }
//         });
//     }
// }

// Set active navigation link based on current page
function setActiveNavLink() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.navbar-nav .nav-link');
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        const href = link.getAttribute('href');
        if (href === currentPage || (currentPage === '' && href === 'index.html')) {
            link.classList.add('active');
        }
    });
}

// Fade in animation for elements
function initFadeInAnimation() {
    const fadeElements = document.querySelectorAll('.fade-in');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });
    
    fadeElements.forEach(element => {
        observer.observe(element);
    });
}

// Product inquiry modal functionality
function openProductInquiry(productId, productName, productPrice, productImage) {
    // Create or get modal
    let modal = document.getElementById('productInquiryModal');
    if (!modal) {
        modal = createProductInquiryModal();
        document.body.appendChild(modal);
    }
    
    // Populate modal with product details
    populateProductModal(modal, productId, productName, productPrice, productImage);
    
    // Show modal
    const bsModal = new bootstrap.Modal(modal);
    currentModal = bsModal;
    bsModal.show();
}

// Create product inquiry modal dynamically
function createProductInquiryModal() {
    const modalHTML = `
        <div class="modal fade inquiry-modal" id="productInquiryModal" tabindex="-1" aria-labelledby="productInquiryModalLabel" aria-hidden="true">
            <div class="modal-dialog modal-lg">
                <div class="modal-content">
                    <div class="modal-header">
                        <h5 class="modal-title" id="productInquiryModalLabel">Product Inquiry</h5>
                        <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                    </div>
                    <div class="modal-body">
                        <div class="row">
                            <div class="col-md-5">
                                <div class="product-info">
                                    <img id="modalProductImage" src="" alt="Product Image" class="img-fluid rounded mb-3">
                                    <h6 id="modalProductName" class="text-primary-custom"></h6>
                                    <p id="modalProductPrice" class="price mb-2"></p>
                                    <small class="text-muted">Minimum Order: 50 pieces</small>
                                </div>
                            </div>
                            <div class="col-md-7">
                                <form id="productInquiryForm">
                                    <input type="hidden" id="productId" name="productId">
                                    <input type="hidden" id="productName" name="productName">
                                    
                                    <div class="mb-3">
                                        <label for="inquiryQuantity" class="form-label">Quantity Required *</label>
                                        <input type="number" class="form-control" id="inquiryQuantity" name="quantity" min="50" required>
                                        <small class="text-muted">Minimum order: 50 pieces</small>
                                    </div>
                                    
                                    <div class="mb-3">
                                        <label for="sizeRequirements" class="form-label">Size Requirements</label>
                                        <div class="size-checkboxes">
                                            <div class="form-check form-check-inline">
                                                <input class="form-check-input" type="checkbox" id="sizeXS" name="sizes[]" value="XS">
                                                <label class="form-check-label" for="sizeXS">XS</label>
                                            </div>
                                            <div class="form-check form-check-inline">
                                                <input class="form-check-input" type="checkbox" id="sizeS" name="sizes[]" value="S">
                                                <label class="form-check-label" for="sizeS">S</label>
                                            </div>
                                            <div class="form-check form-check-inline">
                                                <input class="form-check-input" type="checkbox" id="sizeM" name="sizes[]" value="M">
                                                <label class="form-check-label" for="sizeM">M</label>
                                            </div>
                                            <div class="form-check form-check-inline">
                                                <input class="form-check-input" type="checkbox" id="sizeL" name="sizes[]" value="L">
                                                <label class="form-check-label" for="sizeL">L</label>
                                            </div>
                                            <div class="form-check form-check-inline">
                                                <input class="form-check-input" type="checkbox" id="sizeXL" name="sizes[]" value="XL">
                                                <label class="form-check-label" for="sizeXL">XL</label>
                                            </div>
                                            <div class="form-check form-check-inline">
                                                <input class="form-check-input" type="checkbox" id="sizeXXL" name="sizes[]" value="XXL">
                                                <label class="form-check-label" for="sizeXXL">XXL</label>
                                            </div>
                                        </div>
                                    </div>
                                    
                                    <div class="mb-3">
                                        <label for="customBranding" class="form-label">Custom Branding Required?</label>
                                        <select class="form-select" id="customBranding" name="customBranding">
                                            <option value="no">No</option>
                                            <option value="yes">Yes</option>
                                        </select>
                                    </div>
                                    
                                    <div class="mb-3">
                                        <label for="organizationName" class="form-label">School/Organization Name *</label>
                                        <input type="text" class="form-control" id="organizationName" name="organizationName" required>
                                    </div>
                                    
                                    <div class="mb-3">
                                        <label for="contactPersonName" class="form-label">Contact Person Name *</label>
                                        <input type="text" class="form-control" id="contactPersonName" name="contactPersonName" required>
                                    </div>
                                    
                                    <div class="mb-3">
                                        <label for="contactPhone" class="form-label">Phone Number *</label>
                                        <input type="tel" class="form-control" id="contactPhone" name="contactPhone" required>
                                    </div>
                                    
                                    <div class="mb-3">
                                        <label for="contactEmail" class="form-label">Email Address *</label>
                                        <input type="email" class="form-control" id="contactEmail" name="contactEmail" required>
                                    </div>
                                    
                                    <div class="mb-3">
                                        <label for="deliveryAddress" class="form-label">Delivery Address *</label>
                                        <textarea class="form-control" id="deliveryAddress" name="deliveryAddress" rows="3" required></textarea>
                                    </div>
                                    
                                    <div class="mb-3">
                                        <label for="expectedDelivery" class="form-label">Expected Delivery Date</label>
                                        <input type="date" class="form-control" id="expectedDelivery" name="expectedDelivery">
                                    </div>
                                    
                                    <div class="mb-3">
                                        <label for="additionalRequirements" class="form-label">Additional Requirements</label>
                                        <textarea class="form-control" id="additionalRequirements" name="additionalRequirements" rows="3" placeholder="Special instructions, design requirements, etc."></textarea>
                                    </div>
                                </form>
                            </div>
                        </div>
                    </div>
                    <div class="modal-footer">
                        <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Close</button>
                        <button type="button" class="btn btn-primary" onclick="submitProductInquiry()">
                            <span class="submit-text">Send Inquiry</span>
                            <span class="loading d-none"></span>
                        </button>
                        <button type="button" class="btn btn-accent" onclick="openWhatsAppInquiry()">
                            <i class="fab fa-whatsapp"></i> WhatsApp
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    const modalElement = document.createElement('div');
    modalElement.innerHTML = modalHTML;
    return modalElement.firstElementChild;
}

// Populate modal with product details
function populateProductModal(modal, productId, productName, productPrice, productImage) {
    modal.querySelector('#productId').value = productId;
    modal.querySelector('#productName').value = productName;
    modal.querySelector('#modalProductImage').src = productImage;
    modal.querySelector('#modalProductName').textContent = productName;
    modal.querySelector('#modalProductPrice').textContent = productPrice;
    modal.querySelector('#productInquiryModalLabel').textContent = `Product Inquiry - ${productName}`;
    
    // Set minimum date for delivery (tomorrow)
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    modal.querySelector('#expectedDelivery').min = tomorrow.toISOString().split('T')[0];
}

// Submit product inquiry form
function submitProductInquiry() {
    const form = document.getElementById('productInquiryForm');
    if (!validateForm('productInquiryForm')) {
        return;
    }
    
    const submitBtn = document.querySelector('#productInquiryModal .btn-primary');
    const submitText = submitBtn.querySelector('.submit-text');
    const loading = submitBtn.querySelector('.loading');
    
    // Show loading state
    formSubmitting = true;
    submitBtn.disabled = true;
    submitText.classList.add('d-none');
    loading.classList.remove('d-none');
    
    // Collect form data
    const formData = new FormData(form);
    const inquiryData = {};
    
    // Get all form fields
    for (let [key, value] of formData.entries()) {
        inquiryData[key] = value;
    }
    
    // Get selected sizes
    const selectedSizes = [];
    document.querySelectorAll('input[name="sizes[]"]:checked').forEach(checkbox => {
        selectedSizes.push(checkbox.value);
    });
    inquiryData.sizes = selectedSizes;
    
    // Simulate form submission (replace with actual API call)
    setTimeout(() => {
        // Reset loading state
        formSubmitting = false;
        submitBtn.disabled = false;
        submitText.classList.remove('d-none');
        loading.classList.add('d-none');
        
        // Show success message
        showSuccessMessage('Your inquiry has been sent successfully! We will contact you within 24 hours.');
        
        // Close modal and reset form
        if (currentModal) {
            currentModal.hide();
            form.reset();
        }
        
        // Log inquiry data (for development)
        console.log('Inquiry Data:', inquiryData);
        
    }, 2000);
}

// Open WhatsApp inquiry
function openWhatsAppInquiry() {
    const form = document.getElementById('productInquiryForm');
    const productName = form.querySelector('#productName').value;
    const quantity = form.querySelector('#inquiryQuantity').value || 'Not specified';
    const organizationName = form.querySelector('#organizationName').value || 'Not specified';
    
    const message = `Hi! I'm interested in:
Product: ${productName}
Quantity: ${quantity} pieces
Organization: ${organizationName}

Please send me wholesale pricing and availability details.`;
    
    const whatsappURL = `https://wa.me/9199583802690?text=${encodeURIComponent(message)}`;
    window.open(whatsappURL, '_blank');
}

// Form validation
function initFormValidation() {
    document.addEventListener('submit', function(e) {
        e.preventDefault();
        const form = e.target;
        if (form.id && !validateForm(form.id)) {
            return false;
        }
    });
}

function validateForm(formId) {
    const form = document.getElementById(formId);
    if (!form) return false;
    
    const requiredFields = form.querySelectorAll('[required]');
    let isValid = true;
    
    requiredFields.forEach(field => {
        if (!field.value.trim()) {
            isValid = false;
            field.classList.add('is-invalid');
            showFieldError(field, 'This field is required');
        } else {
            field.classList.remove('is-invalid');
            hideFieldError(field);
        }
    });
    
    // Email validation
    const emailFields = form.querySelectorAll('input[type="email"]');
    emailFields.forEach(field => {
        if (field.value && !isValidEmail(field.value)) {
            isValid = false;
            field.classList.add('is-invalid');
            showFieldError(field, 'Please enter a valid email address');
        }
    });
    
    // Phone validation
    const phoneFields = form.querySelectorAll('input[type="tel"]');
    phoneFields.forEach(field => {
        if (field.value && !isValidPhone(field.value)) {
            isValid = false;
            field.classList.add('is-invalid');
            showFieldError(field, 'Please enter a valid phone number');
        }
    });
    
    return isValid;
}

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function isValidPhone(phone) {
    const phoneRegex = /^[\d\s\-\+\(\)]{10,}$/;
    return phoneRegex.test(phone);
}

function showFieldError(field, message) {
    hideFieldError(field);
    const errorDiv = document.createElement('div');
    errorDiv.className = 'invalid-feedback';
    errorDiv.textContent = message;
    field.parentNode.appendChild(errorDiv);
}

function hideFieldError(field) {
    const existingError = field.parentNode.querySelector('.invalid-feedback');
    if (existingError) {
        existingError.remove();
    }
}

// Success and error messages
function showSuccessMessage(message) {
    showMessage(message, 'success');
}

function showErrorMessage(message) {
    showMessage(message, 'danger');
}

function showMessage(message, type) {
    // Remove existing messages
    const existingAlerts = document.querySelectorAll('.alert-floating');
    existingAlerts.forEach(alert => alert.remove());
    
    // Create new message
    const alert = document.createElement('div');
    alert.className = `alert alert-${type} alert-floating position-fixed`;
    alert.style.cssText = `
        top: 20px;
        right: 20px;
        z-index: 9999;
        min-width: 300px;
        box-shadow: 0 4px 20px rgba(0,0,0,0.15);
    `;
    alert.innerHTML = `
        <div class="d-flex align-items-center">
            <div class="flex-grow-1">${message}</div>
            <button type="button" class="btn-close btn-close-white ms-2" onclick="this.parentElement.parentElement.remove()"></button>
        </div>
    `;
    
    document.body.appendChild(alert);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        if (alert.parentNode) {
            alert.remove();
        }
    }, 5000);
}

// WhatsApp integration
function initWhatsAppIntegration() {
    // Add WhatsApp floating button if needed
    const whatsappButton = document.querySelector('.whatsapp-float');
    if (whatsappButton) {
        whatsappButton.addEventListener('click', function(e) {
            e.preventDefault();
            openWhatsAppChat();
        });
    }
}

function openWhatsAppChat() {
    const message = "Hi! I'm interested in your wholesale school uniforms. Please share your catalog and pricing details.";
    const whatsappURL = `https://wa.me/9199583802690?text=${encodeURIComponent(message)}`;
    window.open(whatsappURL, '_blank');
}

// Smooth scrolling for anchor links
document.addEventListener('click', function(e) {
    if (e.target.matches('a[href^="#"]')) {
        e.preventDefault();
        const targetId = e.target.getAttribute('href').substring(1);
        const targetElement = document.getElementById(targetId);
        if (targetElement) {
            targetElement.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    }
});

// Utility functions
function formatPrice(price) {
    return new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: 'INR'
    }).format(price);
}

function formatDate(date) {
    return new Date(date).toLocaleDateString('en-IN', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
}

// Contact form submission
function submitContactForm(formData) {
    return new Promise((resolve, reject) => {
        // Simulate API call
        setTimeout(() => {
            // Replace with actual API call
            console.log('Contact form submitted:', formData);
            resolve({ success: true, message: 'Your message has been sent successfully!' });
        }, 2000);
    });
}

// Newsletter subscription
function subscribeNewsletter(email) {
    return new Promise((resolve, reject) => {
        if (!isValidEmail(email)) {
            reject({ error: 'Please enter a valid email address' });
            return;
        }
        
        // Simulate API call
        setTimeout(() => {
            console.log('Newsletter subscription:', email);
            resolve({ success: true, message: 'Thank you for subscribing to our newsletter!' });
        }, 1500);
    });
}

// Loading state management
function setLoading(element, isLoading) {
    const button = element.tagName === 'BUTTON' ? element : element.querySelector('button[type="submit"]');
    if (!button) return;
    
    if (isLoading) {
        button.disabled = true;
        button.innerHTML = '<span class="loading"></span> Processing...';
    } else {
        button.disabled = false;
        button.innerHTML = button.getAttribute('data-original-text') || 'Submit';
    }
}

// Initialize tooltips and popovers if Bootstrap is available
if (typeof bootstrap !== 'undefined') {
    document.addEventListener('DOMContentLoaded', function() {
        // Initialize tooltips
        const tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
        tooltipTriggerList.map(function(tooltipTriggerEl) {
            return new bootstrap.Tooltip(tooltipTriggerEl);
        });
        
        // Initialize popovers
        const popoverTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="popover"]'));
        popoverTriggerList.map(function(popoverTriggerEl) {
            return new bootstrap.Popover(popoverTriggerEl);
        });
    });
}