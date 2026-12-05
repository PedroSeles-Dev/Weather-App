const key = "bff7f908a61d00a508b65e24fa6f134a";
const weatherIcon = document.querySelector(".iconeofweather");

function displayData(data) {
  // Display the city name
  document.querySelector(".city-name").innerHTML = "City: " + data.name;

  // Display the temperature
  document.querySelector(".temperature").innerHTML =
    Math.floor(data.main.temp) + "°C";

  // Display the weather description
  document.querySelector(".icone-text").innerHTML = data.weather[0].description;

  // Display the humidity
  document.querySelector(".humidity").innerHTML =
    "Humidity: " + data.main.humidity + "%";

  document.querySelector(".iconeofweather").src =
    `https://openweathermap.org/img/wn/${data.weather[0].icon}.png`;
}

async function lookForCity(city) {
  try {
    // Fetch weather data
    const response = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${key}&units=metric`,
    );
    const data = await response.json();

    // Check if city was found
    if (response.ok) {
      displayData(data);
    } else {
      console.error("City not found:", data.message);
      document.querySelector(".city-name").innerHTML = "City not found!";
    }
  } catch (error) {
    console.error("Error fetching data:", error);
    document.querySelector(".city-name").innerHTML =
      "Error fetching data. Try again later.";
  }
}

function buttonClick() {
  const city = document.querySelector(".city-input").value.trim();

  if (city) {
    // Call the function with the city name
    lookForCity(city);
  } else {
    alert("Please enter a city name!");
  }
  // Make the weather icon visible with a fade-in effect
  weatherIcon.style.opacity = 0;
  weatherIcon.style.display = "block";

  setTimeout(() => {
    weatherIcon.style.opacity = 1;
  }, 10);
}
function searchresult() {
  console.log("searching");
  //find the result
}

$(function () {
  $("#search-form").on("submit", function (e) {
    e.preventDefault();

    buttonClick();
  });
});
