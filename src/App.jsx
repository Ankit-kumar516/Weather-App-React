import { useState, useEffect } from 'react'
import './App.css'

const API_KEY = '55140bef13c48664c68c05e193f57bf5'
const API_BASE_URL = 'https://api.openweathermap.org/data/2.5/weather'

function App() {
  // State Management
  const [weather, setWeather] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [searchInput, setSearchInput] = useState('')
  const [debouncedCity, setDebouncedCity] = useState('New York')

  // Debouncing Effect: Delays the search input by 500ms
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedCity(searchInput || 'New York')
    }, 500)

    // Cleanup function to clear the timer if user continues typing
    return () => clearTimeout(timer)
  }, [searchInput])

  // API Call Effect: Triggered when debouncedCity changes
  useEffect(() => {
    const fetchWeather = async () => {
      setLoading(true)
      setError(null)

      try {
        const response = await fetch(
          `${API_BASE_URL}?q=${debouncedCity}&units=metric&appid=${API_KEY}`
        )

        if (!response.ok) {
          throw new Error(`City not found or API error: ${response.status}`)
        }

        const data = await response.json()
        setWeather(data)
      } catch (err) {
        setError(err.message || 'Failed to fetch weather data')
        setWeather(null)
      } finally {
        setLoading(false)
      }
    }

    fetchWeather()
  }, [debouncedCity])

  return (
    <div className="weather-app">
      <div className="container">
        <h1 className="title">⛅ Weather App</h1>

        {/* Search Input */}
        <div className="search-container">
          <input
            type="text"
            className="search-input"
            placeholder="Search for a city..."
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
          />
          <span className="current-city">
            {searchInput ? `Searching: ${debouncedCity}` : `Current: ${debouncedCity}`}
          </span>
        </div>

        {/* Loading State */}
        {loading && <p className="loading">⏳ Loading weather data...</p>}

        {/* Error State */}
        {error && <p className="error">❌ {error}</p>}

        {/* Weather Display */}
        {weather && !loading && (
          <div className="weather-card">
            <div className="weather-header">
              <h2 className="city-name">
                {weather.name}, {weather.sys.country}
              </h2>
              <p className="description">{weather.weather[0].main}</p>
            </div>

            <div className="weather-body">
              <div className="temp-section">
                <span className="temperature">{Math.round(weather.main.temp)}°C</span>
                <img
                  src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
                  alt={weather.weather[0].description}
                  className="weather-icon"
                />
              </div>

              <div className="details-grid">
                <div className="detail">
                  <span className="label">Feels Like</span>
                  <span className="value">{Math.round(weather.main.feels_like)}°C</span>
                </div>
                <div className="detail">
                  <span className="label">Humidity</span>
                  <span className="value">{weather.main.humidity}%</span>
                </div>
                <div className="detail">
                  <span className="label">Pressure</span>
                  <span className="value">{weather.main.pressure} hPa</span>
                </div>
                <div className="detail">
                  <span className="label">Wind Speed</span>
                  <span className="value">{weather.wind.speed} m/s</span>
                </div>
                <div className="detail">
                  <span className="label">Min Temp</span>
                  <span className="value">{Math.round(weather.main.temp_min)}°C</span>
                </div>
                <div className="detail">
                  <span className="label">Max Temp</span>
                  <span className="value">{Math.round(weather.main.temp_max)}°C</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Empty State */}
        {!weather && !loading && !error && (
          <p className="empty-state">🔍 No data available yet</p>
        )}
      </div>
    </div>
  )
}

export default App
