/* ============================================
   DIZCI — Interactive JavaScript
   Custom cursor, scroll animations, counters,
   particles, navigation, and live subscriber sim
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
    // ── Custom Cursor ──
    initCursor();
    
    // ── Navigation ──
    initNavigation();
    
    // ── Scroll Reveal Animations ──
    initScrollReveal();
    
    // ── Stat Counters ──
    initStatCounters();
    
    // ── Live Subscriber Counters ──
    initSubscriberCounters();
    
    // ── Hero Particles ──
    initHeroParticles();
    
    // ── Smooth Scroll ──
    initSmoothScroll();
});


/* ============================================
   Custom Cursor
   ============================================ */
function initCursor() {
    const cursor = document.getElementById('cursor');
    const follower = document.getElementById('cursorFollower');
    
    if (!cursor || !follower || window.innerWidth <= 768) return;
    
    let mouseX = 0, mouseY = 0;
    let cursorX = 0, cursorY = 0;
    let followerX = 0, followerY = 0;
    
    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });
    
    function animateCursor() {
        cursorX += (mouseX - cursorX) * 0.15;
        cursorY += (mouseY - cursorY) * 0.15;
        followerX += (mouseX - followerX) * 0.08;
        followerY += (mouseY - followerY) * 0.08;
        
        cursor.style.left = cursorX + 'px';
        cursor.style.top = cursorY + 'px';
        follower.style.left = followerX + 'px';
        follower.style.top = followerY + 'px';
        
        requestAnimationFrame(animateCursor);
    }
    animateCursor();
    
    // Hover effects
    const hoverElements = document.querySelectorAll('a, button, .gallery-item, .channel-card, .social-card');
    hoverElements.forEach(el => {
        el.addEventListener('mouseenter', () => {
            cursor.classList.add('hover');
            follower.classList.add('hover');
        });
        el.addEventListener('mouseleave', () => {
            cursor.classList.remove('hover');
            follower.classList.remove('hover');
        });
    });
}


/* ============================================
   Navigation
   ============================================ */
function initNavigation() {
    const nav = document.getElementById('nav');
    const navToggle = document.getElementById('navToggle');
    const mobileMenu = document.getElementById('mobileMenu');
    const mobileLinks = document.querySelectorAll('.mobile-link');
    
    // Scroll effect
    let lastScroll = 0;
    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;
        
        if (currentScroll > 80) {
            nav.classList.add('scrolled');
        } else {
            nav.classList.remove('scrolled');
        }
        
        lastScroll = currentScroll;
    });
    
    // Mobile menu toggle
    if (navToggle && mobileMenu) {
        navToggle.addEventListener('click', () => {
            navToggle.classList.toggle('active');
            mobileMenu.classList.toggle('active');
            document.body.style.overflow = mobileMenu.classList.contains('active') ? 'hidden' : '';
        });
        
        mobileLinks.forEach(link => {
            link.addEventListener('click', () => {
                navToggle.classList.remove('active');
                mobileMenu.classList.remove('active');
                document.body.style.overflow = '';
            });
        });
    }
}


/* ============================================
   Scroll Reveal Animations
   ============================================ */
function initScrollReveal() {
    const reveals = document.querySelectorAll('.reveal-up');
    
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -60px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    reveals.forEach(el => observer.observe(el));
}


/* ============================================
   Stat Counters (Hero section)
   ============================================ */
function initStatCounters() {
    const statNumbers = document.querySelectorAll('.stat-number[data-count]');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounter(entry.target);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    
    statNumbers.forEach(el => observer.observe(el));
    
    function animateCounter(el) {
        const target = parseInt(el.dataset.count);
        const duration = 2000;
        const startTime = performance.now();
        
        function update(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            
            // Ease out quad
            const eased = 1 - (1 - progress) * (1 - progress);
            const current = Math.floor(eased * target);
            
            el.textContent = current.toLocaleString('tr-TR');
            
            if (progress < 1) {
                requestAnimationFrame(update);
            }
        }
        
        requestAnimationFrame(update);
    }
}


/* ============================================
   Live Subscriber Counters
   ============================================ */
