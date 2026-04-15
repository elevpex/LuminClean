/* ============================================
   MAIN JAVASCRIPT: Interactions & Animations
   ============================================ */

// DOM Elements
const hamburger = document.getElementById('hamburger');
const navMobile = document.getElementById('nav-mobile');
const header = document.getElementById('main-header');
const navMobileLinks = document.querySelectorAll('.nav-mobile-link');
const contactForm = document.getElementById('contact-form');
const headerBookBtn = document.getElementById('header-book-btn');
const quoteBtnhero = document.getElementById('quote-btn');
const ctaBannerBtn = document.getElementById('cta-banner-btn');
const carouselNext = document.getElementById('carousel-next');
const carouselPrev = document.getElementById('carousel-prev');
const filterChips = document.querySelectorAll('.filter-chip');
const testimonialCards = document.querySelectorAll('.testimonial-card');
const testimonialCarousel = document.getElementById('testimonials-carousel');
const heroCardTrack = document.getElementById('hero-card-track');
const heroCardIndicators = document.querySelectorAll('.hero-card-indicator');
const mobileCTABar = document.getElementById('mobile-cta-bar');

let currentCarouselIndex = 0;
let heroCurrentSlide = 0;
let heroPreviousSlide = 0;
let heroSlideInterval;
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
let bodyElement = document.body;

/* ============================================
   INITIALIZATION
   ============================================ */

function init() {
    setupMobileMenu();
    setupStickyHeader();
    setupFormValidation();
    setupFloatingLabels();
    setupContactFocusState();
    setupCarousel();
    setupHeroSlider();
    setupHeroParallax();
    setupScrollAnimations();
    setupCtaButtons();
    setupFilterChips();
    checkScreenSize();
    window.addEventListener('resize', checkScreenSize);
}

/* ============================================
   MOBILE MENU TOGGLE
   ============================================ */

function setupMobileMenu() {
    if (!hamburger || !navMobile) return;

    hamburger.addEventListener('click', toggleMobileMenu);

    // Close menu when clicking on a link
    navMobileLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            if (link.href && link.href !== '#') {
                closeMobileMenu();
            }
        });
    });

    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
        if (!hamburger.contains(e.target) && !navMobile.contains(e.target)) {
            closeMobileMenu();
        }
    });

    // Prevent body scroll when menu is open
    navMobile.addEventListener('click', (e) => {
        e.stopPropagation();
    });
}

function toggleMobileMenu() {
    const isActive = hamburger.classList.toggle('active');
    navMobile.classList.toggle('active');
    
    if (isActive) {
        // Lock body scroll
        const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
        bodyElement.style.overflow = 'hidden';
        bodyElement.style.paddingRight = scrollbarWidth + 'px';
    } else {
        // Unlock body scroll
        bodyElement.style.overflow = '';
        bodyElement.style.paddingRight = '';
    }
}

function closeMobileMenu() {
    hamburger.classList.remove('active');
    navMobile.classList.remove('active');
    bodyElement.style.overflow = '';
    bodyElement.style.paddingRight = '';
}

/* ============================================
   STICKY HEADER
   ============================================ */

function setupStickyHeader() {
    if (!header) return;

    let lastScrollY = 0;

    window.addEventListener('scroll', () => {
        const currentScrollY = window.scrollY;
        
        if (currentScrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }

        // Auto-hide/show mobile CTA bar based on scroll direction
        if (currentScrollY > lastScrollY && currentScrollY > 300) {
            // Scrolling down
            mobileCTABar?.classList.add('active');
        }
        
        lastScrollY = currentScrollY;
    });
}

/* ============================================
   FORM VALIDATION & SUBMISSION
   ============================================ */

function setupFormValidation() {
    if (!contactForm) return;

    // Add validation on form submission
    contactForm.addEventListener('submit', handleFormSubmit);

    // Add real-time validation on blur
    const inputs = contactForm.querySelectorAll('input, select, textarea');
    inputs.forEach(input => {
        input.addEventListener('blur', () => validateField(input));
        input.addEventListener('focus', () => clearFieldError(input));
    });
}

