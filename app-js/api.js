
export const getApiLocation = async function() {
    const url = 'http://ip-api.com/json/?fields=status,message,country,city,lat,lon,timezone';

    try {
        const response = await fetch(url);

        if(!response.ok) { 
            throw new Error("Weather data could not be loaded");
        } 

        const data = await response.json();
        console.log("Location Data: ", data);
        return data;
    } 
    catch(error) {
        console.log("Error fetching location:", error.message);
    }
};


export const getApiWeather = async function(lat, lon) {
    
    const API_KEY = 'YOUR_API_KEY';        // Replace with your OpenWeatherMap API key.
    
    const url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&appid=${API_KEY}`;

    try {
        const response = await fetch(url);

        if(!response.ok) { 
            throw new Error("Location data could not be loaded");
        } 

        const data = await response.json();
        console.log("Weather Data: ", data);
        return data;
    } 
    catch(error) {
        console.log("Error fetching weather:", error.message);
    }
};
