// // Practice Questions for Topics

// // - Variables (let, const and var)
// // - datatypes
// // - strings
// // - number and math

// // ----------------- Question 01 -----------------

// // Create:
// // A const variable called country and store your country name.
// // A let variable called age and store your age.
// // Print both using console.log().

// const country = "Pakistan";
// let age = 21;

// console.log(country);
// console.log(age);


// // ----------------- Question 02 -----------------

// // Create variables:
// // let name = "Ali"
// // let marks = 85
// // let isPassed = true

// // Print the type of each variable using:
// // typeof


// let name = "Ali"
// let marks = 85
// let isPassed = true

// console.log(typeof(name));
// console.log(typeof(marks));
// console.log(typeof(isPassed));



// // ----------------- Question 03 -----------------
// // Create two numbers:

// // let num1 = 10
// // let num2 = 3

// // Print:

// // Addition
// // Subtraction
// // Multiplication
// // Division
// // Remainder

// let num1 = 10;
// let num2 = 3;

// console.log(num1 + num2);
// console.log(num1 - num2);
// console.log(num1 * num2);
// console.log(num1 / num2);
// console.log(num1 % num2);


// // ----------------- Question 04 -----------------

// // Create a variable:
// // let message = "JavaScript is powerful"

// // Print:

// // The length of the string
// // The first character
// // The last character

// let message = "Javascript is powerful"

// console.log(message.length);
// console.log(message[0]);
// console.log(message[message.length - 1]);



// // ----------------- Question 05 -----------------

// // Create a string:
// // let city = "karachi"

// // Convert it to:

// // UPPERCASE
// // lowercase (after converting to uppercase)

// let city = "Skardu";

// console.log(city.toUpperCase());
// console.log(city.toLowerCase());



// // ----------------- Question 06 -----------------

// // Create:

// // let name = "Mohsin"
// // let age = 21

// // Print this sentence using template literals:

// // My name is Mohsin and I am 21 years old.

// let name = "Mohsin Ali"
// let age = 21

// console.log(`My name is ${name} and I am ${age} years old.`);



// // ----------------- Question 07 -----------------

// // Generate a random number between 1 and 10.

// console.log(Math.floor( Math.random() * 10) + 1);



// // ----------------- Question 08 -----------------

// // let num = 5.78
// // Print:

// // Rounded value
// // Floor value
// // Ceil value

// let num = 7.99

// console.log(Math.round(num));
// console.log(Math.floor(num));
// console.log(Math.ceil(num));



// // ----------------- Question 09 -----------------

// // Take this number:

// // let price = 250.75

// // Add 10% tax and print the final price.

// let price = 250.75

// let tax = price * 0.10

// console.log( +(price + tax).toFixed(2));
// // or 
// console.log( Number((price + tax).toFixed(2)));



// // ----------------- Question 10 -----------------

// // Create a small program:

// // Store your name
// // Store your birth year
// // Calculate your current age (use 2026)

// // Print:

// // Hello Mohsin, you are 21 years old.

// const name = "Mohsin"
// const birthYear = 2005

// let age = 2026 - 2005

// console.log(`Hello ${name}, you are ${age} years old.`);