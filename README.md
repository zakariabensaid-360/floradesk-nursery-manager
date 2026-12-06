# 🌿 FloraDesk — Nursery Manager

**FloraDesk** is a responsive nursery management application for maintaining a plant catalog and checking local weather conditions. It provides nursery staff with tools to manage plant details, monitor inventory, and get simple weather-based care guidance.

Built with **Vanilla JavaScript, Vite, and Tailwind CSS 4**, FloraDesk runs in the browser without a frontend framework or a custom backend.

---

## ✨ Features

### 🌱 Plant Inventory Management
- **Create plants:** Add plants with common and scientific names, category, light exposure, watering needs, quantity, price, and an image.
- **Edit plants:** Update an existing plant from the inventory card.
- **Delete plants:** Remove a plant after confirming the action.
- **Image preview:** Select an image and preview it in the form; images are converted to Base64 data URLs.
- **Critical-stock badges:** Highlight plants with five or fewer units.

### 🔎 Catalog Search, Filtering & Sorting
- Search the catalog by plant name.
- Filter plants by category, with category choices populated from the catalog.
- Sort alphabetically from A to Z or Z to A.
- Sort by price from high to low or low to high.

### 📊 Inventory Dashboard
- Track the total number of plant species and units in stock.
- Monitor the number of plants at critical stock levels.
- See estimated inventory value in Moroccan Dirhams (DH), calculated from quantity and price.
- Dashboard figures update when the inventory changes.

### 🌤️ Weather Monitoring
- Search for a city and retrieve current weather from the Open-Meteo geocoding and forecast APIs.
- Display current temperature, wind speed, and rain/sun conditions.
- Show a loading skeleton while weather information is being retrieved.
- Provide a basic plant-care note based on current conditions.

### ✅ Form Validation
- Validate plant details as they are entered and again when the form is submitted.
- Use regular expressions to validate text fields and numeric checks for quantity and price.
- Display inline validation feedback.

### 📱 Responsive Interface
- Responsive layouts for desktop, tablet, and mobile screens.
- Tailwind CSS 4 utility styling and accessible status regions for dynamic content.

---

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| HTML5 | Application structure and modal dialog |
| CSS3 | Styling entry point and custom styles |
| Tailwind CSS 4 | Utility-first styling and responsive design |
| Vanilla JavaScript (ES Modules) | Application logic and DOM updates |
| Vite 8 | Development server and production builds |
| Axios | HTTP requests to weather services |
| Open-Meteo API | City geocoding and current weather data |

No frontend framework or custom backend is required. Weather data is requested from public Open-Meteo endpoints, which do not require an API key.

---

## 📂 Project Structure

```text
floradesk-nursery-manager/
├── public/
│   └── favicon.ico
├── src/
│   ├── api/
│   │   └── WeatherApi.js
│   ├── components/
│   │   ├── createPlantCard.js
│   │   ├── createWeatherCard.js
│   │   └── createWeatherCardSkeleton.js
│   ├── utilities/
│   │   ├── appendCategorys.js
│   │   ├── renderCards.js
│   │   ├── sortAlphabete.js
│   │   ├── sortPrice.js
│   │   ├── updateStatistics.js
│   │   └── ValidateForm.js
│   ├── main.js
│   ├── plants.json
│   └── style.css
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (version 20 or later)
- [npm](https://www.npmjs.com/)

### Install and run

```bash
git clone https://github.com/zakariabensaid-360/floradesk-nursery-manager.git
cd floradesk-nursery-manager
git switch development
npm install
npm run dev
```

Open the local URL printed by Vite, usually `http://localhost:5173`.

---

## 📦 Production Build

Create an optimized production build:

```bash
npm run build
```

The generated files are placed in the `dist/` directory. To preview the build locally:

```bash
npm run preview
```

---

## 📖 How to Use

1. Click **Add a plant** to open the plant form.
2. Enter the plant's names, category, light exposure, watering needs, quantity, and price; choose an image if desired.
3. Submit the form to add the plant to the catalog.
4. Use **Edit** or **Delete** on a plant card to manage its record.
5. Search by plant name, select a category, and use the alphabetical or price controls to refine the catalog.
6. Review the dashboard for inventory totals, critical stock, and estimated value.
7. Enter a city in **Weather Search** to see current conditions and a basic care recommendation.

---

## 🌦️ Weather API Integration

FloraDesk uses the public [Open-Meteo API](https://open-meteo.com/) without an API key.

1. The geocoding endpoint resolves a city name to coordinates:
   `https://geocoding-api.open-meteo.com/v1/search`
2. The forecast endpoint retrieves current temperature, wind speed, rain, day/night status, and cloud cover:
   `https://api.open-meteo.com/v1/forecast`

Weather requests are implemented in `src/api/WeatherApi.js` using Axios. The application uses current rain, daylight, and cloud-cover values to determine the weather state shown in the care note.

---

## 📝 Development Notes

- Initial inventory is loaded from `src/plants.json`.
- Inventory changes are held in browser memory and reset when the page is reloaded; persistent storage is not currently implemented.
- New plant IDs are generated with `Date.now()`.
- Uploaded images are read as Base64 data URLs using the browser `FileReader` API.
- Inventory value is calculated as `quantity × price` and displayed in DH.
- Critical stock means a quantity of five units or fewer.
- Category filter options are populated from the current inventory.

---

## 🔮 Future Improvements

- [ ] Persist inventory with Local Storage or a database.
- [ ] Add user authentication and role-based access.
- [ ] Track plant stock history.
- [ ] Add detailed plant-care recommendations and multi-day weather forecasts.
- [ ] Add dashboard charts and inventory analytics.
- [ ] Export inventory data to CSV or PDF.

---

## 📄 License

This project is licensed under the **MIT License**. See [LICENSE](LICENSE) for details.

---

## 👨‍💻 Author

**Zakaria Bensaid**

- GitHub: [@zakariabensaid-360](https://github.com/zakariabensaid-360)
