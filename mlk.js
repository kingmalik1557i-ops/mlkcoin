// Points setup
let points = 0;
let mining = false;
let miningRate = 0.001; // points per second

// Update points display
function updateDisplay() {
    document.getElementById('total-points').innerText = points.toFixed(3);
}

// Start mining
function startMining() {
    if (!mining) {
        mining = true;
        setInterval(() => {
            points += miningRate;
            updateDisplay();
        }, 1000); // every second
    }
}

// Initialize counter on page load
window.onload = function() {
    updateDisplay();
};