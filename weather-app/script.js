    const container = document.querySelector(".container"),
        searchInput = document.querySelector(".search-section input"),
        weatherDisplay = document.querySelectorAll(".weather-icon, .location-celsius, .humidity-windspeed"),
        searchBtn= document.querySelector(".search-section .search-button"),
        keys = document.querySelector(".keys, .space-bar"),
        weatherIcon = document.querySelector(".weather-icon img"),
        celsius = document.querySelector(".location-celsius .celsius .celsius-number"),
        city = document.querySelector(".location-celsius .location"),
        humidity = document.querySelector(".humidity-windspeed .humidity-value-number"),
        windSpeed = document.querySelector(".windspeed .windspeed-value span"),
        apiKey = "YOUR_API_KEY",
        apiUrl = "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";


function setWeather() {
    checkWeather(searchInput.value);
}

async function checkWeather(cityName) {
    const response = await fetch(apiUrl + cityName + `&appid=${apiKey}`);
    if(response.status == 404 || cityName == null || cityName == "") {
        document.querySelector(".error p").style.display = "block";
        document.querySelector(".error p").classList.add("anim");
        setTimeout(() => document.querySelector(".error p").classList.remove("anim"), 600);
        weatherDisplay.forEach(weather => weather.classList.add("weather"));
    } else {
        var data = await response.json();
        document.querySelector(".error p").style.display = "none";
        weatherDisplay.forEach(weather => weather.classList.remove("weather"));
    }
    

    city.textContent = data.name;
    celsius.textContent = Math.round(data.main.temp);
    humidity.textContent = data.main.humidity + "%";
    windSpeed.textContent = data.wind.speed;
    console.log(data.weather[0].main.toLowerCase());
    

    weatherIcon.src = `./images/${data.weather[0].main.toLowerCase()}.png`;

    console.log(data);
}

searchBtn.addEventListener("click", setWeather);


