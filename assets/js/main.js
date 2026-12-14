/* =========================================================
   SKILLS CHECK 022
   STATUS INDICATOR DOT
   Color / Size / Positioning
========================================================= */

"use strict";

/* =========================================================
   01. CONFIGURATION
========================================================= */

const CONFIG = {
    testId: "022",
    title: "Status Indicator Dot",
    storageKey: "freetimezp:roadmap:skill-check-results:v1",
    historyLimit: 20,
    totalQuestions: 20,
};

/* =========================================================
   02. QUESTION DATABASE
========================================================= */

const QUESTIONS = [
    {
        category: "COLOR STATES",
        title: "Which color is commonly used to represent an online or available status?",
        description: "Think about familiar interface status conventions.",
        options: ["Green", "Red", "Orange", "Purple"],
        answer: 0,
        explanation:
            "Green commonly communicates that a user or service is online, available, or operating normally.",
    },
    {
        category: "COLOR STATES",
        title: "Which color is most commonly associated with a busy or unavailable status?",
        description: "Choose the most recognizable status color.",
        options: ["Blue", "Red", "Green", "White"],
        answer: 1,
        explanation:
            "Red is commonly used for busy, unavailable, error, or attention states. Always pair color with additional context where possible.",
    },
    {
        category: "COLOR STATES",
        title: "What does the CSS property background-color control on a status dot?",
        description:
            "Choose the property responsible for the dot's fill color.",
        options: [
            "The dot's border thickness",
            "The dot's position",
            "The dot's background color",
            "The dot's shadow",
        ],
        answer: 2,
        explanation:
            "background-color sets the fill color of an element. It is commonly used to define different status states.",
    },
    {
        category: "COLOR STATES",
        title: "Which CSS declaration creates a green status indicator?",
        description: "Assume the color value is the intended design token.",
        options: [
            "color: #35D39A;",
            "background: #35D39A;",
            "border-color: #35D39A;",
            "outline: #35D39A;",
        ],
        answer: 1,
        explanation:
            "The background or background-color property fills the dot. The color property normally controls text color.",
    },
    {
        category: "COLOR STATES",
        title: "Why should a status indicator not rely on color alone?",
        description:
            "Consider accessibility and users with color-vision deficiencies.",
        options: [
            "Colors cannot be used in CSS",
            "Color always changes on mobile",
            "Some users may not distinguish certain colors",
            "Colors make elements larger",
        ],
        answer: 2,
        explanation:
            "Use supporting text, labels, icons, or accessible names so the meaning remains clear without relying only on color.",
    },
    {
        category: "DOT DIMENSIONS",
        title: "Which CSS properties define the width and height of a circular dot?",
        description: "A status dot should have equal dimensions.",
        options: [
            "padding and margin",
            "width and height",
            "top and left",
            "border and outline",
        ],
        answer: 1,
        explanation:
            "Equal width and height create a square box. Combined with border-radius: 50%, it becomes a circle.",
    },
    {
        category: "DOT DIMENSIONS",
        title: "Which declaration creates a perfectly circular status dot?",
        description: "Assume the element already has equal width and height.",
        options: [
            "border-radius: 0;",
            "border-radius: 5px;",
            "border-radius: 50%;",
            "border-style: circle;",
        ],
        answer: 2,
        explanation:
            "border-radius: 50% rounds the element into a circle when its width and height are equal.",
    },
    {
        category: "DOT DIMENSIONS",
        title: "What happens if a dot has width: 12px and height: 12px?",
        description: "Consider the element's dimensions.",
        options: [
            "It has equal width and height",
            "It becomes an ellipse",
            "It automatically gets a border",
            "It moves to the top-right corner",
        ],
        answer: 0,
        explanation:
            "Both dimensions are 12px, so the element has a square box. A 50% border radius makes that box circular.",
    },
    {
        category: "DOT DIMENSIONS",
        title: "Which unit is commonly used for small, precise status indicator dimensions?",
        description: "Think about predictable interface sizing.",
        options: ["px", "kg", "deg", "s"],
        answer: 0,
        explanation:
            "Pixels are commonly used for small UI details such as 6px, 8px, or 12px status indicators.",
    },
    {
        category: "DOT DIMENSIONS",
        title: "Why should status dots have consistent dimensions throughout an interface?",
        description: "Think about visual hierarchy and design systems.",
        options: [
            "To make every dot animated",
            "To maintain a consistent visual language",
            "To remove the need for CSS",
            "To force all avatars to have the same size",
        ],
        answer: 1,
        explanation:
            "Consistent dimensions help users recognize status indicators and make the interface feel coherent.",
    },
    {
        category: "POSITIONING",
        title: "Which position value is typically used on an avatar container when placing a dot inside it?",
        description: "The dot will be positioned relative to its parent.",
        options: [
            "position: absolute;",
            "position: relative;",
            "position: fixed;",
            "position: static;",
        ],
        answer: 1,
        explanation:
            "The parent commonly uses position: relative so an absolutely positioned status dot can use it as its positioning reference.",
    },
    {
        category: "POSITIONING",
        title: "Which position value allows a status dot to be placed precisely inside its parent?",
        description: "Think about top, right, bottom, and left coordinates.",
        options: [
            "position: absolute;",
            "position: static;",
            "position: inherit;",
            "position: unset;",
        ],
        answer: 0,
        explanation:
            "position: absolute removes the dot from normal document flow and positions it relative to its nearest positioned ancestor.",
    },
    {
        category: "POSITIONING",
        title: "Which CSS combination places a dot at the top-right corner?",
        description: "Assume the dot is absolutely positioned.",
        options: [
            "bottom: 0; left: 0;",
            "top: 0; right: 0;",
            "top: 0; left: 0;",
            "bottom: 0; right: 0;",
        ],
        answer: 1,
        explanation:
            "top: 0 and right: 0 place the dot at the top-right edge of its positioned parent.",
    },
    {
        category: "POSITIONING",
        title: "What does position: relative do to an element?",
        description: "Consider its normal position in document flow.",
        options: [
            "It always removes the element from document flow",
            "It positions the element relative to the viewport",
            "It keeps the element in normal flow and allows offset positioning",
            "It makes the element fixed during scrolling",
        ],
        answer: 2,
        explanation:
            "A relatively positioned element remains in normal flow. It can also establish a positioning context for absolutely positioned descendants.",
    },
    {
        category: "POSITIONING",
        title: "Which property can help a status dot appear above an avatar?",
        description: "Assume both elements overlap.",
        options: ["z-index", "font-weight", "line-height", "letter-spacing"],
        answer: 0,
        explanation:
            "z-index controls stacking order for positioned elements and certain other stacking contexts. A higher value can place the dot above the avatar.",
    },
    {
        category: "BORDERS & CONTRAST",
        title: "Why might a white border be added around a green status dot on an avatar?",
        description: "Think about contrast between overlapping UI elements.",
        options: [
            "To make the dot rectangular",
            "To separate the dot visually from the avatar",
            "To change the dot's position",
            "To remove the background color",
        ],
        answer: 1,
        explanation:
            "A contrasting border creates visual separation between the indicator and the avatar beneath it.",
    },
    {
        category: "BORDERS & CONTRAST",
        title: "Which declaration creates a 2px solid white border?",
        description: "Select the correct CSS shorthand.",
        options: [
            "border: white 2;",
            "border: 2px solid #fff;",
            "outline: solid 2;",
            "border-width: white;",
        ],
        answer: 1,
        explanation:
            "The border shorthand accepts width, style, and color: 2px solid #fff.",
    },
    {
        category: "BORDERS & CONTRAST",
        title: "Which CSS property creates a soft glow around a status dot?",
        description: "Think about a subtle visual emphasis.",
        options: ["text-shadow", "box-shadow", "text-decoration", "object-fit"],
        answer: 1,
        explanation:
            "box-shadow can create a soft glow. For example, box-shadow: 0 0 10px rgba(53, 211, 154, .5).",
    },
    {
        category: "MOTION & ACCESSIBILITY",
        title: "Which CSS feature can reduce or disable animations for users who prefer less motion?",
        description: "Consider operating-system accessibility preferences.",
        options: [
            "@media (max-width: 600px)",
            "@media (hover: none)",
            "@media (prefers-reduced-motion: reduce)",
            "@supports (display: grid)",
        ],
        answer: 2,
        explanation:
            "The prefers-reduced-motion media query detects a user's motion preference and lets you reduce or remove non-essential animation.",
    },
    {
        category: "MOTION & ACCESSIBILITY",
        title: "What is the best approach when a status dot uses a pulsing animation?",
        description: "Think about usability, motion, and meaningful feedback.",
        options: [
            "Make every status pulse continuously",
            "Use animation for every decorative element",
            "Use motion sparingly and respect reduced-motion preferences",
            "Remove all status labels",
        ],
        answer: 2,
        explanation:
            "Motion should communicate meaningful information, not create unnecessary distraction. Respect prefers-reduced-motion and provide clear status labels.",
    },
];

