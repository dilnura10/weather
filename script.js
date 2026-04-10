const weatherData = {
    'toshkent': { temp: 25, humidity: 45, wind: 3, icon: '☀️' },
    'samarqand': { temp: 23, humidity: 50, wind: 2, icon: '🌤️' },
    'buxoro': { temp: 28, humidity: 40, wind: 4, icon: '☀️' },
    'xiva': { temp: 30, humidity: 35, wind: 5, icon: '🌙' },
    'namangan': { temp: 22, humidity: 55, wind: 2, icon: '⛅' },
    'andijon': { temp: 24, humidity: 48, wind: 3, icon: '🌤️' }
};

function getWeather() {
    const city = document.getElementById('cityInput').value.toLowerCase().trim();
    const weather = weatherData[city];
    
    if (weather) {
        document.getElementById('temp').textContent = weather.temp + '°C';
        document.getElementById('city').textContent = city.charAt(0).toUpperCase() + city.slice(1);
        document.getElementById('humidity').textContent = weather.humidity + '%';
        document.getElementById('wind').textContent = weather.wind + ' m/s';
        document.querySelector('.weather-icon').textContent = weather.icon;
    } else {
        alert('Bu shahar topilmadi! Mavjud shaharlar: Toshkent, Samarqand, Buxoro, Xiva, Namangan, Andijon');
    }
}

document.getElementById('cityInput').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        getWeather();
    }
});