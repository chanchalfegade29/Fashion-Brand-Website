/* ============================================
   MAHI FASHION - Luxury Ladies Boutique
   Premium JavaScript Functionality
   ============================================ */

document.addEventListener('DOMContentLoaded', function() {
    // Initialize AOS Animation Library
    AOS.init({
        duration: 800,
        easing: 'ease-out-cubic',
        once: true,
        offset: 100
    });

    // Initialize all components
    initLoader();
    initNavigation();
    initSearch();
    initScrollEffects();
    initProductCards();
    initProductModal();
    initTrendingTabs();
    initWishlist();
    initQuantitySelector();
    initThumbnailGallery();
    initNewsletterForm();
    initContactForm();
    initBackToTop();
    initSmoothScroll();
    initCounterAnimation();
    initHeroSlider();
    initParticles();
    initTypewriter();
    initMouseFollower();
});

/* ===== Interactive Hero Section ===== */

// Hero Image Slider
function initHeroSlider() {
    const slides = document.querySelectorAll('.hero-slide');
    const dots = document.querySelectorAll('.slider-dot');
    let currentSlide = 0;
    let slideInterval;

    if (slides.length === 0) return;

    function showSlide(index) {
        slides.forEach((slide, i) => {
            slide.classList.remove('active');
            if (dots[i]) dots[i].classList.remove('active');
        });
        
        slides[index].classList.add('active');
        if (dots[index]) dots[index].classList.add('active');
    }

    function nextSlide() {
        currentSlide = (currentSlide + 1) % slides.length;
        showSlide(currentSlide);
    }

    function startSlider() {
        slideInterval = setInterval(nextSlide, 5000);
    }

    function stopSlider() {
        clearInterval(slideInterval);
    }

    // Dot navigation
    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            currentSlide = index;
            showSlide(currentSlide);
            stopSlider();
            startSlider();
        });
    });

    // Initialize
    showSlide(0);
    startSlider();

    // Pause on hover
    const heroSection = document.querySelector('.hero');
    if (heroSection) {
        heroSection.addEventListener('mouseenter', stopSlider);
        heroSection.addEventListener('mouseleave', startSlider);
    }
}

// Floating Particles
function initParticles() {
    const particlesContainer = document.querySelector('.particles');
    if (!particlesContainer) return;

    const particleCount = 30;

    for (let i = 0; i < particleCount; i++) {
        createParticle(particlesContainer, i);
    }
}

function createParticle(container, index) {
    const particle = document.createElement('div');
    particle.className = 'particle';
    
    const size = Math.random() * 6 + 3;
    const left = Math.random() * 100;
    const delay = Math.random() * 15;
    const duration = Math.random() * 10 + 10;
    const opacity = Math.random() * 0.5 + 0.3;
    
    particle.style.cssText = `
        width: ${size}px;
        height: ${size}px;
        left: ${left}%;
        animation-delay: ${delay}s;
        animation-duration: ${duration}s;
        opacity: ${opacity};
        background: ${Math.random() > 0.5 ? 'rgba(212, 175, 55, 0.6)' : 'rgba(183, 110, 121, 0.5)'};
    `;
    
    container.appendChild(particle);
}

// Typewriter Effect
function initTypewriter() {
    const typewriter = document.querySelector('.typewriter');
    if (!typewriter) return;

    const words = ['Elegance Redefined', 'Luxury Fashion', 'Timeless Style', 'Premium Collection'];
    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typeSpeed = 100;

    function type() {
        const currentWord = words[wordIndex];
        
        if (isDeleting) {
            typewriter.textContent = currentWord.substring(0, charIndex - 1);
            charIndex--;
            typeSpeed = 50;
        } else {
            typewriter.textContent = currentWord.substring(0, charIndex + 1);
            charIndex++;
            typeSpeed = 100;
        }

        if (!isDeleting && charIndex === currentWord.length) {
            isDeleting = true;
            typeSpeed = 2000; // Pause at end
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            wordIndex = (wordIndex + 1) % words.length;
            typeSpeed = 500; // Pause before next word
        }

        setTimeout(type, typeSpeed);
    }

    // Start typewriter after a delay
    setTimeout(type, 1500);
}

