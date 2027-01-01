/**
 * @jest-environment jsdom
 */
const { loadPage } = require("./helpers");

let doc;

beforeEach(() => {
  doc = loadPage(document.implementation.createHTMLDocument());
});

const button = (key) => doc.querySelector(`[data-key="${key}"]`);
const click = (...keys) => keys.forEach((key) => button(key).click());
const text = (id) => doc.getElementById(id).textContent;

function keydown(key, options = {}, target = doc.body) {
  const event = new KeyboardEvent("keydown", { key, bubbles: true, cancelable: true, ...options });
  target.dispatchEvent(event);
  return event;
}

test("clicking buttons calculates a result", () => {
  click("1", "2", "multiply", "3", "equals");
  expect(text("calculator-display")).toBe("36");
});

test("shows an error message and clears it", () => {
  click("5", "divide", "0", "equals");
  expect(text("calculator-message")).toBe("Cannot divide by zero.");
  click("clear");
  expect(text("calculator-message")).toBe("");
  expect(text("calculator-display")).toBe("0");
});

test("typing on the keyboard calculates a result", () => {
  ["7", "-", "2", ".", "5"].forEach((key) => keydown(key));
  expect(keydown("Enter").defaultPrevented).toBe(true);
  expect(text("calculator-display")).toBe("4.5");
  keydown("Escape");
  expect(text("calculator-display")).toBe("0");
});

test("Enter on a focused button is left to the browser to activate", () => {
  click("4");
  expect(keydown("Enter", {}, button("7")).defaultPrevented).toBe(false);
  expect(text("calculator-display")).toBe("4");
});

test.each(["ctrlKey", "metaKey", "altKey"])("ignores shortcuts using %s", (modifier) => {
  click("8");
  expect(keydown("c", { [modifier]: true }).defaultPrevented).toBe(false);
  expect(text("calculator-display")).toBe("8");
});

test("ignores unsupported keys such as Tab", () => {
  expect(keydown("Tab").defaultPrevented).toBe(false);
  expect(text("calculator-message")).toBe("");
});

test("mouse presses do not move focus to a button", () => {
  const event = new MouseEvent("mousedown", { bubbles: true, cancelable: true });
  button("1").dispatchEvent(event);
  expect(event.defaultPrevented).toBe(true);
});
