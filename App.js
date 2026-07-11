// --- Navigation Architecture ---
document.addEventListener('DOMContentLoaded', () => {
    const navButtons = document.querySelectorAll('.nav-btn');
    const contentSections = document.querySelectorAll('.content-section');

    navButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            e.preventDefault();
            
            // 1. Get the target section ID from data-target attribute
            const targetSectionId = button.getAttribute('data-target');
            console.log(`Navigating to menu section: ${targetSectionId}`); // Helps you debug in browser inspector
            
            // 2. Remove active state from all buttons
            navButtons.forEach(btn => btn.classList.remove('active'));
            
            // 3. Hide all content sections safely
            contentSections.forEach(section => {
                section.classList.remove('active');
                section.style.display = 'none'; // Force hiding
            });
            
            // 4. Set current clicked button to active
            button.classList.add('active');
            
            // 5. Uncover the target content section
            const activeSection = document.getElementById(targetSectionId);
            if (activeSection) {
                activeSection.classList.add('active');
                activeSection.style.display = 'block'; // Force showing layout
            } else {
                console.error(`Error: Could not find content section with ID "${targetSectionId}"`);
            }
        });
    });

    // Initialize the default Quiz state setup
    loadQuizQuestion();
});

// --- Quiz Logic Core ---
const quizData = [
    {
        question: "You get a text message from your bank stating your card is blocked, containing a tracking link. What should you do?",
        options: [
            "Click the link immediately to verify details.",
            "Ignore it or call your bank directly using their official public phone number.",
            "Reply to the text asking for proof of identity."
        ],
        correct: 1
    },
    {
        question: "Which of the following describes the most secure implementation of multi-factor authentication?",
        options: [
            "Reusing a strong password across three separate systems.",
            "Receiving plain SMS verification pins on a mobile network.",
            "Using an authenticator app generating time-based security tokens."
        ],
        correct: 2
    }
];

let currentQuestionIndex = 0;
let userScore = 0;

function loadQuizQuestion() {
    const questionText = document.getElementById('question-text');
    const optionsContainer = document.getElementById('options-container');
    
    if (!questionText || !optionsContainer) return;
    
    optionsContainer.innerHTML = '';
    
    if (currentQuestionIndex < quizData.length) {
        const currentData = quizData[currentQuestionIndex];
        questionText.innerText = `Question ${currentQuestionIndex + 1}: ${currentData.question}`;
        
        currentData.options.forEach((option, idx) => {
            const btn = document.createElement('button');
            btn.classList.add('option-btn');
            btn.innerText = option;
            btn.addEventListener('click', () => selectQuizAnswer(idx));
            optionsContainer.appendChild(btn);
        });
    } else {
        showQuizResults();
    }
}

function selectQuizAnswer(selectedIndex) {
    if (selectedIndex === quizData[currentQuestionIndex].correct) {
        userScore++;
    }
    currentQuestionIndex++;
    loadQuizQuestion();
}

function showQuizResults() {
    document.getElementById('question-container').classList.add('hidden');
    const resultsDiv = document.getElementById('quiz-results');
    resultsDiv.classList.remove('hidden');
    document.getElementById('score-text').innerText = `You scored ${userScore} out of ${quizData.length}!`;
}

document.getElementById('restart-quiz-btn').addEventListener('click', () => {
    currentQuestionIndex = 0;
    userScore = 0;
    document.getElementById('quiz-results').classList.add('hidden');
    document.getElementById('question-container').classList.remove('hidden');
    loadQuizQuestion();
});

// --- Phishing Simulator Assessment Engine ---
function analyzePhish(userChoice) {
    const feedback = document.getElementById('sim-feedback');
    feedback.classList.remove('hidden', 'correct', 'incorrect');
    
    if (userChoice === 'phish') {
        feedback.classList.add('correct');
        feedback.innerHTML = `
            <h3>🎯 Excellent Spotting! This is definitely a Phishing Attempt.</h3>
            <p style="margin-top:0.5rem"><strong>Red Flags Detected:</strong><br>
            1. Sender domain looks fake (<code>@accounts-alert-support.com</code> instead of official company domain).<br>
            2. High urgency tactics forcing you to act fast ("within 24 hours").<br>
            3. Generic greeting ("Dear User") and suspicious hyperlinks.</p>
        `;
    } else {
        feedback.classList.add('incorrect');
        feedback.innerHTML = `
            <h3>⚠️ Critical Risk! You fell into the trap.</h3>
            <p style="margin-top:0.5rem">This email mimics your workspace IT department to steal authentication tokens. Always examine email handles closely before clicking internal hyperlinks.</p>
        `;
    }
}