// Mouse Follower Effect
function initMouseFollower() {
    const follower = document.querySelector('.mouse-follower');
    const hero = document.querySelector('.hero');
    
    if (!follower || !hero) return;

    let mouseX = 0, mouseY = 0;
    let followerX = 0, followerY = 0;

    hero.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });

    // Interactive elements hover effect
    const interactiveElements = hero.querySelectorAll('a, button');
    interactiveElements.forEach(el => {
        el.addEventListener('mouseenter', () => follower.classList.add('active'));
        el.addEventListener('mouseleave', () => follower.classList.remove('active'));
    });

    // Smooth animation loop
    function animate() {
        followerX += (mouseX - followerX) * 0.1;
        followerY += (mouseY - followerY) * 0.1;
        
        follower.style.left = followerX + 'px';
        follower.style.top = followerY + 'px';
        
        requestAnimationFrame(animate);
    }
    
    animate();

    // Parallax effect for hero content
    hero.addEventListener('mousemove', (e) => {
        const heroContent = hero.querySelector('.hero-content');
        if (!heroContent) return;

        const rect = hero.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;

        heroContent.style.transform = `translate(${x * 20}px, ${y * 20}px)`;
    });

    hero.addEventListener('mouseleave', () => {
        const heroContent = hero.querySelector('.hero-content');
        if (heroContent) {
            heroContent.style.transform = 'translate(0, 0)';
        }
    });
}

// Spotlight Effect
function initSpotlight() {
    const spotlight = document.getElementById('spotlight');
    const hero = document.querySelector('.hero');
    
    if (!spotlight || !hero) return;

    hero.addEventListener('mousemove', (e) => {
        const rect = hero.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        spotlight.style.left = x + 'px';
        spotlight.style.top = y + 'px';
    });
}

// Cursor Trail Effect
function initCursorTrail() {
    const trail = document.getElementById('cursorTrail');
    const hero = document.querySelector('.hero');
    
    if (!trail || !hero) return;

    let trailX = 0, trailY = 0;
    let mouseX = 0, mouseY = 0;

    hero.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });

    function animateTrail() {
        trailX += (mouseX - trailX) * 0.15;
        trailY += (mouseY - trailY) * 0.15;
        
        trail.style.left = trailX + 'px';
        trail.style.top = trailY + 'px';
        
        requestAnimationFrame(animateTrail);
    }
    
    animateTrail();
}

// Click Ripple Effect
function initRippleEffect() {
    const hero = document.querySelector('.hero');
    const rippleContainer = document.getElementById('rippleContainer');
    
    if (!hero || !rippleContainer) return;

    hero.addEventListener('click', (e) => {
        const rect = hero.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const ripple = document.createElement('div');
        ripple.className = 'ripple';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        
        rippleContainer.appendChild(ripple);
        
        setTimeout(() => ripple.remove(), 1500);
    });

    // Click effect on mouse follower
    const follower = document.querySelector('.mouse-follower');
    if (follower) {
        hero.addEventListener('mousedown', () => follower.classList.add('clicking'));
        hero.addEventListener('mouseup', () => follower.classList.remove('clicking'));
    }
}

// Sparkle Effect on Mouse Move
function initSparkles() {
    const hero = document.querySelector('.hero');
    const sparklesContainer = document.getElementById('sparkles');
    
    if (!hero || !sparklesContainer) return;

    let lastSparkle = 0;
    const sparkleDelay = 50;

    hero.addEventListener('mousemove', (e) => {
        const now = Date.now();
        if (now - lastSparkle < sparkleDelay) return;
        lastSparkle = now;

        if (Math.random() > 0.7) {
            const rect = hero.getBoundingClientRect();
            const x = e.clientX - rect.left + (Math.random() - 0.5) * 40;
            const y = e.clientY - rect.top + (Math.random() - 0.5) * 40;
            
            const sparkle = document.createElement('div');
            sparkle.className = 'sparkle';
            sparkle.style.left = x + 'px';
            sparkle.style.top = y + 'px';
            sparkle.style.width = (Math.random() * 6 + 2) + 'px';
            sparkle.style.height = sparkle.style.width;
            
            sparklesContainer.appendChild(sparkle);
            
            setTimeout(() => sparkle.remove(), 2000);
        }
    });
}

