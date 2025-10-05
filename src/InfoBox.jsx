import { motion, AnimatePresence } from "framer-motion";
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import './infoBox.css';

export default function InfoBox({ Info }) {
    const INIT_URL = "https://images.unsplash.com/photo-1601134467661-3d775b999c8b?w=500&auto=format&fit=crop&q=60";
    const { city, temp, minTemp, maxTemp, feelsLike, humidity, pressure, weatherType } = Info;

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
                        <CardMedia component="img" height="140" image={INIT_URL} alt="weather" />
                        <CardContent>
                            <Typography variant="h5" gutterBottom>
                                <b>{city}</b>
                            </Typography>
                            <Typography variant="body2" color="text.secondary">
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
