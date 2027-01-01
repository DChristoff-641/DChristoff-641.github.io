//GLOBALS
let global_theme = localStorage.getItem("data-bs-theme");

// dictates behavior of the light/dark button
function light_dark() {
let tag = document.querySelector("html");
let theme = tag?.getAttribute("data-bs-theme");
    if (theme == "dark")
    {
        tag.setAttribute("data-bs-theme", "light");
        localStorage.setItem("data-bs-theme", "light");

    }
    else if (theme == "light")
    {
        tag.setAttribute("data-bs-theme", "dark");
        localStorage.setItem("data-bs-theme", "dark");
    }
}
