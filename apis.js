const { FIRST_DAY, LAST_DAY, dateOf } = require("./dates.js");

const REGIONS = {
   nyc: { name: "Morningside Heights", latitude: 40.81, longitude: -73.96 },
   cp: { name: "College Park", latitude: 38.99, longitude: -76.94 }
};

function describeWeather(code) {
   if (code === 0) return "Clear sky";
   if (code <= 3) return "Partly cloudy";
   if (code <= 48) return "Foggy";
   if (code <= 57) return "Drizzle";
   if (code <= 67) return "Rain";
   if (code <= 77) return "Snow";
   if (code <= 82) return "Rain showers";
   if (code <= 86) return "Snow showers";
   return "Thunderstorms";
}

async function getJoke() {
   const url = "https://v2.jokeapi.dev/joke/Christmas,Pun,Misc?safe-mode";
   try {
      const response = await fetch(url);
      const json = await response.json();
      if (json.error) {
         return null;
      }
      return json.type === "twopart" ? `${json.setup}\n${json.delivery}` : json.joke;
   } catch (error) {
      console.log(`Reporting error: ${error}`);
      return null;
   }
}

const FORECAST_MAX_AGE_MS = 60 * 60 * 1000;
const forecasts = {};

async function fetchForecast(region) {
   const { latitude, longitude } = REGIONS[region];
   const url = "https://api.open-meteo.com/v1/forecast" +
      `?latitude=${latitude}&longitude=${longitude}` +
      "&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max" +
      `&temperature_unit=fahrenheit&timezone=America/New_York` +
      `&start_date=${dateOf(FIRST_DAY)}&end_date=${dateOf(LAST_DAY)}`;
   try {
      const response = await fetch(url);
      const json = await response.json();
      if (json.error) {
         console.log(`Reporting error: Open-Meteo ${response.status} ${json.reason}`);
         return;
      }
      forecasts[region] = { fetchedAt: Date.now(), daily: json.daily };
   } catch (error) {
      console.log(`Reporting error: ${error}`);
   }
}

function loadForecasts() {
   return Promise.all(Object.keys(REGIONS).map(fetchForecast));
}

async function getWeather(region, date) {
   if (!forecasts[region]) {
      await fetchForecast(region);
   } else if (Date.now() - forecasts[region].fetchedAt > FORECAST_MAX_AGE_MS) {
      fetchForecast(region);
   }

   const daily = forecasts[region]?.daily;
   const index = daily ? daily.time.indexOf(date) : -1;
   if (index === -1) {
      return null;
   }
   return {
      place: REGIONS[region].name,
      description: describeWeather(daily.weather_code[index]),
      high: Math.round(daily.temperature_2m_max[index]),
      low: Math.round(daily.temperature_2m_min[index]),
      rainChance: daily.precipitation_probability_max[index]
   };
}

module.exports = { REGIONS, getJoke, getWeather, loadForecasts };
