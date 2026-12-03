import { useEffect, useRef, useState } from "react";
import { Subject, forkJoin, from, of } from "rxjs";
import { catchError, debounceTime, switchMap, tap } from "rxjs/operators";
import { fetchCurrent, fetchForecast } from "./api";
import SearchBar from "./components/SearchBar";
import CurrentWeather from "./components/CurrentWeather";
import Forecast from "./components/Forecast";

function themeFor(weather) {
  if (!weather) return "clear";
  const main = weather.weather[0].main.toLowerCase();
  const night = weather.weather[0].icon.endsWith("n");
  if (night && ["clear", "clouds"].includes(main)) return "night";
  if (["rain", "drizzle"].includes(main)) return "rain";
  if (main === "thunderstorm") return "storm";
  if (main === "snow") return "snow";
  if (main === "clouds") return "clouds";
  if (["mist", "fog", "haze", "smoke", "dust"].includes(main)) return "mist";
  return "clear";
}

export default function App() {
  const [units, setUnits] = useState("metric");
  const [current, setCurrent] = useState(null);
  const [forecast, setForecast] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const query$ = useRef(new Subject());
  const lastCity = useRef("Toronto");

  // RxJS pipeline: debounce -> cancel stale requests (switchMap) -> fetch both endpoints
  useEffect(() => {
    const sub = query$.current
      .pipe(
        debounceTime(300),
        tap(() => {
          setLoading(true);
          setError("");
        }),
        switchMap(({ city, units }) =>
          forkJoin([
            from(fetchCurrent(city, units)),
            from(fetchForecast(city, units)),
          ]).pipe(
            catchError((err) =>
              of({
                error:
                  err?.response?.status === 404
                    ? `City "${city}" not found.`
                    : "Could not load weather. Check your API key or connection.",
              })
            )
          )
        )
      )
      .subscribe((res) => {
        if (res.error) {
          setError(res.error);
        } else {
          setCurrent(res[0]);
          setForecast(res[1]);
          lastCity.current = res[0].name;
        }
        setLoading(false);
      });

    query$.current.next({ city: "Toronto", units: "metric" });
    return () => sub.unsubscribe();
  }, []);

  const handleSearch = (city) => query$.current.next({ city, units });

  const handleUnits = (u) => {
    setUnits(u);
    query$.current.next({ city: lastCity.current, units: u });
  };

  return (
    <div className={`app theme-${themeFor(current)}`}>
      <main className="container">
        <header className="top">
          <h1>
            Weather <strong>Forecast</strong>
          </h1>
          <div className="toggle">
            <button
              className={units === "metric" ? "active" : ""}
              onClick={() => handleUnits("metric")}
            >
              °C
            </button>
            <button
              className={units === "imperial" ? "active" : ""}
              onClick={() => handleUnits("imperial")}
            >
              °F
            </button>
          </div>
        </header>

        <SearchBar onSearch={handleSearch} />

        {error && <p className="error">{error}</p>}
        {loading && <p className="loading">Loading…</p>}

        {current && forecast && !loading && (
          <>
            <CurrentWeather data={current} units={units} />
            <Forecast data={forecast} units={units} />
          </>
        )}
      </main>
    </div>
  );
}