// 3D Tilt Effect on Hero Content
function init3DTilt() {
    const hero = document.querySelector('.hero');
    const heroContent = document.getElementById('heroContent');
    
    if (!hero || !heroContent) return;

    hero.addEventListener('mousemove', (e) => {
        const rect = hero.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        
        const tiltX = y * 10;
        const tiltY = -x * 10;
        
        heroContent.style.transform = `
            perspective(1000px)
            rotateX(${tiltX}deg)
            rotateY(${tiltY}deg)
            translateZ(20px)
            translate(${x * 30}px, ${y * 30}px)
        `;
    });

    hero.addEventListener('mouseleave', () => {
        heroContent.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateZ(0)';
    });
}

// Magnetic Effect for Social Links
function initMagneticLinks() {
    const magneticLinks = document.querySelectorAll('.magnetic-social');
    
    magneticLinks.forEach(link => {
        link.addEventListener('mousemove', (e) => {
            const rect = link.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;
            
            link.style.transform = `translate(${x * 0.3}px, ${y * 0.3}px) scale(1.2)`;
        });

        link.addEventListener('mouseleave', () => {
            link.style.transform = '';
        });
    });
}

// Enhanced Magnetic Buttons
function initMagneticButtons() {
    const buttons = document.querySelectorAll('.btn-magnetic');
    
    buttons.forEach(btn => {
        btn.addEventListener('mousemove', (e) => {
            const rect = btn.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;
            
            btn.style.transform = `translate(${x * 0.2}px, ${y * 0.2}px) scale(1.05)`;
        });

        btn.addEventListener('mouseleave', () => {
            btn.style.transform = '';
        });
    });
}

// Text Reveal Animation
function initTextReveal() {
    const revealTexts = document.querySelectorAll('.reveal-text');
    
    revealTexts.forEach(text => {
        const words = text.textContent.split(' ');
        text.innerHTML = words.map((word, i) => 
            `<span class="word" style="--word-delay: ${i * 0.1}s">${word}</span>`
        ).join(' ');
    });
}

// Parallax Floating Elements
function initParallaxFloating() {
    const hero = document.querySelector('.hero');
    const floatingElements = document.querySelectorAll('.floating-shape');
    
    if (!hero || floatingElements.length === 0) return;

    hero.addEventListener('mousemove', (e) => {
        const rect = hero.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        
        floatingElements.forEach((el, i) => {
            const speed = (i + 1) * 15;
            const rotateSpeed = (i + 1) * 5;
            el.style.transform = `translate(${x * speed}px, ${y * speed}px) rotate(${x * rotateSpeed}deg)`;
        });
    });

    hero.addEventListener('mouseleave', () => {
        floatingElements.forEach(el => {
            el.style.transform = '';
        });
    });
}

// Initialize all new effects
function initAdvancedHeroEffects() {
    initSpotlight();
    initCursorTrail();
    initRippleEffect();
    initSparkles();
    init3DTilt();
    initMagneticLinks();
    initMagneticButtons();
    initTextReveal();
    initParallaxFloating();
}

// Call advanced effects after DOM load
document.addEventListener('DOMContentLoaded', function() {
    setTimeout(initAdvancedHeroEffects, 100);
});

/* ===== Page Loader ===== */
function initLoader() {
    const loader = document.querySelector('.loader');
    
    if (loader) {
        window.addEventListener('load', () => {
            setTimeout(() => {
                loader.classList.add('hidden');
                document.body.style.overflow = 'auto';
            }, 800);
        });
        
        // Fallback - hide loader after 3 seconds max
        setTimeout(() => {
            loader.classList.add('hidden');
            document.body.style.overflow = 'auto';
        }, 3000);
    }
}

