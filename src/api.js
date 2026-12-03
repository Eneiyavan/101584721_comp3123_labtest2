import axios from "axios";

const BASE = "https://api.openweathermap.org/data/2.5";
const KEY = import.meta.env.VITE_OWM_KEY;

export const fetchCurrent = (city, units) =>
  axios
    .get(`${BASE}/weather`, { params: { q: city, units, appid: KEY } })
    .then((r) => r.data);

export const fetchForecast = (city, units) =>
  axios
    .get(`${BASE}/forecast`, { params: { q: city, units, appid: KEY } })
    .then((r) => r.data);