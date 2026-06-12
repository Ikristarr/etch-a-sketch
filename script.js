const resizeButton = document.querySelector("#resize-button");
const container = document.querySelector("#container");
const clearButton = document.querySelector("#clear-button");

let currentSize = 16;

function createGrid(size) {
  container.innerHTML = "";

  const squareSize = 960 / size;

  for (let i = 0; i < size * size; i++) {
    const square = document.createElement("div");

    square.classList.add("square");

    square.style.width = `${squareSize}px`;
    square.style.height = `${squareSize}px`;

    square.addEventListener("mouseover", () => {
  square.style.backgroundColor = "black";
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