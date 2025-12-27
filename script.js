const apiKey = "b813603eef1fbb3b5c5491da0b7a3dea";
const loading = document.querySelector(".loading");
const animatedIcon = document.getElementById("animatedIcon");



const searchBtn = document.getElementById("searchBtn");
const cityInput = document.getElementById("cityInput");

const weatherBox = document.querySelector(".weather");
const errorMsg = document.querySelector(".error");

searchBtn.addEventListener("click", () => {
  const city = cityInput.value.trim();

  if (!city) {
    alert("Please enter a city name");
    return;
  }

  getWeather(city);
});

cityInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    searchBtn.click();
  }
});


async function getWeather(city) {
  errorMsg.classList.add("hidden");
  weatherBox.classList.add("hidden");
  loading.classList.remove("hidden");

  try {
    const res = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`
    );

    if (!res.ok) throw new Error("City not found");

    const data = await res.json();
    showWeather(data);

  } catch (error) {
    errorMsg.classList.remove("hidden");
  } finally {
    loading.classList.add("hidden");
  }
}


function showWeather(data) {
  const condition = data.weather[0].main.toLowerCase();

  document.body.className = "";

  if (condition.includes("cloud")) {
    document.body.classList.add("cloudy");
  } else if (condition.includes("rain")) {
    document.body.classList.add("rainy");
  } else if (condition.includes("snow")) {
    document.body.classList.add("snowy");
  } else {
    document.body.classList.add("sunny");
  }

  animatedIcon.className = "icon";

  if (condition.includes("cloud")) {
    animatedIcon.classList.add("cloud");
  } else if (condition.includes("rain")) {
    animatedIcon.classList.add("rain");
  } else if (condition.includes("snow")) {
    animatedIcon.classList.add("snow");
  } else {
    animatedIcon.classList.add("sun");
  }

  document.getElementById("cityName").textContent = data.name;
  document.getElementById("temperature").textContent =
    Math.round(data.main.temp) + "°C";

  document.getElementById("description").textContent =
    data.weather[0].description;

  document.getElementById("humidity").textContent =
    data.main.humidity + "%";

  document.getElementById("wind").textContent =
    data.wind.speed + " km/h";

  weatherBox.classList.remove("hidden");
}

function getWeatherByLocation(lat, lon) {
  loading.classList.remove("hidden");
  errorMsg.classList.add("hidden");
  weatherBox.classList.add("hidden");

  fetch(
    `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&appid=${apiKey}`
  )
    .then(res => {
      if (!res.ok) throw new Error("Location weather failed");
      return res.json();
    })
    .then(data => showWeather(data))
    .catch(() => errorMsg.classList.remove("hidden"))
    .finally(() => loading.classList.add("hidden"));
}

window.addEventListener("load", () => {
  if ("geolocation" in navigator) {
    navigator.geolocation.getCurrentPosition(
      position => {
        const { latitude, longitude } = position.coords;
        getWeatherByLocation(latitude, longitude);
      },
      () => {
        console.log("Location access denied");
      }
    );
  }
});



