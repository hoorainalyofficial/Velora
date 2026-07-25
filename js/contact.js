


// Contact Form

const form = document.getElementById("contactForm");

const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const phoneInput = document.getElementById("phone");
const subjectInput = document.getElementById("subject");
const messageInput = document.getElementById("message");
const agreeInput = document.getElementById("agree");

const successMessage = document.getElementById("successMessage");

// Error Elements

const nameError = document.getElementById("nameError");
const emailError = document.getElementById("emailError");
const phoneError = document.getElementById("phoneError");
const subjectError = document.getElementById("subjectError");
const messageError = document.getElementById("messageError");
const agreeError = document.getElementById("agreeError");


// Form Submit

form.addEventListener("submit", function (e) {

    e.preventDefault();

    // Clear Previous Errors

    nameError.textContent = "";
    emailError.textContent = "";
    phoneError.textContent = "";
    subjectError.textContent = "";
    messageError.textContent = "";
    agreeError.textContent = "";

    successMessage.style.display = "none";

    let isValid = true;


    // Name Validation

    const namePattern = /^[A-Za-z\s]+$/;

    if (nameInput.value.trim() === "") {

        nameError.textContent = "Please enter your full name.";
        isValid = false;

    }

    else if (!namePattern.test(nameInput.value.trim())) {

        nameError.textContent = "Name should contain only alphabets.";
        isValid = false;

    }

    else if (nameInput.value.trim().length < 3) {

        nameError.textContent = "Name must be at least 3 characters.";
        isValid = false;

    }


    // Email Validation

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (emailInput.value.trim() === "") {

        emailError.textContent = "Please enter your email.";
        isValid = false;

    }

    else if (!emailPattern.test(emailInput.value.trim())) {

        emailError.textContent = "Enter a valid email address.";
        isValid = false;

    }


    // Phone Validation

    const phonePattern = /^[0-9]{10,15}$/;

    if (phoneInput.value.trim() === "") {

        phoneError.textContent = "Please enter your phone number.";
        isValid = false;

    }

    else if (!phonePattern.test(phoneInput.value.trim())) {

        phoneError.textContent = "Phone number must contain 10-15 digits.";
        isValid = false;

    }


    // Subject

    if (subjectInput.value.trim() === "") {

        subjectError.textContent = "Please enter the subject.";
        isValid = false;

    }


    // Message

    if (messageInput.value.trim() === "") {

        messageError.textContent = "Please enter your message.";
        isValid = false;

    }

    else if (messageInput.value.trim().length < 15) {

        messageError.textContent = "Message must contain at least 15 characters.";
        isValid = false;

    }


    // Checkbox

    if (!agreeInput.checked) {

        agreeError.textContent = "Please accept the Privacy Policy.";
        isValid = false;

    }


    // Success

    if (isValid) {

        successMessage.style.display = "block";

        form.reset();

    }

});