/* =========================================================
   03. DOM ELEMENTS
========================================================= */

const elements = {
    body: document.body,

    sidebar: document.getElementById("sidebar"),
    menuToggle: document.getElementById("menuToggle"),
    sidebarOverlay: document.getElementById("sidebarOverlay"),

    navLinks: document.querySelectorAll(".nav-link"),

    sidebarProgress: document.getElementById("sidebarProgress"),
    sidebarProgressFill: document.getElementById("sidebarProgressFill"),

    challenge: document.getElementById("challenge"),
    quizWorkspace: document.getElementById("quizWorkspace"),

    currentQuestionNumber: document.getElementById("currentQuestionNumber"),
    totalQuestions: document.getElementById("totalQuestions"),

    questionCategory: document.getElementById("questionCategory"),
    questionProgressFill: document.getElementById("questionProgressFill"),
    questionLabel: document.getElementById("questionLabel"),
    questionTitle: document.getElementById("questionTitle"),
    questionDescription: document.getElementById("questionDescription"),

    answerOptions: document.getElementById("answerOptions"),

    answerFeedback: document.getElementById("answerFeedback"),
    feedbackTitle: document.getElementById("feedbackTitle"),
    feedbackText: document.getElementById("feedbackText"),
    feedbackIcon: document.querySelector(".feedback-icon i"),

    skipQuestion: document.getElementById("skipQuestion"),
    nextQuestion: document.getElementById("nextQuestion"),

    scoreRing: document.getElementById("scoreRing"),
    liveScore: document.getElementById("liveScore"),
    scoreMessage: document.getElementById("scoreMessage"),

    answeredCount: document.getElementById("answeredCount"),
    correctCount: document.getElementById("correctCount"),
    incorrectCount: document.getElementById("incorrectCount"),

    questionMap: document.getElementById("questionMap"),

    resultsSection: document.getElementById("results"),
    resultRing: document.getElementById("resultRing"),
    resultPercentage: document.getElementById("resultPercentage"),
    resultStatus: document.getElementById("resultStatus"),
    resultTitle: document.getElementById("resultTitle"),
    resultMessage: document.getElementById("resultMessage"),

    resultTotal: document.getElementById("resultTotal"),
    resultCorrect: document.getElementById("resultCorrect"),
    resultIncorrect: document.getElementById("resultIncorrect"),
    resultPoints: document.getElementById("resultPoints"),

    reviewAnswers: document.getElementById("reviewAnswers"),
    restartQuiz: document.getElementById("restartQuiz"),

    reviewSection: document.getElementById("reviewSection"),
    reviewCount: document.getElementById("reviewCount"),
    reviewList: document.getElementById("reviewList"),
    reviewRestart: document.getElementById("reviewRestart"),
};

