document.getElementById("agecalculator").addEventListener("submit", function(e) {
    e.preventDefault(); // prevent page reload
    calculateAge();
});

function calculateAge(){
    const today = new Date();
    const birthdateInput = document.getElementById("birthdate").value;
    const birthdateParts = birthdateInput.split("-");

    // Parse as numbers
    const birthDay = parseInt(birthdateParts[0], 10);
    const birthMonth = parseInt(birthdateParts[1], 10) - 1; // month index starts at 0
    const birthYear = parseInt(birthdateParts[2], 10);

    const birthDate = new Date(birthYear, birthMonth, birthDay);

    if(isNaN(birthDate)){
        alert("Invalid Date Format: Please enter a valid date in DD-MM-YYYY format.");
        return;
    }

    const ageInMilliseconds = today - birthDate;
    const ageInseconds = Math.floor(ageInMilliseconds/1000);
    const ageInminutes = Math.floor(ageInseconds/60);
    const ageInhours = Math.floor(ageInminutes/60);
    const ageIndays = Math.floor(ageInhours/24);
    const ageInweeks = Math.floor(ageIndays/7);
    const ageInmonths = Math.floor(ageIndays/30.436875);
    const ageInyears = Math.floor(ageIndays/365.25);

    const resultcontainer  = document.getElementById("resultcontainer");
    const result = document.getElementById("result");

    result.innerHTML = `
        <div class="result-items">
            <h3>Age:</h3>
            <p>${ageInyears} Years ${ageInmonths % 12} Months ${ageIndays % 30} Days</p>
        </div>
        <div class="result-items">
            <h3>Months passed:</h3>
            <p>${ageInmonths}</p>
        </div>
        <div class="result-items">
            <h3>Weeks Passed:</h3>
            <p>${ageInweeks}</p>
        </div>
        <div class="result-items">
            <h3>Days Passed:</h3>
            <p>${ageIndays}</p>
        </div>
        <div class="result-items">
            <h3>Hours Passed:</h3>
            <p>${ageInhours}</p>
        </div>
        <div class="result-items">
            <h3>Minutes Passed:</h3>
            <p>${ageInminutes}</p>
        </div>
        <div class="result-items">
            <h3>Seconds Passed:</h3>
            <p>${ageInseconds}</p>
        </div>
    `;
  
    resultcontainer.style.display = "block";
}
