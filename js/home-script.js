/* A.K. School Uniforms - Home Page JavaScript */

document.addEventListener('DOMContentLoaded', function() {
    initHomeSlider();
    initCounterAnimation();
    initProductInquiry(); // Added this initialization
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

// FIXED: Initialize Product Inquiry Modal
function initProductInquiry() {
    // Add event listeners to all "Get Product" buttons
    document.querySelectorAll('.btn-get-product').forEach(button => {
        button.addEventListener('click', function() {
            const productName = this.getAttribute('data-product');
            const productImage = this.getAttribute('data-image');
            const minOrder = this.getAttribute('data-min-order');
            
            openProductInquiry(productName, productImage, minOrder);
        });
    });

    // Initialize form submission - Check if form exists
    const productForm = document.getElementById('productInquiryForm');
    if (productForm) {
        productForm.addEventListener('submit', function(e) {
            e.preventDefault();
            submitProductInquiry();
        });
    }
}

// FIXED: Open Product Inquiry Modal
function openProductInquiry(productName, productImage, minOrder) {
    const modal = new bootstrap.Modal(document.getElementById('productInquiryModal'));
    
    // Update modal content
    updateModalContent(productName, productImage, minOrder);
    
    // Show modal
    modal.show();
}

// FIXED: Update Modal Content with null checks
function updateModalContent(productName, productImage, minOrder) {
    const productNameFormatted = formatProductName(productName);
    const productDescription = getProductDescription(productName);
    
    // Update product display with null checks
    const modalProductName = document.getElementById('modalProductName');
    const modalProductImage = document.getElementById('modalProductImage');
    const modalProductDescription = document.getElementById('modalProductDescription');
    const modalMinOrder = document.getElementById('modalMinOrder');
    const productNameInput = document.getElementById('productName');
    const quantityInput = document.getElementById('quantity');
    
    if (modalProductName) modalProductName.textContent = productNameFormatted;
    if (modalProductImage) {
        modalProductImage.src = productImage || 'https://via.placeholder.com/400x300?text=' + encodeURIComponent(productNameFormatted);
        modalProductImage.alt = productNameFormatted;
    }
    if (modalProductDescription) modalProductDescription.textContent = productDescription;
    if (modalMinOrder) modalMinOrder.textContent = minOrder + ' pieces';
    
    // Update form with null checks
    if (productNameInput) productNameInput.value = productNameFormatted;
    if (quantityInput) {
        quantityInput.min = minOrder;
        quantityInput.placeholder = `Minimum ${minOrder} pieces`;
    }
    
    // Reset form if it exists
    const form = document.getElementById('productInquiryForm');
    if (form) {
        form.reset();
        if (productNameInput) productNameInput.value = productNameFormatted;
    }
}

// Format Product Name
function formatProductName(productName) {
    return productName
        .split('-')
        .map(word => word.charAt(0).toUpperCase() + word.slice(1))
        .join(' ');
}

// Get Product Description
function getProductDescription(productName) {
    const descriptions = {
        'school-coats': 'Premium cotton school coats designed for comfort and durability. Perfect for daily school wear with professional finishing and long-lasting quality.',
        'school-pants': 'High-quality formal trousers and skirts for school uniforms. Made with durable fabric and comfortable fit for active students.',
        'sports-uniforms': 'Athletic wear designed for school sports activities. Breathable, comfortable, and durable for all types of physical activities.',
        'custom-tshirts': 'Personalized t-shirts with custom designs, logos, and branding. Perfect for school events, sports teams, and special occasions.',
        'school-ties': 'Premium quality school ties with elegant designs and patterns. Professional look for formal school uniforms.',
        'school-blazers': 'Sophisticated school blazers for formal occasions and winter wear. Tailored fit with premium finishing.',
        'school-sweaters': 'Comfortable winter wear for schools. Soft, warm, and available in various colors and designs.',
        'school-socks': 'Comfortable cotton socks designed for daily school wear. Available in various colors and sizes.'
    };
    
    return descriptions[productName] || 'High-quality school uniform item designed for comfort, durability, and professional appearance. Perfect for educational institutions.';
}

// FIXED: Submit Product Inquiry with proper null checks
function submitProductInquiry() {
    const form = document.getElementById('productInquiryForm');
    if (!form) {
        console.error('Product inquiry form not found');
        return;
    }
    
    if (!validateForm('productInquiryForm')) {
        return;
    }
    
    const submitBtn = document.querySelector('#productInquiryModal .btn-primary');
    if (!submitBtn) {
        console.error('Submit button not found');
        return;
    }
    
    const submitText = submitBtn.querySelector('.submit-text');
    const loading = submitBtn.querySelector('.loading');
    
    // Show loading state
    submitBtn.disabled = true;
    if (submitText) submitText.classList.add('d-none');
    if (loading) loading.classList.remove('d-none');
    
    // Get form data
    const formData = getFormData();
    
    // Simulate form submission (replace with actual API call)
    setTimeout(() => {
        // Reset loading state
        submitBtn.disabled = false;
        if (submitText) submitText.classList.remove('d-none');
        if (loading) loading.classList.add('d-none');
        
        // Show success message
        showSuccessMessage('Your inquiry has been sent successfully! We will contact you within 24 hours.');
        
        // Log form data (for development)
        console.log('Product Inquiry Submitted:', formData);
        
        // Close modal after success
        setTimeout(() => {
            const modal = bootstrap.Modal.getInstance(document.getElementById('productInquiryModal'));
            if (modal) {
                modal.hide();
                form.reset();
            }
        }, 2000);
    }, 2000);
}

// FIXED: Validate Form with proper error handling
function validateForm(formId) {
    const form = document.getElementById(formId);
    if (!form) return false;
    
    const requiredFields = [
        'quantity',
        'organizationName', 
        'contactPerson',
        'phoneNumber',
        'emailAddress',
        'deliveryAddress'
    ];
    
    let isValid = true;
    
    requiredFields.forEach(fieldId => {
        const field = document.getElementById(fieldId);
        if (!field) return; // Skip if field doesn't exist
        
        const value = field.value.trim();
        
        // Remove existing validation classes
        field.classList.remove('is-invalid');
        const existingFeedback = field.parentNode.querySelector('.invalid-feedback');
        if (existingFeedback) {
            existingFeedback.remove();
        }
        
        // Check if field is empty
        if (!value) {
            field.classList.add('is-invalid');
            showFieldError(field, 'This field is required');
            isValid = false;
        } else {
            // Additional validation
            if (fieldId === 'emailAddress' && !isValidEmail(value)) {
                field.classList.add('is-invalid');
                showFieldError(field, 'Please enter a valid email address');
                isValid = false;
            }
            
            if (fieldId === 'phoneNumber' && !isValidPhone(value)) {
                field.classList.add('is-invalid');
                showFieldError(field, 'Please enter a valid phone number');
                isValid = false;
            }
            
            if (fieldId === 'quantity') {
                const quantityField = document.getElementById('quantity');
                if (quantityField) {
                    const minOrder = parseInt(quantityField.min) || 50;
                    if (parseInt(value) < minOrder) {
                        field.classList.add('is-invalid');
                        showFieldError(field, `Minimum order quantity is ${minOrder} pieces`);
                        isValid = false;
                    }
                }
            }
        }
    });
    
    return isValid;
}

// Show Field Error
function showFieldError(field, message) {
    const feedback = document.createElement('div');
    feedback.className = 'invalid-feedback';
    feedback.textContent = message;
    field.parentNode.appendChild(feedback);
}

// Validate Email
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Validate Phone
function isValidPhone(phone) {
    const phoneRegex = /^[\+]?[0-9\-\s\(\)]{10,}$/;
    return phoneRegex.test(phone);
}

// FIXED: Get Form Data with proper null checks
function getFormData() {
    const formData = {
        productName: getElementValue('productName'),
        quantity: getElementValue('quantity'),
        sizes: getSizes(),
        customBranding: getElementValue('customBranding'),
        organizationName: getElementValue('organizationName'),
        contactPerson: getElementValue('contactPerson'),
        phoneNumber: getElementValue('phoneNumber'),
        emailAddress: getElementValue('emailAddress'),
        deliveryAddress: getElementValue('deliveryAddress'),
        deliveryDate: getElementValue('deliveryDate'),
        budgetRange: getElementValue('budgetRange'),
        additionalRequirements: getElementValue('additionalRequirements'),
        timestamp: new Date().toISOString()
    };
    
    return formData;
}

// Helper function to safely get element values
function getElementValue(id) {
    const element = document.getElementById(id);
    return element ? element.value : '';
}

// Helper function to get selected sizes
function getSizes() {
    const sizesSelect = document.getElementById('sizes');
    if (sizesSelect && sizesSelect.selectedOptions) {
        return Array.from(sizesSelect.selectedOptions).map(option => option.value);
    }
    return [];
}

// Show Success Message (if not defined in common-script.js)
function showSuccessMessage(message) {
    if (typeof showMessage === 'function') {
        showMessage(message, 'success');
    } else {
        // Fallback alert if common-script.js functions not available
        alert(message);
    }
}

// Send WhatsApp Inquiry
function sendWhatsAppInquiry() {
    const productName = getElementValue('productName') || 'Product';
    const quantity = getElementValue('quantity') || '';
    const organizationName = getElementValue('organizationName') || '';
    const contactPerson = getElementValue('contactPerson') || '';
    
    let message = `Hi! I'm interested in ${productName} for wholesale purchase.\n\n`;
    
    if (quantity) message += `Quantity needed: ${quantity} pieces\n`;
    if (organizationName) message += `Organization: ${organizationName}\n`;
    if (contactPerson) message += `Contact Person: ${contactPerson}\n`;
    
    message += `\nPlease share more details about pricing, delivery timeline, and customization options.\n\nThank you!`;
    
    const whatsappURL = `https://wa.me/919958380269?text=${encodeURIComponent(message)}`;
    window.open(whatsappURL, '_blank');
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

// Open WhatsApp quick inquiry
function openWhatsAppQuickInquiry() {
    const form = document.getElementById('quickInquiryForm');
    if (!form) return;
    
    const name = form.querySelector('#quickInquiryName')?.value || 'Customer';
    const requirement = form.querySelector('#quickInquiryRequirement')?.value || 'General Inquiry';
    const message = form.querySelector('#quickInquiryMessage')?.value || '';
    
    const whatsappMessage = `Hi! I'm ${name} and I'm interested in ${requirement}. ${message ? message : 'Please share more details about your products and pricing.'}`;
    
    const whatsappURL = `https://wa.me/919958380269?text=${encodeURIComponent(whatsappMessage)}`;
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

// Auto-resize textareas
document.addEventListener('input', function(e) {
    if (e.target.tagName === 'TEXTAREA') {
        e.target.style.height = 'auto';
        e.target.style.height = e.target.scrollHeight + 'px';
    }
});

// Clear validation on input
document.addEventListener('input', function(e) {
    if (e.target.classList.contains('is-invalid')) {
        e.target.classList.remove('is-invalid');
        const feedback = e.target.parentNode.querySelector('.invalid-feedback');
        if (feedback) {
            feedback.remove();
        }
    }
});

// Phone number formatting
document.addEventListener('DOMContentLoaded', function() {
    const phoneNumberField = document.getElementById('phoneNumber');
    if (phoneNumberField) {
        phoneNumberField.addEventListener('input', function(e) {
            let value = e.target.value.replace(/\D/g, '');
            if (value.startsWith('91')) {
                value = '+91 ' + value.substring(2);
            } else if (value.length === 10) {
                value = '+91 ' + value;
            }
            e.target.value = value;
        });
    }
});

// Set minimum date for delivery date
document.addEventListener('DOMContentLoaded', function() {
    const deliveryDateField = document.getElementById('deliveryDate');
    if (deliveryDateField) {
        const today = new Date();
        const minDate = new Date(today.getTime() + (7 * 24 * 60 * 60 * 1000)); // 7 days from now
        deliveryDateField.min = minDate.toISOString().split('T')[0];
    }
});

// Fallback error message function
function showErrorMessage(message) {
    if (typeof showMessage === 'function') {
        showMessage(message, 'danger');
    } else {
        alert(message);
    }
}

// Fallback openWhatsAppChat function
function openWhatsAppChat() {
    const message = "Hi! I'm interested in your wholesale school uniforms. Please share your catalog and pricing details.";
    const whatsappURL = `https://wa.me/919958380269?text=${encodeURIComponent(message)}`;
    window.open(whatsappURL, '_blank');
}