function validateField(field) {
    const fieldName = field.name;
    const fieldValue = field.value.trim();
    const errorElement = document.querySelector(`[data-field="${fieldName}"]`);

    if (!errorElement) return true;

    let isValid = true;
    let errorMessage = '';

    switch (fieldName) {
        case 'name':
            if (!fieldValue) {
                isValid = false;
                errorMessage = 'Please enter your name';
            } else if (fieldValue.length < 2) {
                isValid = false;
                errorMessage = 'Name must be at least 2 characters';
            }
            break;

        case 'phone':
            if (!fieldValue) {
                isValid = false;
                errorMessage = 'Please enter your phone number';
            } else if (!/^\+?[\d\s\-\(\)]{10,}$/.test(fieldValue.replace(/\s/g, ''))) {
                isValid = false;
                errorMessage = 'Please enter a valid phone number';
            }
            break;

        case 'email':
            if (fieldValue && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fieldValue)) {
                isValid = false;
                errorMessage = 'Please enter a valid email';
            }
            break;

        case 'property':
            if (!fieldValue) {
                isValid = false;
                errorMessage = 'Please select a property type';
            }
            break;

        case 'bedrooms':
            if (!fieldValue) {
                isValid = false;
                errorMessage = 'Please select number of bedrooms';
            }
            break;
    }

    if (!isValid) {
        field.classList.add('error');
        errorElement.textContent = errorMessage;
        errorElement.classList.add('show');
    } else {
        field.classList.remove('error');
        errorElement.textContent = '';
        errorElement.classList.remove('show');
    }

    return isValid;
}

function clearFieldError(field) {
    const errorElement = document.querySelector(`[data-field="${field.name}"]`);
    if (errorElement) {
        errorElement.textContent = '';
        errorElement.classList.remove('show');
    }
    field.classList.remove('error');
}

function handleFormSubmit(e) {
    e.preventDefault();

    // Validate all fields
    const inputs = contactForm.querySelectorAll('input, select, textarea');
    let isFormValid = true;

    inputs.forEach(input => {
        if (!validateField(input)) {
            isFormValid = false;
        }
    });

    if (isFormValid) {
        // Simulate form submission
        showFormSuccess();
        contactForm.reset();
        
        // In a real app, you would send this data to a server here
        console.log('Form is valid, would submit to server');

        // Optional: Submit data to actual backend
        // submitFormToBackend(new FormData(contactForm));
    }
}

function showFormSuccess() {
    const successMessage = document.getElementById('form-success');
    if (successMessage) {
        successMessage.classList.remove('hidden');
        successMessage.classList.add('visible');
        setTimeout(() => {
            successMessage.classList.remove('visible');
            successMessage.classList.add('hidden');
        }, 5000);
    }
}

/* ============================================
   TESTIMONIALS CAROUSEL
   ============================================ */

function setupCarousel() {
    if (!carouselNext || !carouselPrev) return;

    carouselNext.addEventListener('click', showNextSlide);
    carouselPrev.addEventListener('click', showPrevSlide);

    // Optional: Add keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowRight') showNextSlide();
        if (e.key === 'ArrowLeft') showPrevSlide();
    });

    // Touch/swipe support
    addTouchSupport();
}

function showNextSlide() {
    if (!testimonialCarousel) return;
    
    const cards = testimonialCarousel.querySelectorAll('.testimonial-card:not([style*="display: none"])');
    if (cards.length === 0) return;

    currentCarouselIndex = (currentCarouselIndex + 1) % Math.ceil(testimonialCards.length / getCardsPerView());
    updateCarouselPosition();
}

function showPrevSlide() {
    if (!testimonialCarousel) return;

    const cards = testimonialCarousel.querySelectorAll('.testimonial-card:not([style*="display: none"])');
    if (cards.length === 0) return;

    const totalSlides = Math.ceil(testimonialCards.length / getCardsPerView());
    currentCarouselIndex = (currentCarouselIndex - 1 + totalSlides) % totalSlides;
    updateCarouselPosition();
}

function getCardsPerView() {
    const width = window.innerWidth;
    if (width <= 768) return 1;
    if (width <= 1024) return 2;
    return 3;
}

function updateCarouselPosition() {
    if (!testimonialCarousel) return;

    const cardsPerView = getCardsPerView();
    const cardWidth = 100 / cardsPerView;
    const offset = -currentCarouselIndex * 100;

    testimonialCarousel.style.transform = `translateX(${offset}%)`;
}

function addTouchSupport() {
    if (!testimonialCarousel) return;

    let startX = 0;
    let endX = 0;

    testimonialCarousel.addEventListener('touchstart', (e) => {
        startX = e.changedTouches[0].screenX;
    }, false);

    testimonialCarousel.addEventListener('touchend', (e) => {
        endX = e.changedTouches[0].screenX;
        handleSwipe();
    }, false);

    function handleSwipe() {
        const swipeThreshold = 50;
        const diff = startX - endX;

        if (Math.abs(diff) > swipeThreshold) {
            if (diff > 0) {
                showNextSlide();
            } else {
                showPrevSlide();
            }
        }
    }
}

function setupHeroSlider() {
    if (!heroCardTrack || heroCardIndicators.length === 0) return;

    updateHeroSlider(true);
    heroSlideInterval = setInterval(showNextHeroSlide, 6500);

    heroCardIndicators.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            heroCurrentSlide = index;
            updateHeroSlider();
            resetHeroSlideInterval();
        });
    });

    const heroSlider = document.getElementById('hero-card-slider');
    if (heroSlider) {
        heroSlider.addEventListener('mouseenter', () => clearInterval(heroSlideInterval));
        heroSlider.addEventListener('mouseleave', resetHeroSlideInterval);
    }
}

