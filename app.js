const body = document.body;
const form = document.getElementById("form");

// form elelements
const title = document.getElementById("title");
const originalPrice = document.getElementById("originalPrice");
const discountPrice = document.getElementById("discountPrice");
const image = document.getElementById("image");

// Arrays and Objects

const colors = ["red", "black", "green"];
const numbers = [1, 2, 3, 4];

//IF YOU 4 items in array , you will jave 3 positions
// if you have n items, p = n -1

const randomIndex = Math.floor(Math.random() * colors.length);

body.style.backgroundColor = colors[randomIndex];

// count items in an array
// console.log(numbers.length);
// access items in an arr
// We access items by Position starting from  0
console.log(randomIndex);
// add items

const laptop = {
  name: "HP laptop",
  price: 500000,
  image: "",
};
const friend = {
  name: "Jb",
  course: "Computer science",
  isMarried: true,
};

const topSellingItems = [
  {
    image:
      "https://ug.jumia.is/unsafe/fit-in/300x300/filters:fill(white)/product/56/0096952/1.jpg?7932",
    originalPrice: 25000,
    discountPrice: 15000,
    title: "Pacolator",
  },
  {
    image:
      "https://ug.jumia.is/unsafe/fit-in/300x300/filters:fill(white)/product/75/7558952/1.jpg?9655",
    originalPrice: 50000,
    discountPrice: 30000,
    title: "Flat Iron",
  },
  {
    image:
      "https://ug.jumia.is/unsafe/fit-in/300x300/filters:fill(white)/product/75/3332062/1.jpg?9053",
    originalPrice: 80000,
    discountPrice: 45000,
    title: "Blender",
  },
];

form.addEventListener("submit", function (event) {
  event.preventDefault();

  const formItem = {
    image: image.value,
    originalPrice: originalPrice.value,
    discountPrice: discountPrice.value,
    title: title.value,
  };
  topSellingItems.push(formItem);
  // JS OBJE NOTATION

  // localStorage.setItem("items", JSON.stringify(topSellingItems));

  console.log(topSellingItems);
});
// console.log();
// console.log(topSellingItems);
