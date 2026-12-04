const test = require("node:test");
const assert = require("node:assert/strict");
const { validateEmail } = require("../src/validateEmail");

test("rejects empty or whitespace-only email", () => {
  assert.deepEqual(validateEmail(""), {
    valid: false,
    normalizedEmail: "",
    error: "Email is required",
  });
  assert.deepEqual(validateEmail("   "), {
    valid: false,
    normalizedEmail: "",
    error: "Email is required",
  });
});

test("rejects malformed email format", () => {
  assert.deepEqual(validateEmail("user@"), {
    valid: false,
    normalizedEmail: "user@",
    error: "Invalid email format",
  });
  assert.deepEqual(validateEmail("invalid-email"), {
    valid: false,
    normalizedEmail: "invalid-email",
    error: "Invalid email format",
  });
});

test("accepts and trims valid email", () => {
  assert.deepEqual(validateEmail("  customer@example.com  "), {
    valid: true,
    normalizedEmail: "customer@example.com",
    error: null,
  });
});
