function groupByDay(list, tz) {
  const days = {};
  list.forEach((item) => {
    const local = new Date((item.dt + tz) * 1000);
    const key = local.toISOString().slice(0, 10);
    (days[key] ||= []).push({ ...item, hour: local.getUTCHours(), local });
  });

  return Object.entries(days).map(([key, items]) => {
    const noon = items.reduce((a, b) =>
      Math.abs(b.hour - 12) < Math.abs(a.hour - 12) ? b : a
    );
    return {
      key,
      label: new Date(key + "T12:00:00Z").toLocaleDateString("en-US", {
        weekday: "short",
        timeZone: "UTC",
      }),
      min: Math.min(...items.map((i) => i.main.temp_min)),
      max: Math.max(...items.map((i) => i.main.temp_max)),
      icon: noon.weather[0].icon.replace("n", "d"),
      desc: noon.weather[0].description,
      pop: Math.max(...items.map((i) => i.pop || 0)),
    };
  });
}

export default function Forecast({ data, units }) {
  const tz = data.city.timezone;
  const deg = units === "metric" ? "°C" : "°F";
  const days = groupByDay(data.list, tz).slice(0, 5);

  // 16 slots x 3 hours = 48 hours (scrollable)
  const hourly = data.list.slice(0, 16).map((item) => {
    const local = new Date((item.dt + tz) * 1000);
    return {
      time: local.toLocaleTimeString("en-US", {
        timeZone: "UTC",
        hour: "numeric",
      }),
      // show the weekday on midnight slots so the day change is clear
      dayMark:
        local.getUTCHours() === 0
          ? local.toLocaleDateString("en-US", {
              weekday: "short",
              timeZone: "UTC",
            })
          : "",
      temp: Math.round(item.main.temp),
      icon: item.weather[0].icon,
      desc: item.weather[0].description,
    };
  });

  return (
    <>
      <section className="card">
        <h3>Next 48 hours</h3>
        <div className="hourly">
          {hourly.map((h, i) => (
            <div className="hour" key={i}>
              <span className="muted">{h.dayMark || "\u00A0"}</span>
              <span className="muted">{h.time}</span>
              <img
                src={`https://openweathermap.org/img/wn/${h.icon}.png`}
                alt={h.desc}
              />
              <strong>{h.temp}°</strong>
            </div>
          ))}
        </div>
      </section>

      <section className="card">
        <h3>5-day forecast</h3>
        <div className="daily">
          {days.map((d) => (
            <div className="day" key={d.key}>
              <span className="day-name">{d.label}</span>
              <img
                src={`https://openweathermap.org/img/wn/${d.icon}@2x.png`}
                alt={d.desc}
              />
              <span className="muted day-desc">{d.desc}</span>
              <strong>
                {Math.round(d.max)}
                {deg}
              </strong>
              <span className="muted">
                {Math.round(d.min)}
                {deg}
              </span>
              <span className="pop">💧 {Math.round(d.pop * 100)}%</span>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
