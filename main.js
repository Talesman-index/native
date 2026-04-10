// === PREMIUM SMOOTH SCROLL (LENIS) ===
const lenis = new Lenis({
  duration: 1.2,
  easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), 
  direction: 'vertical',
  gestureDirection: 'vertical',
  smooth: true,
  mouseMultiplier: 1,
  smoothTouch: false,
  touchMultiplier: 2,
  infinite: false,
});

function raf(time) {
  lenis.raf(time);
  requestAnimationFrame(raf);
}

requestAnimationFrame(raf);

// Fade-in on scroll animation
const revealElements = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('active');
    }
  });
}, {
  threshold: 0.05,
  rootMargin: '0px 0px 80px 0px'
});

revealElements.forEach((el) => {
  revealObserver.observe(el);
});

// Header scroll effect
const header = document.getElementById('main-header');
window.addEventListener('scroll', () => {
    if (window.scrollY > 80) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

// Menu Overlay Logic
const menuTrigger = document.querySelector('.header-left');
const menuOverlay = document.querySelector('.menu-overlay');
const menuClose = document.querySelector('.menu-close');

if (menuTrigger && menuOverlay) {
    menuTrigger.addEventListener('click', () => {
        menuOverlay.classList.add('active');
        document.body.style.overflow = 'hidden';
    });
}

if (menuClose && menuOverlay) {
    menuClose.addEventListener('click', () => {
        menuOverlay.classList.remove('active');
        document.body.style.overflow = 'auto';
    });
}

// Handle Villa Detail Template logic (simple mock)
const urlParams = new URLSearchParams(window.location.search);
const villaType = urlParams.get('v');

if (document.body.classList.contains('villa-detail-page')) {
    // Logic to populate villa detail page if needed
}

// Hero Carousel Logic
const slides = document.querySelectorAll('.hero-slide');
const bars = document.querySelectorAll('.progress-bar');
let currentSlide = 0;

function nextSlide() {
    if (slides.length === 0) return;
    
    slides[currentSlide].classList.remove('active');
    bars[currentSlide].classList.remove('active');
    
    currentSlide = (currentSlide + 1) % slides.length;
    
    slides[currentSlide].classList.add('active');
    bars[currentSlide].classList.add('active');
}

if (slides.length > 0) {
    setInterval(nextSlide, 5000);
}

// === IMMERSIVE SCROLL-ZOOM INTERACTION ===
function initScrollZoom() {
    const aboutSection = document.querySelector('.about-scroll-section');
    const mainImg = document.querySelector('.immersive-main-img');
    const editorialImgs = document.querySelectorAll('.editorial-img');
    const textAbove = document.querySelector('.scroll-text-above');
    const textBelow = document.querySelector('.scroll-text-below');

    if (!aboutSection || !mainImg) return;

    let ticking = false;

    function update() {
        const rect = aboutSection.getBoundingClientRect();
        const sectionHeight = aboutSection.offsetHeight;
        
        let progress = -rect.top / (sectionHeight - window.innerHeight);
        progress = Math.max(0, Math.min(1, progress));

        // 1. Calculate and Resize Main Image
        // Initial: 45vw/50vh (matching new CSS) -> Target: 100vw/100vh
        const currentWidth = 45 + (55 * progress);
        const currentHeight = 50 + (50 * progress);
        const currentScale = 1 + (progress * 0.1); 
        
        // Since we are now vertically stacked, the image starts below the center.
        // We need to translate it upwards to hit exact center at progress = 1.
        // We'll use a dynamic translateY based on its initial offset from the sticky container's center.
        const stackOffset = textAbove ? (textAbove.offsetHeight + 80) / 2 : 0;
        const translateY = progress * -stackOffset;

        mainImg.style.width = `${currentWidth}vw`;
        mainImg.style.height = `${currentHeight}vh`;
        mainImg.style.transform = `translateY(${translateY}px) scale(${currentScale})`;
        
        // 2. Fade editorial images and text above
        // Even faster fade (factor 6) for editorial separation
        const fadeOut = Math.max(0, 1 - (progress * 6)); 
        editorialImgs.forEach(img => {
            img.style.opacity = fadeOut;
            img.style.transform = `translateY(${progress * -150}px)`; // More parallax
        });
        
        if (textAbove) {
            textAbove.style.opacity = fadeOut;
            textAbove.style.transform = `translateY(${progress * -80}px)`;
            textAbove.style.visibility = fadeOut === 0 ? 'hidden' : 'visible';
        }

        // 3. Fade in bottom text at the very peak
        if (textBelow) {
            if (progress > 0.92) {
                textBelow.classList.add('visible');
            } else {
                textBelow.classList.remove('visible');
            }
        }
        
        ticking = false;
    }

    window.addEventListener('scroll', () => {
        if (!ticking) {
            window.requestAnimationFrame(update);
            ticking = true;
        }
    }, { passive: true });
}

// Initialize Lucide icons
function initIcons() {
    if (window.lucide) {
        window.lucide.createIcons({
            attrs: {
                'stroke-width': 1.25,
                'stroke': 'currentColor'
            }
        });
        
        // Handle potential TikTok icon naming variations
        const tiktokIcons = document.querySelectorAll('[data-lucide="tiktok"]');
        tiktokIcons.forEach(icon => {
            if (icon.innerHTML === '') {
                // If tiktok icon failed, try alternative names
                icon.setAttribute('data-lucide', 'music'); // Common fallback for older lucide
                window.lucide.createIcons();
            }
        });
    }
}

// === DÉCOUVRIR OUIDAH SLIDER ===
function initDiscoverSlider() {
    const grid = document.querySelector('.discover-grid');
    const prevBtn = document.getElementById('discover-prev');
    const nextBtn = document.getElementById('discover-next');
    
    if (!grid || !prevBtn || !nextBtn) return;
    
    nextBtn.addEventListener('click', () => {
        const cardWidth = grid.querySelector('.discover-card').offsetWidth + 30;
        grid.scrollBy({ left: cardWidth, behavior: 'smooth' });
    });
    
    prevBtn.addEventListener('click', () => {
        const cardWidth = grid.querySelector('.discover-card').offsetWidth + 30;
        grid.scrollBy({ left: -cardWidth, behavior: 'smooth' });
    });
}

// === TRIPTYCH ACCORDION SCROLL EFFECT ===
function initTriptychAccordion() {
    const gallery = document.querySelector('.triptych-gallery');
    if (!gallery) return;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                gallery.classList.add('is-visible');
            } else {
                // Optional: remove if you want it to re-animate
                // gallery.classList.remove('is-visible');
            }
        });
    }, { threshold: 0.1 });

    observer.observe(gallery);
}

