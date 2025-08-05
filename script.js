

const API_KEY = "24d6a22c4c72c38e794b2a28fd4e9ccb";

async function getWeatherData(city) {
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${(city)}&appid=${"24d6a22c4c72c38e794b2a28fd4e9ccb"}&units=imperial`;
  try {
    const response = await fetch(url);
    if (!response.ok) throw new Error("City not found");
    const data = await response.json();
    return data;
  } catch (error) {
    throw error;
  }
}


async function searchCity() {
  try {
    const cityName = document.getElementById('city-input').value;
    const weatherData = await getWeatherData(cityName);
    showWeatherData(weatherData);
    
  } catch (error) {
    document.getElementById('weather-output').innerHTML = `<p style="color:red;">${error.message}</p>`;
    console.error("Error fetching weather data:", error);
  }
}


function showWeatherData(weatherData) {
  document.getElementById('city-name').textContent = weatherData.name;
  document.getElementById('weather-type').textContent = weatherData.weather[0].main;
  document.getElementById('temp').textContent = weatherData.main.temp;
  document.getElementById('min-temp').textContent = weatherData.main.temp_min;
  document.getElementById('max-temp').textContent = weatherData.main.temp_max;
  document.getElementById('humidity').textContent = weatherData.main.humidity;
}