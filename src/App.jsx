import { useState } from 'react'
import WeatherCard from './WeatherCard'

const App = () => {
  const [city, setCity] = useState('')
  const [weather, setWeather] = useState(null)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const fetchWeather = async () => {
    try {
      setError('')
      setWeather(null)
      setLoading(true)

      const apiKey = import.meta.env.VITE_WEATHER_API_KEY
      console.log("API Key:", apiKey)

      const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
      console.log("Request URL:", url)

      const response = await fetch(url)

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.message || 'City not found')
      }

      const data = await response.json()
      console.log("Weather Data:", data)

      setWeather(data)
    } catch (err) {
      console.error("Error fetching weather:", err)
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const handleSearch = (e) => {
    e.preventDefault()
    if (city.trim() !== '') {
      fetchWeather()
    } else {
      setError('Please enter a city name')
    }
  }

  return (
    <div className="app-container">
      <h1>Weather App</h1>
      <form onSubmit={handleSearch}>
        <input
          type="text"
          placeholder="Enter city name"
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />
        <button type="submit">Search</button>
      </form>

      {loading && <p>Loading...</p>}
      {error && <p className="error">{error}</p>}
      {weather && <WeatherCard weather={weather} />}
    </div>
  )
}

export default App
