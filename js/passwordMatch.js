const PasswordMatchValidator = (function () {
  // Private variables
  let passwordField;
  let confirmPasswordField;
  let messageField;
  let form;

  // Private function to validate passwords
  const validatePasswords = () => {
    const password = passwordField.value.trim();
    const confirmPassword = confirmPasswordField.value.trim();

    if (password !== confirmPassword) {
      messageField.classList.remove("d-none"); // Show the error message
      return false;
    } else {
      messageField.classList.add("d-none"); // Hide the error message
      return true;
    }
  };

  // Private function to attach event listeners
  const attachListeners = () => {
    // Listen for input events on the password and confirm-password fields
    passwordField.addEventListener("input", validatePasswords);
    confirmPasswordField.addEventListener("input", validatePasswords);

    // Validate on form submission
    form.addEventListener("submit", (event) => {
      if (!validatePasswords()) {
        event.preventDefault();
      }
    });
  };

  // Public init function
  const init = (formSelector) => {
    form = document.querySelector(formSelector);
    if (!form) return;

    passwordField = form.querySelector("#password");
    confirmPasswordField = form.querySelector("#confirm-password");
    messageField = form.querySelector("#password-match");

    if (passwordField && confirmPasswordField && messageField) {
      messageField.classList.add("d-none"); // Hide the error message initially
      attachListeners();
    }
  };

  return {
    init,
  };
})();

export default PasswordMatchValidator;
