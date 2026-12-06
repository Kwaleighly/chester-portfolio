// Imports the openDrawer function and common listener setup from drawer-core.js
import { openDrawer, initCommonListeners } from './drawer-core.js';

// Runs everything inside once the full page has loaded
document.addEventListener('DOMContentLoaded', () => {

    // Sets up the X button, Go Back button, and overlay to close the schedule drawer
    initCommonListeners();

    // Gets the "View Schedule" button and other profile-related elements
    const viewScheduleBtn = document.getElementById('viewScheduleBtn');
    const profileTrigger = document.getElementById('profileTrigger');
    const profileDropdown = document.getElementById('profileDropdown');
    const logoutBtn = document.getElementById('logoutBtn');
    const initialsElement = document.getElementById('userInitials');
    const emailDisplay = document.getElementById('displayEmail');

    // Gets the logged-in user's email from localStorage, or falls back to a guest email
    const userEmailAddr = localStorage.getItem('userEmail') || "guest.user@hcdc.edu.ph"; 
    
    // Shows the user's initials in the profile icon on the navbar
    if (initialsElement) {
        // Takes the part before "@" in the email (e.g. "juan.dela")
        const namePart = userEmailAddr.split('@')[0]; 
        // Splits by "." to get first and last name parts
        const nameArray = namePart.split('.'); 

        if (nameArray.length >= 2) {
            // Uses the first letter of both the first and last name
            const firstInitial = nameArray[0].charAt(0).toUpperCase();
            const lastInitial = nameArray[1].charAt(0).toUpperCase();
            initialsElement.textContent = firstInitial + lastInitial;
        } else {
            // If there's only one name part, just use its first letter
            initialsElement.textContent = namePart.charAt(0).toUpperCase();
        }

        // Also shows the full email in the profile display area if it exists
        if (emailDisplay) emailDisplay.textContent = userEmailAddr;
    }

    // Toggles the profile dropdown open or closed when the profile icon is clicked
    if (profileTrigger && profileDropdown) {
        profileTrigger.addEventListener('click', (e) => {
            // Stops the click from bubbling up and immediately closing the dropdown
            e.stopPropagation();
            profileDropdown.classList.toggle('active');
        });

        // Closes the dropdown if the user clicks anywhere else on the page
        document.addEventListener('click', () => {
            profileDropdown.classList.remove('active');
        });
    }

    // Opens the clinic schedule side drawer when "View Schedule" is clicked
    if (viewScheduleBtn) {
        viewScheduleBtn.addEventListener('click', openDrawer);
    }
});

// Gets the FAQ accordion container
const faqAccordion = document.getElementById('serviceFaqAccordion');

if (faqAccordion) {

    // Loops through every FAQ question button and adds a click listener to each
    faqAccordion.querySelectorAll('.accordion-header').forEach(btn => {
        btn.addEventListener('click', () => {
            const item   = btn.closest('.accordion-item');
            const body   = item.querySelector('.accordion-body');
            // Checks if this FAQ item is already open
            const isOpen = btn.getAttribute('aria-expanded') === 'true';

            // Closes ALL accordion items first before opening a new one
            // This makes sure only one question is open at a time
            faqAccordion.querySelectorAll('.accordion-item').forEach(el => {
                el.querySelector('.accordion-header').setAttribute('aria-expanded', 'false');
                el.querySelector('.accordion-body').classList.remove('open');
            });

            // If the clicked item was NOT already open, open it now
            if (!isOpen) {
                btn.setAttribute('aria-expanded', 'true');
                body.classList.add('open');
            }
            // If it was already open, it stays closed (toggled off by the reset above)
        });
    });

    // accordionObserver — fades in each FAQ item as the user scrolls down to it
    const accordionObserver = new IntersectionObserver(entries => {
        entries.forEach((entry, i) => {
            if (entry.isIntersecting) {
                // Each item waits a little longer than the one before it to create a stagger effect
                setTimeout(() => entry.target.classList.add('visible'), i * 80);
                // Stops watching once the item has appeared
                accordionObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.2 });

    // Attaches the observer to every FAQ accordion item
    faqAccordion.querySelectorAll('.accordion-item').forEach(item => accordionObserver.observe(item));
}