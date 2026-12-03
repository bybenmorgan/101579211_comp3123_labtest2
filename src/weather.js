import { map, switchMap } from 'rxjs'
import { fromFetch } from 'rxjs/fetch'

const cityUrl = 'https://geocoding-api.open-meteo.com/v1/search'
const weatherUrl = 'https://api.open-meteo.com/v1/forecast'

const currentFields = [
  'temperature_2m',
  'apparent_temperature',
  'relative_humidity_2m',
  'weather_code',
  'is_day',
  'cloud_cover',
  'pressure_msl',
  'wind_speed_10m',
  'wind_direction_10m',
]

function readJson(response) {
  if (!response.ok) {
    throw new Error('Weather data is unavailable. Please try again.')
  }

  return response.json()
}

export function getWeather(city) {
  const cityParams = new URLSearchParams({ name: city, count: '1', language: 'en' })

  return fromFetch(`${cityUrl}?${cityParams}`, { selector: readJson }).pipe(
    switchMap(({ results }) => {
      const location = results?.[0]

      if (!location) {
        throw new Error(`No city found for "${city}". Check the spelling and try again.`)
      }

      const weatherParams = new URLSearchParams({
        latitude: location.latitude,
        longitude: location.longitude,
        current: currentFields.join(','),
        daily: 'temperature_2m_max,temperature_2m_min,sunrise,sunset',
        timezone: 'auto',
        forecast_days: '1',
      })

      return fromFetch(`${weatherUrl}?${weatherParams}`, { selector: readJson }).pipe(
        map(({ current, daily }) => ({ location, current, daily })),
      )
    }),
  )
}
