/**
 * Main Application Orchestration Module
 * Coordinates user input, asynchronous REST API fetches, storage, charts, and UI updates.
 */

import { searchLocations, fetchWeatherData, reverseGeocode, WeatherAppError } from './api.js';
import {
  getStoredUnit,
  setStoredUnit,
  getLastLocation,
  setLastLocation,
  getSearchHistory,
  addSearchHistory,
  removeSearchHistoryItem,
  clearSearchHistory,
  getFavorites,
  toggleFavorite,
  isLocationFavorited
} from './storage.js';
import { renderHourlyChart } from './charts.js';
import {
  elements,
  renderCurrentHero,
  renderHighlights,
  renderHourlyForecast,
  renderDailyForecast,
  renderQuickChips,
  renderSearchHistory,
  renderSearchSuggestions,
  closeSearchSuggestions,
  showToast,
  setLoadingState,
  showErrorBanner,
  hideErrorBanner
} from './ui.js';

// Popular default cities
const POPULAR_CITIES = [
  { name: 'London', admin1: 'England', country: 'United Kingdom', countryCode: 'GB', latitude: 51.5085, longitude: -0.1257 },
  { name: 'New York', admin1: 'New York', country: 'United States', countryCode: 'US', latitude: 40.7143, longitude: -74.006 },
  { name: 'Tokyo', admin1: 'Tokyo', country: 'Japan', countryCode: 'JP', latitude: 35.6895, longitude: 139.6917 },
  { name: 'Paris', admin1: 'Île-de-France', country: 'France', countryCode: 'FR', latitude: 48.8534, longitude: 2.3488 },
  { name: 'Sydney', admin1: 'New South Wales', country: 'Australia', countryCode: 'AU', latitude: -33.8678, longitude: 151.2073 },
  { name: 'Dubai', admin1: 'Dubai', country: 'United Arab Emirates', countryCode: 'AE', latitude: 25.0772, longitude: 55.3093 }
];

// Application State
const state = {
  currentLocation: null,
  currentWeather: null,
  unit: 'celsius', // 'celsius' | 'fahrenheit'
  hourlyView: 'cards', // 'cards' | 'chart'
  searchAbortController: null,
  activeSuggestionIndex: -1,
  suggestionsList: [],
  autoRefreshInterval: null
};

/**
 * Initialize Dashboard Application
 */
async function initApp() {
  state.unit = getStoredUnit();
  updateUnitToggleUI();

  setupEventListeners();
  renderChipsAndHistory();

  // Load last location or default to London
  const initialLoc = getLastLocation();
  await loadWeatherForLocation(initialLoc, false);

  // Setup auto-refresh every 5 minutes
  state.autoRefreshInterval = setInterval(() => {
    if (state.currentLocation && !document.hidden) {
      loadWeatherForLocation(state.currentLocation, false, true);
    }
  }, 5 * 60 * 1000);
}

/**
 * Fetches and displays weather for a specific location
 * @param {Object} location 
 * @param {boolean} [saveToHistory=true] 
 * @param {boolean} [isSilentRefresh=false]
 */
async function loadWeatherForLocation(location, saveToHistory = true, isSilentRefresh = false) {
  if (!location || typeof location.latitude !== 'number') return;

  if (!isSilentRefresh) {
    setLoadingState(true);
  }
  hideErrorBanner();

  try {
    const weatherData = await fetchWeatherData(location.latitude, location.longitude, state.unit);

    state.currentLocation = location;
    state.currentWeather = weatherData;

    setLastLocation(location);

    if (saveToHistory) {
      addSearchHistory(location);
      renderChipsAndHistory();
    }

    const isFav = isLocationFavorited(location);

    // Dynamic Render
    renderCurrentHero(location, weatherData, isFav);
    renderHighlights(weatherData);
    renderHourlyForecast(weatherData.hourly, state.unit, weatherData.current.time);
    renderDailyForecast(weatherData.daily, state.unit);

    // Update chart if currently active view
    const themeCategory = document.body.className.replace('theme-', '') || 'clear-day';
    renderHourlyChart(elements.hourlyChartCanvas, weatherData.hourly, state.unit, themeCategory, weatherData.current.time);

    if (!isSilentRefresh) {
      setLoadingState(false);
    }
  } catch (error) {
    console.error('Error fetching weather:', error);
    setLoadingState(false);

    let errorMsg = 'Failed to fetch weather data. Please try again.';
    if (error instanceof WeatherAppError) {
      errorMsg = error.message;
    } else if (error.message) {
      errorMsg = error.message;
    }

    showErrorBanner(errorMsg, () => loadWeatherForLocation(location, false));
    showToast(errorMsg, 'error');
  }
}

/**
 * Handles city search autocomplete with debounce
 */
