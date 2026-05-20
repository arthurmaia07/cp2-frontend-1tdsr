const display = document.getElementById('result');
let currentInput = '';

function updateDisplay() {
    display.value = currentInput || '0';
}

function digit(value) {
    const lastChar = currentInput.slice(-1);
    const operators = ['+', '-', 'x', '/'];

    if (operators.includes(value)) {
        if (currentInput === '' && value === '-') {
            currentInput += value;
            updateDisplay();
            return;
        }
        if (currentInput === '' || operators.includes(lastChar)) {
            return;
        }
    }

    currentInput += value;
    updateDisplay();
}

function addFloat() {
    const parts = currentInput.split(/[\+\-x\/]/);
    const lastPart = parts[parts.length - 1];

    if (!lastPart.includes('.')) {
        if (lastPart === '') {
            currentInput += '0.';
        } else {
            currentInput += '.';
        }
        updateDisplay();
    }
}

function clearAll() {
    currentInput = '';
    updateDisplay();
}

function equals() {
    if (!currentInput) return;

    const lastChar = currentInput.slice(-1);
    if (['+', '-', 'x', '/'].includes(lastChar)) {
        return;
    }

    try {
        let expression = currentInput.replace(/x/g, '*');
        let result = Function(`"use strict"; return (${expression})`)();
        
        currentInput = String(result);
        updateDisplay();
    } catch (error) {
        display.value = "Erro";
        currentInput = '';
    }
}

window.addEventListener('keydown', (event) => {
    const key = event.key;

    if (key >= '0' && key <= '9') {
        digit(key);
    } else if (key === '+') {
        digit('+');
    } else if (key === '-') {
        digit('-');
    } else if (key === '*') {
        digit('x');
    } else if (key === '/') {
        event.preventDefault();
        digit('/');
    } else if (key === '.' || key === ',') {
        addFloat();
    } else if (key === 'Enter' || key === '=') {
        event.preventDefault();
        equals();
    } else if (key === 'Escape' || key === 'c' || key === 'C') {
        clearAll();
    } else if (key === 'Backspace') {
        currentInput = currentInput.slice(0, -1);
        updateDisplay();
    }
});

updateDisplay();