// Services Page JavaScript

// Initialize page functionality
document.addEventListener('DOMContentLoaded', function() {
    initScrollAnimations();
    setupServiceInquiryForm();
    initPricingCards();
    setupProcessSteps();
});

// Open service inquiry modal
function openServiceInquiry(serviceType) {
    const modal = new bootstrap.Modal(document.getElementById('serviceInquiryModal'));
    const serviceSelect = document.getElementById('serviceType');
    
    // Pre-select the service type
    serviceSelect.value = serviceType;
    
    // Set minimum date for delivery
    const today = new Date();
    const minDate = new Date(today.getTime() + (7 * 24 * 60 * 60 * 1000)); // 7 days from now
    document.getElementById('deliveryDate').min = minDate.toISOString().split('T')[0];
    
    modal.show();
}

// Setup service inquiry form
function setupServiceInquiryForm() {
    const form = document.getElementById('serviceInquiryForm');
    if (!form) return;
    
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        submitBtn.disabled = true;
    
    // Simulate form submission (replace with actual API call)
    setTimeout(() => {
        // Reset button
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
        
        // Show success message
        showSuccessMessage('Service inquiry sent successfully! We will contact you within 24 hours with a detailed quote.');
        
        // Close modal
        const modal = bootstrap.Modal.getInstance(document.getElementById('serviceInquiryModal'));
        modal.hide();
        
        // Reset form
        form.reset();
        
        // Log inquiry data (in real implementation, send to server)
        console.log('Service Inquiry Data:', inquiryData);
        
        // Send email notification (placeholder)
        sendServiceEmailInquiry(inquiryData);
        
    }, 2000);
}

