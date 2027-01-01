const {
  Calculator,
  evaluateExpression,
  formatExpression,
  formatNumber,
  normalizeInput,
  tokenize,
} = require("../src/calculator");

function run(keys) {
  const calculator = new Calculator();
  keys.forEach((key) => calculator.press(key));
  return calculator.snapshot();
}

describe("evaluateExpression", () => {
  test.each([
    ["1+2", "3"],
    ["9-12", "-3"],
    ["6*7", "42"],
    ["8/2", "4"],
    ["2+3*4", "14"],
    ["20-8/4-1", "17"],
    ["-5+2", "-3"],
    ["5*-2", "-10"],
    ["5--2", "7"],
    ["0.1+0.2", "0.3"],
    ["1/3", "0.333333333333"],
    ["0*-1", "0"],
  ])("%s = %s", (expression, expected) => {
    expect(evaluateExpression(expression)).toBe(expected);
  });

  test.each([
    ["5/0", "Cannot divide by zero."],
    ["5+", "Enter a complete expression."],
    ["", "Enter a complete expression."],
    ["-", "Enter a complete number."],
    [".", "Enter a complete number."],
    ["1..2", "Enter a complete number."],
    ["2a", "Unsupported calculator input."],
    ["+1", "Enter a valid expression."],
  ])("rejects %j", (expression, message) => {
    expect(() => evaluateExpression(expression)).toThrow(message);
  });
});

describe("formatting", () => {
  test("formats operators for display", () => {
    expect(formatExpression("")).toBe("0");
    expect(formatExpression("8/2*3-1+4")).toBe("8÷2×3−1+4");
  });

  test("formats numbers", () => {
    expect(formatNumber(-0)).toBe("0");
    expect(formatNumber(2.5)).toBe("2.5");
    expect(formatNumber(1e-10)).toBe("1e-10");
    expect(() => formatNumber(Infinity)).toThrow("Result is not a finite number.");
    expect(() => formatNumber(NaN)).toThrow("Result is not a finite number.");
  });

  test("tokenizes negative operands", () => {
    expect(tokenize("-1.5*-2")).toEqual([-1.5, "*", -2]);
  });

  test.each([
    ["add", "+"],
    ["subtract", "-"],
    ["multiply", "*"],
    ["divide", "/"],
    ["decimal", "."],
    ["Enter", "equals"],
    ["=", "equals"],
    ["Escape", "clear"],
    ["c", "clear"],
    ["×", "*"],
    ["÷", "/"],
    ["−", "-"],
    [7, "7"],
  ])("normalizes %s", (input, expected) => {
    expect(normalizeInput(input)).toBe(expected);
  });
});

describe("Calculator", () => {
  test("calculates and continues from the result", () => {
    expect(run(["2", "add", "3", "equals"]).display).toBe("5");
    expect(run(["2", "add", "3", "equals", "multiply", "4", "equals"]).display).toBe("20");
  });

  test("a digit or decimal after a result starts a new expression", () => {
    expect(run(["2", "+", "3", "=", "9"]).expression).toBe("9");
    expect(run(["2", "+", "3", "=", "."]).expression).toBe("0.");
  });

  test("handles decimals", () => {
    expect(run(["."]).expression).toBe("0.");
    expect(run(["1", "+", "."]).expression).toBe("1+0.");
    expect(run(["1", ".", "5", "."]).message).toBe("Only one decimal point is allowed in a number.");
    expect(run(["-", "1", ".", "."]).message).toBe("Only one decimal point is allowed in a number.");
    expect(run(["1", ".", "5", "+", "2", "."]).expression).toBe("1.5+2.");
  });

  test("handles a leading or second minus as a sign", () => {
    expect(run(["-"]).display).toBe("−");
    expect(run(["5", "*", "-", "2", "="]).display).toBe("-10");
  });

  test.each([
    [["+"], "Enter a number before an operator."],
    [["-", "+"], "Enter a number before adding another operator."],
    [["5", "+", "*"], "Enter a number before adding another operator."],
    [["5", "*", "-", "-"], "Enter a number before adding another operator."],
    [["5", "/", "0", "="], "Cannot divide by zero."],
    [["x"], "Unsupported calculator input."],
  ])("reports an error for %j", (keys, message) => {
    expect(run(keys).message).toBe(message);
  });

  test("keeps the expression after an error and clears the message on input", () => {
    const failed = run(["5", "/", "0", "="]);
    expect(failed.display).toBe("5÷0");
    expect(run(["5", "/", "0", "=", "1"]).message).toBe("");
  });

  test("clear resets everything", () => {
    expect(run(["5", "+", "clear"])).toEqual({ expression: "", display: "0", message: "", hasResult: false });
  });
});