let searchDebounceTimer = null;
function handleSearchInput(e) {
  const query = e.target.value.trim();

  elements.searchClearBtn.style.display = query.length > 0 ? 'block' : 'none';

  if (state.searchAbortController) {
    state.searchAbortController.abort();
  }

  clearTimeout(searchDebounceTimer);

  if (query.length < 2) {
    closeSearchSuggestions();
    state.suggestionsList = [];
    state.activeSuggestionIndex = -1;
    return;
  }

  searchDebounceTimer = setTimeout(async () => {
    state.searchAbortController = new AbortController();

    try {
      const results = await searchLocations(query, state.searchAbortController.signal);
      state.suggestionsList = results;
      state.activeSuggestionIndex = -1;

      if (results.length === 0) {
        renderSearchSuggestions([], null);
      } else {
        renderSearchSuggestions(results, (selectedLoc) => {
          elements.searchInput.value = '';
          elements.searchClearBtn.style.display = 'none';
          loadWeatherForLocation(selectedLoc, true);
        });
      }
    } catch (err) {
      if (err.name !== 'AbortError') {
        console.warn('Search geocoding error:', err);
      }
    }
  }, 280);
}

/**
 * Handle direct search form submit
 */
async function handleSearchSubmit(e) {
  e.preventDefault();
  const query = elements.searchInput.value.trim();
  if (!query) return;

  // If suggestion highlighted by keyboard, pick that
  if (state.activeSuggestionIndex >= 0 && state.suggestionsList[state.activeSuggestionIndex]) {
    const selected = state.suggestionsList[state.activeSuggestionIndex];
    elements.searchInput.value = '';
    elements.searchClearBtn.style.display = 'none';
    closeSearchSuggestions();
    loadWeatherForLocation(selected, true);
    return;
  }

  closeSearchSuggestions();
  setLoadingState(true);

  try {
    const results = await searchLocations(query);
    if (!results || results.length === 0) {
      setLoadingState(false);
      showToast(`No location found matching "${query}". Please check the spelling.`, 'warning');
      return;
    }

    elements.searchInput.value = '';
    elements.searchClearBtn.style.display = 'none';
    await loadWeatherForLocation(results[0], true);
  } catch (err) {
    setLoadingState(false);
    showToast(err.message || 'Error searching for city.', 'error');
  }
}

/**
 * Handle Geolocation ("Current Location" button)
 */
function handleCurrentLocationClick() {
  if (!navigator.geolocation) {
    showToast('Geolocation is not supported by your browser.', 'warning');
    return;
  }

  showToast('Locating your position...', 'info', 2500);
  setLoadingState(true);

  navigator.geolocation.getCurrentPosition(
    async (position) => {
      try {
        const { latitude, longitude } = position.coords;
        const locationMeta = await reverseGeocode(latitude, longitude);
        await loadWeatherForLocation(locationMeta, true);
        showToast(`Loaded weather for ${locationMeta.name}!`, 'success');
      } catch (err) {
        setLoadingState(false);
        showToast('Unable to determine location details.', 'error');
      }
    },
    (geoError) => {
      setLoadingState(false);
      let msg = 'Unable to access your location.';
      if (geoError.code === geoError.PERMISSION_DENIED) {
        msg = 'Location access was denied. Please allow location permissions in your browser.';
      } else if (geoError.code === geoError.POSITION_UNAVAILABLE) {
        msg = 'Location information is currently unavailable.';
      } else if (geoError.code === geoError.TIMEOUT) {
        msg = 'Location request timed out.';
      }
      showToast(msg, 'warning');
    },
    {
      enableHighAccuracy: true,
      timeout: 9000,
      maximumAge: 60000
    }
  );
}

/**
 * Toggle Temperature Unit (°C <-> °F)
 */
async function handleUnitToggle() {
  const newUnit = state.unit === 'celsius' ? 'fahrenheit' : 'celsius';
  state.unit = newUnit;
  setStoredUnit(newUnit);
  updateUnitToggleUI();

  if (state.currentLocation) {
    await loadWeatherForLocation(state.currentLocation, false);
    showToast(`Switched units to ${newUnit === 'fahrenheit' ? 'Fahrenheit (°F)' : 'Celsius (°C)'}`, 'info', 2000);
  }
}

/**
 * Updates the unit toggle switch button UI
 */
function updateUnitToggleUI() {
  if (!elements.unitToggleBtn) return;
  const isFahrenheit = state.unit === 'fahrenheit';
  elements.unitToggleBtn.setAttribute('data-unit', state.unit);
  elements.unitToggleBtn.innerHTML = `
    <span class="unit-opt ${!isFahrenheit ? 'active' : ''}">°C</span>
    <span class="unit-divider">/</span>
    <span class="unit-opt ${isFahrenheit ? 'active' : ''}">°F</span>
  `;
}

/**
 * Toggle Favorite for current location
 */
