// Wraps everything in a self-contained block so variables here don't affect other scripts
(function () {

    // Gets all the stat number elements on the page (the ones that count up)
    const counters = document.querySelectorAll('.stat-number');

    // If there are no counters on the page, stop here — nothing to animate
    if (!counters.length) return;

    // animateCounter() — makes a single number count up from 0 to its target value
    const animateCounter = (el) => {
        // Reads the target number from the element's data-target attribute (e.g. 75, 9000)
        const target = parseInt(el.dataset.target, 10);

        // Total time the counting animation takes (1800 milliseconds = 1.8 seconds)
        const duration = 1800;

        // Calculates how much to add each frame (runs at ~60 frames per second, so every 16ms)
        const step = target / (duration / 16);

        // Starts counting from 0
        let current = 0;

        // update() — runs repeatedly, increasing the number each frame until it hits the target
        const update = () => {
            current += step;

            if (current < target) {
                // Updates the displayed number and formats it with commas (e.g. 9,000)
                el.textContent = Math.floor(current).toLocaleString();
                // Calls itself again on the next animation frame to keep counting
                requestAnimationFrame(update);
            } else {
                // Once the count reaches the target, snap it to the exact final number
                el.textContent = target.toLocaleString();
            }
        };

        // Starts the animation
        requestAnimationFrame(update);
    };

    // Sets up an observer that watches when each counter becomes visible on screen
    // threshold: 0.4 means the counter needs to be 40% visible before it starts counting
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Starts the count-up animation for this specific counter
                animateCounter(entry.target);
                // Stops watching this counter once it has already animated — no need to repeat
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.4 });

    // Attaches the observer to every counter on the page so each one animates on scroll
    counters.forEach(counter => observer.observe(counter));

})();