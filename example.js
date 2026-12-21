// SELECTING ITEMS IN HTML DOCUMENT
// getElementById
// we want to be able to select the result element
const resultElement = document.getElementById("result");
const cardElement = document.getElementById("card");
resultElement.textContent = "";
console.log(resultElement.textContent);

// CONTENTS OR AN ELEMENT

// VARIABLES
const priceOfSugar = prompt("Enter the price of Sugar? ");
const qtyOfSugar = prompt("Enter the qty of sugar? ");
const totalPrice = priceOfSugar * qtyOfSugar;

// Data types
// number, string, boolean
const age = 20; //number
const name = "Johnson"; // string
const isMarried = true; //boolean
// String Interpolation
const message = `My name is ${name} and my age is ${age}`;

// Backticks ~~~~~~~~~~~~ `````````
resultElement.textContent = `The total Price of Sugar is ${totalPrice}`;

console.log(totalPrice);

// note Calculators and computer does not solve the problem for you, instead it help you to do what you instruct it to

// TextContent and InnerHTML

// console

// querySelector

// HOW DO WE LISTEN TO EVENTS