/* =========================================================
   04. APPLICATION STATE
========================================================= */

let state = {
    questions: [],
    currentIndex: 0,
    responses: [],
    completed: false,
    startedAt: null,
    finishedAt: null,
};

/* =========================================================
   05. HELPERS
========================================================= */

function shuffleArray(array) {
    const shuffled = [...array];

    for (let i = shuffled.length - 1; i > 0; i--) {
        const randomIndex = Math.floor(Math.random() * (i + 1));

        [shuffled[i], shuffled[randomIndex]] = [
            shuffled[randomIndex],
            shuffled[i],
        ];
    }

    return shuffled;
}

function formatNumber(number) {
    return String(number).padStart(2, "0");
}

function getPercentage(score, total) {
    if (!total) return 0;

    return Math.round((score / total) * 100);
}

function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, (character) => {
        const entities = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;",
        };

        return entities[character];
    });
}

function getCurrentQuestion() {
    return state.questions[state.currentIndex];
}

function getCorrectAnswers() {
    return state.responses.filter((response) => response && response.isCorrect)
        .length;
}

function getIncorrectAnswers() {
    return state.responses.filter(
        (response) => response && !response.skipped && !response.isCorrect,
    ).length;
}

function getSkippedAnswers() {
    return state.responses.filter((response) => response && response.skipped)
        .length;
}

