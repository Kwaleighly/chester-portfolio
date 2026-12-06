// openDrawer() — slides the side drawer into view and shows the dark background overlay
// This is exported so other JS files (like MainDashboard.js and Services.js) can use it
export const openDrawer = (e) => {
    const sideDrawer = document.getElementById('sideDrawer');
    const overlay = document.getElementById('drawerOverlay');
    
    // Prevents the default action if this was triggered by a link click
    if(e) e.preventDefault();

    // Adds the 'open' class to slide the drawer in, and 'active' to show the overlay
    if(sideDrawer && overlay) {
        sideDrawer.classList.add('open');
        overlay.classList.add('active');
    }
};

// closeDrawer() — hides the side drawer and removes the dark background overlay
// Also exported so other files can close the drawer from their own logic
export const closeDrawer = () => {
    const sideDrawer = document.getElementById('sideDrawer');
    const overlay = document.getElementById('drawerOverlay');
    
    // Removes the 'open' and 'active' classes to slide the drawer back out
    if(sideDrawer && overlay) {
        sideDrawer.classList.remove('open');
        overlay.classList.remove('active');
    }
};

// initCommonListeners() — sets up the close buttons that every page with a drawer needs
// Called once when the page loads so the X button, Go Back button, and overlay all close the drawer
export function initCommonListeners() {
    const closeBtn = document.getElementById('closeDrawer');
    const goBackBtn = document.getElementById('goBackBtn');
    const overlay = document.getElementById('drawerOverlay');

    // If an X close button exists on this page, clicking it closes the drawer
    if (closeBtn) closeBtn.addEventListener('click', closeDrawer);

    // If a Go Back button exists (like on the Schedule drawer in Services), clicking it also closes
    if (goBackBtn) goBackBtn.addEventListener('click', closeDrawer);

    // Clicking the dark overlay background also closes the drawer
    if (overlay) overlay.addEventListener('click', closeDrawer);
}