const MINUTE = 60 * 1000;

/**
 * Converts an Open-Meteo weather code into one of the window's weather types.
 * @param {number} code - WMO weather code from the API.
 * @returns {'clear' | 'cloudy' | 'covered' | 'rainy' | 'snowy' | 'storm' | 'fog'}
 */
export function codeToWeather(code) {
  if (code <= 1) return 'clear';
  if (code === 2) return 'cloudy';
  if (code === 3) return 'covered';
  if (code === 45 || code === 48) return 'fog';
  if (code >= 95) return 'storm';
  if ((code >= 71 && code <= 77) || code === 85 || code === 86) return 'snowy';
  if (code >= 51 && code <= 82) return 'rainy';
  return 'covered';
}

/**
 * Works out the time of day. Around sunrise and sunset it returns 'sunset'.
 * @param {Date} now - Current time at the location.
 * @param {Date} sunrise - Today's sunrise at the location.
 * @param {Date} sunset - Today's sunset at the location.
 * @returns {'day' | 'sunset' | 'night'}
 */
export function getTimeOfDay(now, sunrise, sunset) {
  const nearSunrise = Math.abs(now - sunrise) <= 30 * MINUTE;
  const nearSunset = now >= sunset - 45 * MINUTE && now <= sunset + 30 * MINUTE;
  if (nearSunrise || nearSunset) return 'sunset';
  if (now > sunrise && now < sunset) return 'day';
  return 'night';
}

/**
 * Fetches the current weather and time of day at a location.
 * @param {{ latitude: number, longitude: number }} location - Where to get the weather for.
 * @returns {Promise<{ time: string, weather: string, temperature: number }>}
 */
export async function fetchWeather(location) {
  const url =
    'https://api.open-meteo.com/v1/forecast' +
    `?latitude=${location.latitude}&longitude=${location.longitude}` +
    '&current=weather_code,temperature_2m&daily=sunrise,sunset&timezone=auto&forecast_days=1';

  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Weather request failed: ${response.status}`);
  }
  const data = await response.json();

  const now = new Date(data.current.time);
  const sunrise = new Date(data.daily.sunrise[0]);
  const sunset = new Date(data.daily.sunset[0]);

  return {
    time: getTimeOfDay(now, sunrise, sunset),
    weather: codeToWeather(data.current.weather_code),
    temperature: Math.round(data.current.temperature_2m),
  };
}