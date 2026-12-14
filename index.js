var modoescuro = document.getElementById("btn-tema");

modoescuro.addEventListener("click", () => {
    var html = document.documentElement;

    var tema = html.getAttribute("data-bs-theme");

    if (tema === "dark") {
        html.setAttribute("data-bs-theme", "light");
        modoescuro.innerHTML = "🌙";
    } else {
        html.setAttribute("data-bs-theme", "dark");
        modoescuro.innerHTML = "☀️";
    }
});