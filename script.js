const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");

const cityName = document.getElementById("cityName");
const description = document.getElementById("description");
const temperature = document.getElementById("temperature");
const humidity = document.getElementById("humidity");
const windSpeed = document.getElementById("windSpeed");

const errorMessage = document.getElementById("errorMessage");

const API_KEY = "69ea8975e0e6f5503b9474527f86b6da";

async function getWeather(city) {
    try {
        errorMessage.textContent = "";

        const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`;

        console.log("Request URL:", url);

        const response = await fetch(url);

        console.log("Status:", response.status);

        const data = await response.json();

        console.log("API Response:", data);

        if (!response.ok) {
            throw new Error(data.message || "Unable to get weather data");
        }

        displayWeather(data);

    } catch (error) {
        console.error("Weather Error:", error);

        errorMessage.textContent = error.message;

        cityName.textContent = "No weather data";
        description.textContent = "";
        temperature.textContent = "-- °C";
        humidity.textContent = "-- %";
        windSpeed.textContent = "-- m/s";
    }
}


function displayWeather(data) {

    cityName.textContent = `${data.name}, ${data.sys.country}`;

    description.textContent = data.weather[0].description;

    temperature.textContent =
        `${Math.round(data.main.temp)} °C`;

    humidity.textContent =
        `${data.main.humidity} %`;

    windSpeed.textContent =
        `${data.wind.speed} m/s`;
}

searchBtn.addEventListener("click", () => {

    const city = cityInput.value.trim();

    if (city === "") {
        errorMessage.textContent = "Please enter a city name.";
        return;
    }

    getWeather(city);
});

cityInput.addEventListener("keypress", (event) => {

    if (event.key === "Enter") {
        searchBtn.click();
    }

});