function getAnsweredCount() {
    return state.responses.filter(Boolean).length;
}

function getSessionStats() {
    const correct = getCorrectAnswers();
    const incorrect = getIncorrectAnswers();
    const skipped = getSkippedAnswers();

    return {
        total: state.questions.length,
        correct,
        incorrect,
        skipped,
        score: correct,
        percentage: getPercentage(correct, state.questions.length),
    };
}

/* =========================================================
   06. QUESTION PREPARATION
========================================================= */

function prepareQuestions() {
    return shuffleArray(
        QUESTIONS.map((question) => {
            const originalOptions = question.options.map((text, index) => ({
                text,
                isCorrect: index === question.answer,
            }));

            return {
                ...question,
                options: shuffleArray(originalOptions),
            };
        }),
    );
}

/* =========================================================
   07. INITIALIZE QUIZ
========================================================= */

function initializeQuiz() {
    state = {
        questions: prepareQuestions(),
        currentIndex: 0,
        responses: Array(QUESTIONS.length).fill(null),
        completed: false,
        startedAt: Date.now(),
        finishedAt: null,
    };

    elements.totalQuestions.textContent = formatNumber(state.questions.length);

    elements.quizWorkspace.hidden = false;
    elements.resultsSection.hidden = true;
    elements.reviewSection.hidden = true;

    renderQuestionMap();
    renderQuestion();
    updateSessionStats();
    updateProgress();

    window.scrollTo({
        top: elements.challenge.offsetTop - 30,
        behavior: "smooth",
    });
}

/* =========================================================
   08. RENDER QUESTION
========================================================= */

function renderQuestion() {
    const question = getCurrentQuestion();

    if (!question) return;

    const response = state.responses[state.currentIndex];

    elements.currentQuestionNumber.textContent = formatNumber(
        state.currentIndex + 1,
    );

    elements.questionCategory.textContent = question.category;

    elements.questionLabel.textContent = `QUESTION ${formatNumber(state.currentIndex + 1)}`;

    elements.questionTitle.textContent = question.title;
    elements.questionDescription.textContent = question.description;

    elements.questionProgressFill.style.width = `${((state.currentIndex + 1) / state.questions.length) * 100}%`;

    elements.answerOptions.innerHTML = "";

    question.options.forEach((option, index) => {
        const button = document.createElement("button");

        button.type = "button";
        button.className = "answer-option";

        button.innerHTML = `
            <span class="option-letter">${String.fromCharCode(65 + index)}</span>
            <span class="option-text">${escapeHTML(option.text)}</span>
            <span class="option-indicator">
                <i class="fa-solid fa-check"></i>
            </span>
        `;

        if (response) {
            button.disabled = true;

            if (option.isCorrect) {
                button.classList.add("correct");
            }

            if (response.selectedText === option.text && !response.isCorrect) {
                button.classList.add("incorrect");
            }

            if (response.selectedText === option.text && response.isCorrect) {
                button.classList.add("selected");
            }
        } else {
            button.addEventListener("click", () => {
                selectAnswer(index);
            });
        }

        elements.answerOptions.appendChild(button);
    });

    if (response) {
        showFeedback(response);
    } else {
        elements.answerFeedback.hidden = true;
    }

    updateNavigationButtons();
    updateQuestionMap();
    updateSessionStats();
}

/* =========================================================
   09. SELECT ANSWER
========================================================= */

