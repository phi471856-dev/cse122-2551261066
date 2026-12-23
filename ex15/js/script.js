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

function clearAll() {
  expression = "";
  justEvaluated = false;
  updateDisplay("0");
}

function tokenize(expr) {
  const tokens = [];
  let i = 0;
  while (i < expr.length) {
    const ch = expr[i];
    if (ch === " ") {
      i++;
      continue;
    }
    if (/\d|\./.test(ch)) {
      let num = "";
      while (i < expr.length && /[\d.]/.test(expr[i])) {
        num += expr[i++];
      }
      if ((num.match(/\./g) || []).length > 1) {
        throw new Error("Invalid number");
      }
      tokens.push({ type: "num", value: parseFloat(num) });
      continue;
    }
    if (ch === "-" && (tokens.length === 0 || ["op", "lparen"].includes(tokens[tokens.length - 1].type))) {
      let num = "-";
      i++;
      while (i < expr.length && /[\d.]/.test(expr[i])) {
        num += expr[i++];
      }
      if (num === "-") {
        tokens.push({ type: "op", value: "-" });
      } else {
        tokens.push({ type: "num", value: parseFloat(num) });
      }
      continue;
    }
    if (["+", "-", "*", "/", "%"].includes(ch)) {
      tokens.push({ type: "op", value: ch });
    } else if (ch === "(") {
      tokens.push({ type: "lparen" });
    } else if (ch === ")") {
      tokens.push({ type: "rparen" });
    } else {
      throw new Error("Unexpected token");
    }
    i++;
  }
  return tokens;
}

function evaluateExpression(expr) {
  const tokens = tokenize(expr);
  let pos = 0;

  function parseExpr() {
    let left = parseTerm();
    while (pos < tokens.length && tokens[pos].type === "op" && ["+", "-"].includes(tokens[pos].value)) {
      const op = tokens[pos++].value;
      const right = parseTerm();
      left = op === "+" ? left + right : left - right;
    }
    return left;
  }

  function parseTerm() {
    let left = parseFactor();
    while (pos < tokens.length && tokens[pos].type === "op" && ["*", "/", "%"].includes(tokens[pos].value)) {
      const op = tokens[pos++].value;
      const right = parseFactor();
      if ((op === "/" || op === "%") && right === 0) {
        throw new Error("Division by zero");
      }
      if (op === "*") left *= right;
      else if (op === "/") left /= right;
      else left %= right;
    }
    return left;
  }

  function parseFactor() {
    const token = tokens[pos];
    if (!token) throw new Error("Unexpected end");
    if (token.type === "num") {
      pos++;
      return token.value;
    }
    if (token.type === "lparen") {
      pos++;
      const val = parseExpr();
      if (!tokens[pos] || tokens[pos].type !== "rparen") {
        throw new Error("Missing closing parenthesis");
      }
      pos++;
      return val;
    }
    throw new Error("Unexpected token");
  }

  const result = parseExpr();
  if (pos < tokens.length) throw new Error("Trailing tokens");
  return Number.isInteger(result) ? result : parseFloat(result.toFixed(10));
}

function calculateResult() {
  if (!expression) return;
  try {
    const result = evaluateExpression(expression);
    updateDisplay(String(result));
    justEvaluated = true;
  } catch {
    updateDisplay("Lỗi");
    justEvaluated = true;
  }
}

keypadEl.addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (!button) return;

  const { value, action } = button.dataset;
  if (value !== undefined) {
    appendValue(value);
  } else if (action === "paren") {
    appendParenthesis();
  } else if (action === "clear") {
    clearAll();
  } else if (action === "equal") {
    calculateResult();
  }
});

function backspace() {
  if (justEvaluated) {
    clearAll();
    return;
  }
  expression = expression.slice(0, -1);
  updateDisplay(expression === "" ? "0" : undefined);
}

document.addEventListener("keydown", (event) => {
  const { key } = event;
  if (/^[0-9.]$/.test(key) || ["+", "-", "*", "/", "%"].includes(key)) {
    appendValue(key);
  } else if (key === "(" || key === ")") {
    if (justEvaluated) {
      expression = "";
      justEvaluated = false;
    }
    expression += key;
    updateDisplay();
  } else if (key === "Enter" || key === "=") {
    event.preventDefault();
    calculateResult();
  } else if (key === "Backspace") {
    backspace();
  } else if (key === "Escape") {
    clearAll();
  }
});
