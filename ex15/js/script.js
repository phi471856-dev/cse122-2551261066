const expressionEl = document.getElementById("phep-tinh");
const resultEl = document.getElementById("ket-qua");
const keypadEl = document.querySelector(".ban-phim");

let expression = "";
let justEvaluated = false;

function formatDisplay(expr) {
  return expr
    .replace(/\*/g, " × ")
    .replace(/\//g, " ÷ ")
    .replace(/\+/g, " + ")
    .replace(/-/g, " − ")
    .replace(/%/g, " % ")
    .replace(/\s+/g, " ")
    .trim();
}

function updateDisplay(resultText) {
  expressionEl.textContent = formatDisplay(expression);
  if (resultText !== undefined) {
    resultEl.textContent = resultText;
  }
}

function appendValue(value) {
  const isOperator = ["+", "-", "*", "/", "%"].includes(value);

  if (justEvaluated) {
    expression = isOperator ? resultEl.textContent : "";
    justEvaluated = false;
  }

  if (isOperator && expression === "" && value !== "-") {
    return;
  }

  if (isOperator && ["+", "-", "*", "/", "%"].includes(expression.slice(-1))) {
    expression = expression.slice(0, -1) + value;
  } else {
    expression += value;
  }

  updateDisplay();
}

function appendParenthesis() {
  if (justEvaluated) {
    expression = "";
    justEvaluated = false;
  }

  const openCount = (expression.match(/\(/g) || []).length;
  const closeCount = (expression.match(/\)/g) || []).length;
  const lastChar = expression.slice(-1);

  if (openCount > closeCount && /[\d)]/.test(lastChar)) {
    expression += ")";
  } else {
    if (/[\d)]/.test(lastChar)) {
      expression += "*(";
    } else {
      expression += "(";
    }
  }
  updateDisplay();
}

keypadEl.addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (!button) return;

  const { value, action } = button.dataset;
  if (value !== undefined) {
    appendValue(value);
  } else if (action === "paren") {
    appendParenthesis();
  }
});
