// FG 2071 - Premium Interactive Logic

document.addEventListener('DOMContentLoaded', () => {
    // Custom Cursor with Pearl Effect
    const cursor = document.createElement('div');
    cursor.className = 'custom-cursor';
    document.body.appendChild(cursor);

    let mouseX = 0;
    let mouseY = 0;
    let cursorX = 0;
    let cursorY = 0;

    // Track mouse position
    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;

        // Create pearl particles (reduced frequency for smaller effect)
        if (Math.random() > 0.7) { // 30% chance to create star
            createPearl(e.clientX, e.clientY);
        }
    });

    // Track touch position for mobile/tablet
    document.addEventListener('touchmove', (e) => {
        const touch = e.touches[0];
        mouseX = touch.clientX;
        mouseY = touch.clientY;

        // Create pearl particles
        if (Math.random() > 0.7) {
            createPearl(touch.clientX, touch.clientY);
        }
    }, { passive: true });

    document.addEventListener('touchstart', (e) => {
        const touch = e.touches[0];
        mouseX = touch.clientX;
        mouseY = touch.clientY;

        // Immediate update on touch start to prevent cursor jumping
        cursorX = mouseX;
        cursorY = mouseY;
        cursor.style.left = cursorX + 'px';
        cursor.style.top = cursorY + 'px';

        createPearl(touch.clientX, touch.clientY);
    }, { passive: true });

    // Smooth cursor follow
    function animateCursor() {
        cursorX += (mouseX - cursorX) * 0.2;
        cursorY += (mouseY - cursorY) * 0.2;

        cursor.style.left = cursorX + 'px';
        cursor.style.top = cursorY + 'px';

        requestAnimationFrame(animateCursor);
    }
    animateCursor();

    // Create pearl particle
    function createPearl(x, y) {
        const pearl = document.createElement('div');
        pearl.className = 'pearl';
        pearl.style.left = x + 'px';
        pearl.style.top = y + 'px';

        // Random horizontal offset (smaller range)
        const randomX = (Math.random() - 0.5) * 30;
        pearl.style.setProperty('--random-x', randomX + 'px');

        document.body.appendChild(pearl);

        // Remove star after animation
        setTimeout(() => {
            pearl.remove();
        }, 1500);
    }

    // Scale cursor on click
    document.addEventListener('mousedown', () => {
        cursor.style.transform = 'scale(1.3)';
    });

    document.addEventListener('mouseup', () => {
        cursor.style.transform = 'scale(1)';
    });

    // Header Appearance on Scroll
    const header = document.querySelector('header');
    const handleScroll = () => {
        if (window.scrollY > 100) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    };
    window.addEventListener('scroll', handleScroll);

    // Fade-in Animation Observer
    const observerOptions = {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    };

    const fadeInObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                fadeInObserver.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Initialize elements for animation
    const animElements = document.querySelectorAll('.feature-card, .grid-2 > div, .form-card, .section-title');
    animElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'all 0.8s cubic-bezier(0.16, 1, 0.3, 1)';
        fadeInObserver.observe(el);
    });

    // Premium Form Feedback
    const forms = document.querySelectorAll('form');
    forms.forEach(form => {
        form.addEventListener('submit', async (e) => {
            e.preventDefault();
            const btn = form.querySelector('.cta-button');
            const originalText = btn.innerHTML;

            // Interaction State
            btn.disabled = true;
            btn.innerHTML = '<i class="fas fa-circle-notch fa-spin"></i> جاري الإرسال...';
            btn.style.opacity = '0.7';

            // Simulate Network Delay
            await new Promise(resolve => setTimeout(resolve, 1800));

            // Success State
            btn.innerHTML = '<i class="fas fa-check"></i> تم الإرسال بنجاح';
            btn.style.background = '#28a745';
            btn.style.opacity = '1';

            // Reset after delay
            setTimeout(() => {
                form.reset();
                btn.disabled = false;
                btn.innerHTML = originalText;
                btn.style.background = '';
            }, 3000);

            // Toast notification (simple alert for now)
            console.log('Form submitted successfully');
        });
    });

    // Smooth Scroll for Nav Links (Removed custom JS to use CSS native smooth scroll)
    // This ensures scroll-padding-top is respected correctly for fixed headers.

    // Mobile Menu Logic
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const navLinks = document.querySelector('.nav-links');
    const mobileOverlay = document.querySelector('.mobile-menu-overlay');

    if (mobileMenuToggle) {
        mobileMenuToggle.addEventListener('click', () => {
            const body = document.body;
            mobileMenuToggle.classList.toggle('active');
            navLinks.classList.toggle('active');
            mobileOverlay.classList.toggle('active');
            // Toggle body scroll
            if (navLinks.classList.contains('active')) {
                body.style.overflow = 'hidden';
            } else {
                body.style.overflow = '';
            }
        });

        // Close menu when clicking overlay
        if (mobileOverlay) {
            mobileOverlay.addEventListener('click', () => {
                mobileMenuToggle.classList.remove('active');
                navLinks.classList.remove('active');
                mobileOverlay.classList.remove('active');
                document.body.style.overflow = '';
            });
        }
    }

    // Close menu when clicking a link
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            if (window.innerWidth <= 991) { // Only on mobile
                if (mobileMenuToggle) mobileMenuToggle.classList.remove('active');
                if (navLinks) navLinks.classList.remove('active');
                if (mobileOverlay) mobileOverlay.classList.remove('active');
                document.body.style.overflow = '';
            }
        });
    });

});
