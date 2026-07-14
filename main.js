document.addEventListener('DOMContentLoaded', () => {
    // 1. Smooth Scrolling for Navigation Links
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                targetSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });


    // 2. Scroll Reveal Animation using Intersection Observer

    const animatedElements = document.querySelectorAll('.scroll-anim');
    
    const observerOptions = {
        root: null, // Viewport
        rootMargin: '0px',
        threshold: 0.1 // Triggers when 10% of the element is visible
    };

    const scrollObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animated');
                // Optional: Unobserve after animating once
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    animatedElements.forEach(element => {
        scrollObserver.observe(element);
    });

    const bioBox = document.querySelector('.bio-box');

    // 4. Text wave effect for .bio-box
    if (bioBox) {
        const paragraphs = bioBox.querySelectorAll('p');
        paragraphs.forEach(p => {
            const text = p.textContent;
            p.innerHTML = '';
            
            [...text].forEach((char, index) => {
                const span = document.createElement('span');
                span.classList.add('wave-char');
                if (char === ' ') {
                    span.innerHTML = '&nbsp;';
                } else {
                    span.textContent = char;
                }
                span.style.setProperty('--char-index', index);
                p.appendChild(span);
            });
        });
    }
});
