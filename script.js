const display = document.getElementById("display");
const themeToggleBtn = document.getElementById("theme-toggle");
const historyDiv = document.getElementById("history");

let current = "0";

function updateDisplay(flash = false) {
  display.textContent = current;

  if (flash) {
    display.classList.remove("flash");
    void display.offsetWidth;
    display.classList.add("flash");
  }
}

function appendValue(value) {
  if (current === "0" && value !== "." && value !== "%") {
    current = value;
  } else {
    current += value;
  }
  updateDisplay(true);
}

function clearDisplay() {
  current = "0";
  updateDisplay(true);
  historyDiv.textContent = "";
}

function deleteLast() {
  if (current.length === 1) {
    current = "0";
  } else {
    current = current.slice(0, -1);
  }
  updateDisplay(true);
}

function calculate() {
  try {
    let expression = current.replace(/÷/g, "/").replace(/×/g, "*");
    expression = expression.replace(/(\d+)%/g, "($1/100)");
    const result = eval(expression);

    historyDiv.textContent = current + " = " + result;

    current = String(result);
    updateDisplay(true);
  } catch {
    current = "Error";
    updateDisplay(true);
    setTimeout(() => {
      current = "0";
      updateDisplay(true);
      historyDiv.textContent = "";
    }, 800);
  }
}

document.querySelectorAll(".buttons button").forEach((btn) => {
  const value = btn.getAttribute("data-value");
  const action = btn.getAttribute("data-action");

  btn.addEventListener("click", () => {
    if (value) {
      appendValue(value);
    } else if (action === "clear") {
      clearDisplay();
    } else if (action === "delete") {
      deleteLast();
    } else if (action === "equal") {
      calculate();
    }
  });
});

themeToggleBtn.addEventListener("click", () => {
  document.body.classList.toggle("cool-theme");
  themeToggleBtn.textContent = document.body.classList.contains("cool-theme")
    ? "❄️ Theme"
    : "🔥 Theme";
});

window.addEventListener("keydown", (e) => {
  const key = e.key;

  if ("0123456789+-*/.%".includes(key)) {
    appendValue(key);
  }
  if (key === "Enter") {
    e.preventDefault();
    calculate();
  }
  if (key === "Backspace") {
    e.preventDefault();
    deleteLast();
  }
  if (key === "Escape") {
    clearDisplay();
  }
});

updateDisplay(false);
