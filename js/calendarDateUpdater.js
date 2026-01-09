/***********************************************************
 * Calendar Week Slider
 ************************************************************/

const CalendarDateUpdater = (() => {
  // Format the date string (YY-MM-DD) into the desired format
  const formatDate = (dateString) => {
    // dateString: 2025-1-29 (YYYY-MM-DD)
    const [year, month, day] = dateString.split("-");
    const date = new Date(year, month - 1, day); // JS months are 0-based

    const daysOfWeek = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
    const monthsShort = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

    const dayOfWeek = daysOfWeek[date.getDay()];
    const formattedDay = date.getDate();
    const shortMonth = monthsShort[date.getMonth()];
    const formattedYear = date.getFullYear();

    return `${dayOfWeek}, ${formattedDay} ${shortMonth}, ${formattedYear}`; // Format: Monday, 20 Jan, 2025
  };

  // Format Day
  const formatDay = (dateString) => {
    // dateString: 2025-1-29 (YYYY-MM-DD)
    const dateValue = dateString;

    // Parse the date string into a Date object
    const [year, month, day] = dateValue.split("-").map(Number);
    const date = new Date(year, month - 1, day); // JavaScript months are 0-indexed

    // Get the day as a short string (Sun, Mon, etc.)
    const daysOfWeek = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
    const dayOfWeek = daysOfWeek[date.getDay()];

    return dayOfWeek; // Mon
  };

  // Initialize the calendar date updater
  const init = () => {
    const currentDate = document.getElementById("calendar__date");
    const selectedCalendarDate = document.getElementById("selectedCalendarDate");

    $(".calendar__week [data-week-value]").click(function () {
      $(".calendar__week [data-week-value]").removeClass("active");
      $(this).addClass("active");

      const weekValue = $(this).attr("data-week-value");
      if (weekValue) {
        // currentDate.textContent = formatDate(weekValue);
        selectedCalendarDate.textContent = formatDate(weekValue);
      }
    });

    /* Show Current Date */
    if (currentDate && selectedCalendarDate) {
      const today = new Date();
      const year = today.getFullYear();
      const month = String(today.getMonth() + 1).padStart(2, "0"); // Months are 0-based, so add 1
      const day = String(today.getDate()).padStart(2, "0"); // Pad single digit days with leading zero
      const formattedDate = `${year}-${month}-${day}`;
      currentDate.textContent = formatDate(formattedDate);
      selectedCalendarDate.textContent = formatDate(formattedDate);
    }

    /* Plot all dates  */
    const slideItems = document.querySelectorAll(".slide-item");
    if (slideItems.length) {
      slideItems.forEach((item) => {
        const daySpan = item.querySelector(".calendar__day");

        // Select the <a> tag that contains the data-week-value attribute
        const link = item.querySelector("a[data-week-value]");

        if (link) {
          const weekValue = link.getAttribute("data-week-value"); // Get data-week-value from the <a> tag

          if (daySpan && weekValue) {
            const dayOfWeek = formatDay(weekValue); // Get the day of the week
            daySpan.textContent = dayOfWeek.toUpperCase(); // Update the day in the slide item
          }
        }
      });
    }
  };

  return { init, formatDate };
})();

// Window Object - Required in .net functionality
window.CalendarDateUpdater = CalendarDateUpdater;

export default CalendarDateUpdater;
