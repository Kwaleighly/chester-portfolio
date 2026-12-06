// Imports the drawer open/close functions and the common listener setup from drawer-core.js
import { openDrawer, closeDrawer, initCommonListeners } from './drawer-core.js';

// Runs everything inside once the full page has loaded
document.addEventListener('DOMContentLoaded', () => {

    // Sets up the X button, Go Back button, and overlay to close the drawer
    initCommonListeners();

    // Gets all the buttons and elements we need to control on this page
    const appointmentBtn = document.getElementById('appointmentBtn');
    const clinicForm = document.getElementById('clinicForm');
    const emailUsBtn = document.getElementById('emailUsBtn');
    const emailDrawer = document.getElementById('emailDrawer');
    const closeEmailDrawer = document.getElementById('closeEmailDrawer');
    const emailForm = document.getElementById('emailForm');
    const overlay = document.getElementById('drawerOverlay');
    
    const profileTrigger = document.getElementById('profileTrigger');
    const profileDropdown = document.getElementById('profileDropdown');
    const logoutBtn = document.getElementById('logoutBtn');
    const initialsElement = document.getElementById('userInitials');
    const emailDisplay = document.getElementById('displayEmail');

    // Gets the logged-in user's email from localStorage, or uses a guest email as fallback
    const userEmailAddr = localStorage.getItem('userEmail') || "guest.user@hcdc.edu.ph"; 
    
    // Shows the user's initials inside the profile icon on the navbar
    if (initialsElement) {
        // Takes only the part before "@" in the email (e.g. "juan.dela")
        const namePart = userEmailAddr.split('@')[0]; 
        // Splits by "." to separate first and last name
        const nameArray = namePart.split('.'); 

        if (nameArray.length >= 2) {
            // Uses the first letter of both the first and last name as initials
            const firstInitial = nameArray[0].charAt(0).toUpperCase();
            const lastInitial = nameArray[1].charAt(0).toUpperCase();
            initialsElement.textContent = firstInitial + lastInitial;
        } else {
            // If there's only one name, just use its first letter
            initialsElement.textContent = namePart.charAt(0).toUpperCase();
        }
        
        // Also shows the full email address in the profile display area if it exists
        if (emailDisplay) emailDisplay.textContent = userEmailAddr;
    }

    // Toggles the profile dropdown when the profile icon is clicked
    if (profileTrigger && profileDropdown) {
        profileTrigger.addEventListener('click', (e) => {
            // Stops the click from bubbling up and immediately closing the dropdown
            e.stopPropagation();
            profileDropdown.classList.toggle('active');
        });

        // Closes the profile dropdown if the user clicks anywhere else on the page
        document.addEventListener('click', () => {
            profileDropdown.classList.remove('active');
        });
    }

    // Opens the email side drawer when the "Email Us" button is clicked
    if (emailUsBtn) {
        emailUsBtn.addEventListener('click', () => {
            emailDrawer.classList.add('open');
            overlay.classList.add('active');
        });
    }

    // closeEmail() — hides the email drawer and removes the dark overlay
    const closeEmail = () => {
        emailDrawer.classList.remove('open');
        overlay.classList.remove('active');
    };

    // Closes the email drawer when its X button is clicked
    if (closeEmailDrawer) closeEmailDrawer.addEventListener('click', closeEmail);
    
    // Clicking the overlay closes whichever drawer is currently open
    if (overlay) {
        overlay.addEventListener('click', () => {
            closeEmail();
            closeDrawer();
        });
    }

    // Handles the email form submission
    if (emailForm) {
        emailForm.addEventListener('submit', function(e) {
            e.preventDefault();

            // Gets the user's email, subject, and message from the form fields
            const senderEmail = document.getElementById('userEmail').value;
            const subject = encodeURIComponent(document.getElementById('emailSubject').value);
            const rawMessage = document.getElementById('emailMessage').value;

            // Formats the message body to include who sent it
            const body = encodeURIComponent(`Sender: ${senderEmail}\n\nMessage:\n${rawMessage}`);
            
            // Opens the user's default email app (like Outlook or Gmail) pre-filled with the details
            window.location.href = `mailto:clinic@hcdc.edu.ph?subject=${subject}&body=${body}`;

            // Closes the drawer and clears the form after submitting
            closeEmail();
            emailForm.reset();
        });
    }

    // Opens the appointment side drawer when "Schedule Appointment" is clicked
    if (appointmentBtn) appointmentBtn.addEventListener('click', openDrawer);

    // Handles the appointment form submission
    if (clinicForm) {
        clinicForm.addEventListener('submit', function(e) {
            const emailInput = document.getElementById('hcdcEmail');

            // Checks if the student used an HCDC email — if not, block submission and show an error
            if (!emailInput.value.toLowerCase().endsWith('@hcdc.edu.ph')) {
                e.preventDefault(); 
                emailInput.setCustomValidity("Please use your HCDC email.");
                emailInput.reportValidity();
            } else {
                // If everything is valid, confirm the booking and close the drawer
                emailInput.setCustomValidity("");
                alert('Success! Your appointment is scheduled.');
                closeDrawer();
            }
        });
    }

    // updateClinicStatus() — checks the current time and day to show if the clinic is open or closed
    function updateClinicStatus() {
        const statusDot = document.getElementById('statusDot');
        const statusText = document.getElementById('statusText');
        if (!statusDot || !statusText) return;

        const now = new Date();
        const hour = now.getHours();
        const day = now.getDay(); // 0 = Sunday, 1 = Monday, ..., 6 = Saturday

        // Clinic is open Tuesday to Saturday (days 2–6), from 8 AM to 5 PM
        const isOpen = (day >= 2 && day <= 6 && hour >= 8 && hour < 17);

        if (isOpen) {
            // Shows a green dot and "Open" message
            statusDot.className = 'dot open';
            statusText.innerHTML = `<strong>Current Status:</strong> Open until 5:00 PM`;
        } else {
            // Shows a red dot and "Closed" message with when it reopens next
            statusDot.className = 'dot closed';
            
            let reopenMessage = "Opens 8:00 AM";

            // If it's Sunday, Monday, or past Saturday 5 PM — the next opening is Tuesday
            if (day === 0 || day === 1 || (day === 6 && hour >= 17)) {
                reopenMessage = "Opens Tuesday 8:00 AM";
            }

            statusText.innerHTML = `<strong>Current Status:</strong> Closed (${reopenMessage})`;
        }
    }

    // Runs the status check immediately when the page loads
    updateClinicStatus();
    // Then checks again every 60 seconds so the status stays accurate
    setInterval(updateClinicStatus, 60000);

    // If the URL has "#book" in it (coming from Services page), open the appointment drawer right away
    if (window.location.hash === '#book') {
        setTimeout(() => {
            openDrawer();
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }, 300); 
    }
});

