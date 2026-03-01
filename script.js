const apiKey = "15deee9dd7ea2f3824af49be1babb757";

function getWeather() {
    const city = document.getElementById("cityInput").value.trim();


    if (city === "") {
        alert("Please enter a city name");
        return;
    }

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city},ZA&units=metric&appid=${apiKey}`;

    fetch(url)
        .then(response => {
            if (!response.ok) {
                throw new Error("City not found");
            }
            return response.json();
        })
        .then(data => {
            document.getElementById("weatherInfo").style.display = "block";

            document.getElementById("city").textContent = data.name;
            document.getElementById("description").textContent =
                data.weather[0].description;
            document.getElementById("temperature").textContent =
                `${data.main.temp}°C`;
            document.getElementById("humidity").textContent =
                `Humidity: ${data.main.humidity}%`;
            document.getElementById("wind").textContent =
                `Wind Speed: ${data.wind.speed} m/s`;
        })
        .catch(error => {
            alert(error.message);
        });
}