const apikey = "510bcc327e3977518a9af5946a287e88";
const btn = document.getElementById("search");
const weatherDiv = document.getElementById("weather");

btn.addEventListener("click", () => {
    const city = document.getElementById("city").value;
    if (city) {
        getWeather(city);
    }
});

async function getWeather(city) {
    try {
        const response = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apikey}&lang=pt_br&units=metric`
        );
        const data = await response.json();
        if (data.cod === "404") {
            weatherDiv.innerHTML = "Cidade não encontrada!";
            return;
        }
        weatherDiv.innerHTML = `
            <p><strong>${data.name}, ${data.sys.country}</strong></p>
            <p>🌡️Temperatura: ${data.main.temp}°C</p>
            <p>⛅Clima: ${data.weather[0].description}</p>
            <p>💨Vento: ${data.wind.speed} km/h</p>
        `;
    } catch (error) {
        weatherDiv.innerHTML = "Erro ao buscar clima!";
    }
}