/**
 * API Service Module
 * Handles all asynchronous HTTP requests to Open-Meteo REST APIs
 * using the Fetch API and async/await with comprehensive error handling.
 */

const GEOCODING_BASE_URL = 'https://geocoding-api.open-meteo.com/v1';
const WEATHER_BASE_URL = 'https://api.open-meteo.com/v1';
const REVERSE_GEOCODE_URL = 'https://api.bigdatacloud.net/data/reverse-geocode-client';

/**
 * Custom Error for Weather API exceptions
 */
export class WeatherAppError extends Error {
  constructor(message, type = 'GENERAL', originalError = null) {
    super(message);
    this.name = 'WeatherAppError';
    this.type = type; // 'NETWORK', 'NOT_FOUND', 'TIMEOUT', 'INVALID_INPUT', 'API_ERROR'
    this.originalError = originalError;
  }
}

/**
 * Helper to fetch with timeout
 * @param {string} url 
 * @param {RequestInit} options 
 * @param {number} timeoutMs 
 * @returns {Promise<Response>}
 */
async function fetchWithTimeout(url, options = {}, timeoutMs = 9000) {
  if (!navigator.onLine) {
    throw new WeatherAppError('You appear to be offline. Please check your internet connection.', 'NETWORK');
  }

  const controller = new AbortController();
  const id = setTimeout(() => controller.abort(), timeoutMs);

  // If an external signal was passed, link it
  if (options.signal) {
    options.signal.addEventListener('abort', () => {
      clearTimeout(id);
      controller.abort();
    });
  }

  try {
    const response = await fetch(url, {
      ...options,
      signal: controller.signal
    });
    clearTimeout(id);
    return response;
  } catch (err) {
    clearTimeout(id);
    if (err.name === 'AbortError') {
      if (options.signal && options.signal.aborted) {
        throw err; // Intentionally aborted by caller
      }
      throw new WeatherAppError('Request timed out. The weather service is taking too long to respond.', 'TIMEOUT', err);
    }
    throw new WeatherAppError('Network error occurred. Unable to communicate with the weather servers.', 'NETWORK', err);
  }
}

/**
 * Searches for cities matching the user query
 * @param {string} query Search term
 * @param {AbortSignal} [signal] Optional abort signal
 * @returns {Promise<Array<Object>>} List of matching locations
 */
export async function searchLocations(query, signal = null) {
  const trimmed = (query || '').trim();
  if (!trimmed || trimmed.length < 2) {
    return [];
  }

  const url = `${GEOCODING_BASE_URL}/search?name=${encodeURIComponent(trimmed)}&count=8&language=en&format=json`;

  try {
    const response = await fetchWithTimeout(url, { signal }, 6000);

    if (!response.ok) {
      throw new WeatherAppError(`Location search service returned status ${response.status}`, 'API_ERROR');
    }

    const data = await response.json();

    if (!data.results || !Array.isArray(data.results) || data.results.length === 0) {
      return [];
    }

    return data.results.map(loc => ({
      id: loc.id,
      name: loc.name,
      latitude: loc.latitude,
      longitude: loc.longitude,
      country: loc.country || '',
      countryCode: loc.country_code ? loc.country_code.toUpperCase() : '',
      admin1: loc.admin1 || '', // State / Region / Province
      admin2: loc.admin2 || '',
      timezone: loc.timezone || 'auto',
      elevation: loc.elevation || 0
    }));
  } catch (err) {
    if (err.name === 'AbortError') {
      throw err;
    }
    if (err instanceof WeatherAppError) {
      throw err;
    }
    throw new WeatherAppError('Failed to retrieve location search results.', 'API_ERROR', err);
  }
}

/**
 * Fetches comprehensive real-time, hourly and multi-day weather forecast
 * @param {number} latitude 
 * @param {number} longitude 
 * @param {'celsius'|'fahrenheit'} unit 
 * @returns {Promise<Object>} Processed weather data
 */