function handleFavoriteToggle() {
  if (!state.currentLocation) return;
  const newState = toggleFavorite(state.currentLocation);
  elements.favoriteBtn.classList.toggle('active', newState);
  elements.favoriteBtn.setAttribute('aria-pressed', newState.toString());
  elements.favoriteBtn.title = newState ? 'Remove from favorites' : 'Add to favorites';

  renderChipsAndHistory();
  showToast(newState ? `Added ${state.currentLocation.name} to favorites!` : `Removed ${state.currentLocation.name} from favorites`, 'success', 2500);
}

/**
 * Renders quick chips and search history
 */
function renderChipsAndHistory() {
  const favorites = getFavorites();
  renderQuickChips(POPULAR_CITIES, favorites, (selectedLoc) => {
    loadWeatherForLocation(selectedLoc, true);
  });

  const history = getSearchHistory();
  renderSearchHistory(
    history,
    (selectedLoc) => loadWeatherForLocation(selectedLoc, true),
    (lat, lon) => {
      removeSearchHistoryItem(lat, lon);
      renderChipsAndHistory();
    },
    () => {
      clearSearchHistory();
      renderChipsAndHistory();
      showToast('Search history cleared', 'info', 2000);
    }
  );
}

/**
 * Setup All Event Listeners
 */
function setupEventListeners() {
  // Search input & form
  elements.searchInput.addEventListener('input', handleSearchInput);
  elements.searchForm.addEventListener('submit', handleSearchSubmit);

  elements.searchClearBtn.addEventListener('click', () => {
    elements.searchInput.value = '';
    elements.searchClearBtn.style.display = 'none';
    closeSearchSuggestions();
    elements.searchInput.focus();
  });

  // Keyboard navigation for suggestions
  elements.searchInput.addEventListener('keydown', (e) => {
    const items = elements.searchSuggestions.querySelectorAll('.suggestion-item');
    if (!items.length) return;

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      state.activeSuggestionIndex = Math.min(state.activeSuggestionIndex + 1, items.length - 1);
      highlightSuggestion(items);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      state.activeSuggestionIndex = Math.max(state.activeSuggestionIndex - 1, -1);
      highlightSuggestion(items);
    } else if (e.key === 'Escape') {
      closeSearchSuggestions();
    }
  });

  // Close suggestions when clicking outside
  document.addEventListener('click', (e) => {
    if (!elements.searchForm.contains(e.target) && !elements.searchSuggestions.contains(e.target)) {
      closeSearchSuggestions();
    }
  });

  // Action Buttons
  elements.locationBtn.addEventListener('click', handleCurrentLocationClick);
  elements.unitToggleBtn.addEventListener('click', handleUnitToggle);
  elements.favoriteBtn.addEventListener('click', handleFavoriteToggle);

  elements.refreshBtn.addEventListener('click', () => {
    if (state.currentLocation) {
      loadWeatherForLocation(state.currentLocation, false);
      showToast('Refreshing live weather data...', 'info', 1800);
    }
  });

  // Forecast View Switcher (Cards vs Chart)
  if (elements.viewToggleHourlyCards && elements.viewToggleHourlyChart) {
    elements.viewToggleHourlyCards.addEventListener('click', () => {
      state.hourlyView = 'cards';
      elements.viewToggleHourlyCards.classList.add('active');
      elements.viewToggleHourlyChart.classList.remove('active');
      elements.hourlyCardsContainer.classList.remove('hidden');
      elements.hourlyChartContainer.classList.add('hidden');
    });

    elements.viewToggleHourlyChart.addEventListener('click', () => {
      state.hourlyView = 'chart';
      elements.viewToggleHourlyChart.classList.add('active');
      elements.viewToggleHourlyCards.classList.remove('active');
      elements.hourlyCardsContainer.classList.add('hidden');
      elements.hourlyChartContainer.classList.remove('hidden');

      if (state.currentWeather) {
        const themeCategory = document.body.className.replace('theme-', '') || 'clear-day';
        renderHourlyChart(elements.hourlyChartCanvas, state.currentWeather.hourly, state.unit, themeCategory, state.currentWeather.current.time);
      }
    });
  }

  // Connectivity monitoring
  window.addEventListener('online', () => {
    showToast('Internet connection restored!', 'success');
    if (state.currentLocation) {
      loadWeatherForLocation(state.currentLocation, false, true);
    }
  });

  window.addEventListener('offline', () => {
    showToast('You are offline. Weather updates may be unavailable.', 'warning', 6000);
  });
}

/**
 * Highlights active autocomplete suggestion item
 */
function highlightSuggestion(items) {
  items.forEach((item, idx) => {
    if (idx === state.activeSuggestionIndex) {
      item.classList.add('active');
      item.scrollIntoView({ block: 'nearest' });
    } else {
      item.classList.remove('active');
    }
  });
}

// Bootstrap on DOM ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initApp);
} else {
  initApp();
}
