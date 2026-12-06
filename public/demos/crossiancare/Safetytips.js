// Gets all the stat pill elements and the stats bar container
const statPills = document.querySelectorAll('.stat-pill');
const statsBar  = document.querySelector('.stats-bar');

// countUp() — makes a single stat number count up from 0 to its target value
// It also adds the right suffix depending on the number (e.g. "+" or "/7")
const countUp = (el, target) => {
    let count = 0;
    // Calculates how much to add per tick so it finishes in about 40 steps
    const step = Math.ceil(target / 40);

    // Runs every 35 milliseconds, increasing the count each time
    const tick = setInterval(() => {
        // Adds the step but never goes past the target number
        count = Math.min(count + step, target);

        // Shows the number with a special suffix based on what the stat represents
        // 100 gets a "+" (e.g. "100+"), 24 gets "/7" (e.g. "24/7"), others show plain numbers
        el.textContent = count + (target === 100 ? '+' : target === 24 ? '/7' : '');

        // Stops the interval once the count has reached the target
        if (count >= target) clearInterval(tick);
    }, 35);
};

// statsObserver — watches the stats bar and starts the count-up when it becomes visible
const statsObserver = new IntersectionObserver(entries => {
    if (entries[0].isIntersecting) {
        // Starts the count-up animation for each stat pill
        statPills.forEach(pill => {
            const target = parseInt(pill.dataset.target);
            countUp(pill.querySelector('.stat-num'), target);
        });
        // Stops watching after the animation runs — no need to repeat it
        statsObserver.disconnect();
    }
}, { threshold: 0.5 }); // Waits until 50% of the stats bar is on screen before starting

// Attaches the observer to the stats bar if it exists on the page
if (statsBar) statsObserver.observe(statsBar);

// revealObserver — fades in each safety tip image card as the user scrolls down
const revealObserver = new IntersectionObserver(entries => {
    entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
            // Each card waits a little longer than the one before it (stagger effect)
            setTimeout(() => entry.target.classList.add('revealed'), i * 80);
            // Stops watching once the card has already appeared
            revealObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.1 });

// Attaches the reveal observer to every safety tip image wrapper
document.querySelectorAll('.image-wrapper').forEach(el => revealObserver.observe(el));

// reminderObserver — fades in reminder cards with a stagger effect on scroll
const reminderObserver = new IntersectionObserver(entries => {
    entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
            setTimeout(() => entry.target.classList.add('visible'), i * 100);
            reminderObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.1 });

// Attaches the observer to every reminder card on the page
document.querySelectorAll('.reminder-card').forEach(el => reminderObserver.observe(el));

// Reads all the hidden data items in the HTML and converts them into a JavaScript array of objects
// Each object holds the info for one "Did You Know" health fact card
const dataItems = document.querySelectorAll('.dyk-data-item');
const facts = Array.from(dataItems).map(item => ({
    category: item.dataset.category,
    img: item.dataset.img,
    alt: item.dataset.alt,
    stat: item.dataset.stat,
    title: item.dataset.title,
    text: item.dataset.text
}));

// Tracks which fact is currently showing (starts at the first one)
let current = 0;

// Gets all the visible elements of the Did You Know card that need to be updated
const cardEl   = document.getElementById('dykCard');
const imgEl    = document.getElementById('dykImg');
const catEl    = document.getElementById('dykCategory');
const statEl   = document.getElementById('dykStat');
const titleEl  = document.getElementById('dykTitle');
const textEl   = document.getElementById('dykText');
const currEl   = document.getElementById('dykCurrent');
const totalEl  = document.getElementById('dykTotal');
const dotsWrap = document.getElementById('dykDots');

// Shows the total number of facts in the counter (e.g. "1 / 6")
if (totalEl) totalEl.textContent = facts.length;

// updateContent() — fills the visible card with the data from a specific fact by index
const updateContent = (idx) => {
    const f = facts[idx];
    if(imgEl) { imgEl.src = f.img; imgEl.alt = f.alt; }   // Updates the image
    if(catEl) catEl.textContent = f.category;              // Updates the category label
    if(statEl) statEl.textContent = f.stat;                // Updates the big stat highlight
    if(titleEl) titleEl.textContent = f.title;             // Updates the fact title
    if(textEl) textEl.innerHTML = f.text;                  // Updates the description text
    if(currEl) currEl.textContent = idx + 1;               // Updates the "current" counter number
};

// Creates a clickable dot button for each fact and adds them to the dots row
if(dotsWrap) {
    facts.forEach((_, i) => {
        const dot = document.createElement('button');
        // The first dot starts as active (highlighted)
        dot.className = 'dyk-dot' + (i === 0 ? ' active' : '');

        // Clicking a dot jumps directly to that fact
        dot.addEventListener('click', () => {
            if(i === current) return; // Do nothing if the user clicks the dot that's already active
            const dir = i > current ? 1 : -1; // Decides the slide direction (left or right)
            current = i;
            showFact(current, dir);
            resetTimer(); // Resets the auto-play timer so it doesn't skip too quickly
        });
        dotsWrap.appendChild(dot);
    });
}

// updateDots() — highlights the dot that matches the currently visible fact
const updateDots = (idx) => {
    if(!dotsWrap) return;
    dotsWrap.querySelectorAll('.dyk-dot').forEach((d, i) => {
        // Adds 'active' to the matching dot, removes it from all others
        d.classList.toggle('active', i === idx);
    });
};

// showFact() — animates the card sliding out and the new fact sliding in
// dir: 1 means moving forward (slide left), -1 means going back (slide right)
const showFact = (idx, dir) => {
    if(!cardEl) return;

    // Slides the current card out in the correct direction
    cardEl.classList.add(dir === 1 ? 'slide-out-left' : 'slide-out-right');
    
    setTimeout(() => {
        // After 300ms, updates the content and slides the new card in from the opposite side
        updateContent(idx);
        updateDots(idx);
        cardEl.classList.remove('slide-out-left', 'slide-out-right');
        cardEl.classList.add(dir === 1 ? 'slide-in-right' : 'slide-in-left');
        
        setTimeout(() => {
            // Removes the slide-in class after the animation finishes so it's clean for next time
            cardEl.classList.remove('slide-in-right', 'slide-in-left');
        }, 350);
    }, 300);
};

// Shows the first fact right away when the page loads
if(facts.length > 0) updateContent(0);

// Auto-advances to the next fact every 6 seconds
let autoTimer = setInterval(() => {
    if(facts.length > 0) {
        // Loops back to the first fact after the last one
        current = (current + 1) % facts.length;
        showFact(current, 1);
    }
}, 6000);

// resetTimer() — restarts the 6-second auto-play timer
// Called whenever the user manually clicks a dot or arrow so it doesn't skip too soon
const resetTimer = () => {
    clearInterval(autoTimer);
    autoTimer = setInterval(() => {
        if(facts.length > 0) {
            current = (current + 1) % facts.length;
            showFact(current, 1);
        }
    }, 6000);
};

// Next arrow button — moves to the next fact and resets the timer
document.getElementById('dykNext')?.addEventListener('click', () => {
    if(facts.length > 0) {
        current = (current + 1) % facts.length; // Loops back to first after the last
        showFact(current, 1);
        resetTimer();
    }
});

// Previous arrow button — moves to the previous fact and resets the timer
document.getElementById('dykPrev')?.addEventListener('click', () => {
    if(facts.length > 0) {
        current = (current - 1 + facts.length) % facts.length; // Loops to last if going back from first
        showFact(current, -1);
        resetTimer();
    }
});