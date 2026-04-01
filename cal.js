// Simple Calculator Functions
function add(a, b) {
  return a + b;
}

function subtract(a, b) {
  return a - b;
}

function multiply(a, b) {
  return a * b;
}

function divide(a, b) {
  if (b === 0) {
    throw new Error('Cannot divide by zero');
  }
  return a / b;
}

// Demo usage
console.log('Simple Calculator Demo:');
console.log('2 + 3 =', add(2, 3));
console.log('10 - 4 =', subtract(10, 4));
console.log('5 * 6 =', multiply(5, 6));
console.log('20 / 4 =', divide(20, 4));

// Export functions for use in other files
module.exports = {
  add,
  subtract,
  multiply,
  divide
};