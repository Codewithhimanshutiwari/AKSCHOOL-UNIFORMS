// Contact JavaScript - contact-script.js

document.addEventListener('DOMContentLoaded', function() {
    initContactForm();
    initCallbackModal();
    initScrollAnimations();
    setMinDeliveryDate();
    initFormValidation();
});

// Initialize Contact Form
function initContactForm() {
    const form = document.getElementById('contactForm');
    if (form) {
        form.addEventListener('submit', submitContactForm);
    }
    
    // Real-time validation
    const inputs = form.querySelectorAll('input, select, textarea');
    inputs.forEach(input => {
        input.addEventListener('blur', function() {
            validateField(this);
        });
        
        input.addEventListener('input', function() {
            if (this.classList.contains('is-invalid')) {
                validateField(this);
            }
        });
    });
}

// Submit Contact Form
function submitContactForm(event) {
    event.preventDefault();
    
    const form = event.target;
    const submitBtn = form.querySelector('button[type="submit"]');
    
    // Validate all fields
    if (!validateForm(form)) {
        showErrorMessage('Please fill all required fields correctly.');
        return;
    }
    
    // Show loading state
    setButtonLoading(submitBtn, true);
    
    // Collect form data
    const formData = new FormData(form);
    const data = Object.fromEntries(formData.entries());
    
    // Simulate form submission
    setTimeout(() => {
        // Here you would normally send data to your server
        console.log('Form submitted:', data);
        
        // Show success message
        showSuccessMessage('Your wholesale inquiry has been sent successfully! We will contact you within 24 hours.');
        
        // Reset form
        form.reset();
        form.classList.remove('was-validated');
        
        // Remove loading state
        setButtonLoading(submitBtn, false);
        
        // Optional: Redirect to WhatsApp
        const whatsappMessage = generateWhatsAppMessage(data);
        setTimeout(() => {
            if (confirm('Would you like to also send this inquiry via WhatsApp for faster response?')) {
                window.open(`https://wa.me/9199583802690?text=${encodeURIComponent(whatsappMessage)}`, '_blank');
            }
        }, 2000);
        
    }, 2000);
}

// Generate WhatsApp Message
function generateWhatsAppMessage(data) {
    return `Hi! I have a wholesale inquiry:

Organization: ${data.organizationName || 'N/A'}
Contact Person: ${data.contactPerson || 'N/A'}
Phone: ${data.phone || 'N/A'}
Email: ${data.email || 'N/A'}
Type: ${data.inquiryType || 'General Inquiry'}
Quantity: ${data.expectedQuantity || 'Not specified'}
Delivery Date: ${data.deliveryDate || 'Not specified'}

Requirements:
${data.requirements || 'Please contact me for detailed discussion.'}

Looking forward to your response!`;
}

// Form Validation
function validateForm(form) {
    let isValid = true;
    const requiredFields = form.querySelectorAll('[required]');
    
    requiredFields.forEach(field => {
        if (!validateField(field)) {
            isValid = false;
        }
    });
    
    return isValid;
}

function validateField(field) {
    const value = field.value.trim();
    let isValid = true;
    let errorMessage = '';
    
    // Check if required field is empty
    if (field.hasAttribute('required') && !value) {
        isValid = false;
        errorMessage = 'This field is required.';
    }
    
    // Specific validations based on field type
    switch (field.type) {
        case 'email':
            if (value && !isValidEmail(value)) {
                isValid = false;
                errorMessage = 'Please enter a valid email address.';
            }
            break;
            
        case 'tel':
            if (value && !isValidPhone(value)) {
                isValid = false;
                errorMessage = 'Please enter a valid 10-digit phone number.';
            }
            break;
            
        case 'date':
            if (value && new Date(value) < new Date()) {
                isValid = false;
                errorMessage = 'Delivery date must be in the future.';
            }
            break;
    }
    
    // Update field appearance
    if (isValid) {
        field.classList.remove('is-invalid');
        field.classList.add('is-valid');
    } else {
        field.classList.remove('is-valid');
        field.classList.add('is-invalid');
        
        // Update error message
        const feedback = field.parentNode.querySelector('.invalid-feedback');
        if (feedback) {
            feedback.textContent = errorMessage;
        }
    }
    
    return isValid;
}

