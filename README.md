# Weather Forecast App
 
- **Course:** COMP 3123 – Full Stack Development I
- **Assignment:** Lab Test 2 (Week 13)
- **Student ID:** 101584721
- **Live demo:** https://101584721-comp3123-labtest2.vercel.app/
- **GitHub:** https://github.com/eneiyavan/101584721_comp3123_labtest2
 
## Project Description
 
A React weather app that shows the current weather and a forecast for any city in the world. Users search for a city, and the app fetches real-time data from the OpenWeatherMap API and displays the temperature, conditions, a weather icon and other key details. The background theme changes with the weather conditions returned by the API.
 
## Features
 
- **City search:** look up any city; Toronto loads by default on startup.
- **Current weather:** city and country, date, temperature, weather description and icon.
- **Extra details:** feels like, high/low, humidity, wind speed, pressure, visibility, sunrise and sunset.
- **Next 48 hours:** a horizontally scrollable strip of 3-hour forecast slots with icons and temperatures.
- **5-day forecast:** daily cards with icon, description, high/low temperature and chance of rain.
- **°C / °F toggle:** switch units without leaving the page.
- **Dynamic theme:** the background colour changes based on the weather condition.
- **Error handling:** a clear message is shown when a city is not found (for example "Tokyoo") or the request fails.
 
## API Used
 
**OpenWeatherMap** (free tier)
 
- Current weather: `https://api.openweathermap.org/data/2.5/weather?q={city}&appid={API_KEY}&units=metric`
- 5-day / 3-hour forecast: `https://api.openweathermap.org/data/2.5/forecast?q={city}&appid={API_KEY}&units=metric`
- Weather icons: `https://openweathermap.org/img/wn/{icon}@2x.png`
 
## Tech Stack
 
- React (function components) with Vite
- Hooks: `useState` for data and UI state, `useEffect` for fetching on load and when the search changes
- Props for passing data between components (`SearchBar`, `CurrentWeather`, `Forecast`)
- RxJS (`Subject`, `switchMap`, `catchError`) for the search stream
- Axios for API requests
- CSS (custom styling, Montserrat font)
 
## Setup Steps
 
1. Clone the repository:
```bash
git clone https://github.com/YOUR_USERNAME/101584721_comp3123_labtest2.git
cd 101584721_comp3123_labtest2
```
2. Install dependencies:
```bash
npm install
```
3. Get a free API key from [openweathermap.org](https://openweathermap.org/api). New keys can take up to a couple of hours to activate.
4. Create a file named `.env.local` in the project root and add your key:
```
VITE_OWM_KEY=your_api_key_here
```
5. Start the development server:
```bash
npm run dev
```
6. Open the URL shown in the terminal (usually `http://localhost:5173`).
 
## Deployment
 
The app is hosted on **Vercel**. The `VITE_OWM_KEY` environment variable is set in the Vercel project settings, so the API key is never committed to the repository.
 
## Screenshots
 
### Current weather and forecast (Toronto)
Default view on load: current conditions, next 48 hours and the 5-day forecast, with a theme matching the weather.
 
![Toronto weather](screenshots/toronto.png)
 
### Search result (Tokyo)
Searching for another city updates all sections of the page.
 
![Tokyo weather](screenshots/tokyo.png)
 
### Error handling
Searching for an invalid city name shows an error message.
 
![City not found](screenshots/tokyo-error.png)
 
### Postman: current weather endpoint
`GET /data/2.5/weather` returns `200 OK` with the JSON the app reads (`weather`, `main`, `wind`, `sys`, `name`).
 
![Postman current weather](screenshots/postman.png)
 
## Notes and Assumptions
 
- The free OpenWeatherMap plan provides forecast data in 3-hour steps, so the "Next 48 hours" strip shows 16 scrollable slots and the 5-day forecast shows one summary per day.
- Temperatures are requested in metric units; the °F option converts the values in the app.
- Wind speed from the API (m/s) is converted to km/h for display.
- Sunrise and sunset times are shown in the searched city's local time using the timezone offset from the API.
- When a search fails, the error message appears and the previously loaded city stays on screen.
- The API key is stored in `.env.local` and is not committed to Git.
 