/* ===== Navigation ===== */
function initNavigation() {
    const header = document.querySelector('.header');
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    // Scroll effect for header
    let lastScroll = 0;
    
    window.addEventListener('scroll', () => {
        const currentScroll = window.scrollY;
        
        if (currentScroll > 100) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
        
        lastScroll = currentScroll;
    });

    // Mobile menu toggle
    if (hamburger) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
            document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : 'auto';
        });
    }

    // Close mobile menu when clicking a link
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
            document.body.style.overflow = 'auto';
        });
    });

    // Close mobile menu when clicking outside
    document.addEventListener('click', (e) => {
        if (navMenu.classList.contains('active') && 
            !navMenu.contains(e.target) && 
            !hamburger.contains(e.target)) {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
            document.body.style.overflow = 'auto';
        }
    });
}

/* ===== Section Navigation ===== */
function showSection(sectionName) {
    // Hide all sections
    const sections = document.querySelectorAll('.page-section');
    sections.forEach(section => {
        section.classList.remove('active');
    });

    // Show target section
    const targetSection = document.getElementById(sectionName + '-section');
    if (targetSection) {
        targetSection.classList.add('active');
    }

    // Update navigation active state
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.dataset.section === sectionName) {
            link.classList.add('active');
        }
    });

    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });

    // Re-initialize AOS for new section
    setTimeout(() => {
        AOS.refresh();
    }, 100);

    // Close mobile menu if open
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    if (hamburger && navMenu) {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
}

// Make showSection available globally
window.showSection = showSection;

/* ===== Search Functionality ===== */
function initSearch() {
    const searchToggle = document.querySelector('.search-toggle');
    const searchOverlay = document.querySelector('.search-overlay');
    const searchClose = document.querySelector('.search-close');
    const searchInput = document.querySelector('.search-input');

    if (searchToggle && searchOverlay) {
        searchToggle.addEventListener('click', () => {
            searchOverlay.classList.add('active');
            setTimeout(() => {
                searchInput.focus();
            }, 300);
        });

        searchClose.addEventListener('click', () => {
            searchOverlay.classList.remove('active');
        });

        // Close on escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && searchOverlay.classList.contains('active')) {
                searchOverlay.classList.remove('active');
            }
        });
    }
}

/* ===== Scroll Effects ===== */
function initScrollEffects() {
    // Parallax effect for hero section
    const hero = document.querySelector('.hero');
    
    if (hero) {
        window.addEventListener('scroll', () => {
            const scrolled = window.scrollY;
            if (scrolled < window.innerHeight) {
                hero.style.transform = `translateY(${scrolled * 0.3}px)`;
            }
        });
    }

    // Fade in elements on scroll
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    document.querySelectorAll('.fade-in').forEach(el => {
        observer.observe(el);
    });
}

/* ===== Product Cards ===== */
function initProductCards() {
    const productCards = document.querySelectorAll('.product-card');

    productCards.forEach(card => {
        // Add hover effect
        card.addEventListener('mouseenter', () => {
            card.style.zIndex = '10';
        });

        card.addEventListener('mouseleave', () => {
            card.style.zIndex = '1';
        });
    });

    // Add to cart buttons
    const addCartBtns = document.querySelectorAll('.add-cart-btn');
    addCartBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            addToCart(btn);
        });
    });
}

/* ===== Add to Cart ===== */
function addToCart(btn) {
    // Get cart count element
    const cartCount = document.querySelector('.cart-count');
    let count = parseInt(cartCount.textContent) || 0;
    count++;
    cartCount.textContent = count;

    // Button animation
    const originalText = btn.innerHTML;
    btn.innerHTML = '<i class="fas fa-check"></i><span>Added!</span>';
    btn.style.background = '#2D8A4E';
    btn.style.color = 'white';

    setTimeout(() => {
        btn.innerHTML = originalText;
        btn.style.background = '';
        btn.style.color = '';
    }, 1500);

    // Show notification
    showNotification('Product added to cart!', 'success');
}

