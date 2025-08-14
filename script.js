// --- Disc Golf Tracker Config ---
// List of player names (customize as needed)
const playerNames = ["You", "Colleague 1", "Colleague 2", "Colleague 3"];
// Number of holes in the course
const numHoles = 18;

// Define the par values for each hole in ascending order
const parValues = [4, 3, 3, 3, 3, 4, 3, 4, 4, 3, 3, 3, 3, 4, 3, 4, 3, 3];

// --- Create Player Inputs for Each Hole ---
// This function creates input fields for each player and each hole
function createPlayerInputs() {
    const playersDiv = document.getElementById('players');
    playersDiv.innerHTML = '';
    playerNames.forEach((name, idx) => {
        // Create a section for each player
        const playerSection = document.createElement('div');
        playerSection.className = 'player-section';
        // Label for the player
        const label = document.createElement('label');
        label.textContent = `${name} (Hole Scores):`;
        label.className = 'player-label';
        label.style.color = idx === 0 ? '#43e97b' : '#5865f2';
        playerSection.appendChild(label);
        // Create a grid of inputs for each hole
        const holesDiv = document.createElement('div');
        holesDiv.className = 'holes-grid';
        for (let h = 1; h <= numHoles; h++) {
            const holeInput = document.createElement('input');
            holeInput.type = 'number';
            holeInput.name = `${name}-hole${h}`;
            holeInput.required = true;
            holeInput.min = 1;
            holeInput.max = 20;
            holeInput.placeholder = h; // Shows the hole number
            holeInput.className = 'hole-input';
            holesDiv.appendChild(holeInput);
        }
        playerSection.appendChild(holesDiv);
        playersDiv.appendChild(playerSection);
    });
}

// --- Add Round to Table ---
// This function adds a new row for each player in the rounds table
function addRoundToTable(date, scores) {
    const tbody = document.getElementById('rounds-table').querySelector('tbody');
    playerNames.forEach((name, idx) => {
        const tr = document.createElement('tr');
        // Calculate total score for the player
        const total = scores[name].reduce((a, b) => a + b, 0);
        // Create a string of all hole scores
        const holesStr = scores[name].join(' - ');
        // Add the row to the table
        tr.innerHTML = `<td>${date}</td><td>${name}</td><td>${total}</td><td>${holesStr}</td>`;
        tr.classList.add('fancy-new');
        tbody.appendChild(tr);
        // Animate the new row
        setTimeout(() => tr.classList.remove('fancy-new'), 900 + idx * 100);
    });
}

// --- Show Toast Notification ---
// This function shows a temporary notification at the bottom right
function showToast(message) {
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    document.body.appendChild(toast);
    setTimeout(() => {
        toast.remove();
    }, 3000);
}

// --- Calculate Total Score ---
// Function to calculate the total score based on disc golf rules
function calculateTotalScore(scores) {
    if (scores.length !== parValues.length) {
        console.error("The number of scores does not match the number of holes.");
        return null;
    }

    // Calculate the total score by comparing scores to par values
    let totalScore = 0;
    for (let i = 0; i < scores.length; i++) {
        totalScore += scores[i] - parValues[i];
    }

    return totalScore;
}

// --- Function to allow users to edit player names dynamically ---
function enableNameEditing() {
    const nameElements = document.querySelectorAll('.player-name'); // Assuming player names have a class 'player-name'

    nameElements.forEach(element => {
        element.addEventListener('click', () => {
            const currentName = element.textContent;
            const input = document.createElement('input');
            input.type = 'text';
            input.value = currentName;
            input.className = 'name-input';

            // Replace the name element with the input field
            element.replaceWith(input);
            input.focus();

            // Save the new name when the input loses focus or on Enter key
            const saveName = () => {
                const newName = input.value.trim() || currentName; // Fallback to the old name if input is empty
                const nameSpan = document.createElement('span');
                nameSpan.textContent = newName;
                nameSpan.className = 'player-name';

                input.replaceWith(nameSpan);
                enableNameEditing(); // Reattach the event listener
            };

            input.addEventListener('blur', saveName);
            input.addEventListener('keydown', (event) => {
                if (event.key === 'Enter') {
                    saveName();
                }
            });
        });
    });
}

// --- Main Event Listener ---
// This code runs when the page is loaded
document.addEventListener('DOMContentLoaded', () => {
    // Create the player input fields
    createPlayerInputs();
    const dateInput = document.getElementById('date');
    // Handle form submission
    document.getElementById('round-form').addEventListener('submit', function(e) {
        e.preventDefault();
        const date = dateInput.value;
        const scores = {};
        // Collect scores for each player and each hole
        playerNames.forEach(name => {
            scores[name] = [];
            for (let h = 1; h <= numHoles; h++) {
                const val = parseInt(this.elements[`${name}-hole${h}`].value, 10);
                scores[name].push(isNaN(val) ? 0 : val);
            }
        });
        // Add the round to the table
        addRoundToTable(date, scores);
        // Show a notification
        showToast('Round added!');
        // Reset the form and player inputs
        this.reset();
        createPlayerInputs();
        dateInput.value = '';
    });

    // Call the function to enable name editing
    enableNameEditing();
    // Ensure name editing functionality is properly initialized
    document.addEventListener('DOMContentLoaded', () => {
        enableNameEditing(); // Reattach the event listener to ensure it works
    });
});
