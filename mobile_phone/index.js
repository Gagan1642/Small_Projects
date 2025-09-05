 // Variables for calculator
 let displayValue = '0';
 let firstOperand = null;
 let operator = null;
 let waitingForSecondOperand = false;
 
 // Function to show different apps
 function showApp(app) {
     // Hide all apps
     document.getElementById('home-screen').style.display = 'none';
     document.getElementById('calculator-app').style.display = 'none';
     document.getElementById('weather-app').style.display = 'none';
     document.getElementById('notes-app').style.display = 'none';
     
     // Show selected app
     if (app === 'home') {
         document.getElementById('home-screen').style.display = 'grid';
         document.querySelector('.dock').style.display = 'flex';
     } else if (app === 'calculator') {
         document.getElementById('calculator-app').style.display = 'flex';
         document.querySelector('.dock').style.display = 'none';
     } else if (app === 'weather') {
         document.getElementById('weather-app').style.display = 'flex';
         document.querySelector('.dock').style.display = 'none';
     } else if (app === 'notes') {
         document.getElementById('notes-app').style.display = 'flex';
         document.querySelector('.dock').style.display = 'none';
     }
 }
 
 // Calculator functions
 function updateDisplay() {
     const display = document.querySelector('.calculator-display');
     display.textContent = displayValue;
 }
 
 function clearCalculator() {
     displayValue = '0';
     firstOperand = null;
     operator = null;
     waitingForSecondOperand = false;
     updateDisplay();
 }
 
 function appendNumber(number) {
     if (waitingForSecondOperand) {
         displayValue = number;
         waitingForSecondOperand = false;
     } else {
         displayValue = displayValue === '0' ? number : displayValue + number;
     }
     updateDisplay();
 }
 
 function appendDecimal() {
     if (waitingForSecondOperand) {
         displayValue = '0.';
         waitingForSecondOperand = false;
     } else if (!displayValue.includes('.')) {
         displayValue += '.';
     }
     updateDisplay();
 }
 
 function toggleSign() {
     displayValue = String(-parseFloat(displayValue));
     updateDisplay();
 }
 
 function percentage() {
     displayValue = String(parseFloat(displayValue) / 100);
     updateDisplay();
 }
 
 function setOperator(nextOperator) {
     const inputValue = parseFloat(displayValue);
     
     if (firstOperand === null) {
         firstOperand = inputValue;
     } else if (operator) {
         const result = calculate();
         displayValue = String(result);
         firstOperand = result;
     }
     
     waitingForSecondOperand = true;
     operator = nextOperator;
     updateDisplay();
 }
 
 function calculate() {
     if (operator === null || waitingForSecondOperand) {
         return parseFloat(displayValue);
     }
     
     const secondOperand = parseFloat(displayValue);
     let result = 0;
     
     switch (operator) {
         case '+':
             result = firstOperand + secondOperand;
             break;
         case '-':
             result = firstOperand - secondOperand;
             break;
         case '*':
             result = firstOperand * secondOperand;
             break;
         case '/':
             result = firstOperand / secondOperand;
             break;
     }
     
     displayValue = String(result);
     operator = null;
     firstOperand = result;
     waitingForSecondOperand = true;
     updateDisplay();
     return result;
 }
 














 