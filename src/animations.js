document.addEventListener('DOMContentLoaded', () => {
    const heroElements = [
        '.hero-badge',
        '.hero-title',
        '.hero-subtitle',
        '.hero-cta'
    ];

    gsap.set(heroElements, {
        y: 40,
        opacity: 0
    });

    gsap.timeline({
        defaults: {
            duration: 1.05,
            ease: 'power3.out'
        }
    })
    .to('.hero-badge', {
        y: 0,
        opacity: 1
    })
    .to('.hero-title', {
        y: 0,
        opacity: 1
    }, '-=0.85')
    .to('.hero-subtitle', {
        y: 0,
        opacity: 1
    }, '-=0.75')
    .to('.hero-cta', {
        y: 0,
        opacity: 1
    }, '-=0.65');
});
