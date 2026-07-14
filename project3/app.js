document.addEventListener('DOMContentLoaded', () => {
    // 1. Scroll Reveal Animation using Intersection Observer
    const revealElements = document.querySelectorAll('.scroll-reveal');
    
    if (revealElements.length > 0) {
        const revealCallback = (entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('active');
                    observer.unobserve(entry.target);
                }
            });
        };
        
        const revealOptions = {
            root: null,
            threshold: 0,
            rootMargin: '0px'
        };
        
        const observer = new IntersectionObserver(revealCallback, revealOptions);
        revealElements.forEach(element => {
            observer.observe(element);
        });
    }

    // 2. Navbar Scrolling Style Effect (Only if navbar exists)
    const navbar = document.querySelector('.navbar');
    
    if (navbar) {
        const handleScroll = () => {
            if (window.scrollY > 50) {
                navbar.style.background = 'rgba(255, 255, 255, 0.75)';
                navbar.style.boxShadow = '0 10px 30px rgba(31, 38, 135, 0.06)';
                navbar.style.height = '60px';
            } else {
                navbar.style.background = 'rgba(255, 255, 255, 0.4)';
                navbar.style.boxShadow = '0 4px 30px rgba(0, 0, 0, 0.02)';
                navbar.style.height = '70px';
            }
        };
        
        window.addEventListener('scroll', handleScroll);
        handleScroll();
    }
});