function selectAnswer(optionIndex) {
    if (state.completed) return;
    if (state.responses[state.currentIndex]) return;

    const question = getCurrentQuestion();
    const selectedOption = question.options[optionIndex];

    if (!selectedOption) return;

    const response = {
        questionIndex: state.currentIndex,
        selectedText: selectedOption.text,
        correctText: question.options.find((option) => option.isCorrect).text,
        isCorrect: selectedOption.isCorrect,
        skipped: false,
    };

    state.responses[state.currentIndex] = response;

    renderQuestion();
    updateProgress();
}

/* =========================================================
   10. SKIP QUESTION
========================================================= */

function skipCurrentQuestion() {
    if (state.completed) return;
    if (state.responses[state.currentIndex]) return;

    const question = getCurrentQuestion();

    state.responses[state.currentIndex] = {
        questionIndex: state.currentIndex,
        selectedText: null,
        correctText: question.options.find((option) => option.isCorrect).text,
        isCorrect: false,
        skipped: true,
    };

    updateProgress();

    if (state.currentIndex === state.questions.length - 1) {
        finishQuiz();
        return;
    }

    state.currentIndex += 1;

    renderQuestion();
    updateProgress();
}

/* =========================================================
   11. FEEDBACK
========================================================= */

function showFeedback(response) {
    const question = getCurrentQuestion();

    elements.answerFeedback.hidden = false;

    elements.answerFeedback.classList.toggle("incorrect", !response.isCorrect);

    if (response.skipped) {
        elements.feedbackTitle.textContent = "Question skipped";

        elements.feedbackIcon.className = "fa-solid fa-forward-step";

        elements.feedbackText.textContent = `The correct answer was: ${response.correctText}. ${question.explanation}`;

        return;
    }

    if (response.isCorrect) {
        elements.feedbackTitle.textContent = "Correct answer";

        elements.feedbackIcon.className = "fa-solid fa-check";

        elements.feedbackText.textContent = question.explanation;
    } else {
        elements.feedbackTitle.textContent = "Not quite — keep learning";

        elements.feedbackIcon.className = "fa-solid fa-xmark";

        elements.feedbackText.textContent = `Correct answer: ${response.correctText}. ${question.explanation}`;
    }
}

/* =========================================================
   12. QUESTION NAVIGATION
========================================================= */

function updateNavigationButtons() {
    const response = state.responses[state.currentIndex];
    const isLastQuestion = state.currentIndex === state.questions.length - 1;

    elements.skipQuestion.disabled = Boolean(response);

    elements.nextQuestion.disabled = !response;

    if (isLastQuestion) {
        elements.nextQuestion.innerHTML = `
            <span>FINISH CHALLENGE</span>
            <i class="fa-solid fa-flag-checkered"></i>
        `;
    } else {
        elements.nextQuestion.innerHTML = `
            <span>NEXT QUESTION</span>
            <i class="fa-solid fa-arrow-right"></i>
        `;
    }
}

function goToNextQuestion() {
    if (state.completed) return;
    if (!state.responses[state.currentIndex]) return;

    if (state.currentIndex === state.questions.length - 1) {
        finishQuiz();
        return;
    }

    state.currentIndex += 1;

    renderQuestion();
    updateProgress();
}

/* =========================================================
   13. QUESTION MAP
========================================================= */

function renderQuestionMap() {
    elements.questionMap.innerHTML = "";

    state.questions.forEach((question, index) => {
        const item = document.createElement("div");

        item.className = "map-item";
        item.textContent = formatNumber(index + 1);
        item.setAttribute("aria-label", `Question ${index + 1}`);

        elements.questionMap.appendChild(item);
    });

    updateQuestionMap();
}

function updateQuestionMap() {
    const mapItems = elements.questionMap.querySelectorAll(".map-item");

    mapItems.forEach((item, index) => {
        const response = state.responses[index];

        item.classList.remove("current", "correct", "incorrect", "skipped");

        if (response) {
            if (response.skipped) {
                item.classList.add("skipped");
            } else if (response.isCorrect) {
                item.classList.add("correct");
            } else {
                item.classList.add("incorrect");
            }
        }

        if (index === state.currentIndex && !state.completed) {
            item.classList.add("current");
        }

        item.setAttribute(
            "aria-label",
            response
                ? `Question ${index + 1}: ${
                      response.skipped
                          ? "skipped"
                          : response.isCorrect
                            ? "correct"
                            : "incorrect"
                  }`
                : `Question ${index + 1}: not answered`,
        );
    });
}

