/**
* Template Name: iPortfolio
* Template URL: https://bootstrapmade.com/iportfolio-bootstrap-portfolio-websites-template/
* Updated: Jun 29 2024 with Bootstrap v5.3.3
* Author: BootstrapMade.com
* License: https://bootstrapmade.com/license/
*/

document.addEventListener('DOMContentLoaded', function () {
  const form = document.getElementById('contactForm');
  const fullname = document.getElementById('fullname');
  const email = document.getElementById('email');
  const message = document.getElementById('message');
  const thankYouMessage = document.getElementById('thankYouMessage');
  const errorMessage = document.getElementById('errorMessage');

  if (!form) return;

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    let isValid = true;
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    // Έλεγχος ονόματος
    if (fullname.value.trim().length < 3) {
      fullname.classList.add('is-invalid');
      fullname.classList.remove('is-valid');
      isValid = false;
    } else {
      fullname.classList.remove('is-invalid');
      fullname.classList.add('is-valid');
    }

    // Έλεγχος email
    if (!emailPattern.test(email.value.trim())) {
      email.classList.add('is-invalid');
      email.classList.remove('is-valid');
      isValid = false;
    } else {
      email.classList.remove('is-invalid');
      email.classList.add('is-valid');
    }

    // Έλεγχος μηνύματος
    if (message.value.trim().length < 10) {
      message.classList.add('is-invalid');
      message.classList.remove('is-valid');
      isValid = false;
    } else {
      message.classList.remove('is-invalid');
      message.classList.add('is-valid');
    }

    if (!isValid) {
      thankYouMessage.classList.add('d-none');
      return;
    }

    // Αποστολή στο Netlify Forms
    const formData = new FormData(form);
    fetch('/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams(formData).toString()
    })
      .then(() => {
        thankYouMessage.classList.remove('d-none');
        errorMessage.classList.add('d-none');
        form.reset();
        [fullname, email, message].forEach(el => el.classList.remove('is-valid'));
      })
      .catch(() => {
        // Τοπικά (offline) δείχνει επιτυχία για δοκιμή
        if (window.location.protocol === 'file:' || window.location.hostname === 'localhost') {
          thankYouMessage.classList.remove('d-none');
          form.reset();
          [fullname, email, message].forEach(el => el.classList.remove('is-valid'));
        } else {
          errorMessage.classList.remove('d-none');
        }
      });
  });
});