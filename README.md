# ⛅ Weather App

A modern React weather application built with Vite that demonstrates fundamental React concepts including **State Management**, **Side Effects (API calls)**, and **Performance Optimization (Debouncing)**.

## 🎯 Features

- **Real-time Weather Data**: Fetch weather information from OpenWeatherMap API
- **City Search**: Search for any city worldwide with instant results
- **Debounced Search**: Optimized API calls using 500ms debouncing to prevent rate-limiting
- **Comprehensive Weather Info**: Display temperature, humidity, pressure, wind speed, and more
- **Beautiful UI**: Modern gradient design with smooth animations
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **Loading & Error States**: User-friendly feedback during data fetching

## 🚀 Getting Started

### Prerequisites
- Node.js 14+ and npm installed

### Installation

1. Clone the repository:
```bash
git clone https://github.com/YOUR_USERNAME/Weather_App_React.git
cd Weather_App_React/Weather-App
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

## 📚 Core Concepts Explained

### 1. **State Management with `useState`**
The app manages multiple state variables:
- `weather`: Stores fetched weather data
- `searchInput`: Tracks current user typing
- `debouncedCity`: Debounced search value
- `loading`: Loading state during API calls
- `error`: Error messages for failed requests

```javascript
const [weather, setWeather] = useState(null)
const [searchInput, setSearchInput] = useState('')
const [debouncedCity, setDebouncedCity] = useState('New York')
```

### 2. **Side Effects with `useEffect`**

**Debouncing Effect**: Delays search input by 500ms to reduce API calls
```javascript
useEffect(() => {
  const timer = setTimeout(() => {
    setDebouncedCity(searchInput || 'New York')
  }, 500)
  return () => clearTimeout(timer)
}, [searchInput])
```

**API Call Effect**: Triggered only when debounced city changes
```javascript
useEffect(() => {
  const fetchWeather = async () => {
    setLoading(true)
    try {
      const response = await fetch(
        `${API_BASE_URL}?q=${debouncedCity}&units=metric&appid=${API_KEY}`
      )
      const data = await response.json()
      setWeather(data)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }
  fetchWeather()
}, [debouncedCity])
```

### 3. **Performance Optimization - Debouncing**

**Why Debouncing?**
Without debouncing, typing "London" would trigger 6 API requests:
- L → API call
- Lo → API call
- Lon → API call
- Lond → API call
- Londo → API call
- London → API call

**With Debouncing** (500ms delay):
- Only 1 API call after user stops typing for 500ms
- **Result**: 83% reduction in API calls, lower bandwidth usage, avoids rate-limiting

## 🏗️ Project Structure

```
Weather-App/
├── src/
│   ├── App.jsx          # Main component with weather logic
│   ├── App.css          # Styling and animations
│   ├── index.css        # Global styles
│   ├── main.jsx         # React entry point
│   └── assets/          # Images and icons
├── public/              # Static files
├── index.html           # HTML template
├── package.json         # Dependencies and scripts
├── vite.config.js       # Vite configuration
└── README.md            # This file
```

## 🔧 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 📦 Dependencies

- **react@^19.2.6**: React library
- **react-dom@^19.2.6**: React DOM rendering
- **vite@^8.0.12**: Build tool and dev server

## 🌐 API Configuration

This app uses the **OpenWeatherMap API**:
- **Endpoint**: `https://api.openweathermap.org/data/2.5/weather`
- **API Key**: Available at [openweathermap.org](https://openweathermap.org/api)
- **Units**: Metric (Celsius)

To use your own API key, update the `API_KEY` constant in `src/App.jsx`:
```javascript
const API_KEY = 'your_api_key_here'
```

## 📱 Responsive Breakpoints

- **Desktop**: Full layout with all details
- **Tablet**: Optimized grid layout
- **Mobile**: Stacked layout with adjusted font sizes

## 🎨 Design Features

- **Gradient Background**: Purple to violet gradient
- **Smooth Animations**: Slide-in and fade-in effects
- **Loading State**: Pulsing animation during data fetch
- **Error Handling**: Clear error messages with red styling
- **Icons**: Weather icons from OpenWeatherMap

## 🐛 Troubleshooting

### Port Already in Use
If port 5173 is occupied, Vite will automatically try the next available port (5174, 5175, etc.)

### API Errors
- Check internet connection
- Verify API key is valid
- Ensure city name is spelled correctly
- Check OpenWeatherMap API rate limits

### Styling Issues
Clear browser cache (Ctrl+Shift+Delete or Cmd+Shift+Delete) and refresh the page

## 📖 Learning Resources

- [React Documentation](https://react.dev)
- [Vite Documentation](https://vite.dev)
- [OpenWeatherMap API](https://openweathermap.org/api)
- [JavaScript Debouncing Patterns](https://dmitripavlutin.com/react-debounce/)

## 🤝 Contributing

Contributions are welcome! Feel free to submit issues or pull requests.

## 📄 License

This project is open source and available under the MIT License.

## 👨‍💻 Author

Built with ❤️ as a learning project for React fundamentals.

---

**Happy Weather Checking!** ⛅
