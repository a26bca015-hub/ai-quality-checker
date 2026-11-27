
// Get HTML elements
const promptInput = document.getElementById("promptInput");
const checkBtn = document.getElementById("checkBtn");
const sampleBtn = document.getElementById("sampleBtn");
const clearBtn = document.getElementById("clearBtn");

const scoreValue = document.getElementById("scoreValue");
const progressBar = document.getElementById("progressBar");
const rating = document.getElementById("rating");

const componentList = document.getElementById("componentList");
const suggestions = document.getElementById("suggestions");
const errorMessage = document.getElementById("errorMessage");

// Component keywords
const components = [
    {
        name: "Role",
        keywords: ["act as", "role:", "you are", "assume the role"],
        suggestion: "Add a role, such as Act as a teacher or Act as a developer."
    },
    {
        name: "Task",
        keywords: ["task:", "create", "write", "explain", "generate", "design", "summarize", "describe"],
        suggestion: "Clearly mention what you want the AI to do."
    },
    {
        name: "Context",
        keywords: ["context:", "background:", "for students", "for beginners", "audience", "this is for"],
        suggestion: "Provide background information or explain your target audience."
    },
    {
        name: "Constraints",
        keywords: ["constraints:", "limit", "maximum", "minimum", "under", "within", "avoid", "must include", "words"],
        suggestion: "Mention word limits, rules, requirements or restrictions."
    },
    {
        name: "Output Format",
        keywords: ["output format", "format:", "bullet points", "table", "paragraph", "json", "numbered list"],
        suggestion: "Specify the required output format, such as a table or bullet points."
    }
];

// Sample Prompt
const samplePrompt = `ROLE:
Act as an experienced biology teacher.

TASK:
Explain photosynthesis.

CONTEXT:
This explanation is for first-year college students.

CONSTRAINTS:
Use simple language and limit the answer to 200 words.

OUTPUT FORMAT:
Present the answer in bullet points.`;

// Check Prompt Button
checkBtn.addEventListener("click", function() {

    const prompt = promptInput.value.trim().toLowerCase();

    // Validate empty input
    if (prompt === "") {
        errorMessage.textContent = "Please enter a prompt first!";
        return;
    }

    errorMessage.textContent = "";

    let score = 0;
    let resultHTML = "";
    let suggestionHTML = "";

    // Check each component
    components.forEach(function(component) {

        const detected = component.keywords.some(function(keyword) {
            return prompt.includes(keyword);
        });

        if (detected) {
            score += 20;

            resultHTML += `
                <li class="detected">
                    ${component.name}
                    <span>✓ Detected (+20)</span>
                </li>
            `;

        } else {

            resultHTML += `
                <li class="missing">
                    ${component.name}
                    <span>✗ Missing</span>
                </li>
            `;

            suggestionHTML += `
                <li>${component.suggestion}</li>
            `;
        }

    });

    // Display component results
    componentList.innerHTML = resultHTML;

    // Display suggestions
    if (suggestionHTML === "") {
        suggestions.innerHTML = "<p>Excellent! All five components are present.</p>";
    } else {
        suggestions.innerHTML = `<ul>${suggestionHTML}</ul>`;
    }

    // Display score
    scoreValue.textContent = score;

    // Animate progress bar
    progressBar.style.width = score + "%";

    // Update rating
    if (score === 100) {
        rating.textContent = "Excellent!";
    } else if (score === 80) {
        rating.textContent = "Very Good!";
    } else if (score === 60) {
        rating.textContent = "Good!";
    } else if (score === 40) {
        rating.textContent = "Average!";
    } else {
        rating.textContent = "Needs Improvement!";
    }

});

// Load Sample Prompt Button
sampleBtn.addEventListener("click", function() {
    promptInput.value = samplePrompt;
    errorMessage.textContent = "";
});

// Clear Button
clearBtn.addEventListener("click", function() {

    promptInput.value = "";
    scoreValue.textContent = "0";
    progressBar.style.width = "0%";
    rating.textContent = "Not Checked";

    errorMessage.textContent = "";

    componentList.innerHTML = `
        <li>Role <span>Not Checked</span></li>
        <li>Task <span>Not Checked</span></li>
        <li>Context <span>Not Checked</span></li>
        <li>Constraints <span>Not Checked</span></li>
        <li>Output Format <span>Not Checked</span></li>
    `;

    suggestions.innerHTML = "<p>Check your prompt to see suggestions.</p>";

});
