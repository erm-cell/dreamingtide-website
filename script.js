document.addEventListener('DOMContentLoaded', function() {
    // Stat counter animation
    const statNumbers = document.querySelectorAll('.stat-number');

    // Check if element is in viewport
    function isInViewport(element) {
        const rect = element.getBoundingClientRect();
        return rect.top <= (window.innerHeight || document.documentElement.clientHeight) && rect.bottom >= 0;
    }

    // Animate counter from 0 to target
    function animateCounter(element, target) {
        const duration = 1500; // 1.5 seconds
        const startTime = performance.now();

        function updateCounter(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            // Ease-out cubic
            const easeOut = 1 - Math.pow(1 - progress, 3);
            const current = Math.round(target * easeOut);

            element.innerText = current + '+';

            if (progress < 1) {
                requestAnimationFrame(updateCounter);
            }
        }

        requestAnimationFrame(updateCounter);
    }

    // Check stats when scroll happens
    function checkStats() {
        statNumbers.forEach(num => {
            if (isInViewport(num)) {
                const target = parseInt(num.dataset.target) || 0;
                animateCounter(num, target);
            }
        });
    }

    // Initial check and scroll event
    checkStats();
    window.addEventListener('scroll', checkStats);
    window.addEventListener('resize', checkStats);
});