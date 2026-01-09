// passwordStrength.js
export const passwordStrength = (() => {
  const init = (formSelector) => {
    const form = document.querySelector(formSelector);
    if (!form) return;

    const passwordInput = form.querySelector("#password");
    const progressBar = form.querySelector("#es-progress-bar");
    const strengthText = form.querySelector("#password-strength-text");

    const updateStrength = () => {
      const password = passwordInput.value;
      let strength = 0;

      // Conditions
      const isLongEnough = password.length >= 10;
      const hasUppercase = /[A-Z]/.test(password);
      const hasLowercase = /[a-z]/.test(password);
      const hasNumber = /\d/.test(password);

      if (isLongEnough) strength += 25;
      if (hasUppercase) strength += 25;
      if (hasLowercase) strength += 25;
      if (hasNumber) strength += 25;

      // Update progress bar
      progressBar.style.width = `${strength}%`;

      // Update strength text
      let strengthLabel = "";
      if (strength === 25) {
        strengthLabel = "Poor";
        progressBar.className = "progress-bar bg-ec-red";
      } else if (strength === 50) {
        strengthLabel = "Weak";
        progressBar.className = "progress-bar bg-warning";
      } else if (strength === 75) {
        strengthLabel = "Medium";
        progressBar.className = "progress-bar bg-info";
      } else if (strength === 100) {
        strengthLabel = "Strong";
        progressBar.className = "progress-bar bg-success";
      }

      strengthText.textContent = strengthLabel;
    };

    passwordInput.addEventListener("input", updateStrength);
  };

  return { init };
})();

export default passwordStrength;
