const form = document.getElementById("volunteerForm");

form.addEventListener("submit", function(event){

    event.preventDefault();

    const volunteer = {

        name: document.getElementById("name").value,

        email: document.getElementById("email").value,

        phone: document.getElementById("phone").value,

        city: document.getElementById("city").value,

        interest: document.getElementById("interest").value
    };

    let volunteers =
        JSON.parse(localStorage.getItem("volunteers")) || [];

    volunteers.push(volunteer);

    localStorage.setItem(
        "volunteers",
        JSON.stringify(volunteers)
    );

    document.getElementById("message").innerText =
        "🎉 Registration Successful! Welcome to NayePankh.";

    form.reset();
});