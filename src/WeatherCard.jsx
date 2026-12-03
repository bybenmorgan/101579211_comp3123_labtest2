const conditions = {
  0: ['Clear sky', '01'],
  1: ['Mainly clear', '02'],
  2: ['Partly cloudy', '03'],
  3: ['Overcast', '04'],
  45: ['Fog', '50'],
  48: ['Rime fog', '50'],
  51: ['Light drizzle', '09'],
  53: ['Drizzle', '09'],
  55: ['Heavy drizzle', '09'],
  56: ['Light freezing drizzle', '09'],
  57: ['Heavy freezing drizzle', '09'],
  61: ['Light rain', '10'],
  63: ['Rain', '10'],
  65: ['Heavy rain', '10'],
  66: ['Light freezing rain', '10'],
  67: ['Heavy freezing rain', '10'],
  71: ['Light snow', '13'],
  73: ['Snow', '13'],
  75: ['Heavy snow', '13'],
  77: ['Snow grains', '13'],
  80: ['Light rain showers', '09'],
  81: ['Rain showers', '09'],
  82: ['Heavy rain showers', '09'],
  85: ['Light snow showers', '13'],
  86: ['Heavy snow showers', '13'],
  95: ['Thunderstorm', '11'],
  96: ['Thunderstorm with hail', '11'],
  99: ['Thunderstorm with heavy hail', '11'],
}

function withUnit(value, unit) {
  return Number.isFinite(value) ? `${Math.round(value)}${unit}` : 'Unavailable'
}

function localTime(value) {
  return value ? value.slice(11, 16) : 'Unavailable'
}

export default function WeatherCard({ weather }) {
  const { location, current, daily } = weather
  const [description, icon] = conditions[current.weather_code] ?? ['Conditions unavailable']
  const dayOrNight = current.is_day ? 'd' : 'n'
  const region = [...new Set([location.admin1, location.country].filter(
    (name) => name && name !== location.name,
  ))].join(', ')

  const details = [
    ['Feels like', withUnit(current.apparent_temperature, '°C')],
    ['Humidity', withUnit(current.relative_humidity_2m, '%')],
    ['Wind', withUnit(current.wind_speed_10m, ' km/h')],
    ['Wind direction', withUnit(current.wind_direction_10m, '°')],
    ['Cloud cover', withUnit(current.cloud_cover, '%')],
    ['Pressure', withUnit(current.pressure_msl, ' hPa')],
    ['Sunrise', localTime(daily.sunrise[0])],
    ['Sunset', localTime(daily.sunset[0])],
  ]

  return (
    <section className={`weather-card ${current.is_day ? 'day' : 'night'}`} aria-labelledby="city">
      <div className="weather-summary">
        <div>
          <h2 id="city">{location.name}</h2>
          {region && <p className="region">{region}</p>}
          <p className="temperature">{withUnit(current.temperature_2m, '°C')}</p>
          <p className="condition">{description}</p>
        </div>
        {icon && (
          <img
            src={`https://openweathermap.org/img/wn/${icon}${dayOrNight}@2x.png`}
            width="100"
            height="100"
            alt=""
          />
        )}
      </div>
      <p className="high-low">
        High {withUnit(daily.temperature_2m_max[0], '°C')} · Low {withUnit(daily.temperature_2m_min[0], '°C')}
      </p>
      <dl className="weather-details">
        {details.map(([label, value]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
      <p className="updated">Updated at {localTime(current.time)} local time</p>
    </section>
  )
}
