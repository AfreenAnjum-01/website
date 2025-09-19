const user = {
  username: "admin",
  password: "1234",
  name: "John Doe",
  email: "admin@example.com"
};

// DOM Elements
const loginPage = document.getElementById("login-page");
const app = document.getElementById("app");
const loginForm = document.getElementById("login-form");
const errorMsg = document.getElementById("error-msg");

const profileTab = document.getElementById("profile-tab");
const weatherTab = document.getElementById("weather-tab");
const logoutBtn = document.getElementById("logout-btn");

const profilePage = document.getElementById("profile-page");
const weatherPage = document.getElementById("weather-page");

const profileName = document.getElementById("profile-name");
const profileEmail = document.getElementById("profile-email");

const getWeatherBtn = document.getElementById("get-weather");
const weatherResult = document.getElementById("weather-result");
const tempSpan = document.getElementById("temp");
const descSpan = document.getElementById("desc");
const weatherIcon = document.getElementById("weather-icon");

// Login Logic
loginForm.addEventListener("submit", function(e) {
  e.preventDefault();
  const username = document.getElementById("username").value;
  const password = document.getElementById("password").value;

  if (username === user.username && password === user.password) {
    loginPage.classList.add("hidden");
    app.classList.remove("hidden");
    showTab("profile");
    profileName.textContent = user.name;
    profileEmail.textContent = user.email;
    errorMsg.textContent = "";
  } else {
    errorMsg.textContent = "Invalid username or password.";
  }
});

// Tab Switching
profileTab.addEventListener("click", () => showTab("profile"));
weatherTab.addEventListener("click", () => showTab("weather"));

function showTab(tabName) {
  profilePage.classList.add("hidden");
  weatherPage.classList.add("hidden");

  if (tabName === "profile") profilePage.classList.remove("hidden");
  else if (tabName === "weather") weatherPage.classList.remove("hidden");
}

// Logout
logoutBtn.addEventListener("click", () => {
  app.classList.add("hidden");
  loginPage.classList.remove("hidden");
  loginForm.reset();
  weatherResult.classList.add("hidden");
});

// Weather Fetch
getWeatherBtn.addEventListener("click", () => {
  const API_KEY = "d477f5fe4543a0de8571a594105c0f31"; // Replace with your OpenWeather API key
  const lat = 37.7749;  // San Francisco, for example
  const lon = -122.4194;

  const url = `https://api.openweathermap.org/data/3.0/onecall?lat=${lat}&lon=${lon}&exclude=minutely,hourly,daily,alerts&units=metric&appid=${API_KEY}`;

  fetch(url)
    .then(response => {
      if (!response.ok) throw new Error("Weather fetch failed");
      return response.json();
    })
    .then(data => {
      const temperature = data.current.temp;
      const description = data.current.weather[0].description;
      const iconCode = data.current.weather[0].icon;
      const iconUrl = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;

      tempSpan.textContent = temperature;
      descSpan.textContent = description;
      weatherIcon.src = iconUrl;
      weatherResult.classList.remove("hidden");
    })
    .catch(err => {
      console.error(err);
      alert("Failed to fetch weather data.");
    });
});