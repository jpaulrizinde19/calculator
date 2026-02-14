const display = document.getElementById('display');
const numberBtns = document.querySelectorAll('.number');
const operatorBtns = document.querySelectorAll('.operator');
const equalsBtn = document.getElementById('equals');
const clearBtn = document.getElementById('clear');

let currentValue = '0';
let firstOperand = null;
let operator = null;
let shouldResetDisplay = false;
function updateDisplay() {
    display.textContent = currentValue;
}

numberBtns.forEach(button => {
    button.addEventListener('click', () => {
        const number = button.textContent;
        if(currentValue === '0' || shouldResetDisplay) {
            currentValue = number;
            shouldResetDisplay = false;
        } else {
            if(number === '.' && currentValue.includes('.')) return;
            currentValue += number;
        }
        updateDisplay();
    });
});

operatorBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        if(operator !== null) {
            calculate();
        }
        firstOperand = currentValue;
        operator = btn.textContent;
        shouldResetDisplay = true;
    });
});

equalsBtn.addEventListener('click', () => {
    if(operator === null || shouldResetDisplay) return;
    calculate();
    operator = null;
});

clearBtn.addEventListener('click', () => {
    currentValue = '0';
    firstOperand = null;
    operator = null;
    shouldResetDisplay = false;
    updateDisplay();
});

function calculate() {
    const a = parseFloat(firstOperand);
    const b = parseFloat(currentValue);
    let result;
    switch (operator) {
        case "+":
            result = a + b;
            break;
        case "-":
            result = a - b;
            break;
        case "x":
            result = a * b;
            break;
        case ":":
            result = b === 0 ? 'Error' : a / b;
            break;
        default:
            return;
    }
    currentValue = result.toString();
    updateDisplay();
    shouldResetDisplay = true;
}