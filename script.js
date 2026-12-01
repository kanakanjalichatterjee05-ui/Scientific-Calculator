"use strict";

/* =========================================================
   1. GET THE ELEMENTS FROM THE PAGE
   ========================================================= */
const inputA = document.getElementById("numA");
const inputB = document.getElementById("numB");
const displayEl = document.getElementById("display");
const expressionEl = document.getElementById("expression");
const resultEl = document.getElementById("result");
const messageEl = document.getElementById("message");
const angleBtn = document.getElementById("angleToggle");
const angleHint = document.getElementById("angleHint");
const historyList = document.getElementById("historyList");
const historyEmpty = document.getElementById("historyEmpty");
const clearHistoryBtn = document.getElementById("clearHistory");
const useResultBtn = document.getElementById("useResult");

/* =========================================================
   2. CALCULATOR STATE (values the program remembers)
   ========================================================= */
let activeInput = inputA;   // the field DEL and π will use
let useDegrees = true;      // true = degrees, false = radians
let lastResult = null;      // last successful result
const history = [];         // recent calculations
const MAX_HISTORY = 8;

/* =========================================================
   3. THE FOUR REQUIRED OPERATIONS
   ========================================================= */
function add(a, b) {
  return a + b;
}

function subtract(a, b) {
  return a - b;
}

function multiply(a, b) {
  return a * b;
}

function divide(a, b) {
  if (b === 0) {
    throw new Error("Cannot divide by zero. Please change the second number.");
  }
  return a / b;
}

// Extra two-number operation
function power(a, b) {
  return Math.pow(a, b);
}

/* =========================================================
   4. HELPER FUNCTIONS
   ========================================================= */

// Turn a number into a clean, readable string
function formatNumber(n) {
  if (n === 0) return "0";
  const abs = Math.abs(n);
  // Very big or very small numbers use scientific notation
  if (abs >= 1e12 || abs < 1e-6) {
    return Number(n.toPrecision(10)).toExponential();
  }
  // Round away tiny floating point errors (0.1 + 0.2 gives 0.3)
  return Number(n.toPrecision(12)).toLocaleString("en-US", {
    maximumFractionDigits: 10
  });
}

// Convert the angle to radians if the calculator is in degree mode
function toRadians(x) {
  return useDegrees ? (x * Math.PI) / 180 : x;
}

function angleUnit() {
  return useDegrees ? "°" : " rad";
}

// sin(180°) should be 0, not 0.0000000000000001
function roundTiny(value) {
  return Math.abs(value) < 1e-12 ? 0 : value;
}

// Make sure a result is a real, finite number (no NaN or Infinity)
function checkResult(value) {
  if (!Number.isFinite(value)) {
    throw new Error("The result is not a real number or is too large.");
  }
  return value;
}

/* =========================================================
   5. READING AND VALIDATING THE INPUTS
   ========================================================= */
function markInvalid(input) {
  input.classList.add("invalid");
}

// A number field is "blank" when it has no text and no bad characters
function isBlank(input) {
  return !input.validity.badInput && input.value.trim() === "";
}

// Read one input, or throw a helpful error message
function readNumber(input, label) {
  if (input.validity.badInput) {
    markInvalid(input);
    throw new Error(label + " is not a valid number. Use digits only.");
  }
  if (input.value.trim() === "") {
    markInvalid(input);
    throw new Error(label + " is blank. Please enter a number.");
  }
  const value = Number(input.value);
  if (!Number.isFinite(value)) {
    markInvalid(input);
    throw new Error(label + " is not a valid number.");
  }
  return value;
}

function readTwoNumbers() {
  if (isBlank(inputA) && isBlank(inputB)) {
    markInvalid(inputA);
    markInvalid(inputB);
    throw new Error("Both fields are blank. Please enter two numbers.");
  }
  const a = readNumber(inputA, "First number");
  const b = readNumber(inputB, "Second number");
  return { a: a, b: b };
}

/* =========================================================
   6. TABLES OF OPERATIONS
   ========================================================= */

// Operations that use BOTH inputs
const twoNumberOps = {
  add:      { run: add,      symbol: "+" },
  subtract: { run: subtract, symbol: "−" },
  multiply: { run: multiply, symbol: "×" },
  divide:   { run: divide,   symbol: "÷" },
  power:    { run: power,    symbol: "^" }
};

// Operations that use ONLY the first input
const oneNumberFns = {
  square: {
    label: function (x) { return "(" + formatNumber(x) + ")²"; },
    run: function (x) { return x * x; }
  },
  cube: {
    label: function (x) { return "(" + formatNumber(x) + ")³"; },
    run: function (x) { return x * x * x; }
  },
  sqrt: {
    label: function (x) { return "√(" + formatNumber(x) + ")"; },
    run: function (x) {
      if (x < 0) throw new Error("Cannot take the square root of a negative number.");
      return Math.sqrt(x);
    }
  },
  reciprocal: {
    label: function (x) { return "1/(" + formatNumber(x) + ")"; },
    run: function (x) {
      if (x === 0) throw new Error("Cannot find the reciprocal of zero.");
      return 1 / x;
    }
  },
  percent: {
    label: function (x) { return formatNumber(x) + "%"; },
    run: function (x) { return x / 100; }
  },
  sin: {
    label: function (x) { return "sin(" + formatNumber(x) + angleUnit() + ")"; },
    run: function (x) { return roundTiny(Math.sin(toRadians(x))); }
  },
  cos: {
    label: function (x) { return "cos(" + formatNumber(x) + angleUnit() + ")"; },
    run: function (x) { return roundTiny(Math.cos(toRadians(x))); }
  },
  tan: {
    label: function (x) { return "tan(" + formatNumber(x) + angleUnit() + ")"; },
    run: function (x) {
      const rad = toRadians(x);
      if (Math.abs(Math.cos(rad)) < 1e-12) {
        throw new Error("tan is undefined at this angle (for example 90°).");
      }
      return roundTiny(Math.tan(rad));
    }
  },
  ln: {
    label: function (x) { return "ln(" + formatNumber(x) + ")"; },
    run: function (x) {
      if (x <= 0) throw new Error("ln needs a number greater than zero.");
      return Math.log(x);
    }
  },
  log: {
    label: function (x) { return "log(" + formatNumber(x) + ")"; },
    run: function (x) {
      if (x <= 0) throw new Error("log needs a number greater than zero.");
      return Math.log10(x);
    }
  },
  factorial: {
    label: function (x) { return formatNumber(x) + "!"; },
    run: function (x) {
      if (x < 0 || !Number.isInteger(x)) {
        throw new Error("Factorial needs a whole number that is 0 or more.");
      }
      if (x > 170) {
        throw new Error("That number is too large for a factorial (maximum is 170).");
      }
      let result = 1;
      for (let i = 2; i <= x; i++) {
        result *= i;
      }
      return result;
    }
  }
};

