// Wait for the DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    // Get references to DOM elements
    const number1Input = document.getElementById('number1');
    const number2Input = document.getElementById('number2');
    const addBtn = document.getElementById('addBtn');
    const subtractBtn = document.getElementById('subtractBtn');
    const multiplyBtn = document.getElementById('multiplyBtn');
    const divideBtn = document.getElementById('divideBtn');
    const resultDisplay = document.getElementById('result');
    const errorDisplay = document.getElementById('error');
    
    // Function to validate input numbers
    function validateInputs() {
        const num1 = number1Input.value.trim();
        const num2 = number2Input.value.trim();
        
        // Check if inputs are empty
        if (num1 === '' || num2 === '') {
            showError('Please enter both numbers.');
            return null;
        }
        
        // Convert to numbers and check if they are valid
        const number1 = parseFloat(num1);
        const number2 = parseFloat(num2);
        
        if (isNaN(number1) || isNaN(number2)) {
            showError('Please enter valid numbers.');
            return null;
        }
        
        return { number1, number2 };
    }
    
    // Function to show error message
    function showError(message) {
        errorDisplay.textContent = message;
        errorDisplay.classList.add('show');
        resultDisplay.classList.remove('show');
    }
    
    // Function to show result
    function showResult(result, operation, num1, num2) {
        // Round result to avoid floating point precision issues
        const roundedResult = Math.round(result * 100000000) / 100000000;
        
        resultDisplay.innerHTML = `
            <div>
                <div style="font-size: 1rem; color: #666; margin-bottom: 0.5rem;">
                    ${num1} ${operation} ${num2} =
                </div>
                <div style="font-size: 1.6rem; color: #155724;">
                    ${roundedResult}
                </div>
            </div>
        `;
        resultDisplay.classList.add('show');
        errorDisplay.classList.remove('show');
    }
    
    // Function to perform calculation
    function calculate(operation) {
        const inputs = validateInputs();
        if (!inputs) return;
        
        const { number1, number2 } = inputs;
        let result;
        let operationSymbol;
        
        switch (operation) {
            case 'add':
                result = Math.round((number1 + number2) * 100000000) / 100000000;
                operationSymbol = '+';
                break;
            case 'subtract':
                result = Math.round((number1 - number2) * 100000000) / 100000000;
                operationSymbol = '-';
                break;
            case 'multiply':
                result = Math.round((number1 * number2) * 100000000) / 100000000;
                operationSymbol = '×';
                break;
            case 'divide':
                if (number2 === 0) {
                    showError('Cannot divide by zero.');
                    return;
                }
                result = Math.round((number1 / number2) * 100000000) / 100000000;
                operationSymbol = '÷';
                break;
            default:
                showError('Invalid operation.');
                return;
        }
        
        showResult(result, operationSymbol, number1, number2);
    }
    
    // Add event listeners to operation buttons
    addBtn.addEventListener('click', () => calculate('add'));
    subtractBtn.addEventListener('click', () => calculate('subtract'));
    multiplyBtn.addEventListener('click', () => calculate('multiply'));
    divideBtn.addEventListener('click', () => calculate('divide'));
    
    // Clear error/result when user starts typing
    function clearMessages() {
        errorDisplay.classList.remove('show');
        resultDisplay.classList.remove('show');
    }
    
    number1Input.addEventListener('input', clearMessages);
    number2Input.addEventListener('input', clearMessages);
    
    // Add Enter key support
    function handleEnterKey(event) {
        if (event.key === 'Enter') {
            // Default to addition when Enter is pressed
            calculate('add');
        }
    }
    
    number1Input.addEventListener('keypress', handleEnterKey);
    number2Input.addEventListener('keypress', handleEnterKey);
    
    // Add keyboard shortcuts
    document.addEventListener('keydown', function(event) {
        // Only trigger if not typing in input fields
        if (document.activeElement.tagName !== 'INPUT') {
            switch(event.key) {
                case '+':
                    event.preventDefault();
                    calculate('add');
                    break;
                case '-':
                    event.preventDefault();
                    calculate('subtract');
                    break;
                case '*':
                    event.preventDefault();
                    calculate('multiply');
                    break;
                case '/':
                    event.preventDefault();
                    calculate('divide');
                    break;
            }
        }
    });
});