/* =========================================================
   14. SESSION STATISTICS
========================================================= */

function updateSessionStats() {
    const stats = getSessionStats();

    elements.liveScore.textContent = stats.score;

    elements.answeredCount.textContent = `${getAnsweredCount()} / ${stats.total}`;

    elements.correctCount.textContent = stats.correct;
    elements.incorrectCount.textContent = stats.incorrect;

    elements.scoreRing.style.setProperty(
        "--score-progress",
        `${stats.percentage}%`,
    );

    if (stats.correct === 0) {
        elements.scoreMessage.textContent = "Let's begin";
    } else if (stats.percentage >= 80) {
        elements.scoreMessage.textContent = "Excellent work";
    } else if (stats.percentage >= 50) {
        elements.scoreMessage.textContent = "Good progress";
    } else {
        elements.scoreMessage.textContent = "Keep practicing";
    }
}

/* =========================================================
   15. PROGRESS
========================================================= */

function updateProgress() {
    const completedCount = getAnsweredCount();

    const percentage = getPercentage(completedCount, state.questions.length);

    elements.sidebarProgress.textContent = `${percentage}%`;

    elements.sidebarProgressFill.style.width = `${percentage}%`;

    updateSessionStats();
    updateQuestionMap();
}

/* =========================================================
   16. COMPLETE QUIZ
========================================================= */

function finishQuiz() {
    if (state.completed) return;

    // Mark any remaining unanswered questions as skipped.
    state.responses = state.responses.map((response, index) => {
        if (response) return response;

        const question = state.questions[index];

        return {
            questionIndex: index,
            selectedText: null,
            correctText: question.options.find((option) => option.isCorrect)
                .text,
            isCorrect: false,
            skipped: true,
        };
    });

    state.completed = true;
    state.finishedAt = Date.now();

    const stats = getSessionStats();

    elements.quizWorkspace.hidden = true;
    elements.resultsSection.hidden = false;
    elements.reviewSection.hidden = true;

    renderResults(stats);
    saveResult(stats);

    elements.resultsSection.scrollIntoView({
        behavior: "smooth",
        block: "start",
    });

    updateProgress();
}

/* =========================================================
   17. RENDER RESULTS
========================================================= */

function renderResults(stats) {
    const percentage = stats.percentage;

    elements.resultPercentage.textContent = `${percentage}%`;

    elements.resultRing.style.setProperty(
        "--result-progress",
        `${percentage}%`,
    );

    elements.resultTotal.textContent = stats.total;
    elements.resultCorrect.textContent = stats.correct;
    elements.resultIncorrect.textContent = stats.total - stats.correct;

    elements.resultPoints.textContent = `${stats.score} / ${stats.total}`;

    if (percentage >= 90) {
        elements.resultStatus.textContent = "OUTSTANDING PERFORMANCE";
        elements.resultTitle.textContent = "Excellent work!";
        elements.resultMessage.textContent =
            "You have a strong understanding of status indicators and their CSS implementation.";
    } else if (percentage >= 75) {
        elements.resultStatus.textContent = "GREAT PERFORMANCE";
        elements.resultTitle.textContent = "Well done!";
        elements.resultMessage.textContent =
            "You understand most of the key concepts. Review a few details to make your knowledge even stronger.";
    } else if (percentage >= 50) {
        elements.resultStatus.textContent = "GOOD PROGRESS";
        elements.resultTitle.textContent = "Keep improving!";
        elements.resultMessage.textContent =
            "You have a good starting point. Review the explanations and try the challenge again.";
    } else {
        elements.resultStatus.textContent = "PRACTICE MAKES PROGRESS";
        elements.resultTitle.textContent = "Keep learning!";
        elements.resultMessage.textContent =
            "Review the concepts and explanations, then restart the challenge to improve your result.";
    }
}

