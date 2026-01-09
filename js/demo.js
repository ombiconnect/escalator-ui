/***********************************************************
 * This is demo file demonstrate how to use js module
 * JS Code Organisation - Import this module in app.js
 ************************************************************/

const DemoConsole = (() => {
  const logOne = () => {
    console.log("Log One");
  };
  const logTwo = () => {
    console.log("Log logTwo");
  };

  const init = () => {
    logOne();
    logTwo();
  };

  return { init };
})();

export default DemoConsole;
