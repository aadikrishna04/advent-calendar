const REGIONS = {
   nyc: { name: "Morningside Heights", latitude: 40.81, longitude: -73.96 },
   cp: { name: "College Park", latitude: 38.99, longitude: -76.94 }
};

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

async function getWeather(region, date) {
   const { name, latitude, longitude } = REGIONS[region];
   const url = "https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/" +
      `${latitude},${longitude}/${date}` +
      "?unitGroup=us&include=days&elements=datetime,tempmax,tempmin,precipprob,conditions&appid=advent-calendar";
   try {
      const response = await fetch(url);
      if (!response.ok) {
         console.log(`Reporting error: Visual Crossing ${response.status} ${await response.text()}`);
         return null;
      }
      const json = await response.json();
      const day = json.days[0];
      return {
         place: name,
         description: day.conditions,
         high: Math.round(day.tempmax),
         low: Math.round(day.tempmin),
         rainChance: Math.round(day.precipprob ?? 0)
      };
   } catch (error) {
      console.log(`Reporting error: ${error}`);
      return null;
   }
}

module.exports = { REGIONS, getJoke, getWeather };
