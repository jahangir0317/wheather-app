// =========================
// OPENWEATHER API KEY
// =========================
const apiKey = "bb4da79817fd368ee3e22b9f356dbf3c";


// =========================
// ENTER KEY SUPPORT
// =========================
document
  .getElementById("cityInput")
  .addEventListener("keypress", function (e) {
    if (e.key === "Enter") {
      getWeather();
    }
  });


// =========================
// GET WEATHER FUNCTION
// =========================
function getWeather() {
  let city = document.getElementById("cityInput").value.trim();
  let loading = document.getElementById("loading");
  let card = document.getElementById("weatherCard");

  // Empty input check
  if (!city) {
    loading.innerText = "Please enter a city ❗";
    return;
  }

  // Loading state
  loading.innerText = "Loading... ⏳";
  card.style.display = "none";

  // API call
  fetch(
    `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
  )
    .then(res => res.json())
    .then(data => {

      console.log("API Response:", data);

      loading.innerText = "";

      // Error handling from API
      if (data.cod !== 200) {
        loading.innerText = data.message || "City not found ❌";
        return;
      }

      // Show weather data
      showWeather(data);

      // Clear input field
      document.getElementById("cityInput").value = "";
    })
    .catch(() => {
      loading.innerText = "Network Error ❌";
    });
}


// =========================
// DISPLAY WEATHER DATA
// =========================
function showWeather(data) {
  let card = document.getElementById("weatherCard");
  card.style.display = "block";

  document.getElementById("city").innerText = data.name;
  document.getElementById("temp").innerText =
    Math.round(data.main.temp) + "°C";

  document.getElementById("condition").innerText =
    data.weather[0].main;

  document.getElementById("humidity").innerText =
    data.main.humidity;

  document.getElementById("wind").innerText =
    data.wind.speed;

  // Weather icon
  let icon = data.weather[0].icon;
  document.getElementById("icon").src =
    `https://openweathermap.org/img/wn/${icon}@2x.png`;

  // Current date
  document.getElementById("date").innerText =
    new Date().toDateString();

  // Change background based on weather
  changeBackground(data.weather[0].main);
}


// =========================
// BACKGROUND CHANGE FUNCTION
// =========================
function changeBackground(condition) {
  let body = document.body;

  const bg = {
    Clear: "linear-gradient(135deg, #f7971e, #ffd200)",
    Clouds: "linear-gradient(135deg, #bdc3c7, #2c3e50)",
    Rain: "linear-gradient(135deg, #4b79a1, #283e51)",
    Snow: "linear-gradient(135deg, #e6dada, #274046)"
  };

  body.style.background =
    bg[condition] || "linear-gradient(135deg, #4facfe, #00f2fe)";
}