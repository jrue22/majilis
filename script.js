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