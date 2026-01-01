# Weather Application

A modern, professional weather application built with React that provides real-time weather forecasts, fun facts about the Seven Wonders of the World, and clothing recommendations based on temperature.

## Features

- 🌤️ **Real-time Weather Data**: Get current weather conditions and forecasts for any city worldwide
- 🔍 **City Search**: Search for weather by city name or use your current location
- 📊 **Detailed Forecasts**: View hourly and daily weather forecasts
- 🌡️ **Temperature Units**: Switch between Celsius (°C) and Fahrenheit (°F)
- 🏛️ **Fun Facts**: Learn interesting facts about the Seven Wonders of the World based on temperature
- 👕 **Clothing Recommendations**: Get personalized clothing suggestions based on current weather
- 🎨 **Modern UI**: Professional, responsive design with smooth animations

## Technologies Used

- **React** - UI library
- **Tailwind CSS** - Styling
- **React Toastify** - Notifications
- **Luxon** - Date/time formatting
- **OpenWeatherMap API** - Weather data
- **React Icons (Unicons)** - Icons

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- OpenWeatherMap API key

### Installation

1. Clone the repository:
```bash
git clone https://github.com/sosahinolcay-tech/weatherapplication.git
cd weatherapplication
```

2. Install dependencies:
```bash
npm install
```

3. Add your OpenWeatherMap API key to `src/services/weatherService.js`:
```javascript
const api_key = "YOUR_API_KEY_HERE";
```

4. Start the development server:
```bash
npm start
```

The app will open at `http://localhost:3000`

## Usage

1. **Search for a City**: Enter a city name in the search bar and click the search icon
2. **Use Current Location**: Click the location icon to get weather for your current position
3. **Switch Units**: Toggle between Celsius and Fahrenheit using the °C/°F buttons
4. **View Forecasts**: Scroll down to see hourly and daily forecasts
5. **Explore Fun Facts**: Click "Fun Fact" to see interesting information about the Seven Wonders of the World based on current temperature

## Project Structure

```
src/
├── components/
│   ├── ClothesRec.jsx       # Clothing recommendations component
│   ├── FactButtons.jsx      # Navigation to fun facts
│   ├── Forecast.jsx         # Weather forecast display
│   ├── ForecastButton.jsx   # Navigation back to forecast
│   ├── Funfact.jsx          # Fun facts display
│   ├── SearchBar.jsx        # City search and location
│   ├── TemperatureAndDetails.jsx  # Main weather details
│   └── TimeAndLocation.jsx  # Location and time display
├── services/
│   └── weatherService.js    # Weather API integration
├── App.js                   # Main application component
└── index.js                 # Application entry point
```

## API

This application uses the [OpenWeatherMap API](https://openweathermap.org/api) to fetch weather data.

## License

This project is open source and available under the MIT License.

## Contributing

Contributions, issues, and feature requests are welcome!

