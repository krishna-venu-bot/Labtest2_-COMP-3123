const API_KEY = "b9ce3f8ca97a7ad8f6ef7e3e31b946c3"; 
const BASE_URL = "https://api.openweathermap.org/data/2.5/weather";

const cityInput = document.getElementById("city-input");
const searchBtn = document.getElementById("search-btn");
const messageEl = document.getElementById("message");

const cardEl = document.getElementById("weather-card");
const cityNameEl = document.getElementById("city-name");
const weatherDescEl = document.getElementById("weather-description");
const tempEl = document.getElementById("temperature");
const feelsLikeEl = document.getElementById("feels-like");
const humidityEl = document.getElementById("humidity");
const windEl = document.getElementById("wind");

// log to confirm script is loaded
console.log("Weather script loaded");

// Event listeners
searchBtn.addEventListener("click", handleSearch);
cityInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    handleSearch();
  }
});

function handleSearch() {
  const city = cityInput.value.trim();
  if (!city) {
    showMessage("Please enter a city name.", "error");
    cardEl.classList.add("hidden");
    return;
  }

  fetchWeather(city);
}

async function fetchWeather(city) {
  showMessage("Loading weather data...", "info");
  cardEl.classList.add("hidden");

  try {
    const url = `${BASE_URL}?q=${encodeURIComponent(
      city
    )}&appid=${API_KEY}&units=metric`;

    console.log("Request URL:", url);

    const response = await fetch(url);

    if (!response.ok) {
      if (response.status === 404) {
        showMessage("City not found. Please check the spelling.", "error");
      } else {
        showMessage("Error fetching data. Please try again.", "error");
      }
      return;
    }

    const data = await response.json();
    console.log("API data:", data);
    renderWeather(data);
    showMessage(""); // clear message
  } catch (error) {
    console.error("Fetch error:", error);
    showMessage("Network error. Please check your connection.", "error");
  }
}

function renderWeather(data) {
  const city = data.name;
  const country = data.sys?.country;
  const temp = Math.round(data.main?.temp);
  const feelsLike = Math.round(data.main?.feels_like);
  const humidity = data.main?.humidity;
  const wind = data.wind?.speed;
  const description = data.weather?.[0]?.description;

  cityNameEl.textContent = `${city}, ${country}`;
  weatherDescEl.textContent = capitalize(description || "");

  tempEl.textContent = isFinite(temp) ? temp : "-";
  feelsLikeEl.textContent = isFinite(feelsLike) ? feelsLike : "-";
  humidityEl.textContent = humidity ?? "-";
  windEl.textContent = wind ?? "-";

  cardEl.classList.remove("hidden");
}

function showMessage(msg, type = "") {
  messageEl.textContent = msg;
  messageEl.className = "message";
  if (type) {
    messageEl.classList.add(type);
  }
}

function capitalize(str) {
  if (!str) return "";
  return str[0].toUpperCase() + str.slice(1);
}