function initSubscriberCounters() {
    const counters = document.querySelectorAll('.counter-number');
    
    counters.forEach(counter => {
        const baseValue = parseInt(counter.dataset.base) || 0;
        let currentValue = baseValue;
        
        // Simulate live subscriber changes
        function updateCounter() {
            // Random increment/decrement simulation
            const change = Math.random() > 0.3 ? 1 : (Math.random() > 0.5 ? -1 : 0);
            currentValue += change;
            
            if (currentValue < baseValue - 10) currentValue = baseValue - 10;
            
            renderCounter(counter, currentValue);
            
            // Random interval between 2-8 seconds
            const nextUpdate = 2000 + Math.random() * 6000;
            setTimeout(updateCounter, nextUpdate);
        }
        
        // Initial render
        renderCounter(counter, currentValue);
        
        // Start after a random delay
        setTimeout(updateCounter, 3000 + Math.random() * 5000);
    });
    
    function renderCounter(container, value) {
        const formatted = value.toLocaleString('tr-TR');
        container.textContent = formatted;
        
        // Subtle pop animation for live effect
        container.style.transition = 'transform 0.1s ease-out';
        container.style.transform = 'translateY(-2px) scale(1.02)';
        
        setTimeout(() => {
            container.style.transform = 'translateY(0) scale(1)';
        }, 150);
    }
}


/* ============================================
   Hero Particles
   ============================================ */
function initHeroParticles() {
    const container = document.getElementById('heroParticles');
    if (!container) return;
    
    const particleCount = window.innerWidth > 768 ? 40 : 20;
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        const size = Math.random() * 3 + 1;
        const x = Math.random() * 100;
        const y = Math.random() * 100;
        const delay = Math.random() * 5;
        const duration = 3 + Math.random() * 4;
        const opacity = Math.random() * 0.4 + 0.1;
        
        particle.style.cssText = `
            position: absolute;
            left: ${x}%;
            top: ${y}%;
            width: ${size}px;
            height: ${size}px;
            background: ${Math.random() > 0.5 ? 'var(--turquoise)' : 'rgba(255,255,255,0.5)'};
            border-radius: 50%;
            opacity: ${opacity};
            animation: particle-float ${duration}s ease-in-out ${delay}s infinite;
            pointer-events: none;
        `;
        
        container.appendChild(particle);
    }
    
    // Add particle animation
    const style = document.createElement('style');
    style.textContent = `
        @keyframes particle-float {
            0%, 100% { 
                transform: translate(0, 0) scale(1); 
                opacity: var(--opacity, 0.3);
            }
            25% { 
                transform: translate(${Math.random() * 30 - 15}px, ${Math.random() * -40}px) scale(1.2); 
            }
            50% { 
                transform: translate(${Math.random() * 20 - 10}px, ${Math.random() * -20}px) scale(0.8); 
                opacity: calc(var(--opacity, 0.3) * 0.5);
            }
            75% { 
                transform: translate(${Math.random() * -30 + 15}px, ${Math.random() * -30}px) scale(1.1); 
            }
        }
    `;
    document.head.appendChild(style);
}


/* ============================================
   Smooth Scroll
   ============================================ */
function initSmoothScroll() {
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(link => {
        link.addEventListener('click', (e) => {
            const targetId = link.getAttribute('href');
            if (targetId === '#') return;
            
            const target = document.querySelector(targetId);
            if (!target) return;
            
            e.preventDefault();
            
            const offsetTop = target.offsetTop - 80;
            
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        });
    });
}


/* ============================================
   Parallax Effect on Scroll
   ============================================ */
window.addEventListener('scroll', () => {
    const scrollY = window.pageYOffset;
    
    // Hero parallax
    const heroContent = document.querySelector('.hero-content');
    const heroGrid = document.querySelector('.hero-grid');
    
    if (heroContent && scrollY < window.innerHeight) {
        heroContent.style.transform = `translateY(${scrollY * 0.3}px)`;
        heroContent.style.opacity = 1 - (scrollY / (window.innerHeight * 0.8));
    }
    
    if (heroGrid && scrollY < window.innerHeight) {
        heroGrid.style.transform = `translateY(${scrollY * 0.15}px)`;
    }
});


/* ============================================
   Page Load Animation
   ============================================ */
window.addEventListener('load', () => {
    document.body.classList.add('loaded');
    
    // Trigger hero animations
    setTimeout(() => {
        const heroReveals = document.querySelectorAll('.hero .reveal-up');
        heroReveals.forEach(el => el.classList.add('revealed'));
    }, 300);
});
