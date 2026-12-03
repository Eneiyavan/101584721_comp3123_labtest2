const clock = (unix, tz) =>
  new Date((unix + tz) * 1000).toLocaleTimeString("en-US", {
    timeZone: "UTC",
    hour: "2-digit",
    minute: "2-digit",
  });

const dateStr = (unix, tz) =>
  new Date((unix + tz) * 1000).toLocaleDateString("en-US", {
    timeZone: "UTC",
    weekday: "long",
    month: "long",
    day: "numeric",
  });

function Stat({ label, value }) {
  return (
    <div className="stat">
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  );
}

export default function CurrentWeather({ data, units }) {
  const w = data.weather[0];
  const deg = units === "metric" ? "°C" : "°F";
  const wind =
    units === "metric"
      ? `${Math.round(data.wind.speed * 3.6)} km/h`
      : `${Math.round(data.wind.speed)} mph`;
  const tz = data.timezone;

  return (
    <section className="card current">
      <div className="current-left">
        <h2>
          {data.name}, {data.sys.country}
        </h2>
        <p className="muted">{dateStr(data.dt, tz)}</p>
        <div className="temp-row">
          <img
            src={`https://openweathermap.org/img/wn/${w.icon}@4x.png`}
            alt={w.description}
          />
          <span className="temp">
            {Math.round(data.main.temp)}
            {deg}
          </span>
        </div>
        <p className="desc">{w.description}</p>
      </div>

      <div className="stats">
        <Stat
          label="Feels like"
          value={`${Math.round(data.main.feels_like)}${deg}`}
        />
        <Stat
          label="High / Low"
          value={`${Math.round(data.main.temp_max)}° / ${Math.round(
            data.main.temp_min
          )}°`}
        />
        <Stat label="Humidity" value={`${data.main.humidity}%`} />
        <Stat label="Wind" value={wind} />
        <Stat label="Pressure" value={`${data.main.pressure} hPa`} />
        <Stat
          label="Visibility"
          value={`${(data.visibility / 1000).toFixed(1)} km`}
        />
        <Stat label="Sunrise" value={clock(data.sys.sunrise, tz)} />
        <Stat label="Sunset" value={clock(data.sys.sunset, tz)} />
      </div>
    </section>
  );
}