// Send WhatsApp service inquiry
function sendServiceWhatsApp() {
    const serviceType = document.getElementById('serviceType').value;
    const organizationName = document.getElementById('organizationName').value;
    const contactPerson = document.getElementById('contactPerson').value;
    const estimatedQuantity = document.getElementById('estimatedQuantity').value;
    const budgetRange = document.getElementById('budgetRange').value;
    
    const serviceNames = {
        'school-uniforms': 'Wholesale School Uniforms',
        'sports-uniforms': 'Bulk Sports Uniforms',
        'custom-tshirts': 'Custom T-Shirts in Bulk',
        'additional-services': 'Additional Wholesale Services',
        'starter-plan': 'Starter Plan',
        'professional-plan': 'Professional Plan',
        'enterprise-plan': 'Enterprise Plan'
    };
    
    const message = `Hi! I'm interested in your wholesale services:

Service: ${serviceNames[serviceType] || serviceType}
Organization: ${organizationName}
Contact Person: ${contactPerson}
Estimated Quantity: ${estimatedQuantity}
Budget Range: ${budgetRange}

Please send me a detailed quote and more information.`;
    
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/9199583802690?text=${encodedMessage}`;
    
    window.open(whatsappUrl, '_blank');
}

// Setup form validation
function setupFormValidation() {
    const requiredFields = document.querySelectorAll('#serviceInquiryForm input[required], #serviceInquiryForm select[required], #serviceInquiryForm textarea[required]');
    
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
    
    // Phone number formatting
    const phoneInput = document.getElementById('phoneNumber');
    if (phoneInput) {
        phoneInput.addEventListener('input', function() {
            formatPhoneNumber(this);
        });
    }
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

// Format phone number
function formatPhoneNumber(input) {
    let value = input.value.replace(/\D/g, '');
    if (value.length >= 10) {
        value = value.substring(0, 10);
        value = value.replace(/(\d{3})(\d{3})(\d{4})/, '$1-$2-$3');
    }
    input.value = value;
}

// Initialize scroll animations
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-fade-in');
                
                // Animate service cards
                if (entry.target.classList.contains('main-services')) {
                    animateServiceCards();
                }
                
                // Animate process steps
                if (entry.target.classList.contains('wholesale-process')) {
                    animateProcessSteps();
                }
                
                // Animate pricing cards
                if (entry.target.classList.contains('pricing-tiers')) {
                    animatePricingCards();
                }
                
                // Animate area cards
                if (entry.target.classList.contains('service-areas')) {
                    animateAreaCards();
                }
            }
        });
    }, observerOptions);
    
    // Observe sections
    const sections = document.querySelectorAll('.main-services, .wholesale-process, .pricing-tiers, .service-areas');
    sections.forEach(section => {
        observer.observe(section);
    });
}

// Animate service cards with stagger effect
function animateServiceCards() {
    const serviceCards = document.querySelectorAll('.service-card');
    
    serviceCards.forEach((card, index) => {
        setTimeout(() => {
            card.style.opacity = '0';
            card.style.transform = 'translateY(30px)';
            card.style.transition = 'all 0.6s ease';
            
            setTimeout(() => {
                card.style.opacity = '1';
                card.style.transform = 'translateY(0)';
            }, 50);
        }, index * 200);
    });
}

// Animate process steps
function animateProcessSteps() {
    const processSteps = document.querySelectorAll('.process-step');
    
    processSteps.forEach((step, index) => {
        setTimeout(() => {
            step.style.opacity = '0';
            step.style.transform = 'translateY(20px) scale(0.9)';
            step.style.transition = 'all 0.5s ease';
            
            setTimeout(() => {
                step.style.opacity = '1';
                step.style.transform = 'translateY(0) scale(1)';
            }, 50);
        }, index * 150);
    });
}

// Animate pricing cards
function animatePricingCards() {
    const pricingCards = document.querySelectorAll('.pricing-card');
    
    pricingCards.forEach((card, index) => {
        setTimeout(() => {
            card.style.opacity = '0';
            card.style.transform = 'translateY(40px) scale(0.95)';
            card.style.transition = 'all 0.7s ease';
            
            setTimeout(() => {
                card.style.opacity = '1';
                card.style.transform = 'translateY(0) scale(1)';
            }, 50);
        }, index * 250);
    });
}

// Animate area cards
function animateAreaCards() {
    const areaCards = document.querySelectorAll('.area-card');
    
    areaCards.forEach((card, index) => {
        setTimeout(() => {
            card.style.opacity = '0';
            card.style.transform = 'translateY(20px)';
            card.style.transition = 'all 0.5s ease';
            
            setTimeout(() => {
                card.style.opacity = '1';
                card.style.transform = 'translateY(0)';
            }, 50);
        }, index * 100);
    });
}

// Initialize pricing cards interactions
function initPricingCards() {
    const pricingCards = document.querySelectorAll('.pricing-card');
    
    pricingCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            // Add glow effect to featured card
            if (this.classList.contains('pricing-featured')) {
                this.style.boxShadow = '0 25px 60px rgba(59, 130, 246, 0.25)';
            } else {
                this.style.boxShadow = '0 20px 40px rgba(0, 0, 0, 0.15)';
            }
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.boxShadow = '';
        });
    });
}

// Setup process steps interactions
function setupProcessSteps() {
    const processSteps = document.querySelectorAll('.process-step');
    
    processSteps.forEach(step => {
        step.addEventListener('mouseenter', function() {
            // Animate step number
            const stepNumber = this.querySelector('.step-number');
            stepNumber.style.transform = 'translateX(-50%) scale(1.2)';
            stepNumber.style.boxShadow = '0 6px 20px rgba(59, 130, 246, 0.4)';
        });
        
        step.addEventListener('mouseleave', function() {
            const stepNumber = this.querySelector('.step-number');
            stepNumber.style.transform = '';
            stepNumber.style.boxShadow = '';
        });
    });
}

// Send email inquiry (placeholder function)
function sendServiceEmailInquiry(inquiryData) {
    const serviceNames = {
        'school-uniforms': 'Wholesale School Uniforms',
        'sports-uniforms': 'Bulk Sports Uniforms',
        'custom-tshirts': 'Custom T-Shirts in Bulk',
        'additional-services': 'Additional Wholesale Services',
        'starter-plan': 'Starter Plan',
        'professional-plan': 'Professional Plan',
        'enterprise-plan': 'Enterprise Plan'
    };
    
    const emailData = {
        to: 'a.k.schooluniformstm@gmail.com',
        subject: `Service Inquiry - ${serviceNames[inquiryData.serviceType]}`,
        body: `
New service inquiry received:

Service: ${serviceNames[inquiryData.serviceType]}
Organization: ${inquiryData.organizationName}
Contact Person: ${inquiryData.contactPerson}
Phone: ${inquiryData.phoneNumber}
Email: ${inquiryData.emailAddress}
Estimated Quantity: ${inquiryData.estimatedQuantity}
Delivery Date: ${inquiryData.deliveryDate}
Delivery Address: ${inquiryData.deliveryAddress}
Budget Range: ${inquiryData.budgetRange}
Custom Branding: ${inquiryData.customBranding}
Detailed Requirements: ${inquiryData.detailedRequirements}

Please respond promptly with a detailed quote.
        `
    };
    
    console.log('Service email would be sent:', emailData);
}

// Handle modal events
document.getElementById('serviceInquiryModal').addEventListener('hidden.bs.modal', function() {
    // Reset form when modal is closed
    const form = document.getElementById('serviceInquiryForm');
    form.reset();
    
    // Clear validation states
    const inputs = form.querySelectorAll('.form-control, .form-select');
    inputs.forEach(input => {
        input.classList.remove('is-valid', 'is-invalid');
    });
});

// Service card hover effects
function initServiceCardEffects() {
    const serviceCards = document.querySelectorAll('.service-card');
    
    serviceCards.forEach(card => {
        const btn = card.querySelector('.btn');
        
        card.addEventListener('mouseenter', function() {
            // Add pulse effect to button
            btn.style.animation = 'pulse 0.6s ease';
        });
        
        card.addEventListener('mouseleave', function() {
            btn.style.animation = '';
        });
    });
}

// Add pulse animation keyframes
function addPulseAnimation() {
    const style = document.createElement('style');
    style.textContent = `
        @keyframes pulse {
            0% { transform: scale(1) translateY(0); }
            50% { transform: scale(1.05) translateY(-2px); }
            100% { transform: scale(1) translateY(0); }
        }
    `;
    document.head.appendChild(style);
}

// Initialize all enhancements
function initAllEnhancements() {
    addPulseAnimation();
    initServiceCardEffects();
}

// Call enhancements after DOM load
document.addEventListener('DOMContentLoaded', initAllEnhancements);

// Handle window resize for responsive adjustments
window.addEventListener('resize', function() {
    if (window.innerWidth <= 768) {
        const cards = document.querySelectorAll('.service-card, .pricing-card, .area-card');
        cards.forEach(card => {
            card.style.transform = '';
        });
    }
});

// Export functions for potential external use
window.ServicesPageFunctions = {
    openServiceInquiry,
    sendServiceWhatsApp,
    animateServiceCards,
    animateProcessSteps,
    animatePricingCards
};ServiceInquiry();
    });
    
    // Real-time validation
    setupFormValidation();
}

// Submit service inquiry
function submitServiceInquiry() {
    const form = document.getElementById('serviceInquiryForm');
    
    // Validate form
    if (!form.checkValidity()) {
        form.reportValidity();
        return;
    }
    
    // Get form data
    const inquiryData = {
        serviceType: document.getElementById('serviceType').value,
        organizationName: document.getElementById('organizationName').value,
        contactPerson: document.getElementById('contactPerson').value,
        phoneNumber: document.getElementById('phoneNumber').value,
        emailAddress: document.getElementById('emailAddress').value,
        estimatedQuantity: document.getElementById('estimatedQuantity').value,
        deliveryDate: document.getElementById('deliveryDate').value,
        deliveryAddress: document.getElementById('deliveryAddress').value,
        budgetRange: document.getElementById('budgetRange').value,
        customBranding: document.getElementById('customBranding').value,
        detailedRequirements: document.getElementById('detailedRequirements').value
    };
    
    // Show loading state
    const submitBtn = form.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin me-2"></i>Sending...';
    submit