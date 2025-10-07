import { motion, AnimatePresence } from "framer-motion";
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import WbSunnyIcon from '@mui/icons-material/WbSunny';
import CloudIcon from '@mui/icons-material/Cloud';
import ThunderstormIcon from '@mui/icons-material/Thunderstorm';
import AcUnitIcon from '@mui/icons-material/AcUnit';
import './infoBox.css';

export default function InfoBox({ Info }) {
    const INIT_URL = "https://images.unsplash.com/photo-1601134467661-3d775b999c8b?w=500&auto=format&fit=crop&q=60";
    const COLD_URL = "https://images.unsplash.com/photo-1668531387310-9c3c2f272d52?w=1000&auto=format&fit=crop&q=60";
    const HOT_URL = "https://images.unsplash.com/photo-1524594081293-190a2fe0baae?w=1000&auto=format&fit=crop&q=60";
    const RAINY_URL = "https://images.unsplash.com/photo-1599496675986-8282edbbcd49?w=1000&auto=format&fit=crop&q=60";

    const { city, temp, minTemp, maxTemp, feelsLike, humidity, pressure, weatherType } = Info;

    // 🌤️ ICON CONDITION (same logic as image condition)
    let weatherIcon;
    if (humidity > 70) {
        weatherIcon = <ThunderstormIcon />; // rainy
    } else if (temp < 20) {
        weatherIcon = <AcUnitIcon />; // cold
    } else if (temp > 30) {
        weatherIcon = <WbSunnyIcon />; // hot
    } else {
        weatherIcon = <CloudIcon />; // normal/cloudy
    }

    // 🌄 IMAGE CONDITION
    const imageURL =
        humidity > 70
            ? RAINY_URL
            : temp < 20
            ? COLD_URL
            : temp > 30
            ? HOT_URL
            : INIT_URL;

    return (
        <div style={{ margin: '20px auto', width: '350px', position: 'relative' }}>
            <AnimatePresence mode="wait">
                <motion.div
                    key={city}
                    className="infoBox"
                    initial={{ x: 200, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    exit={{ x: -200, opacity: 0 }}
                    transition={{ duration: 0.6, ease: "easeInOut" }}
                >
                    <Card>
                        <CardMedia
                            component="img"
                            height="140"
                            image={imageURL}
                            alt="weather"
                        />
                        <CardContent>
                            {/* 🏙️ City + Weather Icon */}
                            <Typography
                                variant="h5"
                                gutterBottom
                                gap={1}
                            >
                                <b>{city}</b> {weatherIcon}
                            </Typography>

                            {/* 🌡️ Weather Details */}
                            <Typography variant="body2" color="text.secondary" component="div">
                                <p><b>Temperature:</b> {temp} °C</p>
                                <p><b>Min:</b> {minTemp} °C</p>
                                <p><b>Max:</b> {maxTemp} °C</p>
                                <p><b>Feels Like:</b> {feelsLike} °C</p>
                                <p><b>Humidity:</b> {humidity}%</p>
                                <p><b>Pressure:</b> {pressure} hPa</p>
                                <p><b>Weather:</b> {weatherType}</p>
                            </Typography>
                        </CardContent>
                    </Card>
                </motion.div>
            </AnimatePresence>
        </div>
    );
}
