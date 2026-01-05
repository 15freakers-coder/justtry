document.addEventListener('DOMContentLoaded', () => {
    const buttons = document.querySelectorAll('.big-btn');

    buttons.forEach((btn, index) => {
        btn.addEventListener('click', function(e) {
            // Ripple effect logic could go here, or just a console log
            console.log(`Button ${index + 1} clicked`);

            // Example interaction: subtle shake or temporary active state class
            this.classList.add('clicked');
            
            // Random color change for fun on click
            const hue = Math.floor(Math.random() * 360);
            this.style.borderColor = `hsl(${hue}, 70%, 50%)`;
            const glow = this.querySelector('.btn-glow');
            glow.style.background = `radial-gradient(circle, hsl(${hue}, 70%, 50%) 0%, transparent 70%)`;

            setTimeout(() => {
                this.classList.remove('clicked');
            }, 200);
        });
    });

    // Horizontal scroll with mouse wheel
    const scrollContainer = document.querySelector('.button-wrapper');
    
    scrollContainer.addEventListener('wheel', (evt) => {
        evt.preventDefault();
        scrollContainer.scrollLeft += evt.deltaY;
    });
});
