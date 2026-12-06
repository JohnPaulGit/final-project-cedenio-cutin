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
// Reads a saved list from localStorage, or an empty list if nothing is saved yet.
function loadList(key) {
  const saved = localStorage.getItem(key);
  if (saved === null) {
    return [];
  }
  return JSON.parse(saved);
}

// Saves a list to localStorage as text.
function saveList(key, list) {
  localStorage.setItem(key, JSON.stringify(list));
}

// Tools added through the Lend page, combined with the 9 built-in tools above.
const lentTools = loadList("lentTools");
const allTools = tools.concat(lentTools);

// Every rental inquiry submitted so far.
const rentalInquiries = loadList("rentalInquiries");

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
  for (const tool of allTools) {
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
let currentTool = null;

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
  currentTool = null;
  for (const tool of allTools) {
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


const inquiryDate = document.getElementById("inquiry-date");
const inquiryDescription = document.getElementById("inquiry-description");
const inquiryConfirmation = document.getElementById("inquiry-confirmation");

function submitInquiry() {
  const date = inquiryDate.value.trim();
  const description = inquiryDescription.value.trim();

  inquiryDate.classList.toggle("invalid", date === "");
  inquiryDescription.classList.toggle("invalid", description === "");

  if (date === "" || description === "") {
    inquiryConfirmation.hidden = true;
    return;
  }

  rentalInquiries.push({ tool: currentTool.name, date: date, description: description });
  saveList("rentalInquiries", rentalInquiries);

  inquiryDate.value = "";
  inquiryDescription.value = "";

  inquiryConfirmation.textContent = `Request sent for ${currentTool.name} on ${date}.`;
  inquiryConfirmation.hidden = false;
}

if (mainPhoto) showToolDetail();


const listingName = document.getElementById("listing-name");
const listingCategory = document.getElementById("listing-category");
const listingRate = document.getElementById("listing-rate");
const listingRateError = document.getElementById("listing-rate-error");
const listingMunicipality = document.getElementById("listing-municipality");
const listingCondition = document.getElementById("listing-condition");
const listingPhotos = document.getElementById("listing-photos");
const listingConfirmation = document.getElementById("listing-confirmation");

// Reads every picked file into a data URL (text that works as an <img src>), then runs onAllDone with the finished list.
function readPhotos(files, onAllDone) {
  const dataUrls = [];
  if (files.length === 0) {
    onAllDone(dataUrls);
    return;
  }
  let doneCount = 0;
  for (let i = 0; i < files.length; i++) {
    const reader = new FileReader();
    reader.onload = function () {
      dataUrls[i] = reader.result;
      doneCount = doneCount + 1;
      if (doneCount === files.length) {
        onAllDone(dataUrls);
      }
    };
    reader.readAsDataURL(files[i]);
  }
}

function submitListing() {
  const name = listingName.value.trim();
  const category = listingCategory.value;
  const rateText = listingRate.value.trim();
  const municipality = listingMunicipality.value;

  const rateNum = Number(rateText);
  const rateBlank = rateText === "";
  const rateNonPositive = !rateBlank && rateNum <= 0;

  listingName.classList.toggle("invalid", name === "");
  listingCategory.classList.toggle("invalid", category === "");
  listingRate.classList.toggle("invalid", rateBlank || rateNonPositive);
  listingMunicipality.classList.toggle("invalid", municipality === "");
  listingRateError.hidden = !rateNonPositive;

  if (name === "" || category === "" || rateBlank || rateNonPositive || municipality === "") {
    listingConfirmation.hidden = true;
    return;
  }

  readPhotos(listingPhotos.files, function (photoUrls) {
    const newTool = {
      id: Date.now(),
      name: name,
      category: category,
      dailyRate: rateNum,
      photos: photoUrls.length > 0 ? photoUrls : ["images/placeholder.svg"],
      condition: listingCondition.value.trim(),
      municipality: municipality,
      streetAddress: "",
    };

    lentTools.push(newTool);
    saveList("lentTools", lentTools);

    listingName.value = "";
    listingCategory.value = "";
    listingRate.value = "";
    listingMunicipality.value = "";
    listingCondition.value = "";
    listingPhotos.value = "";

    listingConfirmation.textContent = `${name} was added to the catalog.`;
    listingConfirmation.hidden = false;
  });
}

const inquiriesList = document.getElementById("inquiries-list");

function showInquiries() {
  if (rentalInquiries.length === 0) {
    inquiriesList.innerHTML = "<p>No rental inquiries yet.</p>";
    return;
  }
  let items = "";
  for (const inquiry of rentalInquiries) {
    items += `
      <article class="inquiry-item">
        <h3>${inquiry.tool}</h3>
        <p>${inquiry.date}</p>
        <p>${inquiry.description}</p>
      </article>`;
  }
  inquiriesList.innerHTML = items;
}

if (inquiriesList) {
  showInquiries();
}
