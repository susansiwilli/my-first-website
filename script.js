// Find the button and the greeting on the page
const button = document.getElementById("fun-button");
const greeting = document.getElementById("greeting");

// This list holds the different greetings we'll cycle through
const greetings = [
  "Hello, I'm Susan!",
  "Welcome to my first website! 🎉",
  "Future AI Software Developer here! 🤖",
  "Thanks for clicking! 😄"
];

// Keep track of which greeting we're on
let currentIndex = 0;

// When the button is clicked, show the next greeting
button.addEventListener("click", function () {
  currentIndex = currentIndex + 1;

  // If we reach the end of the list, go back to the start
  if (currentIndex >= greetings.length) {
    currentIndex = 0;
  }

  greeting.textContent = greetings[currentIndex];
});