// Sets up a scroll observer for fade-in animations
const observerOptions = { threshold: 0.1 };

// scrollObserver — watches cards and adds a 'visible' class when they enter the screen
const scrollObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

// Applies the fade-in scroll effect to wellness tip cards, status cards, and event cards
const cardsToAnimate = document.querySelectorAll('.tip-card, .status-card, .event-card');
cardsToAnimate.forEach(card => {
    card.classList.add('fade-in-scroll');
    scrollObserver.observe(card);
});

// Groups all the scroll animation and hover effect logic in one self-contained block
(function () {

    // revealObserver — adds 'visible' to any element with the class 'reveal' when scrolled into view
    const revealObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                if (entry.target.classList.contains('section-title')) {
                    entry.target.classList.add('visible');
                }
                // Stops watching once the element has already appeared
                revealObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.15 });

    // Attaches the reveal observer to every element that has the 'reveal' class
    document.querySelectorAll('.reveal').forEach(function (el) {
        revealObserver.observe(el);
    });

    // staggerObserver — animates child elements one by one with a slight delay between each
    // Used for grids like the wellness tips so cards pop in one after another
    const staggerObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                Array.from(entry.target.children).forEach(function (child, i) {
                    // Starts each child hidden and shifted down
                    child.style.opacity = '0';
                    child.style.transform = 'translateY(28px)';
                    // Each child waits a little longer than the previous one before appearing
                    child.style.transition = 'opacity 0.6s ease ' + (i * 0.15) + 's, transform 0.6s ease ' + (i * 0.15) + 's';
                    requestAnimationFrame(function () {
                        requestAnimationFrame(function () {
                            // Fades in and slides up to its normal position
                            child.style.opacity = '1';
                            child.style.transform = 'translateY(0)';
                        });
                    });
                });
                staggerObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    // Applies the stagger animation to any container with the 'reveal-stagger' class
    document.querySelectorAll('.reveal-stagger').forEach(function (el) {
        // Hides all children first so they can animate in later
        Array.from(el.children).forEach(function (child) {
            child.style.opacity = '0';
        });
        staggerObserver.observe(el);
    });

    // titleObserver — adds 'visible' to section titles when they scroll into view
    const titleObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                titleObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    // Watches all section title elements for the scroll trigger
    document.querySelectorAll('.section-title').forEach(function (el) {
        titleObserver.observe(el);
    });

    // Adds a bounce + rotate effect to the icon image inside each tip card on hover
    document.querySelectorAll('.tip-card').forEach(function (card) {
        var img = card.querySelector('.tip-icon img');
        if (!img) return;
        card.addEventListener('mouseenter', function () {
            img.style.transition = 'transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)';
            // Scales the icon up and tilts it when the user hovers
            img.style.transform = 'scale(1.25) rotate(-8deg)';
        });
        card.addEventListener('mouseleave', function () {
            // Returns the icon back to normal when the user stops hovering
            img.style.transform = 'scale(1) rotate(0deg)';
        });
    });

    // Adds a slight scale-up effect to the date badge on each event card on hover
    document.querySelectorAll('.event-card').forEach(function (card) {
        var badge = card.querySelector('.event-date');
        if (!badge) return;
        card.addEventListener('mouseenter', function () {
            badge.style.transition = 'transform 0.35s cubic-bezier(0.34, 1.56, 0.64, 1)';
            // Makes the date badge slightly bigger when hovered
            badge.style.transform = 'scale(1.08)';
        });
        card.addEventListener('mouseleave', function () {
            // Returns the date badge to normal size
            badge.style.transform = 'scale(1)';
        });
    });

    // Adds a stronger shadow to the navbar when the user scrolls down the page
    var navbar = document.querySelector('.navbar');
    if (navbar) {
        window.addEventListener('scroll', function () {
            if (window.scrollY > 10) {
                // Deeper shadow when scrolled down
                navbar.style.boxShadow = '0 4px 20px rgba(0,0,0,0.12)';
            } else {
                // Lighter shadow when at the top
                navbar.style.boxShadow = '0 2px 15px rgba(0,0,0,0.05)';
            }
        }, { passive: true });
    }

})();