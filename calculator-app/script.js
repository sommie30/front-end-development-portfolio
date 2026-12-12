const display = document.getElementById("display");
const buttons = document.querySelectorAll(".buttons button");

let currentInput = "";

buttons.forEach(function(button) {
    button.addEventListener("click", function() {
        const value = button.dataset.value;
        const action = button.dataset.action;

        if (action === "clear") {
            currentInput = "";
            display.value = "";
            return;
        }

        if (action === "delete") {
            currentInput = currentInput.slice(0, -1);
            display.value = currentInput;
            return;
        }

        if (action === "calculate") {
            calculateResult();
            return;
        }

        if (value !== undefined) {
            currentInput += value;
            display.value = currentInput;
        }
    });
});

function calculateResult() {
    if (currentInput === "") {
        return;
    }

    // Accept only numbers and basic arithmetic operators
    if (!/^[0-9+\-*/. ]+$/.test(currentInput)) {
        display.value = "Invalid input";
        currentInput = "";
        return;
    }

    // Evaluate the arithmetic expression
    try {
        const result = Function(
            '"use strict"; return (' + currentInput + ')'
        )();

        if (!Number.isFinite(result)) {
            throw new Error("Invalid calculation");
        }

        currentInput = String(
            Number(result.toPrecision(12))
        );

        display.value = currentInput;

    } catch (error) {
        display.value = "Error";
        currentInput = "";
    }
}