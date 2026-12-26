# 🌦️ Weather App

A clean, responsive JavaScript-based web application that fetches and displays real-time weather conditions for any city worldwide using the OpenWeatherMap API.

---

## 🌐 Live Demo

[Visit Weather App](https://raoahmad-dev.github.io/weather-app/)

---

## ✨ Features

* Default weather forecast on load (Multan) with instant city search
* Real-time temperature, min/max temperature, and "feels like" metrics in Celsius (`units=metric`)
* Additional atmospheric details including humidity, wind speed, and pressure
* Dynamic weather condition icons and localized date/time formatting via `Intl.DateTimeFormat`
* Automatic country code-to-name conversion using `Intl.DisplayNames`
* Error handling for invalid city names and network failures

---

## 🛠️ Technologies Used

* HTML5
* CSS3
* JavaScript (ES6+, `async/await`, Fetch API)
* JavaScript Internationalization API (`Intl.DisplayNames`, `Intl.DateTimeFormat`)

---

## 📁 Project Structure

```text
weather-app/
│
├── index.html
├── index.js
├── style.css
└── README.md
```

---

## 🚀 Getting Started

1. Clone this repository:

```bash
git clone https://github.com/raoahmad-dev/weather-app.git
```

2. Navigate into the project folder:

```bash
cd weather-app
```

3. Add your OpenWeatherMap API key inside `index.js`:

```javascript
const apiKey = "YOUR_OPENWEATHERMAP_API_KEY";
```

4. Open `index.html` in your browser.

---

## 🎯 Purpose

This project was built to practice asynchronous JavaScript (`async/await`), error handling, and dynamic DOM manipulation.

---

**Developed by Rao Ahmad Raza 🚀**