/* =========================================================
   18. ANSWER REVIEW
========================================================= */

function renderReview() {
    elements.reviewList.innerHTML = "";

    elements.reviewCount.textContent = `${state.questions.length} QUESTIONS`;

    state.questions.forEach((question, index) => {
        const response = state.responses[index];

        const statusClass = response.skipped
            ? "skipped"
            : response.isCorrect
              ? "correct"
              : "incorrect";

        const statusLabel = response.skipped
            ? "SKIPPED"
            : response.isCorrect
              ? "CORRECT"
              : "INCORRECT";

        const selectedAnswer = response.skipped
            ? "No answer selected"
            : response.selectedText;

        const article = document.createElement("article");

        article.className = `review-item ${statusClass}`;

        article.innerHTML = `
            <div class="review-item-header">
                <span>
                    QUESTION ${formatNumber(index + 1)}
                    / ${escapeHTML(question.category)}
                </span>

                <strong class="review-status">${statusLabel}</strong>
            </div>

            <h4>${escapeHTML(question.title)}</h4>

            <p class="review-answer">
                Your answer:
                <strong>${escapeHTML(selectedAnswer)}</strong>
            </p>

            <p class="review-answer">
                Correct answer:
                <strong>${escapeHTML(response.correctText)}</strong>
            </p>

            <div class="review-explanation">
                ${escapeHTML(question.explanation)}
            </div>
        `;

        elements.reviewList.appendChild(article);
    });
}

function toggleReview() {
    const isHidden = elements.reviewSection.hidden;

    if (isHidden) {
        renderReview();
        elements.reviewSection.hidden = false;

        elements.reviewAnswers.innerHTML = `
            <span>HIDE REVIEW</span>
            <i class="fa-solid fa-chevron-up"></i>
        `;

        elements.reviewSection.scrollIntoView({
            behavior: "smooth",
            block: "start",
        });
    } else {
        elements.reviewSection.hidden = true;

        elements.reviewAnswers.innerHTML = `
            <span>REVIEW ANSWERS</span>
            <i class="fa-solid fa-list-check"></i>
        `;
    }
}

/* =========================================================
   19. LOCAL STORAGE
========================================================= */

function readStorage() {
    try {
        const rawData = localStorage.getItem(CONFIG.storageKey);

        if (!rawData) {
            return {
                schemaVersion: 1,
                updatedAt: null,
                tests: {},
            };
        }

        const parsed = JSON.parse(rawData);

        if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
            throw new Error("Invalid storage structure.");
        }

        if (
            !parsed.tests ||
            typeof parsed.tests !== "object" ||
            Array.isArray(parsed.tests)
        ) {
            parsed.tests = {};
        }

        if (!parsed.schemaVersion) {
            parsed.schemaVersion = 1;
        }

        return parsed;
    } catch (error) {
        console.warn("[Skills Check 022] Could not read saved results:", error);

        return {
            schemaVersion: 1,
            updatedAt: null,
            tests: {},
        };
    }
}

function saveResult(stats) {
    const storage = readStorage();
    const previousTest = storage.tests[CONFIG.testId] || {};

    const completedAt = new Date().toISOString();

    const duration = Math.max(
        0,
        Math.round((state.finishedAt - state.startedAt) / 1000),
    );

    const result = {
        testId: CONFIG.testId,
        title: CONFIG.title,
        score: stats.score,
        total: stats.total,
        percentage: stats.percentage,
        correct: stats.correct,
        incorrect: stats.total - stats.correct,
        skipped: stats.skipped,
        duration,
        completedAt,
    };

    const previousBest = previousTest.best || null;

    const isNewBest =
        !previousBest ||
        stats.percentage > Number(previousBest.percentage || 0) ||
        (stats.percentage === Number(previousBest.percentage || 0) &&
            stats.score > Number(previousBest.score || 0));

    const history = Array.isArray(previousTest.history)
        ? [...previousTest.history]
        : [];

    history.unshift(result);

    storage.schemaVersion = 1;
    storage.updatedAt = completedAt;

    storage.tests[CONFIG.testId] = {
        testId: CONFIG.testId,
        title: CONFIG.title,

        attempts: Number(previousTest.attempts || 0) + 1,

        latest: result,

        best: isNewBest ? result : previousBest,

        history: history.slice(0, CONFIG.historyLimit),
    };

    try {
        localStorage.setItem(CONFIG.storageKey, JSON.stringify(storage));

        console.info(`[Skills Check ${CONFIG.testId}] Result saved.`, result);
    } catch (error) {
        console.error(
            `[Skills Check ${CONFIG.testId}] Could not save result:`,
            error,
        );
    }
}

