// Wraps everything in a self-contained block so variables here don't affect other scripts
(function () {

    // Gets all the accordion header buttons on the Emergency page
    const headers = document.querySelectorAll('.accordion-header');

    // Loops through each header button and adds a click listener to it
    headers.forEach(function (header) {
        header.addEventListener('click', function () {

            // Checks if this accordion item is currently open
            const isOpen = this.getAttribute('aria-expanded') === 'true';

            // Closes ALL accordion items first so only one can be open at a time
            headers.forEach(function (h) {
                h.setAttribute('aria-expanded', 'false');
                const body = h.nextElementSibling;
                // Removes the 'open' class from every accordion body to hide them
                if (body) body.classList.remove('open');
            });

            // If the clicked item was NOT already open, open it now
            if (!isOpen) {
                this.setAttribute('aria-expanded', 'true');
                const body = this.nextElementSibling;
                // Adds the 'open' class to show this item's answer
                if (body) body.classList.add('open');
            }
            // If it was already open, it stays closed (toggled off by the reset above)
        });
    });

})();

// accordionObserver — fades each accordion item in as the user scrolls down to it
const accordionObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
        if (entry.isIntersecting) {
            // Adds 'visible' to trigger the CSS fade-in animation
            entry.target.classList.add('visible');
        }
    });
}, { threshold: 0.2 }); // Starts animating when 20% of the item is visible on screen

// Attaches the scroll observer to every accordion item on the Emergency page
document.querySelectorAll('.accordion-item').forEach(function (item) {
    accordionObserver.observe(item);
});