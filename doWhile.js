// Do While Loop runs the code block first then checks the condition

// Counter with do-while loop
let counter = 0; 
do{
    console.log(`Counter Value: ${counter}`);
    counter ++; 
}
while (counter <= 5); 


// Code block runs first
// Example -02 

let userAge = 20;
do{
    console.log("This message runs no matter what!");
}
while (userAge < 18);


// Access Checker
// Example - 03 

let password = "";
let attempts = 0;
const correctPassword = "cat123";
const attemptList = ["dog", "fish", "cat123"]; // simulated guesses

do {
  password = attemptList[attempts];
  attempts++;
  console.log(`Attempt ${attempts}: trying password "${password}"`);
} while (password !== correctPassword);

console.log("Access granted!");