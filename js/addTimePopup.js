/*
 * Add Time Popup - Main Screen
 */

const addTimePopup = (() => {
  let addTimePopup, addTimeBtn, minusTimeBtn;

  const togglePopup = () => {
    if (addTimePopup) {
      addTimePopup.classList.toggle("open");
    }
  };

  const init = () => {
    addTimePopup = document.getElementById("add-time");
    addTimeBtn = document.getElementById("ec-add-time-btn");
    minusTimeBtn = document.getElementById("ec-minus-time-btn");

    if (addTimeBtn) {
      addTimeBtn.addEventListener("click", togglePopup);
    }

    if (minusTimeBtn) {
      minusTimeBtn.addEventListener("click", togglePopup);
    }
  };

  return {
    init,
  };
})();

export default addTimePopup;
