document.addEventListener('DOMContentLoaded', () => {
    gsap.set('.hero-anim-element', {
        x: -100,
        opacity: 0
    });

    gsap.to('.hero-anim-element', {
        x: 0,
        opacity: 1,
        duration: 1.2,
        ease: 'power3.out',
        stagger: 0.2
    });

    const typewriterTarget = document.getElementById('typewriter');
    if (typewriterTarget && typeof Typed !== 'undefined') {
        new Typed(typewriterTarget, {
            strings: [
                'Clarity in Every Calculation',
                'Precision in Every Audit',
                'Excellence in Taxation',
                'Strategic Business Growth'
            ],
            typeSpeed: 50,
            backSpeed: 30,
            backDelay: 4000,
            loop: true,
            showCursor: false,
            smartBackspace: false
        });
    }
});