/* =========================================================
   7. SHOWING RESULTS, ERRORS AND HISTORY
   ========================================================= */
function clearMessage() {
  messageEl.textContent = "";
  displayEl.classList.remove("has-error");
  inputA.classList.remove("invalid");
  inputB.classList.remove("invalid");
}

function showResult(expression, value) {
  lastResult = value;
  expressionEl.textContent = expression;
  resultEl.textContent = formatNumber(value);
  useResultBtn.hidden = false;
  addToHistory(expression + " = " + formatNumber(value));
}

function showError(message) {
  messageEl.textContent = message;
  displayEl.classList.add("has-error");
  expressionEl.innerHTML = "&nbsp;";
  resultEl.textContent = "Error";
}

function addToHistory(text) {
  history.unshift(text);              // newest first
  if (history.length > MAX_HISTORY) history.pop();
  renderHistory();
}

function renderHistory() {
  historyList.innerHTML = "";
  history.forEach(function (text) {
    const li = document.createElement("li");
    li.textContent = text;
    historyList.appendChild(li);
  });
  historyEmpty.hidden = history.length > 0;
}

/* =========================================================
   8. BUTTON ACTIONS
   ========================================================= */
function runTwoNumber(action) {
  const nums = readTwoNumbers();
  const op = twoNumberOps[action];

  if (action === "divide" && nums.b === 0) {
    markInvalid(inputB);              // highlight the zero
  }

  const value = checkResult(op.run(nums.a, nums.b));
  const expression = formatNumber(nums.a) + " " + op.symbol + " " + formatNumber(nums.b);
  showResult(expression, value);
}

function runOneNumber(action) {
  const x = readNumber(inputA, "First number");
  const fn = oneNumberFns[action];
  const value = checkResult(fn.run(x));
  showResult(fn.label(x), value);
}

function insertPi() {
  activeInput.value = String(Math.PI);
  activeInput.classList.remove("invalid");
}

function deleteLast() {
  const input = activeInput;
  if (input.validity.badInput) {
    input.value = "";                 // unreadable text: clear the field
    return;
  }
  let text = input.value.slice(0, -1);
  if (text.endsWith(".")) text = text.slice(0, -1);   // a trailing dot is not valid in a number field
  input.value = text;
}

function clearAll() {
  inputA.value = "";
  inputB.value = "";
  expressionEl.innerHTML = "&nbsp;";
  resultEl.textContent = "0";
  lastResult = null;
  useResultBtn.hidden = true;
  activeInput = inputA;
  inputA.focus();
}

// One function decides what to do for every button
function handleAction(action) {
  try {
    clearMessage();
    if (action === "clear") {
      clearAll();
    } else if (action === "delete") {
      deleteLast();
    } else if (action === "pi") {
      insertPi();
    } else if (twoNumberOps[action]) {
      runTwoNumber(action);
    } else if (oneNumberFns[action]) {
      runOneNumber(action);
    }
  } catch (error) {
    showError(error.message);
  }
}

/* =========================================================
   9. CONNECT EVERYTHING TO THE PAGE
   ========================================================= */

// Every button with a data-action attribute
document.querySelectorAll("[data-action]").forEach(function (button) {
  button.addEventListener("click", function () {
    handleAction(button.dataset.action);
  });
});

// Remember which field was used last, and clear errors when typing
[inputA, inputB].forEach(function (input) {
  input.addEventListener("focus", function () {
    activeInput = input;
  });
  input.addEventListener("input", function () {
    input.classList.remove("invalid");
    messageEl.textContent = "";
    displayEl.classList.remove("has-error");
  });
});

// Degrees / radians switch
angleBtn.addEventListener("click", function () {
  useDegrees = !useDegrees;
  angleBtn.textContent = useDegrees ? "Angle: DEG" : "Angle: RAD";
  angleHint.textContent = useDegrees
    ? "sin, cos and tan use degrees. Tap the Angle button to use radians."
    : "sin, cos and tan use radians. Tap the Angle button to use degrees.";
});

// Put the last result into the first field for repeated calculations
useResultBtn.addEventListener("click", function () {
  if (lastResult !== null) {
    clearMessage();
    inputA.value = String(lastResult);
    activeInput = inputA;
  }
});

clearHistoryBtn.addEventListener("click", function () {
  history.length = 0;
  renderHistory();
});

renderHistory();
