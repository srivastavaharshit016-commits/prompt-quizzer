
// Prompt Quizzer - A Quiz Game

// Array of quiz questions
const quizQuestions = [
    {
        question: "What is the capital of France?",
        answer: "paris"
    },
    {
        question: "Which planet is known as the Red Planet?",
        answer: "mars"
    },
    {
        question: "What is 5 + 7?",
        answer: "12"
    },
    {
        question: "Who is the President of the USA?",
        answer: "donald trump"
    },
    {
        question: "Which language is used for web development?",
        answer: "javascript"
    }
];

// Function to run the quiz
function runQuiz() {

    let score = 0;

    alert("Welcome to the JavaScript Quiz!");

    // Loop through questions
    for (let i = 0; i < quizQuestions.length; i++) {

        let userAnswer = prompt(
            "Question " + (i + 1) + "\n" +
            quizQuestions[i].question
        );

        if (userAnswer === null) {
            alert("Quiz cancelled!");
            return;
        }

        // Normalize user input
        userAnswer = userAnswer.toLowerCase().trim();

        // Check answer
        if (userAnswer === quizQuestions[i].answer) {
            score++;
            alert("Correct! Well done.");
        } else {
            alert(
                "Wrong Answer!\nCorrect Answer: " +
                quizQuestions[i].answer
            );
        }
    }

    // Final score
    alert(
        "Quiz Completed!\nYour Final Score: " +
        score + " out of " + quizQuestions.length
    );
}

// Start Quiz
runQuiz();
