<script>
    // 1. Sticky Navigation Effect
    const nav = document.querySelector('nav');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            nav.style.padding = '10px 0';
            nav.style.background = 'rgba(255, 255, 255, 0.95)';
            nav.style.backdropFilter = 'blur(10px)';
        } else {
            nav.style.padding = '20px 0';
            nav.style.background = 'var(--white)';
        }
    });

    // 2. Animated Impact Counters
    const counters = document.querySelectorAll('h3'); // Targeting the stats
    const speed = 200; 

    const animateCounters = (counter) => {
        const target = +counter.innerText.replace('+', '').replace('k', '000');
        const count = +counter.getAttribute('data-count') || 0;
        const increment = target / speed;

        if (count < target) {
            const newCount = Math.ceil(count + increment);
            counter.setAttribute('data-count', newCount);
            // Re-formatting back to original style (adding + or k)
            if (target >= 1000) {
                counter.innerText = (newCount / 1000).toFixed(0) + 'k+';
            } else {
                counter.innerText = newCount + '+';
            }
            setTimeout(() => animateCounters(counter), 1);
        } else {
            counter.innerText = target >= 1000 ? (target/1000) + 'k+' : target + '+';
        }
    };

    // 3. Intersection Observer for Scroll Animations
    const observerOptions = {
        threshold: 0.2
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // If it's the impact section, start the counters
                if (entry.target.classList.contains('stats-grid')) {
                    const statNumbers = entry.target.querySelectorAll('h3');
                    statNumbers.forEach(num => animateCounters(num));
                }
                // Fade in effect
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Apply reveal styles and observe sections
    document.querySelectorAll('section').forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(30px)';
        section.style.transition = 'all 0.8s ease-out';
        observer.observe(section);
    });
    
    // Specifically observe stats grid for animation
    const statsGrid = document.querySelector('.stats-grid');
    if(statsGrid) observer.observe(statsGrid);

    // 4. Simple Mobile Menu Toggle (Optional logic)
    // This allows the "Donate" button or a burger menu to respond on touch
    document.querySelector('.btn-primary').addEventListener('mousedown', function() {
        this.style.transform = 'scale(0.95)';
    });
    document.querySelector('.btn-primary').addEventListener('mouseup', function() {
        this.style.transform = 'scale(1)';
    });
</script>