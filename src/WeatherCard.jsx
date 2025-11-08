const WeatherCard = ({ weather }) => {
  const { name, sys, main, weather: weatherDetails, wind } = weather
  const iconUrl = `https://openweathermap.org/img/wn/${weatherDetails[0].icon}@2x.png`

  return (
    <div className="weather-card">
      <h2>{name}, {sys.country}</h2>
      <img src={iconUrl} alt={weatherDetails[0].description} />
      <p>Temperature: {main.temp}°C</p>
      <p>Condition: {weatherDetails[0].main}</p>
      <p>Humidity: {main.humidity}%</p>
      <p>Wind Speed: {wind.speed} m/s</p>
    </div>
  )
}

export default WeatherCard;
