
# 🌦️ Local Weather App 

## 🔷🔹 About the Project

This Local Weather App is built using Vanilla **JavaScript** and provides real-time weather information based on the user's approximate location.

It detects the user's location using IP geolocation and retrieves weather data from the OpenWeatherMap API, including temperature, humidity, timezone, weather conditions, and dynamic icons.

---

### ⚡ Features

 - Temperature conversion (Celsius, Fahrenheit, and Kelvin)
 - Detected location's timezone
 - Dynamic weather icons
 - Humidity level
 - Weather description
 - Real-time local clock (based on the computer's local time)
 - Day/Night detection (based on the computer's local time)

--- 

### 🔹 Project Demo

Watch the video demonstration to explore the application's features and functionality.

[▶️ Watch the Demo](https://youtu.be/d2FLsotux5E)

---

### 🛠️ Technologies Used

- HTML5
- CSS3
- Vanilla JavaScript (ES6+)
- OpenWeatherMap API (Weather data)
- IP-API (Location detection)

**External APIs:**
- https://openweathermap.org/api
- https://ip-api.com

--- 

### ⚙️ Configuration

To run this project, you need an OpenWeatherMap API key.

Steps to get your API key:

 1. Go to https://openweathermap.org/
 2. Create a free account or log in.
 3. Navigate to **API Keys** in your profile.
 4. Generate a new API key.
 5. Open **app-js/api.js** and replace the API key:

```javascript
const API_KEY = 'YOUR_API_KEY';
```

### 🔹 Project Structure

```text
weather-app/
│
├── app-js/
│   ├── api.js
│   └── utils.js
├── images/
├── icon/
├── screenshots/
│
├── .gitignore
├── index.html
├── style.css
├── app.js
└── README.md
```

### 🔹 How to Run the Project

1. Clone the repository

```bash
git clone https://github.com/Mehdi-Sh20/local-weather-app.git
cd local-weather-app
```

2. Open the **project folder** in VS Code.

3. Run `index.html` using the Live Server extension in VS Code.

---

### 📸 Screenshots

#### Desktop Views

![Cloudy Night Weather Desktop - Celsius](screenshots/cloudy-night-c.jpg)
---
![Cloudy Day Weather Desktop - Celsius](screenshots/cloudy-day-centigrade.jpg)
---
![Rainy Day Weather Desktop - Celsius](screenshots/rainy-day-weather.jpg)
---
![Sunny Weather Desktop](screenshots/sunny.jpg)
---
![Clear Night Weather Desktop](screenshots/clear-night-centigrade.jpg)
---
#### Responsive Views

![Responsive Tablet - Weather](screenshots/responsive-tablet-weather1.jpg)
---
![Responsive Tablet - Weather](screenshots/responsive-tablet-rainy-weather-fahrenheit.jpg)
---
![Responsive Mobile Celsius - Cloudy Night Weather](screenshots/responsive-mobile-cloudy-weather1.jpg)
---
![Responsive Mobile Kelvin - Cloudy Night Weather](screenshots/responsive-mobile-rainy-weather.jpg)
---
![Responsive Mobile Celsius - Cloudy Day Weather](screenshots/responsive-mobile-weather4.jpg)
