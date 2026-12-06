// Runs everything inside once the page has fully loaded
document.addEventListener('DOMContentLoaded', function () {

    // Gets the logged-in user's email from localStorage (saved during login)
    const userEmail = localStorage.getItem('userEmail');
    const profileIcon = document.getElementById('profileIcon');
    const profileDropdown = document.getElementById('profileDropdown');
    const logoutBtn = document.getElementById('logoutBtn');

    // If there's no saved email, the user is not logged in — send them back to the login page
    if (!userEmail) {
        window.location.href = 'index.html';
        return;
    }

    // Takes the part of the email before "@" (e.g. "juan.dela" from "juan.dela@hcdc.edu.ph")
    const namePart = userEmail.split('@')[0];
    // Splits the name by "." to get first name and last name separately
    const names = namePart.split('.');

    // If the name has two parts (first + last), use both initials; otherwise just use one
    let initials = names.length >= 2
        ? (names[0][0] + names[1][0]).toUpperCase()
        : names[0][0].toUpperCase();

    // Shows the initials inside the profile icon circle on the navbar
    profileIcon.innerText = initials;

    // Creates the logout confirmation modal (pop-up box) and adds it to the page
    const modal = document.createElement('div');
    modal.id = 'logoutModal';
    modal.innerHTML = `
        <div id="logoutModalBox">
            <p>Are you sure you want to log out?</p>
            <div id="logoutModalBtns">
                <button id="logoutYes">Yes</button>
                <button id="logoutCancel">Cancel</button>
            </div>
        </div>
    `;
    document.body.appendChild(modal);

    // Creates and injects the CSS styles for the logout modal directly into the page
    const style = document.createElement('style');
    style.textContent = `
        #logoutModal {
            display: none;
            position: fixed;
            inset: 0;
            background: rgba(0,0,0,0.5);
            z-index: 9999;
            align-items: center;
            justify-content: center;
        }
        #logoutModal.active { display: flex; }
        #logoutModalBox {
            background: #1e2330;
            border-radius: 14px;
            padding: 2rem 2.5rem;
            min-width: 300px;
            text-align: center;
            box-shadow: 0 20px 60px rgba(0,0,0,0.4);
        }
        #logoutModalBox p {
            color: #fff;
            font-size: 1rem;
            font-weight: 600;
            margin-bottom: 1.5rem;
            font-family: 'Montserrat', sans-serif;
        }
        #logoutModalBtns {
            display: flex;
            gap: 1rem;
            justify-content: center;
        }
        #logoutYes {
            background: #c8e6a0;
            color: #2d3a1e;
            border: none;
            padding: 10px 32px;
            border-radius: 50px;
            font-weight: 700;
            cursor: pointer;
            font-size: 0.95rem;
            transition: background 0.2s;
        }
        #logoutYes:hover { background: #b5d97f; }
        #logoutCancel {
            background: #3a4155;
            color: #fff;
            border: none;
            padding: 10px 24px;
            border-radius: 50px;
            font-weight: 700;
            cursor: pointer;
            font-size: 0.95rem;
            transition: background 0.2s;
        }
        #logoutCancel:hover { background: #4a5270; }
    `;
    document.head.appendChild(style);

    // Toggles the profile dropdown open or closed when the profile icon is clicked
    profileIcon.addEventListener('click', (e) => {
        // Stops the click from also triggering the window click listener below
        e.stopPropagation();
        profileDropdown.classList.toggle('show');
    });

    // Closes the profile dropdown if the user clicks anywhere else on the page
    window.addEventListener('click', () => {
        profileDropdown.classList.remove('show');
    });

    // When the logout button is clicked, close the dropdown and show the confirmation modal
    logoutBtn.addEventListener('click', () => {
        profileDropdown.classList.remove('show');
        modal.classList.add('active');
    });

    // If the user confirms logout — remove their saved email and redirect to the login page
    document.getElementById('logoutYes').addEventListener('click', () => {
        localStorage.removeItem('userEmail');
        window.location.href = 'index.html';
    });

    // If the user cancels — just close the modal without logging out
    document.getElementById('logoutCancel').addEventListener('click', () => {
        modal.classList.remove('active');
    });

    // Also closes the modal if the user clicks on the dark background area outside the box
    modal.addEventListener('click', (e) => {
        if (e.target === modal) modal.classList.remove('active');
    });
});