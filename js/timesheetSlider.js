/***********************************************************
 * Timesheet Slider
 ************************************************************/
const timesheetSlider = {
  init() {
    const timesheetSlider = document.querySelectorAll(".timesheet-slider");

    // Loop through each slider and initialize Owl Carousel
    timesheetSlider.forEach((slider) => {
      const $carousel = $(slider);
      $carousel.owlCarousel({
        margin: 4,
        responsiveClass: true,
        nav: true,
        smartSpeed: 300,
        dots: false,
        items: 5,
        slideBy: 1,
        navText: [
          '<div class="es-button bodyBold text-white text-decoration-none d-inline-flex"><span class="icon-ec-left-arrow"></span></div>',
          '<div class="es-button bodyBold text-white text-decoration-none d-inline-flex"><span class="icon-ec-right-arrow"></span></div>',
        ],
        responsive: {
          0: {
            items: 3,
            slideBy: 1,
            nav: true,
          },
          700: {
            items: 5,
            slideBy: 1,
            nav: true,
          },
          992: {
            items: 5,
            slideBy: 1,
            nav: true,
          },
        },
        mouseDrag: false,
        touchDrag: false,
      });
    });
  },
};

// Window Object - Required in .net functionality
window.timesheetSlider = timesheetSlider;

// Initialize the slider
timesheetSlider.init();

export default timesheetSlider;
