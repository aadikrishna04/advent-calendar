Submitted by: Aadit Krishna (aadikr04)

Group Members: Aadit Krishna (aadikr04)

App Description: A December advent calendar that unlocks one treat a day, shows the weather for that day's location, tells a joke when you try to open a door early, and stores everyone's reactions in MongoDB.

YouTube Video Link: YOUR_YOUTUBE_LINK

APIs: [Open-Meteo](https://open-meteo.com/), [JokeAPI](https://v2.jokeapi.dev/)

Contact Email: aadikr04@umd.edu

Deployed App Link: YOUR_RENDER_LINK

***

## Running locally

1. Execute **npm i**
1. Put your connection string in `credentialsDontPost/.env`:
   `MONGO_CONNECTION_STRING = mongodb+srv://...`
1. Execute **npm start** and open http://localhost:3000

Doors open at midnight New York time. To see the calendar as of another
day, add `?date=YYYY-MM-DD` to any URL, e.g. http://localhost:3000/?date=2026-12-25
opens every door. Add `?reset` to forget which doors this browser has revealed.

## Endpoints

| Router | Endpoint | Purpose |
|---|---|---|
| `routes/calendar.js` | `GET /` | Calendar grid (days from MongoDB) |
| `routes/calendar.js` | `GET /day/:day` | An open door (with Open-Meteo weather and reactions) or a locked door (with a JokeAPI joke) |
| `routes/reactions.js` | `POST /reactions/:day` | Saves the reaction form to MongoDB |
| `routes/reactions.js` | `GET /reactions` | Table of every reaction |
| `routes/api.js` | `GET /api/joke` | JSON joke, fetched when a locked card is tapped and by the "another one" button |

## Photo credits

Photos from Wikimedia Commons, used under each file's free license (see the linked page for author and license).

- `dec-09.jpg`: https://commons.wikimedia.org/wiki/File:Starbucks_caramel_brulee_latte.jpg
- `dec-10.jpg`: https://commons.wikimedia.org/wiki/File:Acre_Pizza_-_October_2024_-_Sarah_Stierch.jpg
- `dec-11.jpg`: https://commons.wikimedia.org/wiki/File:Spaghetti_con_pesto_alla_genovese.jpg
- `dec-12.jpg`: https://commons.wikimedia.org/wiki/File:Paris-Day1-5_(37702232851).jpg
- `dec-13.jpg`: https://commons.wikimedia.org/wiki/File:Warm_and_gooey_chocolate_chip_cookies,_February_2008.jpg
- `dec-14.jpg`: https://commons.wikimedia.org/wiki/File:Cream_cheese_bagel_-_Spro_Coffee_Co._2025-11-12.jpg
- `dec-15.jpg`: https://commons.wikimedia.org/wiki/File:Hot_chocolate_mug_with_whipped_cream.jpg
- `dec-16.jpg`: https://commons.wikimedia.org/wiki/File:Falafel_Super_Bowl_Salad_-_Leon_2025-10-27.jpg
- `dec-17.jpg`: https://commons.wikimedia.org/wiki/File:Acre_Pizza_-_December_2024_-_Sarah_Stierch_03.jpg
- `dec-18.jpg`: https://commons.wikimedia.org/wiki/File:Movie_theater_popcorn_machine.jpg
- `dec-19.jpg`: https://commons.wikimedia.org/wiki/File:A_Tipical_Veg_North_Indian_Thali.jpg
- `dec-20.jpg`: https://commons.wikimedia.org/wiki/File:Mango_Pomelo_Sago_with_Mini_Dango.jpg
- `dec-21.jpg`: https://commons.wikimedia.org/wiki/File:2009-12-30_cups_of_bubble_tea_at_a_Chunshuitang_in_Taipei.jpg
- `dec-22.jpg`: https://commons.wikimedia.org/wiki/File:Margherita_Originale.JPG
- `dec-23.jpg`: https://commons.wikimedia.org/wiki/File:Dark_chocolate_chip_ice_cream_cone_-_August_2025_-_Sarah_Stierch.jpg
- `dec-24.jpg`: https://commons.wikimedia.org/wiki/File:Masala_dosa_01.jpg
- `dec-25.jpg`: https://commons.wikimedia.org/wiki/File:Chole_Bhature_1.jpg
