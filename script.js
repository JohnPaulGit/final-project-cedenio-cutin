// Mock data: every tool shown in the catalog.
// Each category must match a category button name exactly.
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

// The category the user picked. "All" means show every tool.
let selectedCategory = "All";

const toolGrid = document.getElementById("tool-grid");
const noResults = document.getElementById("no-results");

// Returns true if the tool should be shown.
function matchesCategory(tool) {
    if (selectedCategory === "All") {
        return true;
    }
    if (tool.category === selectedCategory) {
        return true;
    }
    return false;
}

// Returns the HTML text of one tool card.
function makeCard(tool) {
    return `
        <article class="tool-card">
            <img src="${tool.image}" alt="${tool.name}">
            <h2>${tool.name}</h2>
            <p>₱${tool.dailyRate} / day</p>
        </article>`;
}

// Draws the cards for selectedCategory.
function renderCatalog() {
    let cards = "";
    let count = 0;

    for (let i = 0; i < tools.length; i++) {
        const tool = tools[i];
        if (matchesCategory(tool)) {
            cards = cards + makeCard(tool);
            count = count + 1;
        }
    }

    toolGrid.innerHTML = cards;

    if (count === 0) {
        noResults.hidden = false;
    } else {
        noResults.hidden = true;
    }
}

// Marks the selected category button as active.
function highlightButton() {
    const buttons = document.querySelectorAll(".category-button");

    for (let i = 0; i < buttons.length; i++) {
        const button = buttons[i];

        if (button.textContent.trim() === selectedCategory) {
            button.classList.add("active");
            button.setAttribute("aria-pressed", "true");
        } else {
            button.classList.remove("active");
            button.setAttribute("aria-pressed", "false");
        }
    }
}

// Runs when a category button is clicked.
function selectCategory(category) {
    selectedCategory = category;
    renderCatalog();
    highlightButton();
}

renderCatalog();
highlightButton();