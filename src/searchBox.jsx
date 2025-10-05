import { useState } from 'react';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import SendIcon from '@mui/icons-material/Send';
import './searchBox.css';

export default function SearchBox({ setWeatherInfo }) {
    const [city, setCity] = useState('');
    const [errorMsg, setErrorMsg] = useState('');
    const API_KEY = "682937f59a1142816d875b4b77389b57";

    const fetchWeather = async () => {
        if (!city) {
            setErrorMsg("⚠️ Please enter a city name!");
            return;
        }

        try {
            const res = await fetch(
                `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
            );
            const data = await res.json();

            if (data.cod !== 200) {
               setErrorMsg(`❌ Sorry, we couldn’t find weather information for "${city}".`);
                setWeatherInfo(null);
                return;
            }

            const result = {
                city: data.name,
                temp: data.main.temp,
                minTemp: data.main.temp_min,
                maxTemp: data.main.temp_max,
                feelsLike: data.main.feels_like,
                humidity: data.main.humidity,
                pressure: data.main.pressure,
                weatherType: data.weather[0]?.description || "N/A",
            };

            setWeatherInfo(result);
            setErrorMsg('');
            setCity('');
        } catch (err) {
            setErrorMsg("🚨 Network Error! Please try again later.");
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        fetchWeather();
    };

    return (
        <div className="searchBoxContainer">
            <form className="searchBox" onSubmit={handleSubmit}>
                <TextField
                    label="Enter City Name"
                    variant="outlined"
                    required
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className={errorMsg ? "errorInput" : ""}
                />
                <Button variant="contained" type="submit" endIcon={<SendIcon />} style={{ marginLeft: '10px' }}>
                    Search
                </Button>
            </form>

            {errorMsg && <p className="errorMsg">{errorMsg}</p>}
        </div>
    );
}