/* ===== Product Modal ===== */
function initProductModal() {
    const modal = document.getElementById('productModal');
    const quickViewBtns = document.querySelectorAll('.quick-view-btn');
    const modalClose = modal?.querySelector('.modal-close');
    const modalOverlay = modal?.querySelector('.modal-overlay');

    if (modal) {
        // Open modal
        quickViewBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                openProductModal();
            });
        });

        // Close modal
        modalClose?.addEventListener('click', closeProductModal);
        modalOverlay?.addEventListener('click', closeProductModal);

        // Close on escape
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && modal.classList.contains('active')) {
                closeProductModal();
            }
        });
    }
}

function openProductModal() {
    const modal = document.getElementById('productModal');
    if (modal) {
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
}

function closeProductModal() {
    const modal = document.getElementById('productModal');
    if (modal) {
        modal.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
}

// Make functions globally available
window.openProductModal = openProductModal;
window.closeProductModal = closeProductModal;

/* ===== Trending Tabs ===== */
function initTrendingTabs() {
    const tabs = document.querySelectorAll('.trend-tab');
    const products = document.querySelectorAll('.trending-grid .product-card');

    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            // Update active tab
            tabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');

            // Filter products
            const category = tab.dataset.category;

            products.forEach(product => {
                if (category === 'all' || product.dataset.category === category) {
                    product.style.display = 'block';
                    product.style.animation = 'fadeIn 0.5s ease forwards';
                } else {
                    product.style.display = 'none';
                }
            });
        });
    });
}

/* ===== Wishlist ===== */
function initWishlist() {
    const wishlistBtns = document.querySelectorAll('.product-wishlist');
    const wishlistCount = document.querySelector('.wishlist-count');

    wishlistBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();

            btn.classList.toggle('active');
            
            const icon = btn.querySelector('i');
            if (btn.classList.contains('active')) {
                icon.classList.remove('far');
                icon.classList.add('fas');
                showNotification('Added to wishlist!', 'success');
                
                // Update count
                if (wishlistCount) {
                    let count = parseInt(wishlistCount.textContent) || 0;
                    wishlistCount.textContent = count + 1;
                }
            } else {
                icon.classList.remove('fas');
                icon.classList.add('far');
                showNotification('Removed from wishlist', 'info');
                
                // Update count
                if (wishlistCount) {
                    let count = parseInt(wishlistCount.textContent) || 0;
                    wishlistCount.textContent = Math.max(0, count - 1);
                }
            }
        });
    });
}

/* ===== Quantity Selector ===== */
function initQuantitySelector() {
    const quantitySelectors = document.querySelectorAll('.quantity-selector');

    quantitySelectors.forEach(selector => {
        const minusBtn = selector.querySelector('.minus');
        const plusBtn = selector.querySelector('.plus');
        const input = selector.querySelector('.qty-input');

        if (minusBtn && plusBtn && input) {
            minusBtn.addEventListener('click', () => {
                let value = parseInt(input.value) || 1;
                if (value > 1) {
                    input.value = value - 1;
                }
            });

            plusBtn.addEventListener('click', () => {
                let value = parseInt(input.value) || 1;
                const max = parseInt(input.max) || 10;
                if (value < max) {
                    input.value = value + 1;
                }
            });

            input.addEventListener('change', () => {
                let value = parseInt(input.value) || 1;
                const min = parseInt(input.min) || 1;
                const max = parseInt(input.max) || 10;
                
                if (value < min) input.value = min;
                if (value > max) input.value = max;
            });
        }
    });
}

/* ===== Thumbnail Gallery ===== */
function initThumbnailGallery() {
    const thumbnails = document.querySelectorAll('.thumbnail');
    const mainImage = document.getElementById('modalMainImage');

    thumbnails.forEach(thumb => {
        thumb.addEventListener('click', () => {
            // Update active state
            thumbnails.forEach(t => t.classList.remove('active'));
            thumb.classList.add('active');

            // Update main image
            if (mainImage) {
                const newSrc = thumb.querySelector('img').src.replace('w=150&h=150', 'w=800&h=1000');
                mainImage.style.opacity = '0';
                setTimeout(() => {
                    mainImage.src = newSrc;
                    mainImage.style.opacity = '1';
                }, 200);
            }
        });
    });
}

