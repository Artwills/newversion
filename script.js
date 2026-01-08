// ==========================================
// PENUEL CHOCOLATE - PRODUCTION JAVASCRIPT
// ==========================================

'use strict';

// ========== INITIALIZATION ========== 
document.addEventListener('DOMContentLoaded', () => {
    // Initialize EmailJS (FIXED: Single initialization with correct key)
    try {
        emailjs.init("BUjMwD7ze8oVswSlm");
        console.log('✓ EmailJS initialized');
    } catch (error) {
        console.error('EmailJS initialization failed:', error);
    }
    
    // Initialize AOS (Animate On Scroll)
    AOS.init({
        duration: 1000,
        offset: 100,
        once: true,
        easing: 'ease-in-out',
        disable: 'mobile' // Better performance on mobile
    });
    
    // Initialize all modules
    initPreloader();
    initNavigation();
    initSmoothScroll();
    initBackToTop();
    
    // Form Handler
    initContactForm();
    
    // Dynamic Year
    updateYear();
    
    // Parallax Effects
    initParallax();
    
    console.log('🍫 Penuel Chocolate website initialized');
});

// ========== PRELOADER ========== 
function initPreloader() {
    const preloader = document.getElementById('preloader');
    const progressFill = document.querySelector('.progress-fill');
    
    if (!preloader || !progressFill) return;
    
    let progress = 0;
    const interval = setInterval(() => {
        progress += Math.random() * 30;
        
        if (progress >= 100) {
            progress = 100;
            clearInterval(interval);
            
            setTimeout(() => {
                preloader.classList.add('hidden');
                document.body.style.overflow = '';
            }, 500);
        }
        
        progressFill.style.width = `${progress}%`;
        preloader.setAttribute('aria-valuenow', Math.round(progress));
    }, 200);
}

// ========== NAVIGATION ========== 
function initNavigation() {
    const navbar = document.getElementById('navbar');
    const hamburger = document.getElementById('hamburger');
    const navMenuWrapper = document.querySelector('.nav-menu-wrapper');
    const navMenuClose = document.getElementById('navMenuClose');
    const navLinks = document.querySelectorAll('.nav-link');
    
    if (!navbar || !hamburger) return;
    
    // Sticky Navbar on Scroll
    let lastScroll = 0;
    const handleScroll = () => {
        const currentScroll = window.pageYOffset;
        
        if (currentScroll > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        
        lastScroll = currentScroll;
    };
    
    window.addEventListener('scroll', handleScroll, { passive: true });
    
    // Mobile Menu Functions
    const closeMenu = () => {
        navMenuWrapper?.classList.remove('active');
        hamburger.classList.remove('active');
        hamburger.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
    };
    
    const openMenu = () => {
        navMenuWrapper?.classList.add('active');
        hamburger.classList.add('active');
        hamburger.setAttribute('aria-expanded', 'true');
        document.body.style.overflow = 'hidden';
    };
    
    const toggleMenu = () => {
        const isOpen = navMenuWrapper?.classList.contains('active');
        isOpen ? closeMenu() : openMenu();
    };
    
    // Event Listeners
    hamburger.addEventListener('click', toggleMenu);
    navMenuClose?.addEventListener('click', closeMenu);
    
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            closeMenu();
            // Update active state
            navLinks.forEach(l => l.classList.remove('active'));
            link.classList.add('active');
        });
    });
    
    // Close on Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && navMenuWrapper?.classList.contains('active')) {
            closeMenu();
        }
    });
    
    // Active Section Highlighting on Scroll
    const sections = document.querySelectorAll('section[id]');
    
    const highlightNavigation = () => {
        const scrollY = window.pageYOffset;
        
        sections.forEach(section => {
            const sectionHeight = section.offsetHeight;
            const sectionTop = section.offsetTop - 200;
            const sectionId = section.getAttribute('id');
            const navLink = document.querySelector(`.nav-link[href*="${sectionId}"]`);
            
            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                navLink?.classList.add('active');
            } else {
                navLink?.classList.remove('active');
            }
        });
    };
    
    window.addEventListener('scroll', highlightNavigation, { passive: true });
}

