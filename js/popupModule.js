/*********************************
 *    Popup
 **********************************/
const PopupModule = (() => {
  let bodyEl;
  let popup;
  let backdrop;

  // Function to create and append backdrop
  function createBackdrop() {
    if (!backdrop) {
      backdrop = document.createElement("div");
      backdrop.className = "popup-backdrop";
    }
    if (!bodyEl.contains(backdrop)) {
      bodyEl.appendChild(backdrop);
    }
  }

  // Function to open popup
  function openPopup() {
    if (popup) {
      popup.classList.add("open");
      bodyEl.classList.add("popup-open");
      createBackdrop();
    }
  }

  // Function to close popup
  function closePopup() {
    if (popup) {
      popup.classList.remove("open");
      bodyEl.classList.remove("popup-open");
      if (backdrop && bodyEl.contains(backdrop)) {
        bodyEl.removeChild(backdrop);
      }
    }
  }

  // Public init function
  function init() {
    bodyEl = document.body;
    popup = document.getElementById("popup");

    // Handle click outside of popup
    document.addEventListener("click", (event) => {
      if (popup && popup.classList.contains("open")) {
        if (!event.target.closest('[data-popup="inner"]')) {
          closePopup(); // Close popup if clicked outside
          let adminModels = document.querySelectorAll(".admin-modal");
          if (adminModels.length > 0) {
            adminModels.forEach((modelPopup) => {
              modelPopup.classList.add("d-none");
            });
          }
        }
      }
    });

    // Handle Click outside of popup for admin popups

    // Open popup on specific triggers
    const submitWeekelyTimesheetBtn = document.querySelector('[data-action="open-submit-modal"]');
    if (submitWeekelyTimesheetBtn) {
      submitWeekelyTimesheetBtn.addEventListener("click", (event) => {
        event.stopPropagation(); // Prevent immediate document click listener execution
        openPopup();
        /* Update Commencing Date in submit modal popup  */
        const commencingDate = document.getElementById("calendar__date");
        if (commencingDate) {
          const dateText = commencingDate.textContent;
          const modalCommencingDate = document.getElementById("submit-modal__date");
          modalCommencingDate.textContent = dateText; // Set the text for the new span
        }
      });
    }
    // Close popup on cancel button click
    const cancelWeekelyTimesheetBtn = document.querySelector('[data-action="close-submit-modal"]');
    if (cancelWeekelyTimesheetBtn) {
      cancelWeekelyTimesheetBtn.addEventListener("click", (event) => {
        event.stopPropagation(); // Prevent propagation to document click listener
        closePopup();
      });
    }

    // Open admin Modal on specific trigger
    const openAdminModalBtns = document.querySelectorAll('[data-action="open-admin-modal"]');

    /* Common admin modals with ids  */
    const resendPasswordEmployeeModal = document.getElementById("resendPasswordEmployee");
    const activateDeactivateEmployeeModal = document.getElementById("activateDeactivateEmployee");
    const keepDiscardChangesModal = document.getElementById("keepDiscardChanges");
    const editTimesheetEmployee = document.getElementById("editTimesheetEmployee");
    if (openAdminModalBtns) {
      openAdminModalBtns.forEach(function (item) {
        // console.log(item);
        item.addEventListener("click", function (event) {
          event.stopPropagation(); // Prevent immediate document click listener execution
          // Check if the clicked button has a child with the class 'icon-ec-delete'
          const hasChildWithAttrDeactivateEmployee = event.currentTarget.querySelector('[data-action="deactivateEmployee"]') !== null;
          const hasChildWithAttrResendPass = event.currentTarget.querySelector('[data-action="resendPassword"]') !== null;
          const hasChildWithAttrEditEmployee = event.currentTarget.querySelector('[data-action="editEmployee"]') !== null;
          const hasChildWithAttrEditTimesheet = event.currentTarget.querySelector('[data-action="editTimeSheet"]') !== null;
          // console.log(event.target);
          if (hasChildWithAttrDeactivateEmployee) {
            if (activateDeactivateEmployeeModal) {
              activateDeactivateEmployeeModal.classList.remove("d-none");
            }
          } else if (hasChildWithAttrResendPass) {
            if (resendPasswordEmployeeModal) {
              resendPasswordEmployeeModal.classList.remove("d-none");
            }
          } else if (hasChildWithAttrEditEmployee) {
            keepDiscardChangesModal.classList.remove("d-none");
          } else if (hasChildWithAttrEditTimesheet) {
            editTimesheetEmployee.classList.remove("d-none");
          } else {
            console.log("The button has neither 'icon-ec-deleted' nor 'icon-ec-unlock' as a child.");
          }

          openPopup();
        });
      });
      // console.log(openAdminModalBtns);
    }

    // Close admin Modal on specific trigger
    const closeAdminModalBtns = document.querySelectorAll('[data-action="close-admin-modal"]');
    if (closeAdminModalBtns) {
      closeAdminModalBtns.forEach(function (item) {
        item.addEventListener("click", (event) => {
          event.stopPropagation(); // Prevent immediate document click listener execution
          closePopup();
          /* When user cancel modal - hide all admin-modals */
          setTimeout(function () {
            resendPasswordEmployeeModal.classList.add("d-none");
            activateDeactivateEmployeeModal.classList.add("d-none");
            keepDiscardChangesModal.classList.add("d-none");
            editTimesheetEmployee.classList.add("d-none");
          }, 500);
        });
      });
    }
  }

  // Return public API
  return {
    init,
    closePopup,
  };
})();

// Window Object - Required in .net functionality
window.PopupModule = PopupModule;

// Export the module
export default PopupModule;
