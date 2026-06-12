

const theme = document.getElementById("theme");

theme.addEventListener("click", function () {

    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {
        theme.textContent = "Light Mode";
    } else {
        theme.textContent = "Dark Mode";
    }

});
