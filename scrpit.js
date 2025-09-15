// script.js
const scenarioImage = document.getElementById('scenario-image');
const drillText = document.getElementById('drill-text');
const interactionArea = document.getElementById('interaction-area');

const drillSteps = [
    {
        text: "Welcome to the virtual drill. Let's begin!",
        image: 'medium.jpn', // Replace with your image file
        options: null, // No options for this introductory step
        feedback: null,
        nextStepDelay: 3000 // Automatically move to the next step after 3 seconds
    },
    {
        text: "Look at the picture. What is the safest action to take?",
        image: 'scenario2.png', // Replace with your image file
        options: [
            { text: "Option A", correct: false, feedback: "That's not the safest choice." },
            { text: "Option B", correct: true, feedback: "Correct! That's the safest action." },
            { text: "Option C", correct: false, feedback: "Think about the potential risks." }
        ],
        feedback: null, // Feedback is handled per option
        nextStepDelay: null // Wait for user interaction
    },
    // Add more steps as needed
];

let currentStepIndex = 0;

function loadStep(stepIndex) {
    const step = drillSteps[stepIndex];
    if (!step) {
        // End of drill
        drillText.textContent = "Drill complete!";
        scenarioImage.classList.add('hidden');
        interactionArea.innerHTML = '';
        return;
    }

    scenarioImage.src = step.image || '';
    scenarioImage.classList.toggle('hidden', !step.image);
    drillText.textContent = step.text;
    interactionArea.innerHTML = ''; // Clear previous interaction elements

    if (step.options) {
        step.options.forEach(option => {
            const button = document.createElement('button');
            button.textContent = option.text;
            button.classList.add('option-button');
            button.onclick = () => handleAnswer(option);
            interactionArea.appendChild(button);
        });
    } else if (step.nextStepDelay) {
        setTimeout(() => {
            currentStepIndex++;
            loadStep(currentStepIndex);
        }, step.nextStepDelay);
    }
}

function handleAnswer(selectedOption) {
    // Disable buttons after selection
    const buttons = interactionArea.querySelectorAll('.option-button');
    buttons.forEach(button => button.disabled = true);

    // Display feedback
    drillText.textContent = selectedOption.feedback;

    // Move to the next step after a short delay
    setTimeout(() => {
        currentStepIndex++;
        loadStep(currentStepIndex);
    }, 2000); // Display feedback for 2 seconds
}

// Start the drill
loadStep(currentStepIndex);

