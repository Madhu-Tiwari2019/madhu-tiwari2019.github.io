
// Dark Mode Function
function changeTheme() {
    document.body.classList.toggle("dark-mode");

    const button = document.getElementById("themeBtn");

    if (document.body.classList.contains("dark-mode")) {
        button.innerText = "☀ Light Mode";
    } else {
        button.innerText = "☾ Dark Mode";
    }
}

// Contact Button Function
function showMessage() {
    alert("Thank you for visiting my portfolio! Feel free to contact me.");
}
