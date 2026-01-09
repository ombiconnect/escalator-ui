/***********************************************************
 * Calendar Week Slider
 ************************************************************/

const calendarWeekSlider = {
  init() {
    const weekSlider = document.querySelector("#calendarWeekSlider");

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

    if (weekSlider) {
      const $carousel = $(weekSlider); // Initialize jQuery carousel reference
      $carousel.owlCarousel({
        margin: 0,
        responsiveClass: true,
        nav: true,
        smartSpeed: 300,
        dots: false,
        items: 7,
        slideBy: 7,
        navText: [
          '<a href="javascript:;" class="ec-arrow-btn text-decoration-none"><span class="icon-ec-left-arrow text-white"></span></a>',
          '<a href="javascript:;" class="ec-arrow-btn text-decoration-none"><span class="icon-ec-right-arrow text-white"></span></a>',
        ],
        responsive: {
          0: {
            items: 7,
            slideBy: 7,
            nav: true,
          },
          700: {
            items: 7,
            slideBy: 7,
            nav: true,
          },
          992: {
            items: 7,
            slideBy: 7,
            nav: true,
          },
        },
        mouseDrag: false,
        touchDrag: false,
        /* As developer will handle this in .netframework */
        /* 
        onTranslated: function () {
          // Select the first active owl-item
          const firstActiveItem = $carousel.find(".owl-item.active").first();

          // Get the value of the data-week-value attribute
          const weekValue = firstActiveItem.find("[data-week-value]").data("week-value");

          // Log or use the value
          const commencingWeek = document.getElementById("calendar__date");
          if (commencingWeek && weekValue) {
            commencingWeek.textContent = formatDate(weekValue);
          }
        },
        */
      });
    }
  },
};

// Window Object - Required in .net functionality
window.calendarWeekSlider = calendarWeekSlider;

// Initialize the slider
// calendarWeekSlider.init();

export default calendarWeekSlider;
