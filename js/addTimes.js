/*
 * Add Time Popup - Travel, Break, Site
 */

const timeModule = (() => {
  // Function to add or remove the open class
  const toggleOpenClass = (action) => {
    if (action === "add-time-cancel") {
      // Remove 'open' class from all divs
      document.querySelectorAll('div[class^="add-time-"]').forEach((div) => {
        div.classList.remove("open");
      });
    } else {
      // Add 'open' class to the respective div
      const targetDiv = document.querySelector(`.${action}`);

      // Remove 'open' class from all divs to avoid multiple 'open' classes
      document.querySelectorAll('div[class^="add-time-"]').forEach((div) => {
        div.classList.remove("open");
      });

      // Add 'open' class to the target div
      if (targetDiv) {
        targetDiv.classList.add("open");
      }
    }
  };

  // Initialization function
  const init = () => {
    // Get all anchor tags with data-action attribute
    const buttons = document.querySelectorAll("a[data-action]");

    // Attach click event listener to each anchor
    buttons.forEach((button) => {
      button.addEventListener("click", () => {
        const action = button.getAttribute("data-action");
        toggleOpenClass(action);
      });
    });
  };

  // Expose the init function for external usage
  return {
    init,
  };
})();

export default timeModule;
