let weatherCityName = document.querySelector(".weather-country");
let weatherDateTime = document.querySelector(".weather-dateTime");
let weatherForecast = document.querySelector(".weather-forecast");
let weatherIcon = document.querySelector(".weather-icon");
let weatherTemp = document.querySelector(".weather-temp");
let maxWeather = document.querySelector(".weather-max");
let minWeather = document.querySelector(".weather-min");

let feelsLike = document.querySelector(".weather-feelsLike");
let humidity = document.querySelector(".weather-humidity");
let windSpeed = document.querySelector(".weather-wind");
let pressure = document.querySelector(".weather-pressure");

const cityForm = document.querySelector(".city-name");
const cityInput = document.querySelector(".city-search");

//^ adding country name function
const getCountryName = (code) => {
    try {
        return new Intl.DisplayNames(["en"], { type: "region" }).of(code);
    } catch {
        return code;
    }
};

//^ adding date and time
const getDateTime = (dt) => {
    let currDate = new Date(dt * 1000);
    let options = {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric",
        hour: "numeric",
        minute: "numeric",
    };
    return new Intl.DateTimeFormat("en-US", options).format(currDate);
};

//^ Adding search functionality
let city = "multan";
cityForm.addEventListener("submit", (e) => {
    e.preventDefault();
    let cityName = cityInput.value.trim();
    if (!cityName) return;

    city = cityName;
    getWeather();
    cityInput.value = "";
});

const getWeather = async () => {
    const apiKey = "754222bb850e2314b5476b8fe2d1f683";
    const weatherUrl = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&units=metric&APPID=${apiKey}`;

    try {
        let res = await fetch(weatherUrl);
        let data = await res.json();

        if (!res.ok) {
            weatherCityName.textContent = data.message || "City not found";
            return;
        }

        let { weather, main, wind, dt, sys, name } = data;

        //todo Adding city name
        weatherCityName.textContent = `${name}, ${getCountryName(sys.country)}`;

        //todo adding date time
        weatherDateTime.textContent = getDateTime(dt);

        //todo adding forecast
        weatherForecast.textContent = weather[0].description;

        //todo adding weather icon
        let img = document.createElement("img");
        img.src = `https://openweathermap.org/img/wn/${weather[0].icon}@4x.png`;
        img.alt = weather[0].description;
        weatherIcon.replaceChildren(img);

        //todo Adding temp
        weatherTemp.textContent = `${main.temp.toFixed()}°`;

        //todo adding min and max temp
        minWeather.textContent = `Min: ${main.temp_min.toFixed()}°`;
        maxWeather.textContent = `Max: ${main.temp_max.toFixed()}°`;

        //todo adding weather extra info
        feelsLike.textContent = `${main.feels_like.toFixed()}°`;
        humidity.textContent = `${main.humidity}%`;
        windSpeed.textContent = `${wind.speed} m/s`;
        pressure.textContent = `${main.pressure} hPa`;
    } catch (err) {
        weatherCityName.textContent = "Could not load weather data";
        console.error(err);
    }
};

getWeather();