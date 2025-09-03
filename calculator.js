let currentInput = "";
let currentOperation = "";
let previousInput = "";

//selects all buttons with class .button that are NUMBERS buttons and pass the numbers to appendNumber();
document.querySelectorAll(".button").forEach((button) => {
  button.addEventListener("click", () => {
    appendNumber(button.textContent);
  });
});

function appendNumber(number) {
  currentInput += number;
  document.getElementById(
    "display"
  ).value = `${previousInput} ${currentOperation} ${currentInput}`;
}

// select button with class .button-clear and call the clearDisplay();
document.querySelector(".button-clear").addEventListener("click", () => {
  clearDisplay();
});
function clearDisplay() {
  currentInput = "";
  currentOperation = "";
  previousInput = "";
  document.getElementById("display").value = currentInput;
}

//select button with class .button-delete and call deleteDisplay()
document.querySelector(".button-delete").addEventListener("click", () => {
  deleteDisplay();
});
function deleteDisplay() {
  if (currentInput.length > 0) {
    currentInput = currentInput.slice(0, -1);
  } else if (currentOperation !== "") {
    currentOperation = "";
  } else if (previousInput.length > 0) {
    previousInput = previousInput.slice(0, -1);
  }
  document.getElementById(
    "display"
  ).value = `${previousInput} ${currentOperation} ${currentInput}`;
}

// select all buttons with class .button-operator that are operators buttons and pass the operators to appendOperation();
document.querySelectorAll(".button-operator").forEach((button) => {
  button.addEventListener("click", () => {
    appendOperation(button.textContent);
  });
});

function appendOperation(operation) {
  if (currentInput === "") return;
  if (previousInput !== "") {
    calculate();
  }
  currentOperation = operation;
  previousInput = currentInput;
  currentInput = "";
  document.getElementById(
    "display"
  ).value = `${previousInput} ${currentOperation}`;
}

// select button with class .button-equal and call the calculate();
document.querySelector(".button-equal").addEventListener("click", () => {
  calculate();
});

function calculate() {
  if (currentInput === "" || previousInput === "") return;
  let results;
  let prev = parseFloat(previousInput);
  let current = parseFloat(currentInput);

  switch (currentOperation) {
    case "+":
      results = prev + current;
      break;
    case "-":
      results = prev - current;
      break;
    case "*":
      results = prev * current;
      break;
    case "/":
      if (current === 0) {
        alert("Cannot divide a number by zero");
        return;
      }
      results = prev / current;
      break;
    default:
      return;
  }
  currentInput = results.toString();
  currentOperation = "";
  previousInput = "";
  document.getElementById("display").value = currentInput;
}
