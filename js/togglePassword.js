/**
 * Toggle Password
 */

const TogglePassword = (() => {
  const togglePasswordVisibility = (passwordInput) => {
    passwordInput.type = passwordInput.type === "password" ? "text" : "password";
  };

  const init = (toggleSelector, passwordSelector) => {
    const toggleSwitch = document.querySelector(toggleSelector);
    const passwordInput = document.querySelector(passwordSelector);

    if (toggleSwitch && passwordInput) {
      toggleSwitch.addEventListener("change", () => togglePasswordVisibility(passwordInput));
    }
  };

  return { init };
})();

export default TogglePassword;
