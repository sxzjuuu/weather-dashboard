/**
 * Local Storage Management Module
 * Persists user preferences, search history, favorites, and last selected location.
 */

const STORAGE_KEYS = {
  UNIT: 'weather_dashboard_unit',
  HISTORY: 'weather_dashboard_history',
  FAVORITES: 'weather_dashboard_favorites',
  LAST_LOCATION: 'weather_dashboard_last_location'
};

const DEFAULT_LOCATION = {
  name: 'London',
  admin1: 'England',
  country: 'United Kingdom',
  countryCode: 'GB',
  latitude: 51.5085,
  longitude: -0.1257
};

/**
 * Get preferred temperature unit ('celsius' | 'fahrenheit')
 */
export function getStoredUnit() {
  try {
    const unit = localStorage.getItem(STORAGE_KEYS.UNIT);
    return unit === 'fahrenheit' ? 'fahrenheit' : 'celsius';
  } catch (e) {
    return 'celsius';
  }
}

/**
 * Save preferred temperature unit
 * @param {'celsius'|'fahrenheit'} unit 
 */
export function setStoredUnit(unit) {
  try {
    localStorage.setItem(STORAGE_KEYS.UNIT, unit === 'fahrenheit' ? 'fahrenheit' : 'celsius');
  } catch (e) {
    console.warn('Unable to persist unit in localStorage', e);
  }
}

/**
 * Get last viewed location
 */
export function getLastLocation() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.LAST_LOCATION);
    if (raw) {
      return JSON.parse(raw);
    }
  } catch (e) {
    console.warn('Unable to parse last location', e);
  }
  return DEFAULT_LOCATION;
}

/**
 * Save last viewed location
 * @param {Object} location 
 */
export function setLastLocation(location) {
  if (!location || typeof location.latitude !== 'number') return;
  try {
    localStorage.setItem(STORAGE_KEYS.LAST_LOCATION, JSON.stringify(location));
  } catch (e) {
    console.warn('Unable to save last location', e);
  }
}

/**
 * Get recent search history
 * @returns {Array<Object>}
 */
export function getSearchHistory() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.HISTORY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        return parsed;
      }
    }
  } catch (e) {
    console.warn('Unable to parse search history', e);
  }
  return [];
}

/**
 * Add a location to search history (max 8 items, deduplicated)
 * @param {Object} location 
 */
export function addSearchHistory(location) {
  if (!location || !location.name || typeof location.latitude !== 'number') return;

  try {
    let history = getSearchHistory();

    // Filter out existing duplicates with same name and coords
    history = history.filter(item => 
      !(Math.abs(item.latitude - location.latitude) < 0.05 && 
        Math.abs(item.longitude - location.longitude) < 0.05) &&
      item.name.toLowerCase() !== location.name.toLowerCase()
    );

    // Prepend new item
    history.unshift({
      name: location.name,
      admin1: location.admin1 || '',
      country: location.country || '',
      countryCode: location.countryCode || '',
      latitude: location.latitude,
      longitude: location.longitude,
      timestamp: Date.now()
    });

    // Limit to 8 items
    history = history.slice(0, 8);

    localStorage.setItem(STORAGE_KEYS.HISTORY, JSON.stringify(history));
  } catch (e) {
    console.warn('Unable to add item to search history', e);
  }
}

/**
 * Remove specific location from history
 * @param {number} latitude 
 * @param {number} longitude 
 */
export function removeSearchHistoryItem(latitude, longitude) {
  try {
    const history = getSearchHistory().filter(item => 
      !(Math.abs(item.latitude - latitude) < 0.001 && Math.abs(item.longitude - longitude) < 0.001)
    );
    localStorage.setItem(STORAGE_KEYS.HISTORY, JSON.stringify(history));
  } catch (e) {
    console.warn('Unable to remove item from search history', e);
  }
}

/**
 * Clear all search history
 */
export function clearSearchHistory() {
  try {
    localStorage.removeItem(STORAGE_KEYS.HISTORY);
  } catch (e) {
    console.warn('Unable to clear search history', e);
  }
}

/**
 * Get favorite locations
 * @returns {Array<Object>}
 */
export function getFavorites() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.FAVORITES);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) return parsed;
    }
  } catch (e) {
    console.warn('Unable to parse favorites', e);
  }
  return [];
}

/**
 * Toggle favorite status of a location
 * @param {Object} location 
 * @returns {boolean} New favorite state (true = favorited, false = removed)
 */
export function toggleFavorite(location) {
  if (!location || !location.name) return false;
  try {
    let favorites = getFavorites();
    const index = favorites.findIndex(f => 
      Math.abs(f.latitude - location.latitude) < 0.05 && 
      Math.abs(f.longitude - location.longitude) < 0.05
    );

    if (index >= 0) {
      favorites.splice(index, 1);
      localStorage.setItem(STORAGE_KEYS.FAVORITES, JSON.stringify(favorites));
      return false;
    } else {
      favorites.unshift({
        name: location.name,
        admin1: location.admin1 || '',
        country: location.country || '',
        countryCode: location.countryCode || '',
        latitude: location.latitude,
        longitude: location.longitude
      });
      localStorage.setItem(STORAGE_KEYS.FAVORITES, JSON.stringify(favorites.slice(0, 6)));
      return true;
    }
  } catch (e) {
    console.warn('Unable to toggle favorite', e);
    return false;
  }
}

/**
 * Check if a location is currently favorited
 * @param {Object} location 
 * @returns {boolean}
 */
export function isLocationFavorited(location) {
  if (!location || typeof location.latitude !== 'number') return false;
  const favorites = getFavorites();
  return favorites.some(f => 
    Math.abs(f.latitude - location.latitude) < 0.05 && 
    Math.abs(f.longitude - location.longitude) < 0.05
  );
}
