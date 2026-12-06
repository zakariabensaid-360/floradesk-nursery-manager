//  getting the utilities
import { renderCards } from "./utilities/renderCards";
import { updateStatistics } from "./utilities/updateStatistics";
import { sortAlphabete } from "./utilities/sortAlphabete";
import { sortPrice } from "./utilities/sortPrice";
// getting the components
import createWeatherCard from "./components/createWeatherCard";
import createWeatherCardSkeleton from "./components/createWeatherCardSkeleton";
// getting the apis && data pants
import WeatherAPI from "./api/WeatherApi";
import plants from "./plants.json"
import { appendCategorys } from "./utilities/appendCategorys";

let editingMode = false
let i = null;


appendCategorys(plants.plants)
renderCards(plants);
updateStatistics(plants);


// Modal
const modal = document.getElementById("modal");
const openBtn = document.getElementById("open-modal");
const closeBtn = document.getElementById("close-modal");
const form = document.getElementById("plant-form");

openBtn.addEventListener("click", () => {
  modal.removeAttribute("hidden");
  modal.showModal();
});
closeBtn.addEventListener("click", () => {
  modal.toggleAttribute("hidden");
  modal.close();
  if(editingMode) editingMode = false;
  form.reset()
});

// Image upload
const upload = document.getElementById("upload");
const label = document.getElementById("upload-img");

let base64Image = "";

upload.addEventListener("change", () => {
  const file = upload.files[0];

  if (!file) return;

  const reader = new FileReader();

  reader.onload = () => {
    base64Image = reader.result;

    const img = document.createElement("img");
    img.src = base64Image;

    const oldImage = label.querySelector("svg, img");

    if (oldImage) oldImage.replaceWith(img);
    else label.append(img);
  };

  reader.readAsDataURL(file);
});

