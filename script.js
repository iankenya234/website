// ===========================================
// AKAN NAME GENERATOR
// Author: Ian
// ===========================================

// Akan names stored in arrays
const maleNames = [
    "Kwasi",
    "Kwadwo",
    "Kwabena",
    "Kwaku",
    "Yaw",
    "Kofi",
    "Kwame"
];

const femaleNames = [
    "Akosua",
    "Adwoa",
    "Abenaa",
    "Akua",
    "Yaa",
    "Afua",
    "Ama"
];

// Days of the week
const weekDays = [
    "Sunday",
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday"
];

// Get the form
const form = document.getElementById("akanForm");

// Run when the form is submitted
form.addEventListener("submit", function (event) {

    // Stop the page from refreshing
    event.preventDefault();

    // Get user input
    const day = parseInt(document.getElementById("day").value);
    const month = parseInt(document.getElementById("month").value);
    const year = parseInt(document.getElementById("year").value);

    const gender = document.querySelector('input[name="gender"]:checked');

    // Validate inputs
    if (!validateInput(day, month, year, gender)) {
        return;
    }

    // Create a JavaScript Date object
    const birthDate = new Date(year, month - 1, day);

    // Make sure the entered date actually exists
    if (
        birthDate.getFullYear() !== year ||
        birthDate.getMonth() !== month - 1 ||
        birthDate.getDate() !== day
    ) {
        alert("Please enter a valid calendar date.");
        return;
    }

    // Calculate day of week
    const dayIndex = birthDate.getDay();

    // Display result
    displayResult(dayIndex, gender.value);

    // Clear the form after success
    form.reset();

});


// ===========================================
// Validate User Input
// ===========================================

function validateInput(day, month, year, gender) {

    if (isNaN(day) || isNaN(month) || isNaN(year)) {
        alert("Please complete all fields.");
        return false;
    }

    if (day < 1 || day > 31) {
        alert("Day must be between 1 and 31.");
        return false;
    }

    if (month < 1 || month > 12) {
        alert("Month must be between 1 and 12.");
        return false;
    }

    if (year < 1900 || year > 2100) {
        alert("Please enter a valid year.");
        return false;
    }

    if (!gender) {
        alert("Please select your gender.");
        return false;
    }

    return true;

}


// ===========================================
// Display Result
// ===========================================

function displayResult(dayIndex, gender) {

    let akanName;

    if (gender === "male") {
        akanName = maleNames[dayIndex];
    } else {
        akanName = femaleNames[dayIndex];
    }

    document.getElementById("output").innerHTML = `
        🎉 You were born on <strong>${weekDays[dayIndex]}</strong>.<br><br>

        Your Akan name is<br>

        <span style="
            color:#0077cc;
            font-size:32px;
            font-weight:bold;
        ">
            ${akanName}
        </span>
    `;

}