document.addEventListener('DOMContentLoaded', () => {
    // 1. Hero Title Wave Text Animation
    initWaveText();

    // 2. Mouse Tracking Aurora Background (with Easing)
    initAuroraTracking();

    // 3. Scroll Reveal Animation (Intersection Observer)
    initScrollReveal();

    // 4. 3D Tilt Effect for Cards
    init3DTilt();

    // 5. Hover-to-play Video Interaction
    initVideoHover();
});

/**
 * Splits text into character spans and applies sequential animation delays
 */
function initWaveText() {
    const waveElements = document.querySelectorAll('.wave-text');
    waveElements.forEach(el => {
        const text = el.innerText;
        el.innerHTML = ''; // Clear original text
        
        let charIndex = 0;
        // Split by lines or just characters, let's preserve line breaks
        const lines = text.split('\n');
        
        lines.forEach((line, lineIdx) => {
            const lineSpan = document.createElement('span');
            lineSpan.style.display = 'block';
            
            // Split line into characters
            for (let i = 0; i < line.length; i++) {
                const char = line[i];
                const charSpan = document.createElement('span');
                charSpan.className = 'char';
                
                if (char === ' ') {
                    charSpan.innerHTML = '&nbsp;';
                } else {
                    charSpan.innerText = char;
                }
                
                // Staggered delay for wave effect
                charSpan.style.animationDelay = `${charIndex * 0.04}s`;
                lineSpan.appendChild(charSpan);
                charIndex++;
            }
            
            el.appendChild(lineSpan);
        });
    });
}

/**
 * Creates organic fluid movement of background aurora balls following the mouse with easing
 */
function initAuroraTracking() {
    const balls = [
        { el: document.querySelector('.ball1'), x: 0, y: 0, targetX: 0, targetY: 0, speed: 0.06 },
        { el: document.querySelector('.ball2'), x: 0, y: 0, targetX: 0, targetY: 0, speed: 0.03 },
        { el: document.querySelector('.ball3'), x: 0, y: 0, targetX: 0, targetY: 0, speed: 0.045 }
    ];

    // Initialize ball positions to center of viewport
    const centerX = window.innerWidth / 2;
    const centerY = window.innerHeight / 2;
    
    balls.forEach(ball => {
        if (ball.el) {
            ball.x = centerX;
            ball.y = centerY;
            ball.targetX = centerX;
            ball.targetY = centerY;
        }
    });

    // Track mouse coordinates
    window.addEventListener('mousemove', (e) => {
        const mouseX = e.clientX;
        const mouseY = e.clientY;
        
        // Add subtle offsets to make them move uniquely
        if (balls[0].el) {
            balls[0].targetX = mouseX;
            balls[0].targetY = mouseY;
        }
        if (balls[1].el) {
            balls[1].targetX = mouseX + 150; // offset right
            balls[1].targetY = mouseY - 100; // offset up
        }
        if (balls[2].el) {
            balls[2].targetX = mouseX - 100; // offset left
            balls[2].targetY = mouseY + 150; // offset down
        }
    });

    // Handle touch movement for mobile devices
    window.addEventListener('touchmove', (e) => {
        if (e.touches.length > 0) {
            const touchX = e.touches[0].clientX;
            const touchY = e.touches[0].clientY;
            
            balls[0].targetX = touchX;
            balls[0].targetY = touchY;
            balls[1].targetX = touchX + 80;
            balls[1].targetY = touchY - 80;
            balls[2].targetX = touchX - 80;
            balls[2].targetY = touchY + 80;
        }
    });

    // Animation loop (Easing formula)
    function animate() {
        balls.forEach(ball => {
            if (ball.el) {
                // Easing formula: current_pos += (target_pos - current_pos) * speed
                ball.x += (ball.targetX - ball.x) * ball.speed;
                ball.y += (ball.targetY - ball.y) * ball.speed;
                
                // Apply transform
                ball.el.style.transform = `translate(${ball.x - 300}px, ${ball.y - 300}px)`; // Offset by half width of ball
            }
        });
        requestAnimationFrame(animate);
    }
    
    animate();
}

/**
 * Uses Intersection Observer to fade in/slide up elements when scrolled into view
 */
function initScrollReveal() {
    const revealElements = document.querySelectorAll('.scroll-reveal');
    
    const observerOptions = {
        root: null, // Viewport
        rootMargin: '0px',
        threshold: 0.15 // Trigger when 15% of element is visible
    };
    
    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('reveal-active');
                // Optional: Stop observing after reveal to keep it permanent
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    revealElements.forEach(el => {
        observer.observe(el);
    });
}

/**
 * 3D Tilt Effect on hover for premium look
 */
function init3DTilt() {
    const tiltCards = document.querySelectorAll('.char-card, .strategy-card, .hypothesis-box');
    
    tiltCards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left; // mouse x within card
            const y = e.clientY - rect.top;  // mouse y within card
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            // Calculate tilt angle (max 10 degrees)
            const rotateX = ((centerY - y) / centerY) * 8; 
            const rotateY = ((x - centerX) / centerX) * 8;
            
            // Apply 3D transform style
            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-8px)`;
            card.style.transition = 'transform 0.1s ease';
        });
        
        card.addEventListener('mouseleave', () => {
            // Reset to default style on mouse leave
            card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0)';
            card.style.transition = 'transform 0.5s ease';
        });
    });
}

/**
 * Plays video on mouse hover and pauses/resets when mouse leaves
 */
function initVideoHover() {
    // 1. .hypothesis-box (Fexample1)
    const hypothesisBox = document.querySelector('.hypothesis-box');
    if (hypothesisBox) {
        const video = hypothesisBox.querySelector('video');
        if (video) {
            hypothesisBox.addEventListener('mouseenter', () => {
                video.play().catch(err => console.log('Video play interrupted:', err));
            });
            hypothesisBox.addEventListener('mouseleave', () => {
                video.pause();
                video.currentTime = 0;
            });
        }
    }

    // 2. .strategy-card (Fexample2, Fexample3)
    const strategyCards = document.querySelectorAll('.strategy-card');
    strategyCards.forEach(card => {
        const video = card.querySelector('video');
        if (video) {
            card.addEventListener('mouseenter', () => {
                video.play().catch(err => console.log('Video play interrupted:', err));
            });
            card.addEventListener('mouseleave', () => {
                video.pause();
                video.currentTime = 0;
            });
        }
    });
}
