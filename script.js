// ============================================
// ZELIA Boutique Hotel — Final
// ============================================

document.addEventListener('DOMContentLoaded', () => {

    // --- Loader ---
    const loader = document.getElementById('loader');
    const hero = document.querySelector('.hero');
    const heroImg = document.querySelector('.hero-bg');

    const hideLoader = () => {
        loader.classList.add('done');
        hero.classList.add('loaded');
    };

    if (heroImg.complete) {
        setTimeout(hideLoader, 1400);
    } else {
        heroImg.addEventListener('load', () => setTimeout(hideLoader, 1400));
        setTimeout(hideLoader, 3000); // fallback
    }

    // --- Navbar ---
    const navbar = document.getElementById('navbar');
    let lastScroll = 0;

    window.addEventListener('scroll', () => {
        const y = window.scrollY;
        navbar.classList.toggle('scrolled', y > 80);
        lastScroll = y;
    }, { passive: true });

    // --- Mobile menu ---
    const navToggle = document.getElementById('navToggle');
    const navLinks = document.getElementById('navLinks');

    navToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        navToggle.classList.toggle('active');
    });

    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            navToggle.classList.remove('active');
        });
    });

    // --- Smooth scroll ---
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', (e) => {
            e.preventDefault();
            const id = anchor.getAttribute('href');
            if (id === '#') return;
            const target = document.querySelector(id);
            if (target) {
                const offset = navbar.offsetHeight + 20;
                const top = target.getBoundingClientRect().top + window.scrollY - offset;
                window.scrollTo({ top, behavior: 'smooth' });
            }
        });
    });

    // --- Intersection Observer for animations ---
    const observerOpts = {
        rootMargin: '0px 0px -60px 0px',
        threshold: 0.15
    };

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('vis');
                revealObserver.unobserve(entry.target);
            }
        });
    }, observerOpts);

    // Observe fade-up elements with stagger
    document.querySelectorAll('.fade-up').forEach((el, i) => {
        revealObserver.observe(el);
    });

    // Observe image reveals
    document.querySelectorAll('.img-reveal').forEach(el => {
        revealObserver.observe(el);
    });

    // Stagger room cards
    document.querySelectorAll('.room-card.fade-up').forEach((card, i) => {
        card.style.transitionDelay = `${i * 0.12}s`;
    });

    // Stagger island stats
    document.querySelectorAll('.island-stat').forEach((stat, i) => {
        stat.classList.add('fade-up');
        stat.style.transitionDelay = `${i * 0.1}s`;
        revealObserver.observe(stat);
    });

    // --- Counter animation for stats ---
    const statNums = document.querySelectorAll('.stat-num[data-count]');
    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const el = entry.target;
                const target = parseInt(el.dataset.count, 10);
                let current = 0;
                const step = Math.max(1, Math.floor(target / 30));
                const interval = setInterval(() => {
                    current += step;
                    if (current >= target) {
                        current = target;
                        clearInterval(interval);
                    }
                    el.textContent = current;
                }, 40);
                counterObserver.unobserve(el);
            }
        });
    }, { threshold: 0.5 });

    statNums.forEach(el => counterObserver.observe(el));

    // --- Parallax on hero ---
    if (window.innerWidth > 768) {
        window.addEventListener('scroll', () => {
            const y = window.scrollY;
            if (y < window.innerHeight) {
                heroImg.style.transform = `scale(${1 + y * 0.0001}) translateY(${y * 0.15}px)`;
            }
        }, { passive: true });
    }

    // --- Booking form ---
    const form = document.getElementById('bookingForm');
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const btn = form.querySelector('.btn-reserve');
            const original = btn.textContent;
            btn.textContent = 'Sent — We\'ll be in touch';
            btn.style.background = '#2E6B6B';
            setTimeout(() => {
                btn.textContent = original;
                btn.style.background = '';
                form.reset();
            }, 4000);
        });
    }

    // --- Date inputs ---
    const today = new Date().toISOString().split('T')[0];
    const checkin = document.getElementById('checkin');
    const checkout = document.getElementById('checkout');

    if (checkin) checkin.min = today;
    if (checkout) checkout.min = today;

    if (checkin && checkout) {
        checkin.addEventListener('change', () => {
            checkout.min = checkin.value;
            if (checkout.value && checkout.value < checkin.value) {
                checkout.value = checkin.value;
            }
        });
    }
});