// Validation fields
const fields = {
  name: {
    input: document.getElementById("name-input"),
    error: document.getElementById("name-error"),
    message: "Please enter a valid plant name.",
    validate: (value) => /^[\p{L}]+(?:[ '-][\p{L}]+)*$/u.test(value.trim()),
  },
  scientificName: {
    input: document.getElementById("scientific-name-input"),
    error: document.getElementById("scientific-name-error"),
    message: "Please enter a valid scientific name.",
    validate: (value) => /^[\p{L}]+(?:[ -][\p{L}]+)*$/u.test(value.trim()),
  },
  category: {
    input: document.getElementById("category-input"),
    error: document.getElementById("category-error"),
    message: "Please enter a valid category.",
    validate: (value) => /^[\p{L}]+(?:[ '-][\p{L}]+)*$/u.test(value.trim()),
  },
  exposition: {
    input: document.getElementById("exposition-input"),
    error: document.getElementById("exposition-error"),
    message: "Please enter a valid exposition.",
    validate: (value) => /^[\p{L}]+(?:[ '-][\p{L}]+)*$/u.test(value.trim()),
  },
  watering: {
    input: document.getElementById("watering-input"),
    error: document.getElementById("watering-error"),
    message: "Please enter a valid watering description.",
    validate: (value) => /^[\p{L}]+(?:[ '-][\p{L}]+)*$/u.test(value.trim()),
  },
  quantity: {
    input: document.getElementById("quantity-input"),
    error: document.getElementById("quantity-error"),
    message: "Quantity must be a non-negative integer.",
    validate: (value) =>
      value.trim() !== "" &&
      Number.isInteger(Number(value)) &&
      Number(value) >= 0,
  },
  price: {
    input: document.getElementById("price-input"),
    error: document.getElementById("price-error"),
    message: "Price must be a positive number.",
    validate: (value) =>
      value.trim() !== "" &&
      Number.isFinite(Number(value)) &&
      Number(value) > 0,
  },
};

// Validate one field
function validateField(field) {
  const isValid = field.validate(field.input.value);

  field.error.textContent = isValid ? "" : field.message;
  field.error.classList.toggle("hidden", isValid);

  return isValid;
}



// Validate while typing
form.addEventListener("input", (e) => {
  const field = Object.values(fields).find((field) => field.input === e.target);

  if (field) validateField(field);
});

// Submit form
form.addEventListener("submit", (e) => {
  e.preventDefault();

  let isFormValid = true;

  Object.values(fields).forEach((field) => {
    if (!validateField(field)) {
      isFormValid = false;
    }
  });

  if (!isFormValid) return;

  // Create plant object
  const newPlant = {
    id: Date.now(),
    name: fields.name.input.value.trim(),
    scientificName: fields.scientificName.input.value.trim(),
    category: fields.category.input.value.trim(),
    exposition: fields.exposition.input.value.trim(),
    watering: fields.watering.input.value.trim(),
    quantity: Number(fields.quantity.input.value),
    price: Number(fields.price.input.value),
    image: base64Image,
  };
if(editingMode) {
  plants.plants[i] = newPlant;
  renderCards(plants)
  appendCategorys(plants.plants)
  updateStatistics(plants)
   modal.close();
} else {
// Add plant at the beginning
  plants.plants.unshift(newPlant);

  // Render updated cards
  updateStatistics(plants)
  appendCategorys(plants.plants)
  renderCards(plants);

  // Reset everything
  form.reset();
  base64Image = "";

  // Reset image preview

  const preview = label.querySelector("img");
  if (preview) {
    preview.remove();
  }

  // Reset errors
  Object.values(fields).forEach((field) => {
    field.error.textContent = "";
    field.error.classList.add("hidden");
  });

  modal.close();
}
  
});

cards.addEventListener("click", (e) => {
  const card = e.target.closest("article");
  if (!card) return;
  const button = e.target.closest("button");
  if (!button) return;
  const action = button.dataset.action;
  const cardID = card.dataset.id;
if (action == "edit") {
    modal.removeAttribute("hidden");
    modal.showModal();
    editingMode = true
    const index = plants.plants.findIndex(p => p.id == cardID);
    i= index
    const objData = plants.plants[index];

    const DataForm = new FormData(form);

    for (const [key] of DataForm) {
        if (key == "image") continue;

        const input = form.elements.namedItem(key);

        if (input) {
            input.value = objData[key] ?? "";
        }
    }

    
} else if (action == "delete") {
    const confirmDelete = confirm("Are you sure you want to delete this plant?");

    if (!confirmDelete) return;

    card.remove();

    const index = plants.plants.findIndex((plant) => plant.id == cardID);

    plants.plants.splice(index, 1);

    updateStatistics(plants);
    appendCategorys(plants.plants);
}
});
const plantSearch = document.getElementById("filter-plant");
const category = document.getElementById("sort-catg");
const price = document.getElementById("sort-price");
const alpha = document.getElementById("sort-alpha");

function filterAndRenderPlants() {
  let filtered = [...plants.plants];

  // 1. Search by plant name
  const value = plantSearch.value.toLowerCase();

  if (value) {
    filtered = filtered.filter((plant) =>
      plant.name.toLowerCase().includes(value)
    );
  }

  // 2. Sort alphabetically
  if (alpha.value) {
    filtered = sortAlphabete(filtered, alpha.value);
  }

  // 3. Sort by price
  if (price.value) {
    filtered = sortPrice(filtered, price.value);
  }

  // 4. Filter by category
  if (category.value) {
    filtered = filtered.filter((plant) =>
      plant.category === category.value
    );
  }

  // 5. Render filtered plants
  renderCards({ plants: filtered });
}

// Trigger when search input changes
plantSearch.addEventListener("input", filterAndRenderPlants);

// Trigger when sorting/filtering selects change
category.addEventListener("change", filterAndRenderPlants);
price.addEventListener("change", filterAndRenderPlants);
alpha.addEventListener("change", filterAndRenderPlants);


const weatherSub = document.getElementById("weather-submit");
const WeatherCard = document.getElementById("weather-card");
const WeatherSearch = document.getElementById("weather-search");
weatherSub.addEventListener("click", async (e) => {
  e.preventDefault();
  try {
    WeatherCard.replaceChildren();
    WeatherCard.append(createWeatherCardSkeleton())
    const data = await WeatherAPI(WeatherSearch.value.toLocaleLowerCase());
    const card = createWeatherCard(data);
    WeatherCard.replaceChildren();
    WeatherCard.append(card);
  } catch (error) {
    WeatherCard.replaceChildren()
    WeatherCard.textContent = error;
  }
});



