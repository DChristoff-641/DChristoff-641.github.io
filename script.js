//GLOBALS
let global_theme = localStorage.getItem("data-bs-theme");
if (global_theme) 
{
    document.querySelector("html").setAttribute("data-bs-theme", global_theme);
}

// dictates behavior of the light/dark button
function light_dark() {
let tag = document.querySelector("html");
let theme = tag?.getAttribute("data-bs-theme");
    if (theme == "dark")
    {
        tag.setAttribute("data-bs-theme", "light");
        localStorage.setItem("data-bs-theme", "light");

    }
    if (theme == "light")
    {
        tag.setAttribute("data-bs-theme", "dark");
        localStorage.setItem("data-bs-theme", "dark");
    }
    else 
    {
        tag.setAttribute("data-bs-theme", "light");
        localStorage.setItem("data-bs-theme", "light");
}