// === CINEMATIC PRELOADER (Phase 3) ===
function initPreloader() {
    const loader = document.querySelector('.home-load_component');
    const percentText = document.getElementById('load-percent');
    if (!loader || !percentText) return;

    // Lock scroll
    document.body.classList.add('is-loading');

    let count = 0;
    const duration = 2000; // 2 seconds for the counter
    const interval = duration / 100;

    const counter = setInterval(() => {
        count++;
        percentText.innerText = count;

        if (count >= 100) {
            clearInterval(counter);
            setTimeout(() => {
                loader.classList.add('is-loaded');
                document.body.classList.remove('is-loading');
                
                // Allow interactions after bars are gone
                setTimeout(() => {
                    loader.style.display = 'none';
                }, 1500); 
            }, 300); // Small pause at 100%
        }
    }, interval);
}

// === INTRO STATS ADVANCED DYNAMICS ===
function initStatsDynamics() {
    const cards = document.querySelectorAll('.intro-stat-item');
    const magnetics = document.querySelectorAll('[data-magnetic]');

    // 1. 3D Tilt Effect
    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = (y - centerY) / 10;
            const rotateY = (centerX - x) / 10;
            
            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-10px)`;
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0)`;
        });
    });

    // 2. Magnetic Icons
    magnetics.forEach(m => {
        m.addEventListener('mousemove', (e) => {
            const rect = m.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;
            
            m.style.transform = `translate(${x * 0.3}px, ${y * 0.3}px)`;
        });

        m.addEventListener('mouseleave', () => {
            m.style.transform = `translate(0, 0)`;
        });
    });
}

function initCounters() {
    const statsContainer = document.getElementById('trigger-stats');
    const numbers = document.querySelectorAll('.stat-number');
    
    if (!statsContainer || numbers.length === 0) return;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                numbers.forEach(num => {
                    const target = parseInt(num.getAttribute('data-count'));
                    animateValue(num, 0, target, 1500);
                });
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    observer.observe(statsContainer);

    function animateValue(obj, start, end, duration) {
        let startTimestamp = null;
        const step = (timestamp) => {
            if (!startTimestamp) startTimestamp = timestamp;
            const progress = Math.min((timestamp - startTimestamp) / duration, 1);
            obj.innerHTML = Math.floor(progress * (end - start) + start);
            if (progress < 1) {
                window.requestAnimationFrame(step);
            }
        };
        window.requestAnimationFrame(step);
    }
}

// Initialize on load
document.addEventListener('DOMContentLoaded', () => {
    initPreloader();
    initIcons();
    initScrollZoom();
    initDiscoverSlider();
    initTriptychAccordion();
    initStatsDynamics();
    initCounters();
});

// Fallback for dynamic content or slow loads
window.addEventListener('load', () => {
    initPreloader();
    initIcons();
    initScrollZoom();
    initDiscoverSlider();
    initTriptychAccordion();
    initStatsDynamics();
    initCounters();
});
if (document.readyState === 'complete') {
    initPreloader();
    initIcons();
    initScrollZoom();
    initDiscoverSlider();
    initTriptychAccordion();
    initStatsDynamics();
    initCounters();
}
