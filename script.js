const tools = [
    { id: 1, name: "Rotary Tiller", category: "Tillers", dailyRate: 700, image: "images/placeholder.svg" },
    { id: 2, name: "Mini Power Tiller", category: "Tillers", dailyRate: 450, image: "images/placeholder.svg" },
    { id: 3, name: "Large Power Tiller", category: "Tillers", dailyRate: 1200, image: "images/placeholder.svg" },
    { id: 4, name: "Gasoline Water Pump", category: "Water Pumps", dailyRate: 350, image: "images/placeholder.svg" },
    { id: 5, name: "Diesel Water Pump", category: "Water Pumps", dailyRate: 500, image: "images/placeholder.svg" },
    { id: 6, name: "Submersible Water Pump", category: "Water Pumps", dailyRate: 650, image: "images/placeholder.svg" },
    { id: 7, name: "Portable Generator", category: "Generators", dailyRate: 800, image: "images/placeholder.svg" },
    { id: 8, name: "Compact Generator", category: "Generators", dailyRate: 400, image: "images/placeholder.svg" },
    { id: 9, name: "Diesel Generator", category: "Generators", dailyRate: 1500, image: "images/placeholder.svg" }
];
const toolGrid = document.getElementById("tool-grid");
const searchInput = document.getElementById("search-input");
const rateInput = document.getElementById("rate-input");
const rateError = document.getElementById("rate-error");
let activeCategory = "All";

function selectCategory(category) {
    activeCategory = category;
    showTools();
}

function showTools() {
    const keyword = searchInput.value.toLowerCase().trim();
    const rateText = rateInput.value.trim();
    const maxRate = Number(rateText);
    const invalidRate = rateText !== "" && maxRate <= 0;
    rateError.hidden = !invalidRate;
    rateInput.classList.toggle("invalid", invalidRate);
    let cards = "";
    for (const tool of tools) {
        const inCategory = activeCategory === "All" || tool.category === activeCategory;
        const hasKeyword = tool.name.toLowerCase().includes(keyword);
        const withinBudget = rateText === "" || invalidRate || tool.dailyRate <= maxRate;
        if (inCategory && hasKeyword && withinBudget) {
            cards += `<article class="tool-card"><img src="${tool.image}" alt="${tool.name}"><h2>${tool.name}</h2><p>₱${tool.dailyRate} / day</p></article>`;
        }
    }
    if (cards === "") cards = "<p>No equipment found</p>";
    toolGrid.innerHTML = cards;
}
showTools();