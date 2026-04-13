export const initScrollAnimations = () => {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                
                // Trigger Counter Animation if it's a stat item
                if(entry.target.classList.contains('stat-item')) {
                    const counter = entry.target.querySelector('.counter');
                    if(counter && !counter.classList.contains('counted')) {
                        animateCounter(counter);
                        counter.classList.add('counted');
                    }
                }
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.fade-in-up, .stat-item').forEach(el => {
        observer.observe(el);
    });
};

const animateCounter = (el) => {
    const target = +el.getAttribute('data-target');
    const duration = 2000; 
    const increment = target / (duration / 16); 
    
    let current = 0;
    const updateCount = () => {
        current += increment;
        if (current < target) {
            el.innerText = Math.ceil(current).toLocaleString();
            requestAnimationFrame(updateCount);
        } else {
            el.innerText = target.toLocaleString() + (target > 1000 ? '+' : '');
        }
    };
    updateCount();
};