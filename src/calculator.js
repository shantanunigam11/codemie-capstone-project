(function (global) {
  "use strict";

  const OPERATORS = new Set(["+", "-", "*", "/"]);
  const OPERATOR_LABELS = {
    "+": "+",
    "-": "−",
    "*": "×",
    "/": "÷",
  };

  function isDigit(value) {
    return /^[0-9]$/.test(value);
  }

  function isOperator(value) {
    return OPERATORS.has(value);
  }

  function isBinaryOperatorAtEnd(expression) {
    if (!expression) {
      return false;
    }
    const last = expression[expression.length - 1];
    return isOperator(last) && !isUnaryMinusAtEnd(expression);
  }

  function isUnaryMinusAtEnd(expression) {
    if (!expression || expression[expression.length - 1] !== "-") {
      return false;
    }
    return expression.length === 1 || isOperator(expression[expression.length - 2]);
  }

  function activeNumber(expression) {
    let index = expression.length - 1;
    while (index >= 0) {
      const current = expression[index];
      if (isOperator(current)) {
        if (current === "-" && (index === 0 || isOperator(expression[index - 1]))) {
          index -= 1;
          continue;
        }
        break;
      }
      index -= 1;
    }
    return expression.slice(index + 1);
  }

  function formatExpression(expression) {
    if (!expression) {
      return "0";
    }
    return expression
      .split("")
      .map((character) => OPERATOR_LABELS[character] || character)
      .join("");
  }

  function formatNumber(value) {
    if (!Number.isFinite(value)) {
      throw new Error("Result is not a finite number.");
    }
    if (Object.is(value, -0)) {
      return "0";
    }
    if (Number.isInteger(value)) {
      return String(value);
    }
    const rounded = Math.round((value + Math.sign(value) * Number.EPSILON) * 1e12) / 1e12;
    if (Math.abs(rounded) >= 1e12 || (Math.abs(rounded) > 0 && Math.abs(rounded) < 1e-9)) {
      return rounded.toPrecision(12).replace(/\.?0+e/, "e");
    }
    return rounded.toFixed(12).replace(/\.?0+$/, "");
  }

  function tokenize(expression) {
    const tokens = [];
    let index = 0;

    while (index < expression.length) {
      const current = expression[index];
      const unaryMinus = current === "-" && (index === 0 || isOperator(expression[index - 1]));

      if (isDigit(current) || current === "." || unaryMinus) {
        let numberText = "";
        let decimalCount = 0;

        if (unaryMinus) {
          numberText += "-";
          index += 1;
        }

        while (index < expression.length && (isDigit(expression[index]) || expression[index] === ".")) {
          if (expression[index] === ".") {
            decimalCount += 1;
          }
          numberText += expression[index];
          index += 1;
        }

        if (numberText === "-" || numberText === "." || numberText === "-." || decimalCount > 1) {
          throw new Error("Enter a complete number.");
        }
        tokens.push(Number(numberText));
        continue;
      }

      if (isOperator(current)) {
        tokens.push(current);
        index += 1;
        continue;
      }

      throw new Error("Unsupported calculator input.");
    }

    if (tokens.length === 0 || typeof tokens[tokens.length - 1] === "string") {
      throw new Error("Enter a complete expression.");
    }
    return tokens;
  }

  function evaluateTokens(tokens) {
    const values = [tokens[0]];
    const operators = [];

    for (let index = 1; index < tokens.length; index += 2) {
      const operator = tokens[index];
      const nextValue = tokens[index + 1];
      if (typeof operator !== "string" || typeof nextValue !== "number") {
        throw new Error("Enter a valid expression.");
      }

      if (operator === "*" || operator === "/") {
        const previous = values.pop();
        if (operator === "/" && nextValue === 0) {
          throw new Error("Cannot divide by zero.");
        }
        values.push(operator === "*" ? previous * nextValue : previous / nextValue);
      } else {
        operators.push(operator);
        values.push(nextValue);
      }
    }

    let result = values[0];
    for (let index = 0; index < operators.length; index += 1) {
      result = operators[index] === "+" ? result + values[index + 1] : result - values[index + 1];
    }
    return result;
  }

  function evaluateExpression(expression) {
    return formatNumber(evaluateTokens(tokenize(expression)));
  }

  class Calculator {
    constructor() {
      this.expression = "";
      this.display = "0";
      this.message = "";
      this.hasResult = false;
    }

    clear() {
      this.expression = "";
      this.display = "0";
      this.message = "";
      this.hasResult = false;
      return this.snapshot();
    }

    setError(message) {
      this.message = message;
      this.display = formatExpression(this.expression);
      return this.snapshot();
    }

    inputDigit(digit) {
      if (this.hasResult) {
        this.expression = "";
        this.hasResult = false;
      }
      this.message = "";
      this.expression += digit;
      this.display = formatExpression(this.expression);
      return this.snapshot();
    }

    inputDecimal() {
      if (this.hasResult) {
        this.expression = "";
        this.hasResult = false;
      }
      const currentNumber = activeNumber(this.expression);
      if (currentNumber.includes(".")) {
        return this.setError("Only one decimal point is allowed in a number.");
      }
      this.message = "";
      if (!this.expression || isOperator(this.expression[this.expression.length - 1])) {
        this.expression += "0";
      }
      this.expression += ".";
      this.display = formatExpression(this.expression);
      return this.snapshot();
    }

    inputOperator(operator) {
      this.message = "";
      if (!this.expression) {
        if (operator === "-") {
          this.expression = "-";
          this.display = "−";
          this.hasResult = false;
          return this.snapshot();
        }
        return this.setError("Enter a number before an operator.");
      }

      const last = this.expression[this.expression.length - 1];
      if (isOperator(last)) {
        if (operator === "-" && isBinaryOperatorAtEnd(this.expression)) {
          this.expression += operator;
          this.display = formatExpression(this.expression);
          this.hasResult = false;
          return this.snapshot();
        }
        if (isBinaryOperatorAtEnd(this.expression) || isUnaryMinusAtEnd(this.expression)) {
          return this.setError("Enter a number before adding another operator.");
        }
      }

      this.expression += operator;
      this.display = formatExpression(this.expression);
      this.hasResult = false;
      return this.snapshot();
    }

    calculate() {
      try {
        const result = evaluateExpression(this.expression);
        this.expression = result;
        this.display = result;
        this.message = "";
        this.hasResult = true;
      } catch (error) {
        this.message = error.message;
        this.display = formatExpression(this.expression);
        this.hasResult = false;
      }
      return this.snapshot();
    }

    press(key) {
      const normalized = normalizeInput(key);
      if (normalized === "clear") {
        return this.clear();
      }
      if (normalized === "equals") {
        return this.calculate();
      }
      if (normalized === ".") {
        return this.inputDecimal();
      }
      if (isDigit(normalized)) {
        return this.inputDigit(normalized);
      }
      if (isOperator(normalized)) {
        return this.inputOperator(normalized);
      }
      return this.setError("Unsupported calculator input.");
    }

    snapshot() {
      return {
        expression: this.expression,
        display: this.display,
        message: this.message,
        hasResult: this.hasResult,
      };
    }
  }

  function normalizeInput(input) {
    const key = String(input);
    const mappings = {
      add: "+",
      subtract: "-",
      multiply: "*",
      divide: "/",
      decimal: ".",
      equals: "equals",
      Enter: "equals",
      "=": "equals",
      clear: "clear",
      Escape: "clear",
      c: "clear",
      C: "clear",
      "×": "*",
      "*": "*",
      "÷": "/",
      "/": "/",
      "−": "-",
      "-": "-",
      "+": "+",
      ".": ".",
    };
    return mappings[key] || key;
  }

  function bindCalculator(documentRef) {
    const display = documentRef.getElementById("calculator-display");
    const message = documentRef.getElementById("calculator-message");
    const calculator = new Calculator();

    function render(state) {
      display.textContent = state.display;
      message.textContent = state.message;
    }

    documentRef.querySelectorAll("[data-key]").forEach((button) => {
      // Keeps mouse clicks from taking focus, so a later Enter still means "equals".
      button.addEventListener("mousedown", (event) => event.preventDefault());
      button.addEventListener("click", () => {
        render(calculator.press(button.getAttribute("data-key")));
      });
    });

    documentRef.addEventListener("keydown", (event) => {
      if (event.ctrlKey || event.metaKey || event.altKey) {
        return;
      }
      // Enter on a focused button must activate that button, not "equals".
      if (event.key === "Enter" && event.target.closest && event.target.closest("[data-key]")) {
        return;
      }
      const supported = /^[0-9]$/.test(event.key) || ["+", "-", "−", "*", "×", "/", "÷", ".", "Enter", "=", "Escape", "c", "C"].includes(event.key);
      if (!supported) {
        return;
      }
      event.preventDefault();
      render(calculator.press(event.key));
    });

    render(calculator.snapshot());
    return calculator;
  }

  const api = {
    Calculator,
    bindCalculator,
    evaluateExpression,
    formatExpression,
    formatNumber,
    normalizeInput,
    tokenize,
  };

  if (typeof module !== "undefined" && module.exports) {
    module.exports = api;
  }
  global.CalculatorApp = api;

  if (typeof document !== "undefined") {
    document.addEventListener("DOMContentLoaded", () => bindCalculator(document));
  }
})(typeof window !== "undefined" ? window : globalThis);
