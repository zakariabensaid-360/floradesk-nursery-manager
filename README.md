
# 🌿 FloraDesk — Nursery Manager

**FloraDesk** is a modern, responsive nursery management application designed to simplify plant inventory management and weather monitoring. It provides nursery staff with an intuitive dashboard to manage plant collections, track stock levels, monitor inventory value, and access real-time weather information to support better plant care decisions.

Built with **Vanilla JavaScript, Vite, and Tailwind CSS 4**, FloraDesk offers a lightweight and efficient user experience without relying on frontend frameworks or a backend server.

---

## ✨ Features

### 🌱 Plant Inventory Management
- **Add Plants:** Create new plant records with detailed information.
- **Edit Plants:** Update existing plant information through a modal form.
- **Delete Plants:** Remove plants from the inventory.
- **Image Upload:** Upload and preview plant images using Base64 data URLs.
- **Dynamic Rendering:** Display plant information through reusable JavaScript components.

### 🔎 Search & Filtering
- Search plants by their common name.
- Filter the catalog by plant category.
- Dynamically generate category options based on the inventory.

### 📊 Inventory Dashboard
- Track the total number of plant species.
- Monitor total available plant units.
- Identify critical stock levels.
- Calculate estimated inventory value in Moroccan Dirhams (DH).
- Display warning badges for plants with five units or fewer.

### 🌤️ Weather Monitoring
- Search for weather conditions by city.
- Retrieve current weather information using Open-Meteo.
- Display temperature, wind speed, rainfall, and cloud cover.
- Identify daytime and nighttime conditions.
- Provide basic plant-care recommendations based on rain and sunlight.
- Display loading skeletons while weather data is being retrieved.

### ✅ Form Validation
- Validate user input in real time.
- Use regular expressions to validate text fields.
- Display inline validation feedback.
- Validate form data again before submission.

### 📱 Responsive Design
- Responsive interface for desktop, tablet, and mobile devices.
- Modern styling powered by Tailwind CSS 4.
- Clean and intuitive user experience.

---

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| HTML5 | Application structure and modal dialogs |
| CSS3 | Custom styling |
| Tailwind CSS 4 | Utility-first styling and responsive design |
| Vanilla JavaScript (ES Modules) | Application logic and DOM manipulation |
| Vite 8 | Development server and production builds |
| Axios | HTTP requests and API communication |
| Open-Meteo API | City geocoding and weather information |

No frontend framework or backend is required. The application runs entirely in the browser using JavaScript modules and public weather APIs.

---

## 📂 Project Structure

```text
floradesk-nursery-manager/
│
├── public/
│   └── favicon.ico
│
├── src/
│   ├── api/
│   │   └── WeatherApi.js
│   │
│   ├── components/
│   │   ├── createPlantCard.js
│   │   ├── createWeatherCard.js
│   │   └── createWeatherCardSkeleton.js
│   │
│   ├── utilities/
│   │   ├── renderCards.js
│   │   ├── updateStatistics.js
│   │   └── ValidateForm.js
│   │
│   ├── main.js
│   ├── plants.json
│   └── style.css
│
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
└── README.md
```

---

## 🚀 Getting Started

Follow these instructions to run FloraDesk locally.

### Prerequisites

Make sure you have installed:

- [Node.js](https://nodejs.org/) (version 20 or later)
- [npm](https://www.npmjs.com/)

### 1. Clone the Repository

```bash
git clone https://github.com/zakariabensaid-360/floradesk-nursery-manager.git
```

### 2. Navigate to the Project Directory

```bash
cd floradesk-nursery-manager
```

### 3. Switch to the Development Branch

```bash
git switch development
```

### 4. Install Dependencies

```bash
npm install
```

### 5. Start the Development Server

```bash
npm run dev
```

Open the local URL provided by Vite, usually:

```text
http://localhost:5173
```

---

## 📦 Production Build

Generate an optimized production build:

```bash
npm run build
```

The generated files will be available in the `dist/` directory.

Preview the production build locally:

```bash
npm run preview
```

---

## 📖 How to Use

1. **Add a Plant:** Click the "Add a plant" button to open the inventory form.
2. **Enter Plant Details:** Provide the plant name, scientific name, category, light exposure, watering requirements, quantity, and price.
3. **Upload an Image:** Optionally select an image to preview and associate with the plant.
4. **Manage Inventory:** Use the Edit and Delete actions available on each plant card.
5. **Search & Filter:** Find plants by name or filter the catalog by category.
6. **Monitor Statistics:** Check inventory totals, stock alerts, and estimated inventory value.
7. **Check the Weather:** Enter a city name to retrieve current weather conditions and receive basic plant-care guidance.

---

## 🌦️ Weather API Integration

FloraDesk uses the public [Open-Meteo API](https://open-meteo.com/) to retrieve weather information without requiring an API key.

### 1. Geocoding API

Resolves the entered city name into geographic coordinates (latitude and longitude).

```text
https://geocoding-api.open-meteo.com/v1/search
```

### 2. Forecast API

Uses the retrieved coordinates to request current weather conditions, including:

- Temperature
- Wind speed
- Rainfall
- Cloud cover
- Day/night status

```text
https://api.open-meteo.com/v1/forecast
```

Weather requests are handled through Axios in `src/api/WeatherApi.js`.

---

## 📝 Development Notes

- Plant inventory data is initially loaded from `src/plants.json`.
- Inventory changes are stored in browser memory and reset after a page reload.
- New plant IDs are generated using `Date.now()`.
- Uploaded images are converted into Base64 data URLs using the `FileReader` API.
- Inventory value is calculated using `quantity × price`.
- All inventory values are displayed in Moroccan Dirhams (DH).
- Critical stock is defined as a quantity less than or equal to five units.
- Category filter options are generated dynamically from the initial inventory.
- Weather information is retrieved from public Open-Meteo endpoints.

---

## 🔮 Future Improvements

- [ ] Persistent inventory storage using Local Storage or a database.
- [ ] User authentication and role-based access.
- [ ] Plant stock history and inventory tracking.
- [ ] Advanced filtering and sorting options.
- [ ] Detailed plant-care recommendations.
- [ ] Weather forecasts for upcoming days.
- [ ] Dashboard charts and inventory analytics.
- [ ] Export inventory data to CSV or PDF.

---

## 📄 License

This project is licensed under the **MIT License**.

You are free to use, modify, distribute, and contribute to this project under the terms of the MIT License.

See the [LICENSE](LICENSE) file for more information.

---

## 👨‍💻 Author

**Zakaria Bensaid**

- GitHub: [@zakariabensaid-360](https://github.com/zakariabensaid-360)