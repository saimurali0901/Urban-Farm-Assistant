async function fetchWeather(city) {
    const apiKey = "729d6aba730d5af0bccac7eac83e8139"; // 🔁 Replace with your OpenWeatherMap API Key
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city},IN&appid=${apiKey}&units=metric`;

    try {
      const res = await fetch(url);
      const data = await res.json();

      if (data.cod === 200) {
        document.getElementById("weather").innerHTML = `
          <h2>${data.name}, ${data.sys.country}</h2>
          <div class="temperature">${data.main.temp}°C</div>
          <div class="details">
            <p><strong>Condition:</strong> ${data.weather[0].description}</p>
            <p><strong>Humidity:</strong> ${data.main.humidity}%</p>
            <p><strong>Wind:</strong> ${data.wind.speed} m/s</p>
            <p><strong>Feels Like:</strong> ${data.main.feels_like}°C</p>
          </div>
        `;
      } else {
        document.getElementById("weather").innerHTML = `<h2>Weather data not found.</h2>`;
      }
    } catch (error) {
      document.getElementById("weather").innerHTML = `<h2>Error loading data.</h2>`;
    }
  }

  fetchWeather("Hyderabad");