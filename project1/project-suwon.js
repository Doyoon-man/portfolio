document.addEventListener('DOMContentLoaded', () => {
    
    // ==========================================================================
    // 1. Scroll Reveal Animation using Intersection Observer
    // ==========================================================================
    const revealElements = document.querySelectorAll('.scroll-reveal');
    
    const revealOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };
    
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                // Unobserve after revealing to prevent repetitive animation on scrolling back
                observer.unobserve(entry.target);
            }
        });
    }, revealOptions);
    
    revealElements.forEach(element => {
        revealObserver.observe(element);
    });

    // ==========================================================================
    // 2. Lighthouse Gauge Circle & Count Up Animation
    // ==========================================================================
    const lighthouseBlock = document.querySelector('.lighthouse-block');
    const beforeGauge = document.querySelector('.before-gauge');
    const afterGauge = document.querySelector('.after-gauge');
    const beforeText = document.querySelector('.before-val');
    const afterText = document.querySelector('.after-val');
    
    const targetBefore = 70;
    const targetAfter = 100;
    const circumference = 314; // 2 * Math.PI * r (r=50)
    let animationTriggered = false;

    function countUp(element, start, end, duration, suffix = "%") {
        let startTime = null;
        
        function step(timestamp) {
            if (!startTime) startTime = timestamp;
            const progress = Math.min((timestamp - startTime) / duration, 1);
            const current = Math.floor(progress * (end - start) + start);
            element.textContent = current + suffix;
            
            if (progress < 1) {
                window.requestAnimationFrame(step);
            } else {
                element.textContent = end + suffix;
            }
        }
        
        window.requestAnimationFrame(step);
    }

    function triggerGaugeAnimation() {
        if (animationTriggered) return;
        animationTriggered = true;

        // Animate SVG circle gauges
        // stroke-dashoffset formula: circumference * (1 - ratio)
        const offsetBefore = circumference * (1 - targetBefore / 100);
        const offsetAfter = circumference * (1 - targetAfter / 100);

        beforeGauge.style.strokeDasharray = circumference;
        beforeGauge.style.strokeDashoffset = circumference;
        afterGauge.style.strokeDasharray = circumference;
        afterGauge.style.strokeDashoffset = circumference;

        // Force reflow
        beforeGauge.getBoundingClientRect();
        afterGauge.getBoundingClientRect();

        // Apply animated transition offset
        beforeGauge.style.strokeDashoffset = offsetBefore;
        afterGauge.style.strokeDashoffset = offsetAfter;

        // Count up text numbers
        countUp(beforeText, 0, targetBefore, 1500);
        countUp(afterText, 0, targetAfter, 1500);
    }

    // Observe when the lighthouse section is in view to trigger the gauge loading
    if (lighthouseBlock) {
        const gaugeObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    triggerGaugeAnimation();
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.3 });

        gaugeObserver.observe(lighthouseBlock);
    }

    // ==========================================================================
    // 3. Sticky Header scroll style adjustments
    // ==========================================================================
    const detailHeader = document.querySelector('.detail-header');
    
    if (detailHeader) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                detailHeader.style.boxShadow = '0 10px 30px rgba(25, 43, 75, 0.08)';
                detailHeader.style.backgroundColor = 'rgba(253, 255, 254, 0.95)';
            } else {
                detailHeader.style.boxShadow = 'none';
                detailHeader.style.backgroundColor = 'rgba(253, 255, 254, 0.85)';
            }
        });
    }

});