export async function fetchWeatherData(latitude, longitude, unit = 'celsius') {
  if (typeof latitude !== 'number' || typeof longitude !== 'number') {
    throw new WeatherAppError('Invalid geographic coordinates provided.', 'INVALID_INPUT');
  }

  const tempUnit = unit === 'fahrenheit' ? 'fahrenheit' : 'celsius';
  const windUnit = unit === 'fahrenheit' ? 'mph' : 'kmh';
  const precipUnit = unit === 'fahrenheit' ? 'inch' : 'mm';

  const params = new URLSearchParams({
    latitude: latitude.toString(),
    longitude: longitude.toString(),
    current: [
      'temperature_2m',
      'relative_humidity_2m',
      'apparent_temperature',
      'is_day',
      'precipitation',
      'rain',
      'showers',
      'snowfall',
      'weather_code',
      'cloud_cover',
      'surface_pressure',
      'wind_speed_10m',
      'wind_direction_10m',
      'wind_gusts_10m',
      'uv_index'
    ].join(','),
    hourly: [
      'temperature_2m',
      'relative_humidity_2m',
      'dew_point_2m',
      'apparent_temperature',
      'precipitation_probability',
      'precipitation',
      'weather_code',
      'surface_pressure',
      'visibility',
      'wind_speed_10m',
      'wind_direction_10m',
      'uv_index',
      'is_day'
    ].join(','),
    daily: [
      'weather_code',
      'temperature_2m_max',
      'temperature_2m_min',
      'apparent_temperature_max',
      'apparent_temperature_min',
      'sunrise',
      'sunset',
      'uv_index_max',
      'precipitation_sum',
      'precipitation_probability_max',
      'wind_speed_10m_max',
      'wind_direction_10m_dominant'
    ].join(','),
    temperature_unit: tempUnit,
    wind_speed_unit: windUnit,
    precipitation_unit: precipUnit,
    timezone: 'auto',
    forecast_days: '8'
  });

  const url = `${WEATHER_BASE_URL}/forecast?${params.toString()}`;

  try {
    const response = await fetchWithTimeout(url, {}, 8000);

    if (!response.ok) {
      if (response.status === 400) {
        throw new WeatherAppError('Invalid location parameters supplied to weather service.', 'INVALID_INPUT');
      }
      throw new WeatherAppError(`Weather service returned HTTP error code ${response.status}`, 'API_ERROR');
    }

    const data = await response.json();

    if (!data || !data.current || !data.hourly || !data.daily) {
      throw new WeatherAppError('Incomplete weather payload received from server.', 'API_ERROR');
    }

    return {
      raw: data,
      unit: tempUnit,
      windUnit: windUnit === 'mph' ? 'mph' : 'km/h',
      precipUnit: precipUnit === 'inch' ? 'in' : 'mm',
      timezone: data.timezone,
      timezoneAbbreviation: data.timezone_abbreviation,
      elevation: data.elevation,
      current: data.current,
      hourly: data.hourly,
      daily: data.daily
    };
  } catch (err) {
    if (err instanceof WeatherAppError) {
      throw err;
    }
    throw new WeatherAppError('Failed to fetch real-time weather metrics.', 'NETWORK', err);
  }
}

/**
 * Reverse geocodes latitude and longitude to get city name & country
 * @param {number} latitude 
 * @param {number} longitude 
 * @returns {Promise<Object>} Location metadata
 */
export async function reverseGeocode(latitude, longitude) {
  try {
    const url = `${REVERSE_GEOCODE_URL}?latitude=${latitude}&longitude=${longitude}&localityLanguage=en`;
    const response = await fetchWithTimeout(url, {}, 5000);

    if (response.ok) {
      const data = await response.json();
      const city = data.city || data.locality || data.principalSubdivision || 'Current Location';
      const admin1 = data.principalSubdivision || '';
      const country = data.countryName || '';
      const countryCode = data.countryCode ? data.countryCode.toUpperCase() : '';

      return {
        name: city,
        admin1: admin1 !== city ? admin1 : '',
        country: country,
        countryCode: countryCode,
        latitude,
        longitude
      };
    }
  } catch (e) {
    // Fallback quietly if reverse geocoding is unavailable
    console.warn('Reverse geocode fallback:', e);
  }

  return {
    name: 'Current Location',
    admin1: '',
    country: '',
    countryCode: '',
    latitude,
    longitude
  };
}
