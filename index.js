async function weather(location="Kolkata") {
    try {
        let res = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${location}&appid=1f124096ad1f24ead2a042f52edd856e&units=metric`);
        let data = await res.json();
        if (res.status == 404) {
            document.querySelector(".error").style.display = "block";
            document.querySelector(".weather").style.display = "none";
        }
        let temp = document.querySelector(".temp");
        let city = document.querySelector(".city");
        let humidity = document.querySelector(".humidity");
        let wind = document.querySelector(".wind");
        let image = document.querySelector(".weather img");

        if (data.weather[0].main == "Clouds") {
            image.src = "./Images/clouds.png";
        }
        else if (data.weather[0].main == "Clear") {
            image.src = "./Images/clear.png";
        }
        else if (data.weather[0].main == "Rain") {
            image.src = "./Images/rain.png";
        }
        else if (data.weather[0].main == "Drizzle") {
            image.src = "./Images/drizzle.png";
        }
        else if (data.weather[0].main == "Mist") {
            image.src = "./Images/mist.png";
        }
        else if (data.weather[0].main == "Snow") {
            image.src = "./Images/snow.png";
        }

        temp.innerText = `${Math.round(data.main.temp)}°C`;
        city.innerText = data.name;
        humidity.innerText = `${data.main.humidity}%`;
        wind.innerText = `${Math.round(data.wind.speed)}km/h`;

        document.querySelector(".error").style.display="none";
        document.querySelector(".weather").style.display="block";
    }
    catch (error) {
        console.log(error);
    }
}

let btn = document.querySelector(".search button");
btn.addEventListener("click", () => {
    let search = document.querySelector(".search input");
    weather(search.value);
    search.value = "";
})