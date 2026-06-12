const resizeButton = document.querySelector("#resize-button");
const container = document.querySelector("#container");
const clearButton = document.querySelector("#clear-button");
const colorButton = document.querySelector("#color-button");

let currentSize = 16;
let colorMode = "black";

function getRandomColor() {
  const red = Math.floor(Math.random() * 256);
  const green = Math.floor(Math.random() * 256);
  const blue = Math.floor(Math.random() * 256);

  return `rgb(${red}, ${green}, ${blue})`;
}
function createGrid(size) {
  container.innerHTML = "";

  const squareSize = 960 / size;

  for (let i = 0; i < size * size; i++) {
    const square = document.createElement("div");

    square.classList.add("square");

    square.style.width = `${squareSize}px`;
    square.style.height = `${squareSize}px`;

    square.addEventListener("mouseover", () => {
  if (colorMode === "black") {
    square.style.backgroundColor = "black";
  } else if (colorMode === "random") {
    square.style.backgroundColor = getRandomColor();
  }
});

container.appendChild(square);
  }
}

createGrid(16);

resizeButton.addEventListener("click", () => {
  const newSize = prompt("Enter number of squares per side. Maximum is 100.");

  if (newSize > 0 && newSize <= 100) {
    currentSize = newSize;
createGrid(currentSize);
  } else {
    alert("Please enter a number between 1 and 100.");
  }
});

clearButton.addEventListener("click", () => {
  createGrid(currentSize);
});

colorButton.addEventListener("click", () => {
  if (colorMode === "black") {
    colorMode = "random";
    colorButton.textContent = "Black Color";
  } else {
    colorMode = "black";
    colorButton.textContent = "Random Color";
  }
});