function showNextHeroSlide() {
    if (!heroCardTrack) return;

    const slides = heroCardTrack.querySelectorAll('.hero-card');
    if (slides.length === 0) return;

    heroCurrentSlide = (heroCurrentSlide + 1) % slides.length;
    updateHeroSlider();
}

function updateHeroSlider(initial = false) {
    if (!heroCardTrack) return;

    const slides = heroCardTrack.querySelectorAll('.hero-card');
    if (slides.length === 0) return;

    heroCardTrack.style.transform = `translateX(-${heroCurrentSlide * 100}%)`;

    slides.forEach((slide, index) => {
        const isActive = index === heroCurrentSlide;
        slide.classList.toggle('active', isActive);
        slide.classList.toggle('prev-slide', index === heroPreviousSlide && !initial && index !== heroCurrentSlide);
        if (index === heroPreviousSlide && !initial && index !== heroCurrentSlide) {
            setTimeout(() => slide.classList.remove('prev-slide'), 400);
        }
    });

    heroCardIndicators.forEach((dot, index) => {
        dot.classList.toggle('active', index === heroCurrentSlide);
    });

    heroPreviousSlide = heroCurrentSlide;
}

function resetHeroSlideInterval() {
    if (heroSlideInterval) {
        clearInterval(heroSlideInterval);
    }
    heroSlideInterval = setInterval(showNextHeroSlide, 6500);
}

function setupHeroParallax() {
    const heroSection = document.querySelector('.hero');
    const orbitRings = document.querySelectorAll('.hero-orbit-ring');
    const orbitBadges = document.querySelectorAll('.hero-orbit-badge');
    const floatingCards = document.querySelectorAll('.floating-card');

    if (!heroSection || prefersReducedMotion) return;

    heroSection.addEventListener('pointermove', (event) => {
        const rect = heroSection.getBoundingClientRect();
        const x = ((event.clientX - rect.left) / rect.width - 0.5) * 14;
        const y = ((event.clientY - rect.top) / rect.height - 0.5) * 10;

        orbitRings.forEach((ring, index) => {
            const factor = index === 0 ? 1 : index === 1 ? 0.75 : 0.5;
            ring.style.transform = `translate(calc(-50% + ${x * factor}px), calc(-50% + ${y * factor}px))`;
        });

        orbitBadges.forEach((badge, index) => {
            const badgeX = x * (index % 2 === 0 ? -1 : 1) * 1.5;
            const badgeY = y * (index % 2 === 0 ? 1 : -1) * 1.2;
            badge.style.transform = `translate(${badgeX}px, ${badgeY}px)`;
        });

        floatingCards.forEach((card, index) => {
            const cardX = x * (index % 2 === 0 ? -1 : 1) * 0.9;
            const cardY = y * (index % 2 === 0 ? 1 : -1) * 0.9;
            card.style.transform = `translate(${cardX}px, ${cardY}px)`;
        });
    });

    heroSection.addEventListener('pointerleave', () => {
        orbitRings.forEach((ring) => ring.style.transform = 'translate(-50%, -50%)');
        orbitBadges.forEach((badge) => badge.style.transform = 'translate(0, 0)');
        floatingCards.forEach((card) => card.style.transform = 'translate(0, 0)');
    });
}

function setupFloatingLabels() {
    const groups = document.querySelectorAll('.form-group');
    if (!groups.length) return;

    groups.forEach(group => {
        const input = group.querySelector('input, select, textarea');
        if (!input) return;

        const updateFilled = () => {
            group.classList.toggle('filled', Boolean(input.value.trim()));
        };

        input.addEventListener('focus', () => {
            group.classList.add('focused');
        });

        input.addEventListener('blur', () => {
            group.classList.remove('focused');
            updateFilled();
        });

        input.addEventListener('input', updateFilled);
        updateFilled();
    });
}

function setupContactFocusState() {
    const contactSection = document.querySelector('.contact');
    const formWrapper = document.querySelector('.contact-form-wrapper');
    const inputs = document.querySelectorAll('#contact-form input, #contact-form select, #contact-form textarea');

    if (!contactSection || !formWrapper || !inputs.length) return;

    const setFocusState = (active) => {
        contactSection.classList.toggle('form-active', active);
    };

    inputs.forEach(input => {
        input.addEventListener('focus', () => setFocusState(true));
        input.addEventListener('blur', () => setFocusState(false));
    });
}

/* ============================================
   FILTER CHIPS FOR TESTIMONIALS
   ============================================ */