/* ===== Newsletter Form ===== */
function initNewsletterForm() {
    const form = document.querySelector('.newsletter-form');

    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const email = form.querySelector('input[type="email"]').value;

            if (validateEmail(email)) {
                showNotification('Thank you for subscribing!', 'success');
                form.reset();
            } else {
                showNotification('Please enter a valid email address', 'error');
            }
        });
    }
}

/* ===== Contact Form ===== */
function initContactForm() {
    const form = document.querySelector('.contact-form');

    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const name = form.querySelector('#name').value;
            const email = form.querySelector('#email').value;
            const message = form.querySelector('#message').value;

            if (name && validateEmail(email) && message) {
                showNotification('Message sent successfully! We\'ll get back to you soon.', 'success');
                form.reset();
            } else {
                showNotification('Please fill in all required fields correctly', 'error');
            }
        });
    }
}

/* ===== Back to Top ===== */
function initBackToTop() {
    const backToTop = document.getElementById('backToTop');

    if (backToTop) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 500) {
                backToTop.classList.add('visible');
            } else {
                backToTop.classList.remove('visible');
            }
        });

        backToTop.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }
}

/* ===== Smooth Scroll ===== */
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            if (href !== '#' && href.length > 1) {
                const target = document.querySelector(href);
                
                if (target) {
                    e.preventDefault();
                    const headerOffset = 100;
                    const elementPosition = target.getBoundingClientRect().top;
                    const offsetPosition = elementPosition + window.scrollY - headerOffset;

                    window.scrollTo({
                        top: offsetPosition,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });
}

/* ===== Counter Animation ===== */
function initCounterAnimation() {
    const counters = document.querySelectorAll('.stat-number');

    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.5
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounter(entry.target);
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    counters.forEach(counter => {
        observer.observe(counter);
    });
}

function animateCounter(element) {
    const target = parseInt(element.dataset.count) || 0;
    const duration = 2000;
    const step = target / (duration / 16);
    let current = 0;

    const timer = setInterval(() => {
        current += step;
        if (current >= target) {
            element.textContent = target.toLocaleString();
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current).toLocaleString();
        }
    }, 16);
}

/* ===== Notification System ===== */
function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existingNotifications = document.querySelectorAll('.notification');
    existingNotifications.forEach(n => n.remove());

    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas ${getNotificationIcon(type)}"></i>
            <span>${message}</span>
        </div>
        <button class="notification-close"><i class="fas fa-times"></i></button>
    `;

    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: white;
        padding: 16px 24px;
        border-radius: 12px;
        box-shadow: 0 10px 40px rgba(0, 0, 0, 0.15);
        display: flex;
        align-items: center;
        gap: 15px;
        z-index: 3000;
        transform: translateX(120%);
        transition: transform 0.4s cubic-bezier(0.4, 0, 0.2, 1);
        max-width: 350px;
    `;

    const content = notification.querySelector('.notification-content');
    content.style.cssText = `
        display: flex;
        align-items: center;
        gap: 12px;
    `;

    const icon = notification.querySelector('.notification-content i');
    icon.style.cssText = `
        font-size: 1.2rem;
        color: ${getNotificationColor(type)};
    `;

    const closeBtn = notification.querySelector('.notification-close');
    closeBtn.style.cssText = `
        background: none;
        border: none;
        color: #888;
        cursor: pointer;
        padding: 5px;
        font-size: 0.9rem;
    `;

    // Add to page
    document.body.appendChild(notification);

    // Animate in
    requestAnimationFrame(() => {
        notification.style.transform = 'translateX(0)';
    });

    // Close button
    closeBtn.addEventListener('click', () => {
        notification.style.transform = 'translateX(120%)';
        setTimeout(() => notification.remove(), 400);
    });

    // Auto dismiss
    setTimeout(() => {
        if (notification.parentNode) {
            notification.style.transform = 'translateX(120%)';
            setTimeout(() => notification.remove(), 400);
        }
    }, 4000);
}

