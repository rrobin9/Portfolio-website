/* ==========================================================================
   ROBIN SINGH — AI AGENT BUILDER
   Minimal JavaScript. Two jobs only:
     1. Open / close the mobile navigation menu
     2. Show a notice when the contact form is submitted

   No libraries, no build step.
   ========================================================================== */

(function () {
  'use strict';


  /* ------------------------------------------------------------------------
     1. MOBILE NAVIGATION
     The menu is hidden by CSS under 860px and revealed by the .is-open class.
     ------------------------------------------------------------------------ */
  var toggle = document.getElementById('navToggle');
  var menu   = document.getElementById('navMenu');

  if (toggle && menu) {

    toggle.addEventListener('click', function () {
      var isOpen = menu.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      toggle.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
    });

    // Close the menu after tapping a link, so the jump target is visible
    menu.addEventListener('click', function (event) {
      if (event.target.closest('a')) {
        menu.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
        toggle.setAttribute('aria-label', 'Open menu');
      }
    });
  }


  /* ------------------------------------------------------------------------
     2. BOOK A CALL FORM  —  PLACEHOLDER HANDLER

     The form has no backend yet, so this just validates the fields and
     prints a confirmation. Nothing is sent anywhere.

     WHEN YOU CONNECT A REAL FORM SERVICE (Formspree, Getform, Web3Forms):
       - add action="..." and method="post" to the <form> in index.html
       - then DELETE this entire block so the browser submits normally
     ------------------------------------------------------------------------ */
  var form = document.getElementById('bookacall');
  var note = document.getElementById('formNote');

  if (form && note) {
    form.addEventListener('submit', function (event) {
      event.preventDefault();

      // Basic check — every field in this form is required
      if (!form.checkValidity()) {
        note.textContent = 'Please fill in all the fields.';
        form.reportValidity();
        return;
      }

      note.textContent =
        'Form is not connected yet. For now, please message on WhatsApp.';
    });
  }

})();
