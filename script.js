const interests = [
    {label: "Reading", item: "The Master and Margarita by Bulgakov"},
    {label: "Learning", item: "Russian"},
    {label: "Building", item: "Majlis and Doma"},
];

const list = document.querySelector("#interests-list");

for (const entry of interests){
    const li = document.createElement("li");
    const label = document.createElement("strong");
    label.textContent = entry.label + ": ";
    li.append(label, entry.item);
    list.append(li); 
}

const toggle = document.querySelector("#theme-toggle");

function setTheme(theme) {
    document.documentElement.dataset.theme = theme;
    toggle.setAttribute("aria-pressed", theme === "dark");
    toggle.textContent = theme === "dark" ? "Light the lamps" : "Dim the lamps";
    localStorage.setItem("theme", theme);
}

toggle.addEventListener("click", () => {
    const current = document.documentElement.dataset.theme;
    setTheme(current === "dark" ? "light" : "dark");
});

const saved = localStorage.getItem("theme");
const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
setTheme(saved || (prefersDark ? "dark" : "light"));