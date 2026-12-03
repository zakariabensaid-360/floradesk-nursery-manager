import axios from 'axios';

const GEOCODING_URL = 'https://geocoding-api.open-meteo.com/v1/search';
const FORECAST_URL = 'https://api.open-meteo.com/v1/forecast';

async function WeatherAPI(city) {
  if (!city || !city.trim()) {
    throw new Error('City name is required.');
  }

  try {
    const geoResponse = await axios.get(GEOCODING_URL, {
      params: {
        name: city.trim(),
        count: 1,
      },
    });

    const location = geoResponse.data?.results?.[0];
    if (!location) {
      throw new Error(`No location found for "${city}".`);
    }

    const weatherResponse = await axios.get(FORECAST_URL, {
      params: {
        latitude: location.latitude,
        longitude: location.longitude,
        current: 'temperature_2m,wind_speed_10m,rain,is_day,cloud_cover',
      },
    });

    const current = weatherResponse.data.current;
    const isRaining = current.rain > 0;
    // Sunny if it's daytime, not raining, and cloud cover is under 50%
    const isSunny = current.is_day === 1 && !isRaining && current.cloud_cover < 50;

    return {
      city: location.name,
      temperature: current.temperature_2m,
      windSpeed: current.wind_speed_10m,
      isRaining,
      isSunny,
    };
  } catch (error) {
    console.error('WeatherAPI error:', error.message);
    throw error;
  }
}

export default WeatherAPI;