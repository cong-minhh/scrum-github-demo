/**
 * Validates customer email input before enabling login form submission.
 *
 * @param {string} rawEmail
 * @returns {{ valid: boolean, normalizedEmail: string, error: string | null }}
 */
function validateEmail(rawEmail) {
  const normalizedEmail = typeof rawEmail === "string" ? rawEmail.trim() : "";

  if (!normalizedEmail) {
    return {
      valid: false,
      normalizedEmail: "",
      error: "Email is required",
    };
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(normalizedEmail)) {
    return {
      valid: false,
      normalizedEmail,
      error: "Invalid email format",
    };
  }

  return {
    valid: true,
    normalizedEmail,
    error: null,
  };
}

module.exports = { validateEmail };
