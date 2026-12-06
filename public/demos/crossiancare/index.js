// Listens for when the login form is submitted
document.getElementById('loginForm').addEventListener('submit', function(e) {
    // Stops the page from refreshing when the form is submitted
    e.preventDefault();

    // Gets the email input field, its value, the error message, and the submit button
    const emailField = document.getElementById('emailInput');
    const emailValue = emailField.value.trim().toLowerCase();
    const errorMsg = document.getElementById('error-msg');
    const submitBtn = document.querySelector('.btn-primary-login');

    // Checks if the entered email ends with the school's domain
    if (emailValue.endsWith('@hcdc.edu.ph')) {
        // Hides the error message and resets the border color if the email is valid
        errorMsg.style.display = 'none';
        emailField.style.borderColor = '#d1d5db';
        
        // Changes the button text and color to show the login is being processed
        submitBtn.innerText = 'Verifying...';
        submitBtn.style.background = '#1e90ff';
        // Disables the button so the user can't click it again while it's loading
        submitBtn.disabled = true;

        // Saves the email in localStorage so other pages know who is logged in
        localStorage.setItem('userEmail', emailValue);

        // Waits 1.2 seconds then sends the user to the main dashboard
        setTimeout(() => {
            window.location.href = 'MainDashboard.html';
        }, 1200);

    } else {
        // If the email is NOT an HCDC email, show the error message
        errorMsg.style.display = 'block';
        // Turns the input border red to highlight the problem
        emailField.style.borderColor = '#e53e3e';
        // Moves the cursor back to the email field
        emailField.focus();
        
        // Plays a small shake animation on the input to signal the error
        emailField.animate([
            { transform: 'translateX(0px)' },
            { transform: 'translateX(-5px)' },
            { transform: 'translateX(5px)' },
            { transform: 'translateX(0px)' }
        ], { duration: 200 });
    }
});