// script.js

// Select display
let display = document.getElementById("display");

// ---------------- BUTTON FUNCTIONS ----------------

// Add value to display
function appendValue(value) {
    display.value += value;
}

// Clear display
function clearDisplay() {
    display.value = "";
}

// Delete last character
function deleteLast() {
    display.value = display.value.slice(0, -1);
}

// Calculate result
function calculate() {

    try {
        display.value = eval(display.value);
    } 
    
    catch (error) {
        display.value = "Error";
    }
}

// ---------------- KEYBOARD SUPPORT ----------------

// Listen for keyboard press
document.addEventListener("keydown", function(event) {

    let key = event.key;

    // Numbers
    if (
        key >= "0" && key <= "9"
    ) {
        appendValue(key);
    }

    // Operators
    else if (
        key === "+" ||
        key === "-" ||
        key === "*" ||
        key === "/" ||
        key === "."
    ) {
        appendValue(key);
    }

    // Enter key for calculation
    else if (key === "Enter") {
        calculate();
    }

    // Backspace key for delete
    else if (key === "Backspace") {
        deleteLast();
    }

    // Escape key for clear
    else if (key === "Escape") {
        clearDisplay();
    }

});