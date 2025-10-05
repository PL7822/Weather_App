import { useState } from 'react';
import SearchBox from './searchBox';
import InfoBox from './InfoBox';
import './weatherApp.css';  // Importing CSS for styling

export default function WeatherApp() {
    const [weatherInfo, setWeatherInfo] = useState(null);

    return (
        <div className='weather-app' style={{ textAlign: 'center', marginTop: '50px' }}>
            <h2>Weather App by Datal</h2>
            <SearchBox setWeatherInfo={setWeatherInfo} />
            {weatherInfo && <InfoBox Info={weatherInfo} />}
        </div>
    );
}
