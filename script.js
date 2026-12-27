const langBtn = document.getElementById("langBtn");
const themeBtn = document.getElementById("themeBtn");

let currentLang = localStorage.getItem("language") || "ar";
let currentTheme = localStorage.getItem("theme") || "dark";

function applyLanguage(lang) {
    currentLang = lang;

    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";

    document.querySelectorAll("[data-ar]").forEach(element => {
        element.textContent = element.dataset[lang];
    });

    langBtn.textContent = lang === "ar" ? "EN" : "AR";

    localStorage.setItem("language", lang);
}

function applyTheme(theme) {
    currentTheme = theme;

    document.body.classList.toggle("light", theme === "light");

    themeBtn.textContent = theme === "dark" ? "☀" : "☾";

    localStorage.setItem("theme", theme);
}

langBtn.addEventListener("click", () => {
    applyLanguage(currentLang === "ar" ? "en" : "ar");
});

themeBtn.addEventListener("click", () => {
    applyTheme(currentTheme === "dark" ? "light" : "dark");
});

applyLanguage(currentLang);
applyTheme(currentTheme);