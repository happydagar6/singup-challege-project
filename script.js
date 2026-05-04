const form = document.getElementById('signup-form');
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');
const emailError = document.getElementById('email-error');
const passwordError = document.getElementById('password-error');
const successMessage = document.getElementById('success-msg');

// Function to validate email format
function validateEmail(email) {
    return email.length > 5 && email.includes('@') && email.includes('.');
}

// Function to validate password strength
function validatePassword(password) {
    return password.length >= 8;
}

// Function to run checks and update UI
function handleValidation() {
    const emailValue = emailInput.value;
    const passwordValue = passwordInput.value;

    const isEmailValid = validateEmail(emailValue);
    const isPasswordValid = validatePassword(passwordValue);

    // Only show errors if the user has started typing, otherwise keep it clean
    if (emailValue.length > 0 && !isEmailValid) {
        emailError.style.display = 'block';
    } else {
        emailError.style.display = 'none';
    }

    if (passwordValue.length > 0 && !isPasswordValid) {
        passwordError.style.display = 'block';
    } else {
        passwordError.style.display = 'none';
    }

    // Check if ALL validations pass
    if (isEmailValid && isPasswordValid) {
        emailError.style.display = 'none';
        passwordError.style.display = 'none';
        successMessage.style.display = 'block'; // Show success message
    } else {
        successMessage.style.display = 'none';
    }
}

emailInput.addEventListener("input", handleValidation);
passwordInput.addEventListener("input", handleValidation);

// Handle form submission
form.addEventListener("submit", (e) => {
    e.preventDefault(); // Prevent form from submitting

    const userConfirmed = confirm("Do you want to submit the form?");
    if (userConfirmed) {
        // User pressed "OK"
        alert("Successful submission!");
    } else {
        window.location.reload(); // Reload the page to reset the form
    }
});

