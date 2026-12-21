// Selectimng elemnts
// getElementById and querySelector

const resultElement = document.getElementById("result");
const formElement = document.getElementById("form");
const yearInputElement = document.getElementById("year");
const clickMeButton = document.getElementById("clickMeButton");
const errorBox = document.getElementById("error");
const darkModeBtn = document.getElementById("darkBtn");
const lightModeBtn = document.getElementById("lightBtn");
const body = document.body;
// hide the message
resultElement.textContent = "";
errorBox.style.display = "none";

// conditional operators
//go to town and get for me Tea or Soda => Tea || soda
//go to town and get for me Tea and Chapati => Tea && soda
// > < >= <=

let mode = localStorage.getItem("state") || "light";
console.log(mode);

body.classList.add(mode);

// ACCESS THEIR CONTENT VIA (textContent, innerHTML and value)
//Value is only for the form inputs

// You need to clearly define the purpose of the app

// I need to be able to Calculate the age of a person given the the birth Year

// You need to be able to solve this problem on paper, either mathmatically or else

// age  = currentYear - birthYear

// select elements from html doc to js
// how to get data from js to HTML

// camelCasing when naming variables eg myName
// snake Casing eg my_name
// pascal casing eg MyName

// parameters eg age = currentYear - birthYear; are the things we require to be able to do that thing

// functions
//remote [ play , pause, next]
//phones [ call , message]
// function is a block of instructions to achieve a given task

// callPerson(phoneNumber)
// cookRolex(eggs,chapat) // calling or invoking a function

// function cookRolex(eggs,chapat){
//   mix the eggs
//   fry nwith a chapat
// }

console.log(clickMeButton);

// EVENTS AND EVENT LISTENERS

clickMeButton.addEventListener("click", function () {
  console.log("BUTTON CLICKED");
});

// FORMS
//By default when a form is clicked , it tends to submit the data immediately
formElement.addEventListener("submit", function (event) {
  event.preventDefault(); //stops the form default behaviour
  const currentYear = 2026;
  const birthYear = yearInputElement.value;

  // the characters have to be 4
  if (birthYear.length > 4) {
    // show the error
    errorBox.style.display = "block";
    return;
  }
  console.log(birthYear.length);
  const age = currentYear - birthYear;
  // string interpolation (need to combine strings and variabes)
  const message = `You are ${age} years old`;
  resultElement.textContent = message;
  console.log("FORM SUBMITEED");
});

// Our goal is to implement the dark toggle by adding and removing the dark class on the body

// types of variables [ static variables and dynamic ]

darkModeBtn.addEventListener("click", function () {
  body.classList.add("dark");
  mode = "dark";

  // add items to the localstorage key and vale
  localStorage.setItem("state", mode);

  //get items from local storage

  //remove items from localstorage
});
lightModeBtn.addEventListener("click", function () {
  body.classList.remove("dark");
  mode = "light";

  // add items to the localstorage key and vale
  localStorage.setItem("state", mode);
});
