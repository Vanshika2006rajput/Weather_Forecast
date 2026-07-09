let cityInput = document.getElementById("cityinput");
let btn = document.getElementById("btn");
let cityName = document.getElementById("cityName");
let weatherIcon = document.getElementById("weatherIcon");
btn.addEventListener("click", function () {
    const city = cityInput.value;
    if (city === "") {
        alert("Please enter a city name!");
        return;
    }
    weatherforcast(city);
});
cityInput.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
       event.preventDefault();
        btn.click();
    }
});
let apiKey="0d07b727d23a4e9b9aabc8dfd53437ab";
async function weatherforcast(city){
    try{
        const url=`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;
        const response=await fetch(url);
        const data=await response.json();
        if(!response.ok){
            cityName.textContent="City Not Found";
            document.getElementById("temperature").textContent="Temperature :";
            document.getElementById("humidity").textContent="Humidity :";
            document.getElementById("wind").textContent="Wind :";
            document.getElementById("condition").textContent="Condition :";
            return;
        }
        if(cityName){
            cityName.textContent = data.name;
        }
        document.getElementById("temperature").textContent = `${data.main.temp} °C`;
        document.getElementById("humidity").textContent = `${data.main.humidity}%`;
        document.getElementById("wind").textContent = `${data.wind.speed} km/h`;
        document.getElementById("condition").textContent = `${data.weather[0].main}`;
        if(weatherIcon){
            weatherIcon.textContent = getWeatherIcon(data.weather[0].main);
        }
    }catch(error){
        console.error("Error found:", error);
    }
}