function getNotificationIcon(type) {
    switch (type) {
        case 'success': return 'fa-check-circle';
        case 'error': return 'fa-exclamation-circle';
        case 'warning': return 'fa-exclamation-triangle';
        default: return 'fa-info-circle';
    }
}

function getNotificationColor(type) {
    switch (type) {
        case 'success': return '#2D8A4E';
        case 'error': return '#DC3545';
        case 'warning': return '#FFC107';
        default: return '#722F37';
    }
}

/* ===== Utility Functions ===== */
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

// Debounce function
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

// Throttle function
function throttle(func, limit) {
    let inThrottle;
    return function executedFunction(...args) {
        if (!inThrottle) {
            func(...args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

/* ===== Image Lazy Loading ===== */
document.addEventListener('DOMContentLoaded', () => {
    const images = document.querySelectorAll('img[data-src]');
    
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
                imageObserver.unobserve(img);
            }
        });
    });

    images.forEach(img => imageObserver.observe(img));
});

/* ===== Color & Size Selection in Modal ===== */
document.addEventListener('DOMContentLoaded', () => {
    // Color selection
    const colorBtns = document.querySelectorAll('.color-btn');
    colorBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            colorBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
        });
    });

    // Size selection
    const sizeBtns = document.querySelectorAll('.size-btn');
    sizeBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            sizeBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
        });
    });
});

/* ===== Filter functionality for Shop Page ===== */
document.addEventListener('DOMContentLoaded', () => {
    const filterCheckboxes = document.querySelectorAll('.filter-list input[type="checkbox"]');
    
    filterCheckboxes.forEach(checkbox => {
        checkbox.addEventListener('change', () => {
            // Add filter logic here
            console.log('Filter changed:', checkbox.checked);
        });
    });
});

/* ===== Price Range Slider ===== */
document.addEventListener('DOMContentLoaded', () => {
    const priceSlider = document.querySelector('.price-slider');
    
    if (priceSlider) {
        priceSlider.addEventListener('input', (e) => {
            const value = e.target.value;
            console.log('Price range:', value);
        });
    }
});

/* ===== Add CSS Animation Keyframes ===== */
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeIn {
        from { opacity: 0; transform: translateY(20px); }
        to { opacity: 1; transform: translateY(0); }
    }
    
    @keyframes slideIn {
        from { opacity: 0; transform: translateX(-20px); }
        to { opacity: 1; transform: translateX(0); }
    }
    
    @keyframes scaleIn {
        from { opacity: 0; transform: scale(0.9); }
        to { opacity: 1; transform: scale(1); }
    }
    
    @keyframes pulse {
        0%, 100% { transform: scale(1); }
        50% { transform: scale(1.05); }
    }
    
    .fade-in {
        opacity: 0;
        transform: translateY(20px);
        transition: opacity 0.6s ease, transform 0.6s ease;
    }
    
    .fade-in.visible {
        opacity: 1;
        transform: translateY(0);
    }
`;
document.head.appendChild(style);

/* ===== Keyboard Navigation ===== */
document.addEventListener('keydown', (e) => {
    // ESC key closes modals and search
    if (e.key === 'Escape') {
        const modal = document.getElementById('productModal');
        const searchOverlay = document.querySelector('.search-overlay');
        const navMenu = document.querySelector('.nav-menu');
        
        if (modal?.classList.contains('active')) {
            closeProductModal();
        }
        if (searchOverlay?.classList.contains('active')) {
            searchOverlay.classList.remove('active');
        }
        if (navMenu?.classList.contains('active')) {
            navMenu.classList.remove('active');
            document.querySelector('.hamburger')?.classList.remove('active');
            document.body.style.overflow = 'auto';
        }
    }
});

console.log('Mahi Fashion - Premium Ladies Boutique');
console.log('Website loaded successfully!');
