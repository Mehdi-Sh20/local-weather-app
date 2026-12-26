
import { getApiLocation, getApiWeather } from "./app-js/api.js";
import { getTemperature, getTimeOfDayOrNight, getCurrentTime } from "./app-js/utils.js";

const locationTimezone = document.querySelector('.timezone');
const icon = document.querySelector('.icon');
const degreePart = document.querySelector('.degree-part');
const degree = document.querySelector('.degree-part .degree');
const unit = document.querySelector('.degree-part span');
const description = document.querySelector('.description p');
const descriptionTime = document.querySelector('.description span');
const humidity = document.querySelector('.humidity');

setInterval(() => {
    descriptionTime.textContent = getCurrentTime();
}, 1000);

function getRain(weatherDescription) {
    console.log("WeatherDescription: ", weatherDescription);
    return weatherDescription.toLowerCase() === 'heavy rain'? 'heavyRain' : 'lightRain';
};

function getWeatherIcon(weatherMain, weatherDescription){

    const main = weatherMain.toLowerCase();
    const desc = weatherDescription.toLowerCase();
    const isDay = getTimeOfDayOrNight() === 'Day';

    // Handle rain/drizzle variations:
    if(desc.includes('drizzle')) {
        return isDay ? 'lightIntensityDrizzle.png' : 'lightIntensityDrizzleNight.png';
    }
    if(desc.includes('rain')) {
        return desc.includes('heavy') ? 'heavyRain.svg' : 'lightRain.svg';
    }

    // Main weather icons(fallback):
    const mainIcons = {
        thunderstorm: 'thunder.svg',
        snow: 'snow.webp',
        mist: isDay ? 'mistday.webp' : 'mistNight.webp',
        clear: isDay ? 'sunny.svg' : 'moon.webp',
        clouds: isDay ? 'clouds.png' : 'cloudyNight.webp',
    };

    return mainIcons[main] || 'different.webp';
};

getApiLocation().then((locationData) => {
    locationTimezone.textContent = locationData.timezone;

    return getApiWeather(locationData.lat, locationData.lon);

}).then((weatherData) => {
    const weatherTemperature = Math.round(weatherData.main.temp);
    const weatherMain = weatherData.weather[0].main;
    const weatherDescription = weatherData.weather[0].description;

    console.log("Temperature: ", weatherTemperature);
    console.log("WeatherMain: ", weatherMain);
    console.log("WeatherDescription: ", weatherDescription);

    icon.innerHTML = `<img src="./images/${getWeatherIcon(weatherMain, weatherDescription)}" alt="Weather icon">`;

    degree.textContent = `${weatherTemperature}°`;
    unit.textContent = 'C';  

    degreePart.addEventListener('click', function() {
        const temperatureData = getTemperature(weatherTemperature);
        const currentUnit = unit.textContent.trim();

        if (currentUnit === 'C') {
            degree.textContent = temperatureData.fahrenheit + "°";
            unit.textContent = 'F';

        } else if (currentUnit === 'F') {
            degree.textContent = temperatureData.kelvin + "°";
            unit.textContent = 'K';

        } else {
            degree.textContent = temperatureData.celsius + "°";
            unit.textContent = 'C';
        }    
    });

    description.textContent = weatherDescription;
    humidity.textContent = `Humidity ${Math.round(weatherData.main.humidity)}%`;
});
