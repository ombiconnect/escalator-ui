/***********************************************************
 * This file is created to calculate total height of the device
 * According to device height adjust the height of logged time ineer div
 ************************************************************/

const loggedTimeInner = (() => {
  const isPortrait = () => {
    return window.matchMedia("(orientation: portrait)").matches || window.screen.orientation.angle === 0;
  };

  const getNavBarHeight = () => {
    const safeAreaBottom = parseInt(getComputedStyle(document.documentElement).getPropertyValue("--safe-area-inset-bottom")) || 0;
    const estimatedNavHeight = window.outerHeight - window.innerHeight;
    return Math.max(estimatedNavHeight, safeAreaBottom);
  };

  const calculateHeights = () => {
    console.log("Calculating Heights...");

    // Query elements dynamically
    const timesheet = document.getElementById("timesheet");
    const calendar = document.getElementById("calendar");
    const loggedTime = document.getElementById("logged-time");
    const loggedTimeTop = document.getElementById("logged-time-top");
    const loggedTimeInner = document.getElementById("logged-time__inner");

    if (!timesheet || !calendar || !loggedTime || !loggedTimeTop || !loggedTimeInner) {
      console.warn("One or more elements are missing in the DOM.");
      return;
    }

    if (isPortrait()) {
      timesheet.style.height = "100vh";

      const timesheetHeight = timesheet.clientHeight;
      const calendarHeight = calendar.clientHeight;
      const loggedTimeHeight = timesheetHeight - calendarHeight;

      let navBarHeight = getNavBarHeight();
      loggedTime.style.height = `${loggedTimeHeight}px`;

      const loggedTimeTopHeight = loggedTimeTop.clientHeight;
      const loggedTimeInnerHeight = loggedTimeHeight - loggedTimeTopHeight - navBarHeight;
      loggedTimeInner.style.height = `${loggedTimeInnerHeight}px`;
    } else {
      // Reset styles in landscape mode
      timesheet.style.height = "";
      loggedTime.style.height = "";
      loggedTimeInner.style.height = "";
    }
  };

  const calculateAddTimePopupHeight = () => {
    console.log("Calculating Add Time Popup Height...");

    const timesheet = document.getElementById("timesheet");
    const calendar = document.getElementById("calendar");

    if (!timesheet) {
      console.warn("Timesheet element is missing in the DOM.");
      return;
    }

    const popups = [
      "add-time",
      "add-time-travel",
      "add-time-break",
      "add-time-site",
      "add-time-holiday",
      "add-time-sickness",
      "add-time-unpaid-leave",
      "add-time-standby",
    ]
      .map((id) => document.getElementById(id))
      .filter((el) => el);

    if (popups.length === 0) {
      console.warn("No popups found in the DOM.");
      return;
    }

    if (isPortrait()) {
      timesheet.style.height = "100vh";
      let navBarHeight = getNavBarHeight();
      let timesheetHeight = timesheet.clientHeight;
      let calendarHeight = calendar?.clientHeight || 0; // Ensure `calendar` is defined

      const popupHeight = timesheetHeight - calendarHeight - navBarHeight;

      popups.forEach((popup) => {
        popup.style.height = `${popupHeight}px`;
      });
    } else {
      // Reset styles in landscape mode
      popups.forEach((popup) => {
        popup.style.height = "";
      });
    }
  };

  const init = () => {
    // Check elements exist before calling calculations
    if (document.getElementById("timesheet")) {
      calculateHeights();
      calculateAddTimePopupHeight();
    }

    const handleResizeOrOrientationChange = () => {
      calculateHeights();
      calculateAddTimePopupHeight();
    };

    window.addEventListener("resize", handleResizeOrOrientationChange);
    window.addEventListener("orientationchange", handleResizeOrOrientationChange);
  };

  return { init };
})();

// Ensure DOM is ready before initializing
document.addEventListener("DOMContentLoaded", () => {
  setTimeout(() => {
    loggedTimeInner.init();
  }, 500);
});

export default loggedTimeInner;
