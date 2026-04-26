// Get the display element
const display = document.getElementById('display');

// Initialize current expression
let currentExpression = '';

/**
 * Append a number to the display
 * @param {string} number - The number to append
 */
function appendNumber(number) {
    // Prevent multiple decimal points
    if (number === '.' && currentExpression.includes('.')) {
        return;
    }
    
    currentExpression += number;
    updateDisplay();
}

/**
 * Append an operator to the expression
 * @param {string} operator - The operator (+, -, *, /)
 */
function appendOperator(operator) {
    // Prevent operator at the beginning
    if (currentExpression === '') {
        return;
    }
    
    // Prevent multiple operators in a row
    const lastChar = currentExpression[currentExpression.length - 1];
    if (['+', '-', '*', '/'].includes(lastChar)) {
        return;
    }
    
    currentExpression += operator;
    updateDisplay();
}

/**
 * Calculate the square of the current number
 */
function squareNumber() {
    if (currentExpression === '') {
        return;
    }
    
    try {
        const lastNumber = getLastNumber();
        if (lastNumber !== null) {
            const squared = Math.pow(lastNumber, 2);
            currentExpression = currentExpression.replace(/[\d.]+$/, squared);
            updateDisplay();
        }
    } catch (error) {
        display.value = 'Error';
    }
}

/**
 * Calculate the cube of the current number
 */
function cubeNumber() {
    if (currentExpression === '') {
        return;
    }
    
    try {
        const lastNumber = getLastNumber();
        if (lastNumber !== null) {
            const cubed = Math.pow(lastNumber, 3);
            currentExpression = currentExpression.replace(/[\d.]+$/, cubed);
            updateDisplay();
        }
    } catch (error) {
        display.value = 'Error';
    }
}

/**
 * Extract the last number from the expression
 * @returns {number|null} - The last number or null
 */
function getLastNumber() {
    const matches = currentExpression.match(/[\d.]+$/);
    return matches ? parseFloat(matches[0]) : null;
}

/**
 * Clear the entire display and expression
 */
function clearDisplay() {
    currentExpression = '';
    updateDisplay();
}

/**
 * Delete the last character from the expression
 */
function deleteLast() {
    if (currentExpression.length > 0) {
        currentExpression = currentExpression.slice(0, -1);
        updateDisplay();
    }
}

/**
 * Calculate and display the result
 */
function calculateResult() {
    if (currentExpression === '') {
        return;
    }
    
    try {
        // Evaluate the expression
        const result = Function('"use strict"; return (' + currentExpression + ')')();
        
        // Check if result is valid
        if (isFinite(result)) {
            // Round to avoid floating point issues
            const roundedResult = Math.round(result * 100000000) / 100000000;
            currentExpression = roundedResult.toString();
            updateDisplay();
        } else {
            display.value = 'Invalid';
            currentExpression = '';
        }
    } catch (error) {
        display.value = 'Error';
        currentExpression = '';
    }
}

/**
 * Update the display with current expression
 */
function updateDisplay() {
    display.value = currentExpression || '0';
}

/**
 * Handle keyboard input
 */
document.addEventListener('keydown', function(event) {
    const key = event.key;
    
    // Number keys
    if (key >= '0' && key <= '9') {
        appendNumber(key);
    }
    
    // Decimal point
    if (key === '.') {
        appendNumber('.');
    }
    
    // Operators
    if (key === '+') {
        appendOperator('+');
    }
    if (key === '-') {
        appendOperator('-');
    }
    if (key === '*') {
        appendOperator('*');
    }
    if (key === '/') {
        event.preventDefault(); // Prevent browser search
        appendOperator('/');
    }
    
    // Enter key for equals
    if (key === 'Enter') {
        event.preventDefault();
        calculateResult();
    }
    
    // Backspace for delete last
    if (key === 'Backspace') {
        event.preventDefault();
        deleteLast();
    }
    
    // Escape for clear
    if (key === 'Escape') {
        clearDisplay();
    }
});

// Initialize display on page load
window.addEventListener('load', function() {
    updateDisplay();
});