function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function isValidPhone(phone) {
    return /^[0-9]{10}$/.test(phone.replace(/\s+/g, ''));
}

// Update Inquiry Fields based on Type
function updateInquiryFields(inquiryType) {
    const quantityField = document.querySelector('select[name="expectedQuantity"]');
    
    // Update quantity options based on inquiry type
    if (quantityField) {
        const options = {
            'school-uniforms': [
                { value: '100-300', text: '100-300 pieces' },
                { value: '300-500', text: '300-500 pieces' },
                { value: '500-1000', text: '500-1000 pieces' },
                { value: '1000+', text: '1000+ pieces' }
            ],
            'sports-wear': [
                { value: '50-100', text: '50-100 pieces' },
                { value: '100-300', text: '100-300 pieces' },
                { value: '300-500', text: '300-500 pieces' },
                { value: '500+', text: '500+ pieces' }
            ],
            'custom-tshirts': [
                { value: '50-100', text: '50-100 pieces' },
                { value: '100-200', text: '100-200 pieces' },
                { value: '200-500', text: '200-500 pieces' },
                { value: '500+', text: '500+ pieces' }
            ]
        };
        
        if (options[inquiryType]) {
            quantityField.innerHTML = '<option value="">Select Range</option>';
            options[inquiryType].forEach(option => {
                quantityField.innerHTML += `<option value="${option.value}">${option.text}</option>`;
            });
        }
    }
}

// Set minimum delivery date to tomorrow
function setMinDeliveryDate() {
    const dateInput = document.querySelector('input[name="deliveryDate"]');
    if (dateInput) {
        const tomorrow = new Date();
        tomorrow.setDate(tomorrow.getDate() + 1);
        dateInput.min = tomorrow.toISOString().split('T')[0];
    }
}

// Callback Modal Functions
function initCallbackModal() {
    const modal = document.getElementById('callbackModal');
    const form = document.getElementById('callbackForm');
    
    if (form) {
        form.addEventListener('submit', submitCallbackRequest);
    }
}

function requestCallback() {
    const modal = new bootstrap.Modal(document.getElementById('callbackModal'));
    modal.show();
}

function submitCallbackRequest(event) {
    event.preventDefault();
    
    const form = event.target;
    const formData = new FormData(form);
    const data = Object.fromEntries(formData.entries());
    
    // Simulate submission
    setTimeout(() => {
        showSuccessMessage('Callback request submitted! We will call you within the specified time.');
        
        const modal = bootstrap.Modal.getInstance(document.getElementById('callbackModal'));
        modal.hide();
        
        form.reset();
    }, 1000);
}

