// Scroll-triggered animations using Intersection Observer
export function initScrollAnimations() {
    const animatedElements = document.querySelectorAll('.animate-on-scroll');

    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate__animated', 'animate__fadeInUp');
                // Optional: stop observing after animation
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    animatedElements.forEach(element => {
        observer.observe(element);
    });
}

// Fade in animation for elements
export function fadeInOnScroll() {
    const fadeElements = document.querySelectorAll('.fade-in');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate__animated', 'animate__fadeIn');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    fadeElements.forEach(element => {
        element.classList.add('opacity-0');
        observer.observe(element);
    });
}

// Slide in animations
export function slideInOnScroll() {
    const slideLeftElements = document.querySelectorAll('.slide-in-left');
    const slideRightElements = document.querySelectorAll('.slide-in-right');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                if (entry.target.classList.contains('slide-in-left')) {
                    entry.target.classList.add('animate__animated', 'animate__slideInLeft');
                } else if (entry.target.classList.contains('slide-in-right')) {
                    entry.target.classList.add('animate__animated', 'animate__slideInRight');
                }
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    slideLeftElements.forEach(element => {
        observer.observe(element);
    });

    slideRightElements.forEach(element => {
        observer.observe(element);
    });
}

// Initialize all scroll animations
export function initAllAnimations() {
    initScrollAnimations();
    fadeInOnScroll();
    slideInOnScroll();
}