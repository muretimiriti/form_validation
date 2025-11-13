function emailValidation() {
  const emailInput = document.getElementById('email');
  const emailConfirmInput = document.getElementById('email_confirm');
  const errorMessage = document.getElementById('email_error_message');

  function validateEmails() {
    const email = emailInput.value.trim();
    const emailConfirm = emailConfirmInput.value.trim();

    // Only validate if both fields have values
    if (email && emailConfirm) {
      if (email !== emailConfirm) {
        // Emails don't match - show error
        errorMessage.textContent = 'Emails do not match';
        errorMessage.style.display = 'block';
        emailConfirmInput.classList.add('email_confirm_error');
      } else {
        // Emails match - hide error
        errorMessage.style.display = 'none';
        emailConfirmInput.classList.remove('email_confirm_error');
      }
    } else {
      // If either field is empty, don't show error
      errorMessage.style.display = 'none';
      emailConfirmInput.classList.remove('email_confirm_error');
    }
  }

  // Add event listeners for real-time validation
  emailInput.addEventListener('input', validateEmails);
  emailConfirmInput.addEventListener('input', validateEmails);
}

window.onload = emailValidation;
