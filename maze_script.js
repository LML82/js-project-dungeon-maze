// Current state
let currentIndex = 0;
let currentOrientation = 0; // 0=North, 1=East, 2=South, 3=West
let leverActivated = false;

// Orientation names
const orientationNames = ["N", "E", "S", "W"];

// DOM Elements
const mapImage = document.getElementById('mapImage');
const locationName = document.getElementById('locationName');
const orientationIndicator = document.getElementById('orientationIndicator');
const turnLeftBtn = document.getElementById('turnLeftBtn');
const turnRightBtn = document.getElementById('turnRightBtn');
const leftBtn = document.getElementById('leftBtn');
const rightBtn = document.getElementById('rightBtn');
const frontBtn = document.getElementById('frontBtn');
const backBtn = document.getElementById('backBtn');
const interactionBtn = document.getElementById('interactionBtn');
const soundLever = document.getElementById('soundLever');
const soundPortcullis = document.getElementById('soundPortcullis');
const soundSteps = document.getElementById('soundSteps');

// Function to get the current view
// Structure: [0: img, 1: left, 2: right, 3: front, 4: back, 5: name]
function getCurrentView() {
    return mapPoints[currentIndex][currentOrientation];
}

// Function to interact with the lever
function interact() {
    // Only on Index 2, orientation South (2)
    if (currentIndex === 2 && currentOrientation === 2 && !leverActivated) {
        leverActivated = true;
        playSound(soundLever);

        // Change current image
        const currentView = getCurrentView();
        mapImage.src = currentView[0].replace('.png', '_puerta.png');

        // Direct modifications to the multidimensional array:

        // Index 0
        mapPoints[0][1][0] = "media/00E_puerta.png"; // [0][1] is the East view

        // Index 1
        mapPoints[1][1][0] = "media/01E_puerta.png";

        // Index 2
        mapPoints[2][1][0] = "media/02E_puerta.png";
        mapPoints[2][2][0] = "media/02S_puerta.png";
        
        // Unlock routes towards index 8:
        mapPoints[2][0][2] = 8; // North: change right (index 2) to 8
        mapPoints[2][1][3] = 8; // East: change front (index 3) to 8
        mapPoints[2][2][1] = 8; // South: change left (index 1) to 8
        mapPoints[2][3][4] = 8; // West: change back (index 4) to 8

        // Index 3
        mapPoints[3][2][0] = "media/03S_puerta.png";

        // Index 4
        mapPoints[4][2][0] = "media/04S_puerta.png";

        setTimeout(() => {
            playSound(soundPortcullis);
        }, 1000);
    }
}

// Function to show victory message (Index 65)
function showVictory() {
    const overlay = document.createElement('div');
    overlay.id = 'victoryOverlay';
 
    const modal = document.createElement('div');
    modal.id = 'victoryModal';
 
    modal.innerHTML = `
        <h2 class="victory-title">You escaped!</h2>
        <p class="victory-message">
            You found the exit and made it out of the dungeon alive.<br>Well done, adventurer.
        </p>
        <button id="restartBtn">↺ Restart</button>
    `;
 
    overlay.appendChild(modal);
    document.body.appendChild(overlay);
 
    document.getElementById('restartBtn').addEventListener('click', () => {
        overlay.remove();
        currentIndex = 0;
        currentOrientation = 0;
        leverActivated = false;
        location.reload();
    });
}

// Function to update the view
function updateView() {
    const currentView = getCurrentView();

    // Update location name (index 5)
    locationName.textContent = currentView[5];

    // Update image (index 0)
    mapImage.src = currentView[0];

    // Update orientation indicator
    orientationIndicator.textContent = orientationNames[currentOrientation];

    if (currentIndex === 65) { showVictory(); }
}

// Function to turn
function turn(direction) {
    if (direction === 'left') {
        currentOrientation = (currentOrientation + 3) % 4;
    } else if (direction === 'right') {
        currentOrientation = (currentOrientation + 1) % 4;
    }
    updateView();
}

// Function to move
function move(direction) {
    const currentView = getCurrentView();
    let newIndex = -1;

    // Get the new index based on the direction (1=left, 2=right, 3=front, 4=back)
    switch (direction) {
        case 'left':
            newIndex = currentView[1];
            break;
        case 'right':
            newIndex = currentView[2];
            break;
        case 'front':
            newIndex = currentView[3];
            break;
        case 'back':
            newIndex = currentView[4];
            break;
    }

    // Validate the new index
    if (newIndex >= 0 && newIndex < mapPoints.length) {
        playSound(soundSteps);
        currentIndex = newIndex;
        updateView();
    } else {
        // Shake effect for an invalid direction
        mapImage.style.animation = 'none';
        setTimeout(() => {
            mapImage.style.animation = 'shake 0.5s';
        }, 10);
    }
}

// Function to play sounds
function playSound(audio) {
    if (audio) {
        audio.currentTime = 0; // Restart
        audio.play();
    }
}

// Add events to buttons
turnLeftBtn.addEventListener('click', () => turn('left'));
turnRightBtn.addEventListener('click', () => turn('right'));
leftBtn.addEventListener('click', () => move('left'));
rightBtn.addEventListener('click', () => move('right'));
frontBtn.addEventListener('click', () => move('front'));
backBtn.addEventListener('click', () => move('back'));
interactionBtn.addEventListener('click', interact);

// Initialize view
updateView();