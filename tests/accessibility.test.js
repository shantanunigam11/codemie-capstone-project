/**
 * @jest-environment jsdom
 */
const { axe, toHaveNoViolations } = require("jest-axe");
const { loadPage } = require("./helpers");

expect.extend(toHaveNoViolations);

beforeEach(() => {
  loadPage(document);
  document.title = "Basic Calculator";
});

// jsdom does no layout, so axe cannot check color contrast here.
test("page has no axe violations", async () => {
  expect(await axe(document.documentElement)).toHaveNoViolations();
});

test("page has no axe violations while showing an error", async () => {
  document.querySelector('[data-key="add"]').click();
  expect(await axe(document.documentElement)).toHaveNoViolations();
});

test("every control is a native button with an accessible name", () => {
  document.querySelectorAll("[data-key]").forEach((control) => {
    expect(control.tagName).toBe("BUTTON");
    expect(control.getAttribute("aria-label") || control.textContent.trim()).toBeTruthy();
  });
});
