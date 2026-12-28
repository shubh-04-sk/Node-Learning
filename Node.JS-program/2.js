// Build a small 'type conversion quiz' — take user input (string) via `readline`, convert it to a number, and do maths on it

const readline = require("readline");

// Create readline interface
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

console.log("===== Type Conversion Quiz =====");

rl.question("Enter a number: ", (input) => {
  // Convert string input into a number
  const number = Number(input);

  // Validate input
  if (input.trim() === "" || Number.isNaN(number)) {
    console.log("Please enter a valid number!");
  } else {
    console.log("\nYour Results:");

    // Perform mathematical operations
    console.log("Original Input:", input);
    console.log("Converted Number:", number);
    console.log("Addition (+10):", number + 10);
    console.log("Subtraction (-5):", number - 5);
    console.log("Multiplication (*2):", number * 2);
    console.log("Division (/2):", number / 2);

    // Check data types
    console.log("\nData Types:");
    console.log("Before Conversion:", typeof input);
    console.log("After Conversion:", typeof number);
  }

  rl.close();
});
