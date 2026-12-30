const displayEl = document.getElementById("display");
const expressionEl = document.getElementById("expression");
const keysEl = document.querySelector(".keys");

let currentInput = "0";
let shouldReset = false;

function updateDisplay() {
    displayEl.value = currentInput;
}

function appendValue(val) {
    if (shouldReset && /[0-9.]/.test(val)) {
        currentInput = val === "." ? "0." : val;
        shouldReset = false;
        updateDisplay();
        return;
    }

    shouldReset = false;
    if (currentInput === "0" && /[0-9]/.test(val)) {
        currentInput = val;
    } else {
        currentInput += val;
    }
    updateDisplay();
}

function clearAll() {
    currentInput = "0";
    expressionEl.textContent = "";
    shouldReset = false;
    updateDisplay();
}

function backspace() {
    if (currentInput.length <= 1 || currentInput === "Error") {
        currentInput = "0";
    } else {
        currentInput = currentInput.slice(0, -1);
    }
    updateDisplay();
}

function calculate() {
    const expr = currentInput;
    try {
        if (!/^[0-9+\-*/%.()\s]+$/.test(expr)) {
            throw new Error("Invalid input");
        }
        const result = Function(`"use strict"; return (${expr})`)();
        if (!Number.isFinite(result)) {
            throw new Error("Math error");
        }
        const formatted = Number(result.toFixed(10)).toString();
        expressionEl.textContent = `${expr} =`;
        currentInput = formatted;
        shouldReset = true;
        updateDisplay();

        if (typeof window.addHistoryEntry === "function") {
            window.addHistoryEntry(expr, formatted);
        }
    } catch {
        currentInput = "Error";
        shouldReset = true;
        updateDisplay();
    }
}

keysEl.addEventListener("click", (e) => {
    const btn = e.target.closest("button");
    if (!btn) return;

    const { value, action } = btn.dataset;
    if (value !== undefined) appendValue(value);
    else if (action === "clear") clearAll();
    else if (action === "backspace") backspace();
    else if (action === "calculate") calculate();
});

document.addEventListener("keydown", (e) => {
    if (/^[0-9+\-*/%.]$/.test(e.key)) {
        appendValue(e.key);
    } else if (e.key === "Enter" || e.key === "=") {
        e.preventDefault();
        calculate();
    } else if (e.key === "Backspace") {
        backspace();
    } else if (e.key === "Escape") {
        clearAll();
    }
});