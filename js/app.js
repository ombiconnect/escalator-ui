import TogglePassword from "./togglePassword.js";
import PasswordMatchValidator from "./passwordMatch.js";
import passwordStrength from "./passwordStrength.js";
import addTimePopup from "./addTimePopup.js";
import timeModule from "./addTimes.js";
import calendarWeekSlider from "./calendarWeekSlider.js";
import CalendarDateUpdater from "./calendarDateUpdater.js";
import PopupModule from "./popupModule.js";
import timesheetSlider from "./timesheetSlider.js";
import CustomDropdown from "./customSelect.js";
import loggedTimeInner from "./loggedTimeInner.js";
// import AddDownChevronToSelect from "./addDownChevronToSelect.js";
// import DemoConsole from "./demo";

// Initialize main navigation functionality
document.addEventListener("DOMContentLoaded", () => {
  // DemoConsole.init();
  TogglePassword.init("#passwordSwitch", "#password");
  PasswordMatchValidator.init("#reset-password-form");
  passwordStrength.init("#reset-password-form");
  passwordStrength.init("#create-password-form");
  addTimePopup.init();
  timeModule.init();
  calendarWeekSlider.init();
  CalendarDateUpdater.init();
  PopupModule.init();
  timesheetSlider.init();
  CustomDropdown.init(".custom-select");
  // loggedTimeInner.init();
});

// Initialize the module with the selectors for the checkbox and password input