function setupFilterChips() {
    filterChips.forEach(chip => {
        chip.addEventListener('click', () => {
            // Update active state
            filterChips.forEach(c => c.classList.remove('active'));
            chip.classList.add('active');

            // Filter testimonials (in a real app, this would filter the carousel)
            const filterValue = chip.dataset.filter;
            filterTestimonials(filterValue);
        });
    });
}

function filterTestimonials(filter) {
    testimonialCards.forEach(card => {
        if (filter === 'all' || card.dataset.category === filter) {
            card.style.display = '';
            // Add animation
            card.style.animation = 'none';
            setTimeout(() => {
                card.style.animation = 'fadeInUp 0.3s ease-out';
            }, 10);
        } else {
            card.style.display = 'none';
        }
    });

    // Reset carousel position
    currentCarouselIndex = 0;
    updateCarouselPosition();
}

/* ============================================
   SCROLL ANIMATIONS
   ============================================ */

function setupScrollAnimations() {
    if (!('IntersectionObserver' in window) || prefersReducedMotion) return;

    const observerOptions = {
        threshold: 0.12,
        rootMargin: '0px 0px -80px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('reveal-visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const revealSelectors = [
        '.hero-content',
        '.hero-visual',
        '.hero-card',
        '.section-header',
        '.service-card',
        '.trust-card',
        '.testimonial-card',
        '.cta-banner-content',
        '.contact-form-wrapper',
        '.trust-bar-item'
    ];

    const revealElements = document.querySelectorAll(revealSelectors.join(', '));
    revealElements.forEach((el, index) => {
        el.classList.add('reveal-hidden');
        el.style.setProperty('--reveal-delay', `${(index % 8) * 80}ms`);
        observer.observe(el);
    });
}

/* ============================================
   CTA BUTTONS
   ============================================ */

function setupCtaButtons() {
    // All CTA buttons scroll to contact form
    [headerBookBtn, quoteBtnhero, ctaBannerBtn].forEach(btn => {
        if (btn) {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                scrollToElement('#contact', 80);
            });
        }
    });
}

function scrollToElement(selector, offset = 100) {
    const element = document.querySelector(selector);
    if (!element) return;

    const elementPosition = element.getBoundingClientRect().top + window.scrollY;
    const offsetPosition = elementPosition - offset;

    window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
    });

    // Focus on first form input for accessibility
    const firstInput = element.querySelector('input, select, textarea');
    if (firstInput) {
        setTimeout(() => firstInput.focus(), 500);
    }
}

/* ============================================
   RESPONSIVE ADJUSTMENTS
   ============================================ */

function checkScreenSize() {
    const width = window.innerWidth;
    const isMobile = width <= 768;

    // Update mobile CTA bar visibility
    if (isMobile) {
        mobileCTABar?.classList.add('active');
    } else {
        mobileCTABar?.classList.remove('active');
    }

    // Update carousel
    updateCarouselPosition();
}

/* ============================================
   UTILITY FUNCTIONS
   ============================================ */

// Debounce function for resize events
function debounce(func, wait) {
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

// Add smooth scrolling for anchor links (fallback for browsers that don't support scroll-behavior)
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        if (href === '#' || href === '' || href.startsWith('#!')) return;

        e.preventDefault();
        const target = document.querySelector(href);
        if (target) {
            scrollToElement(href, 80);
        }
    });
});

// Prevent form submission for demo (remove in production)
if (process.env.NODE_ENV !== 'production') {
    // Demo mode - form submission is handled by preventDefault
}

/* ============================================
   ACCESSIBILITY ENHANCEMENTS
   ============================================ */

// Add role and aria attributes for better accessibility
document.querySelectorAll('.carousel-btn').forEach(btn => {
    btn.setAttribute('aria-label', btn.id === 'carousel-prev' ? 'Previous testimonial' : 'Next testimonial');
});

// Ensure proper heading hierarchy
let headingLevel = 0;
document.querySelectorAll('h1, h2, h3, h4, h5, h6').forEach((heading, index) => {
    const level = parseInt(heading.tagName[1]);
    if (index === 0 && level !== 1) {
        console.warn('Warning: Page should start with an H1');
    }
});

/* ============================================
   PERFORMANCE OPTIMIZATIONS
   ============================================ */

// Lazy load images (if added in future)
if ('IntersectionObserver' in window) {
    const lazyImages = document.querySelectorAll('img[data-lazy]');
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.lazy;
                img.removeAttribute('data-lazy');
                imageObserver.unobserve(img);
            }
        });
    });
    lazyImages.forEach(img => imageObserver.observe(img));
}

/* ============================================
   START APPLICATION
   ============================================ */

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}

// Log initialization (remove in production)
console.log('✓ LuminClean website initialized successfully');