// WhatsApp Integration
function openWhatsAppInquiry() {
    const form = document.getElementById('contactForm');
    const formData = new FormData(form);
    const data = Object.fromEntries(formData.entries());
    
    let message = 'Hi! I have a wholesale inquiry:\n\n';
    
    if (data.organizationName) message += `Organization: ${data.organizationName}\n`;
    if (data.contactPerson) message += `Contact Person: ${data.contactPerson}\n`;
    if (data.phone) message += `Phone: ${data.phone}\n`;
    if (data.inquiryType) message += `Type: ${data.inquiryType}\n`;
    if (data.expectedQuantity) message += `Quantity: ${data.expectedQuantity}\n`;
    
    message += '\nPlease provide detailed information and pricing.';
    
    const whatsappUrl = `https://wa.me/9199583802690?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
}

// Download Catalog
function downloadCatalog() {
    // Simulate catalog download
    showSuccessMessage('Catalog download will begin shortly. Check your downloads folder.');
    
    // In real implementation, you would provide actual catalog file
    setTimeout(() => {
        // Create a dummy download link
        const link = document.createElement('a');
        link.href = 'data:text/plain;charset=utf-8,A.K. School Uniforms - Product Catalog\n\nThis is a sample catalog file. In actual implementation, this would be a PDF with all product details.';
        link.download = 'AK-School-Uniforms-Catalog.txt';
        link.click();
    }, 1000);
}

// Button Loading States
function setButtonLoading(button, isLoading) {
    if (isLoading) {
        button.disabled = true;
        button.classList.add('loading');
        button.innerHTML = '<div class="loading-spinner me-2"></div>Sending...';
    } else {
        button.disabled = false;
        button.classList.remove('loading');
        button.innerHTML = '<i class="fas fa-paper-plane me-2"></i>Send Wholesale Inquiry';
    }
}

// Toast Messages
function showSuccessMessage(message) {
    const toast = document.getElementById('successToast');
    const messageElement = document.getElementById('successMessage');
    
    messageElement.textContent = message;
    
    const bsToast = new bootstrap.Toast(toast);
    bsToast.show();
}

function showErrorMessage(message) {
    const toast = document.getElementById('errorToast');
    const messageElement = document.getElementById('errorMessage');
    
    messageElement.textContent = message;
    
    const bsToast = new bootstrap.Toast(toast);
    bsToast.show();
}

// Scroll Animations
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.classList.add('fade-in-up');
                }, index * 100);
            }
        });
    }, observerOptions);
    
    // Observe contact elements
    document.querySelectorAll('.contact-form-container, .contact-info-card, .quick-actions-card, .faq-card').forEach(el => {
        observer.observe(el);
    });
}

// Auto-save form data (optional)
function initAutoSave() {
    const form = document.getElementById('contactForm');
    const inputs = form.querySelectorAll('input, select, textarea');
    
    // Load saved data on page load
    inputs.forEach(input => {
        const saved = localStorage.getItem(`contact_${input.name}`);
        if (saved && input.type !== 'checkbox') {
            input.value = saved;
        }
    });
    
    // Save data on input
    inputs.forEach(input => {
        input.addEventListener('input', function() {
            if (this.value.trim()) {
                localStorage.setItem(`contact_${this.name}`, this.value);
            }
        });
    });
    
    // Clear saved data on successful submission
    form.addEventListener('submit', function() {
        inputs.forEach(input => {
            localStorage.removeItem(`contact_${input.name}`);
        });
    });
}

// Character counter for textarea
function initCharacterCounter() {
    const textarea = document.querySelector('textarea[name="requirements"]');
    if (textarea) {
        const counter = document.createElement('div');
        counter.className = 'character-counter text-muted small text-end mt-1';
        textarea.parentNode.appendChild(counter);
        
        function updateCounter() {
            const length = textarea.value.length;
            counter.textContent = `${length}/1000 characters`;
            
            if (length > 800) {
                counter.classList.add('text-warning');
            } else {
                counter.classList.remove('text-warning');
            }
        }
        
        textarea.addEventListener('input', updateCounter);
        updateCounter();
    }
}

// Initialize additional features
function initAdditionalFeatures() {
    // initAutoSave(); // Uncomment if you want auto-save feature
    initCharacterCounter();
}

// Smooth scroll to map section
function scrollToMap() {
    document.getElementById('map-section').scrollIntoView({
        behavior: 'smooth'
    });
}

// Copy contact information to clipboard
function copyContactInfo(type) {
    let textToCopy = '';
    
    switch (type) {
        case 'phone':
            textToCopy = '+91 9810581677';
            break;
        case 'email':
            textToCopy = 'a.k.schooluniformstm@gmail.com';
            break;
        case 'address':
            textToCopy = '123 Industrial Area, Ghaziabad, Uttar Pradesh 201009, India';
            break;
    }
    
    navigator.clipboard.writeText(textToCopy).then(() => {
        showSuccessMessage(`${type.charAt(0).toUpperCase() + type.slice(1)} copied to clipboard!`);
    }).catch(() => {
        showErrorMessage('Failed to copy. Please copy manually.');
    });
}

// Form field suggestions
function initFieldSuggestions() {
    const organizationInput = document.querySelector('input[name="organizationName"]');
    const suggestions = [
        'Delhi Public School',
        'St. Mary\'s School',
        'Modern Public School',
        'Cambridge School',
        'Ryan International School'
    ];
    
    if (organizationInput) {
        organizationInput.addEventListener('input', function() {
            // Implement autocomplete suggestions if needed
            console.log('Searching suggestions for:', this.value);
        });
    }
}

// Initialize all contact features
function initAllContactFeatures() {
    initContactForm();
    initCallbackModal();
    initScrollAnimations();
    setMinDeliveryDate();
    initFormValidation();
    initAdditionalFeatures();
    initFieldSuggestions();
}

// Call initialization
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initAllContactFeatures);
} else {
    initAllContactFeatures();
}