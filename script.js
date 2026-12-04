const threePhotos = [
  "images/placeholder.svg",
  "images/placeholder-2.svg",
  "images/placeholder-3.svg",
];

const pickupLocations = {
  "Manolo Fortich, Bukidnon": { lat: 8.3672, lng: 124.8644 },
  "Malaybalay City, Bukidnon": { lat: 8.1575, lng: 125.1278 },
  "Valencia City, Bukidnon": { lat: 7.9064, lng: 125.0942 },
  "Impasug-ong, Bukidnon": { lat: 8.3036, lng: 125.0003 },
};

const tools = [
  {
    id: 1,
    name: "Rotary Tiller",
    category: "Tillers",
    dailyRate: 700,
    photos: threePhotos,
    condition:
      "Good working condition. Blades sharpened last month; starts easily.",
    municipality: "Manolo Fortich, Bukidnon",
    streetAddress: "",
  },
  {
    id: 2,
    name: "Mini Power Tiller",
    category: "Tillers",
    dailyRate: 450,
    photos: threePhotos,
    condition: "",
    municipality: "Manolo Fortich, Bukidnon",
    streetAddress: "Purok 2, Tankulan",
  },
  {
    id: 3,
    name: "Large Power Tiller",
    category: "Tillers",
    dailyRate: 1200,
    photos: threePhotos,
    condition: "",
    municipality: "Manolo Fortich, Bukidnon",
    streetAddress: "Purok 2, Tankulan",
  },
  {
    id: 4,
    name: "Gasoline Water Pump",
    category: "Water Pumps",
    dailyRate: 350,
    photos: threePhotos,
    condition: "",
    municipality: "Manolo Fortich, Bukidnon",
    streetAddress: "Purok 2, Tankulan",
  },
  {
    id: 5,
    name: "Diesel Water Pump",
    category: "Water Pumps",
    dailyRate: 500,
    photos: threePhotos,
    condition: "",
    municipality: "Manolo Fortich, Bukidnon",
    streetAddress: "Purok 2, Tankulan",
  },
  {
    id: 6,
    name: "Submersible Water Pump",
    category: "Water Pumps",
    dailyRate: 650,
    photos: threePhotos,
    condition: "",
    municipality: "Manolo Fortich, Bukidnon",
    streetAddress: "Purok 2, Tankulan",
  },
  {
    id: 7,
    name: "Portable Generator",
    category: "Generators",
    dailyRate: 800,
    photos: threePhotos,
    condition: "",
    municipality: "Manolo Fortich, Bukidnon",
    streetAddress: "Purok 2, Tankulan",
  },
  {
    id: 8,
    name: "Compact Generator",
    category: "Generators",
    dailyRate: 400,
    photos: threePhotos,
    condition: "",
    municipality: "Manolo Fortich, Bukidnon",
    streetAddress: "Purok 2, Tankulan",
  },
  {
    id: 9,
    name: "Diesel Generator",
    category: "Generators",
    dailyRate: 1500,
    photos: ["images/placeholder.svg"],
    condition: "",
    municipality: "Manolo Fortich, Bukidnon",
    streetAddress: "Purok 2, Tankulan",
  },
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
    const inCategory =
      activeCategory === "All" || tool.category === activeCategory;
    const hasKeyword = tool.name.toLowerCase().includes(keyword);
    const withinBudget =
      rateText === "" || invalidRate || tool.dailyRate <= maxRate;
    if (inCategory && hasKeyword && withinBudget) {
      cards += `<article class="tool-card">
            <a class="card-link" href="detail.html?id=${tool.id}">
            <img src="${tool.photos[0]}" alt="${tool.name}">
            <h2>${tool.name}</h2>
            <p>₱${tool.dailyRate} / day</p>
            </a>
            </article>`;
    }
  }
  if (cards === "") cards = "<p>No equipment found</p>";
  toolGrid.innerHTML = cards;
}
if (toolGrid) {
  showTools();
}

const mainPhoto = document.getElementById("main-photo");
const thumbList = document.getElementById("thumb-list");

function selectPhoto(photoSrc, clickedBtn) {
  mainPhoto.src = photoSrc;
  for (const btn of document.querySelectorAll(".thumb")) {
    btn.classList.remove("active");
    btn.setAttribute("aria-pressed", "false");
  }
  clickedBtn.classList.add("active");
  clickedBtn.setAttribute("aria-pressed", "true");
}
function showToolDetail() {
  const id = Number(new URLSearchParams(window.location.search).get("id"));
  const toolInfo = document.getElementById("tool-info");
  let currentTool = null;
  for (const tool of tools) {
    if (tool.id === id) currentTool = tool;
  }
  if (currentTool === null) {
    document.getElementById("tool-name").textContent = "Tool not found";
    mainPhoto.hidden = true;
    toolInfo.hidden = true;
    return;
  }
  document.getElementById("tool-name").textContent = currentTool.name;
  document.getElementById("tool-category").textContent = currentTool.category;
  document.getElementById("tool-rate").textContent =
    `₱${currentTool.dailyRate} / day`;

  const notes = (currentTool.condition || "").trim();
  document.getElementById("tool-condition").textContent =
    notes === "" ? "No condition notes provided" : notes;
  const municipality = (currentTool.municipality || "Bukidnon").trim();
  const street = (currentTool.streetAddress || "").trim();
  document.getElementById("tool-pickup").textContent =
    street === "" ? municipality : `${street}, ${municipality}`;

  const coords = pickupLocations[municipality] || {
    lat: 8.1575,
    lng: 125.1278,
  };
  const offset = 0.02;
  const bbox = `${coords.lng - offset},${coords.lat - offset},${coords.lng + offset},${coords.lat + offset}`;
  const pickupMap = document.getElementById("pickup-map");
  pickupMap.src = `https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${coords.lat},${coords.lng}`;
  pickupMap.title = `Pickup location map for ${municipality}`;
  mainPhoto.src = currentTool.photos[0];
  mainPhoto.alt = currentTool.name;
  if (currentTool.photos.length <= 1) return;
  let thumbs = "";
  for (let i = 0; i < currentTool.photos.length; i++) {
    const src = currentTool.photos[i];
    const active = i === 0 ? " active" : "";
    thumbs += `<button type="button" class="thumb${active}" aria-pressed="${i === 0}" onclick="selectPhoto('${src}', this)">
        <img src="${src}" alt="${currentTool.name} view ${i + 1}">
        </button>`;
  }
  thumbList.innerHTML = thumbs;
}
if (mainPhoto) showToolDetail();