/* =========================================================
   20. RESTART
========================================================= */

function restartQuiz() {
    elements.resultsSection.hidden = true;
    elements.reviewSection.hidden = true;

    elements.reviewAnswers.innerHTML = `
        <span>REVIEW ANSWERS</span>
        <i class="fa-solid fa-list-check"></i>
    `;

    initializeQuiz();
}

/* =========================================================
   21. MOBILE NAVIGATION
========================================================= */

function openSidebar() {
    elements.body.classList.add("sidebar-open");

    elements.menuToggle.setAttribute("aria-expanded", "true");
    elements.menuToggle.setAttribute("aria-label", "Close navigation");

    elements.menuToggle.innerHTML = '<i class="fa-solid fa-xmark"></i>';
}

function closeSidebar() {
    elements.body.classList.remove("sidebar-open");

    elements.menuToggle.setAttribute("aria-expanded", "false");
    elements.menuToggle.setAttribute("aria-label", "Open navigation");

    elements.menuToggle.innerHTML = '<i class="fa-solid fa-bars"></i>';
}

function toggleSidebar() {
    if (elements.body.classList.contains("sidebar-open")) {
        closeSidebar();
    } else {
        openSidebar();
    }
}

function initSidebar() {
    elements.menuToggle.addEventListener("click", toggleSidebar);

    elements.sidebarOverlay.addEventListener("click", closeSidebar);

    elements.navLinks.forEach((link) => {
        link.addEventListener("click", closeSidebar);
    });

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") {
            closeSidebar();
        }
    });

    window.addEventListener("resize", () => {
        if (window.innerWidth > 850) {
            closeSidebar();
        }
    });
}

/* =========================================================
   22. ACTIVE NAVIGATION
========================================================= */

function initScrollNavigation() {
    const sections = [
        document.getElementById("overview"),
        document.getElementById("challenge"),
        document.getElementById("results"),
    ].filter(Boolean);

    if (!("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(
        (entries) => {
            const visibleEntries = entries
                .filter((entry) => entry.isIntersecting)
                .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

            if (!visibleEntries.length) return;

            const activeId = visibleEntries[0].target.id;

            elements.navLinks.forEach((link) => {
                const isActive = link.getAttribute("href") === `#${activeId}`;

                link.classList.toggle("active", isActive);
            });
        },
        {
            root: null,
            rootMargin: "-20% 0px -55% 0px",
            threshold: [0, 0.1, 0.25, 0.5],
        },
    );

    sections.forEach((section) => observer.observe(section));
}

/* =========================================================
   23. EVENT LISTENERS
========================================================= */

function initEventListeners() {
    elements.skipQuestion.addEventListener("click", skipCurrentQuestion);

    elements.nextQuestion.addEventListener("click", goToNextQuestion);

    elements.reviewAnswers.addEventListener("click", toggleReview);

    elements.restartQuiz.addEventListener("click", restartQuiz);

    elements.reviewRestart.addEventListener("click", restartQuiz);
}

/* =========================================================
   24. INITIALIZATION
========================================================= */

function init() {
    if (QUESTIONS.length !== CONFIG.totalQuestions) {
        console.error(
            "[Skills Check 022] Question count does not match CONFIG.",
        );
    }

    initSidebar();
    initScrollNavigation();
    initEventListeners();

    initializeQuiz();

    console.info(
        "%c SKILLS CHECK 022 — READY ",
        "background:#52d9ee;color:#07131a;font-weight:bold;padding:6px 10px;",
    );
}

document.addEventListener("DOMContentLoaded", init);
