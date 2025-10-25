document.addEventListener("DOMContentLoaded", function() {
    const popup = document.getElementById("popup");
    const submitBtn = document.getElementById("submitName");
    const usernameInput = document.getElementById("username");
    const welcomeMessage = document.getElementById("welcomeMessage");

    // Show popup on page load
    popup.style.display = "flex";

    // When user clicks Continue
    submitBtn.addEventListener("click", () => {
        const name = usernameInput.value.trim();

        if (name === "") {
            alert("Please enter your name before proceeding.");
        } else {
            popup.style.display = "none";
            welcomeMessage.textContent = `Welcome, ${name}! We’re glad to have you here.`;
        }
    });
});
