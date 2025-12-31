document.getElementById("loginForm").addEventListener("submit", function (e) {
    e.preventDefault(); // Prevent default form submission

    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;
    const errorMessage = document.getElementById("errorMessage");

    // Validate input
    if (username === "electronic" && password === "0000") {
        alert("Login successful!");
        // Add further logic here, e.g., redirecting to another page
    } else {
        errorMessage.textContent = "Invalid username or password.";
    }
});