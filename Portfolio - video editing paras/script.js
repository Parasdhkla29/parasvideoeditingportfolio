document.addEventListener('DOMContentLoaded', () => {

    // Intersection Observer for scroll animations
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    const animatedElements = document.querySelectorAll('.fade-in, .fade-in-up');

    animatedElements.forEach(el => {
        observer.observe(el);
    });

    // Custom Cursor Logic - Refined & Minimal
    const cursorDot = document.querySelector('.cursor-dot');
    const cursorOutline = document.querySelector('.cursor-outline');

    window.addEventListener('mousemove', (e) => {
        const posX = e.clientX;
        const posY = e.clientY;

        cursorDot.style.left = `${posX}px`;
        cursorDot.style.top = `${posY}px`;

        cursorOutline.animate({
            left: `${posX}px`,
            top: `${posY}px`
        }, { duration: 300, fill: "forwards" });
    });

    // Cursor hover effects
    const interactiveElements = document.querySelectorAll('a, button, .portfolio-item, .creator-card');

    interactiveElements.forEach(el => {
        el.addEventListener('mouseenter', () => {
            cursorOutline.style.width = '64px';
            cursorOutline.style.height = '64px';
            cursorOutline.style.backgroundColor = 'rgba(255, 255, 255, 0.05)';
            cursorDot.style.transform = 'translate(-50%, -50%) scale(0)'; // hide dot on hover
        });

        el.addEventListener('mouseleave', () => {
            cursorOutline.style.width = '32px';
            cursorOutline.style.height = '32px';
            cursorOutline.style.backgroundColor = 'transparent';
            cursorDot.style.transform = 'translate(-50%, -50%) scale(1)';
        });
    });

    // Parallax effect on mouse move for Hero Visual timeline
    const heroVisual = document.querySelector('.ui-abstraction');
    const heroSection = document.querySelector('.hero');

    if (heroVisual && heroSection) {
        heroSection.addEventListener('mousemove', (e) => {
            const xAxis = (window.innerWidth / 2 - e.pageX) / 30;
            const yAxis = (window.innerHeight / 2 - e.pageY) / 30;

            heroVisual.style.transform = `perspective(1000px) rotateY(${-15 + xAxis}deg) rotateX(${5 + yAxis}deg)`;
        });

        heroSection.addEventListener('mouseleave', () => {
            heroVisual.style.transform = `perspective(1000px) rotateY(-15deg) rotateX(5deg)`;
        });
    }

    // Smooth scroll
    document.querySelectorAll('.nav-links a[href^="#"], .hero-cta a[href^="#"], .side-nav-links a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            // Close side nav if open
            sideNav.classList.remove('open');
            sideNavOverlay.classList.remove('open');

            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Hamburger / Side Nav
    const hamburger = document.getElementById('hamburger');
    const sideNav = document.getElementById('sideNav');
    const sideNavOverlay = document.getElementById('sideNavOverlay');
    const sideNavClose = document.getElementById('sideNavClose');

    function openSideNav() {
        sideNav.classList.add('open');
        sideNavOverlay.classList.add('open');
    }

    function closeSideNav() {
        sideNav.classList.remove('open');
        sideNavOverlay.classList.remove('open');
    }

    hamburger.addEventListener('click', openSideNav);
    sideNavClose.addEventListener('click', closeSideNav);
    sideNavOverlay.addEventListener('click', closeSideNav);
});
