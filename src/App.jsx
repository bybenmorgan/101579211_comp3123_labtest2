import { useEffect, useState } from 'react'
import WeatherCard from './WeatherCard'
import { getWeather } from './weather'
import './App.css'

function App() {
  const [city, setCity] = useState('Toronto')
  const [search, setSearch] = useState({ city: 'Toronto' })
  const [weather, setWeather] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const subscription = getWeather(search.city).subscribe({
      next: (data) => {
        setWeather(data)
        setLoading(false)
      },
      error: (requestError) => {
        const message = requestError instanceof TypeError
          ? 'Could not connect to the weather service. Try again in a moment.'
          : requestError.message

        setError(message)
        setLoading(false)
      },
    })

    return () => subscription.unsubscribe()
  }, [search])

  function searchCity(event) {
    event.preventDefault()

    const name = city.trim()
    if (!name) {
      setError('Enter a city name.')
      return
    }

    setError('')
    setWeather(null)
    setLoading(true)
    setSearch({ city: name })
  }

  return (
    <main className="weather-app">
      <h1>City Weather</h1>
      <form className="city-search" onSubmit={searchCity}>
        <label htmlFor="city-search">Search by city</label>
        <div className="search-row">
          <input
            id="city-search"
            type="search"
            value={city}
            onChange={(event) => setCity(event.target.value)}
            placeholder="e.g. Halifax"
          />
          <button type="submit">Search</button>
        </div>
      </form>

      {error && <p className="message error" role="alert">{error}</p>}
      {loading && <p className="message" role="status">Loading weather for {search.city}…</p>}
      {weather && <WeatherCard weather={weather} />}

      <footer className="credit">
        Weather data from <a href="https://open-meteo.com/">Open-Meteo</a>
      </footer>
    </main>
  )
}

export default App
