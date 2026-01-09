/***********************************************************
 * Custom Select
 ************************************************************/

const CustomDropdown = (() => {
  const init = (selector) => {
    const selects = document.querySelectorAll(selector);
    if (!selects || selects.length === 0) return;

    selects.forEach((select) => {
      if (!select) return; // Ensure select exists

      const selected = select.querySelector(".selected");
      const options = select.querySelectorAll(".option");

      if (!selected || !options || options.length === 0) return;

      // Toggle dropdown on click
      selected.addEventListener("click", function (event) {
        event.stopPropagation(); // Prevent immediate closing
        closeAllDropdowns(); // Close other open dropdowns
        select.classList.toggle("active");
      });

      // Select option, update text, and collapse dropdown
      options.forEach((option) => {
        if (!option) return;
        option.addEventListener("click", function (event) {
          selected.textContent = this.textContent;
          select.classList.remove("active"); // Collapse dropdown
          event.stopPropagation(); // Prevent reopening dropdown
        });
      });
    });

    // Close dropdown if clicked outside
    document.addEventListener("click", closeAllDropdowns);
  };

  const closeAllDropdowns = () => {
    document.querySelectorAll(".custom-select").forEach((select) => {
      if (select) {
        select.classList.remove("active");
      }
    });
  };

  return { init };
})();

export default CustomDropdown;