// ========== SMOOTH SCROLLING ========== 
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            // Skip if it's just "#" or empty
            if (!href || href === '#') {
                e.preventDefault();
                return;
            }
            
            const target = document.querySelector(href);
            
            if (target) {
                e.preventDefault();
                const offsetTop = target.offsetTop - 80;
                
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// ========== BACK TO TOP BUTTON ========== 
function initBackToTop() {
    const backToTop = document.getElementById('backToTop');
    
    if (!backToTop) return;
    
    const toggleVisibility = () => {
        if (window.pageYOffset > 500) {
            backToTop.classList.add('visible');
        } else {
            backToTop.classList.remove('visible');
        }
    };
    
    window.addEventListener('scroll', toggleVisibility, { passive: true });
    
    backToTop.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// ========== CONTACT FORM (IMPROVED) ========== 
function initContactForm() {
    const contactForm = document.getElementById('contactForm');
    const submitBtn = document.getElementById('submitBtn');
    const formAlert = document.getElementById('formAlert');
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const messageInput = document.getElementById('message');
    const charCount = document.getElementById('charCount');
    
    if (!contactForm) return;
    
    // Character counter
    if (messageInput && charCount) {
        messageInput.addEventListener('input', function() {
            const count = this.value.length;
            charCount.textContent = count;
            
            // Visual feedback when approaching limit
            if (count > 450) {
                charCount.style.color = '#dc3545';
            } else {
                charCount.style.color = 'inherit';
            }
        });
    }
    
    // Real-time validation
    const validateField = (input) => {
        const field = input.id;
        const errorElement = document.getElementById(`${field}Error`);
        const value = input.value.trim();
        let isValid = true;
        let errorMessage = '';
        
        // Clear previous states
        input.classList.remove('error', 'success');
        
        if (!value) {
            isValid = false;
            errorMessage = 'This field is required';
        } else {
            switch(field) {
                case 'name':
                    if (value.length < 2) {
                        isValid = false;
                        errorMessage = 'Name must be at least 2 characters';
                    }
                    break;
                case 'email':
                    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                    if (!emailRegex.test(value)) {
                        isValid = false;
                        errorMessage = 'Please enter a valid email address';
                    }
                    break;
                case 'message':
                    if (value.length < 10) {
                        isValid = false;
                        errorMessage = 'Message must be at least 10 characters';
                    }
                    break;
            }
        }
        
        // Display feedback
        if (errorElement) {
            errorElement.textContent = errorMessage;
        }
        
        input.classList.add(isValid ? 'success' : 'error');
        
        return isValid;
    };
    
    // Validate on blur
    [nameInput, emailInput, messageInput].forEach(input => {
        if (input) {
            input.addEventListener('blur', () => validateField(input));
            input.addEventListener('focus', () => {
                // Clear error on focus
                const errorElement = document.getElementById(`${input.id}Error`);
                if (errorElement) errorElement.textContent = '';
                input.classList.remove('error');
            });
        }
    });
    
    // Form submission
    contactForm.addEventListener('submit', async function(e) {
        e.preventDefault();
        
        // Validate all fields
        const isNameValid = validateField(nameInput);
        const isEmailValid = validateField(emailInput);
        const isMessageValid = validateField(messageInput);
        
        if (!isNameValid || !isEmailValid || !isMessageValid) {
            showAlert('Please fill in all required fields correctly.', 'error');
            return;
        }
        
        // Get form values
        const params = {
            from_name: nameInput.value.trim(),
            from_email: emailInput.value.trim(),
            message: messageInput.value.trim(),
            reply_to: emailInput.value.trim()
        };
        
        // Disable submit button
        submitBtn.disabled = true;
        const originalContent = submitBtn.innerHTML;
        submitBtn.innerHTML = '<span>Sending...</span><i class="fas fa-spinner fa-spin"></i>';
        
        try {
            // Send email using EmailJS
            await emailjs.sendForm(
                    'service_qw8syrr',
                    'template_0shutoh',
                        contactForm
                );
            
            // Success
            alert('✓ Thank you! Your message has been sent successfully. We will get back to you soon.');
            contactForm.reset();
            charCount.textContent = '0';
            
            // Clear validation states
            [nameInput, emailInput, messageInput].forEach(input => {
                input.classList.remove('error', 'success');
                const errorElement = document.getElementById(`${input.id}Error`);
                if (errorElement) errorElement.textContent = '';
            });
            
        } catch (error) {
            console.error('Failed to send email:', error);
            showAlert('✗ Failed to send message. Please try again or contact us via WhatsApp.', 'error');
        } finally {
            // Reset button
            setTimeout(() => {
                submitBtn.disabled = false;
                submitBtn.innerHTML = originalContent;
            }, 2000);
        }
    });
    
    function showAlert(message, type) {
        if (formAlert) {
            formAlert.textContent = message;
            formAlert.className = `form-alert ${type}`;
            formAlert.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
            
            // Auto-hide success messages
            if (type === 'success') {
                setTimeout(() => {
                    formAlert.className = 'form-alert';
                    formAlert.textContent = '';
                }, 5000);
            }
        }
    }
}

// ========== PRODUCT ORDERING ========== 
window.orderProduct = function(productName) {
    const message = encodeURIComponent(
        `Hello Penuel Chocolate! I'm interested in ordering: ${productName}. Please provide pricing and availability details. Thank you!`
    );
    const whatsappURL = `https://wa.me/256755831247?text=${message}`;
    window.open(whatsappURL, '_blank', 'noopener,noreferrer');
};

// ========== QUICK VIEW (Placeholder) ========== 
window.openQuickView = function(product) {
    console.log('Quick view:', product);
    // Can be expanded for modal functionality
};

// ========== PARALLAX EFFECTS ========== 
function initParallax() {
    const parallaxElements = document.querySelectorAll('[data-parallax]');
    
    if (parallaxElements.length === 0) return;
    
    const handleParallax = () => {
        const scrolled = window.pageYOffset;
        
        parallaxElements.forEach(el => {
            const speed = parseFloat(el.dataset.parallax) || 0.5;
            const yPos = -(scrolled * speed);
            el.style.transform = `translateY(${yPos}px)`;
        });
    };
    
    window.addEventListener('scroll', handleParallax, { passive: true });
}

// ========== UPDATE YEAR ========== 
function updateYear() {
    const yearElement = document.getElementById('year');
    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }
}

// ========== INTERSECTION OBSERVER FOR ANIMATIONS ========== 
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate');
        }
    });
}, observerOptions);

document.querySelectorAll('[data-animate]').forEach(el => {
    observer.observe(el);
});

// ========== PERFORMANCE OPTIMIZATION ========== 
// Debounce function for scroll events
function debounce(func, wait = 10) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// ========== CONSOLE BRANDING ========== 
console.log('%c🍫 Penuel Chocolate', 'color: #8B4513; font-size: 24px; font-weight: bold;');
console.log('%cBean to Bar Excellence from Uganda', 'color: #D2691E; font-size: 14px;');
console.log('%cWebsite refactored for production ✨', 'color: #6D4C41; font-size: 12px;');
