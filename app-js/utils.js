
export function getCurrentTime() {
    const now = new Date();    
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    const seconds = String(now.getSeconds()).padStart(2, '0');

    return `${hours}:${minutes}:${seconds}`;
};


export function getTimeOfDayOrNight() {
    const hour = new Date().getHours();
    return hour >= 6 && hour <= 20 ? 'Day' : 'Night';
};


export function getTemperature(tempCelsius) {    
    return {
        celsius: Math.floor(tempCelsius),
        fahrenheit: Math.floor(tempCelsius * 9 / 5 + 32),
        kelvin: Math.floor(tempCelsius + 273.15)
    };
};
