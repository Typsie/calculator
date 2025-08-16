// Map buttons to tone numbers
const toneMap = {
    "7": 1, "8": 1,
    "9": 2, "/": 2,
    "4": 3, "5": 3,
    "6": 4, "*": 4,
    "3": 5, "2": 5,
    "1": 6, "-": 6,
    "C": 7, "0": 7,
    ".": 8, "+": 8,
    "=": 9
};

// Calculator elements
const display = document.getElementById("display");
const secondaryDisplay = document.getElementById("secondarydisplay");
let storedValue = ""; // first number
let operator = "";    // current operator
let resetNext = false; // clear display on next input

// Add number/decimal to display
function appendToDisplay(input) {
    if (resetNext) {
        display.value = "";
        resetNext = false;
    }
    if (display.value === "Error") display.value = "";
    if (display.value.length < 12) display.value += input;
}

// Clear everything
function clearDisplay() {
    display.value = "";
    secondaryDisplay.textContent = "";
    storedValue = "";
    operator = "";
    resetNext = false;
}

// Set operator and prepare for next input
function setOperator(op) {
    if (display.value === "" && storedValue === "") return;
    if (storedValue !== "" && !resetNext) calculate(false);
    else storedValue = display.value;

    operator = op;
    secondaryDisplay.textContent = storedValue + " " + operator;
    display.value = "";
    resetNext = false;
}

// Calculate and update display
function calculate(clearSecondary = true) {
    try {
        if (!storedValue || !operator || !display.value) return;
        const expression = storedValue + operator + display.value;
        const result = eval(expression);
        display.value = String(result).slice(0, 12);
        if (clearSecondary) {
            secondaryDisplay.textContent = "";
            storedValue = "";
            operator = "";
        } else {
            storedValue = display.value;
        }
    } catch {
        display.value = "Error";
    }
}

// Play sound for button
function playTone(buttonValue) {
    let toneIndex = toneMap[buttonValue] || 10;
    let audio = new Audio(`sounds/tone${toneIndex}.mp3`);
    audio.currentTime = 0;
    audio.play();
}

// Add sound to all buttons
document.querySelectorAll("#keys button, #equal, .del").forEach(button => {
    button.addEventListener("click", () => {
        playTone(button.textContent.trim());
    });
});
