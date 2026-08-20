/**
 * UI Manipulation & Rendering Module
 * Responsible for dynamically rendering weather data, parsing complex nested JSON,
 * updating theme styles, managing loading skeletons, and displaying toasts.
 */

import { getWeatherDetails } from './weatherCodes.js';

// DOM Element References Cache
export const elements = {
  appContainer: document.getElementById('app-container'),
  searchForm: document.getElementById('search-form'),
  searchInput: document.getElementById('search-input'),
  searchClearBtn: document.getElementById('search-clear-btn'),
  searchSuggestions: document.getElementById('search-suggestions'),
  locationBtn: document.getElementById('btn-current-location'),
  refreshBtn: document.getElementById('btn-refresh'),
  unitToggleBtn: document.getElementById('btn-unit-toggle'),
  favoriteBtn: document.getElementById('btn-favorite-toggle'),
  
  // States & Alerts
  errorBanner: document.getElementById('error-banner'),
  errorMessage: document.getElementById('error-message'),
  errorRetryBtn: document.getElementById('error-retry-btn'),
  toastContainer: document.getElementById('toast-container'),
  skeletonLoader: document.getElementById('skeleton-loader'),
  dashboardContent: document.getElementById('dashboard-content'),

  // Quick Chips
  quickChipsContainer: document.getElementById('quick-chips-container'),
  recentHistoryContainer: document.getElementById('recent-history-container'),

  // Current Weather Hero
  heroCity: document.getElementById('hero-city'),
  heroCountry: document.getElementById('hero-country'),
  heroDate: document.getElementById('hero-date'),
  heroTemp: document.getElementById('hero-temp'),
  heroConditionIcon: document.getElementById('hero-condition-icon'),
  heroConditionText: document.getElementById('hero-condition-text'),
  heroFeelsLike: document.getElementById('hero-feels-like'),
  heroTempHigh: document.getElementById('hero-temp-high'),
  heroTempLow: document.getElementById('hero-temp-low'),
  heroLastUpdated: document.getElementById('hero-last-updated'),

  // Metric Highlight Cards
  metricHumidity: document.getElementById('metric-humidity'),
  metricHumidityStatus: document.getElementById('metric-humidity-status'),
  metricWind: document.getElementById('metric-wind'),
  metricWindGusts: document.getElementById('metric-wind-gusts'),
  metricWindCompass: document.getElementById('metric-wind-compass'),
  metricWindDirectionText: document.getElementById('metric-wind-direction-text'),
  metricUv: document.getElementById('metric-uv'),
  metricUvBadge: document.getElementById('metric-uv-badge'),
  metricUvDesc: document.getElementById('metric-uv-desc'),
  metricPressure: document.getElementById('metric-pressure'),
  metricPressureStatus: document.getElementById('metric-pressure-status'),
  metricVisibility: document.getElementById('metric-visibility'),
  metricVisibilityStatus: document.getElementById('metric-visibility-status'),
  metricPrecipitation: document.getElementById('metric-precipitation'),
  metricPrecipProb: document.getElementById('metric-precip-prob'),
  metricSunrise: document.getElementById('metric-sunrise'),
  metricSunset: document.getElementById('metric-sunset'),
  sunProgressFill: document.getElementById('sun-progress-fill'),
  sunProgressIcon: document.getElementById('sun-progress-icon'),
  metricCloudCover: document.getElementById('metric-cloud-cover'),
  metricCloudStatus: document.getElementById('metric-cloud-status'),

  // Forecast Containers
  hourlyCarousel: document.getElementById('hourly-carousel'),
  dailyForecastList: document.getElementById('daily-forecast-list'),
  hourlyChartCanvas: document.getElementById('hourly-chart-canvas'),
  viewToggleHourlyCards: document.getElementById('view-hourly-cards'),
  viewToggleHourlyChart: document.getElementById('view-hourly-chart'),
  hourlyCardsContainer: document.getElementById('hourly-cards-container'),
  hourlyChartContainer: document.getElementById('hourly-chart-container')
};

/**
 * Format temperature with unit
 */
export function formatTemp(value, unit = 'celsius') {
  if (value === null || value === undefined || isNaN(value)) return '--°';
  const symbol = unit === 'fahrenheit' ? '°F' : '°C';
  return `${Math.round(value)}${symbol}`;
}

/**
 * Converts wind degrees (0-360) to compass direction
 */
export function getWindDirection(degrees) {
  if (degrees === null || degrees === undefined) return 'N';
  const directions = ['N', 'NNE', 'NE', 'ENE', 'E', 'ESE', 'SE', 'SSE', 'S', 'SSW', 'SW', 'WSW', 'W', 'WNW', 'NW', 'NNW'];
  const index = Math.round((degrees % 360) / 22.5) % 16;
  return directions[index];
}

/**
 * UV index evaluation
 */
export function getUvInfo(uvIndex) {
  const uv = Math.max(0, uvIndex || 0);
  if (uv < 3) {
    return { level: 'Low', badgeClass: 'uv-low', desc: 'No protection needed. Safe outdoors.' };
  } else if (uv < 6) {
    return { level: 'Moderate', badgeClass: 'uv-moderate', desc: 'Wear sunglasses & SPF 30+.' };
  } else if (uv < 8) {
    return { level: 'High', badgeClass: 'uv-high', desc: 'Protection essential. Seek shade.' };
  } else if (uv < 11) {
    return { level: 'Very High', badgeClass: 'uv-very-high', desc: 'Extra precautions. Avoid midday sun.' };
  } else {
    return { level: 'Extreme', badgeClass: 'uv-extreme', desc: 'Stay indoors if possible.' };
  }
}

/**
 * Humidity comfort evaluation
 */
export function getHumidityStatus(humidity) {
  if (humidity < 30) return 'Dry & Crisp';
  if (humidity <= 60) return 'Comfortable';
  if (humidity <= 75) return 'Humid';
  return 'Very Muggy';
}

/**
 * Pressure status evaluation
 */
export function getPressureStatus(pressureHpa) {
  if (pressureHpa < 1005) return 'Low Pressure (Unsettled)';
  if (pressureHpa <= 1020) return 'Normal Atmospheric';
  return 'High Pressure (Clear)';
}

/**
 * Visibility status
 */
export function getVisibilityStatus(visibilityMeters) {
  const km = visibilityMeters / 1000;
  if (km >= 10) return 'Excellent (Clear View)';
  if (km >= 5) return 'Good Visibility';
  if (km >= 2) return 'Moderate (Hazy)';
  return 'Poor (Fog / Mist)';
}

/**
 * Cloud cover status
 */
export function getCloudStatus(cover) {
  if (cover < 15) return 'Clear Skies';
  if (cover < 50) return 'Partly Sunny';
  if (cover < 85) return 'Mostly Cloudy';
  return 'Overcast';
}

/**
 * Formats a Date object to "Wednesday, Aug 20"
 */
export function formatFullDate(date) {
  return date.toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'short',
    day: 'numeric'
  });
}

/**
 * Formats ISO time string to "2:30 PM"
 */
export function formatTimeOnly(isoString) {
  if (!isoString) return '--:--';
  const date = new Date(isoString);
  return date.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit', hour12: true });
}

/**
 * Calculates daylight progress (0 to 100%)
 */
export function getDaylightProgress(sunriseIso, sunsetIso) {
  if (!sunriseIso || !sunsetIso) return { progress: 50, isDaytime: true };
  const now = Date.now();
  const sunrise = new Date(sunriseIso).getTime();
  const sunset = new Date(sunsetIso).getTime();

  if (now < sunrise) {
    return { progress: 0, isDaytime: false };
  }
  if (now > sunset) {
    return { progress: 100, isDaytime: false };
  }

  const totalDayDuration = sunset - sunrise;
  const elapsed = now - sunrise;
  const progress = Math.min(100, Math.max(0, Math.round((elapsed / totalDayDuration) * 100)));
  return { progress, isDaytime: true };
}

/**
 * Updates UI with current weather hero metrics
 */
export function renderCurrentHero(location, weatherData, isFavorited = false) {
  const current = weatherData.current;
  const daily = weatherData.daily;
  const unit = weatherData.unit;

  const weatherDetail = getWeatherDetails(current.weather_code, current.is_day);

  // City & Region
  elements.heroCity.textContent = location.name;
  const locationSub = [location.admin1, location.country].filter(Boolean).join(', ');
  elements.heroCountry.textContent = locationSub || (location.countryCode ? `Country: ${location.countryCode}` : '');

  // Date
  elements.heroDate.textContent = formatFullDate(new Date());

  // Temperature & Details
  elements.heroTemp.textContent = Math.round(current.temperature_2m);
  const unitSymbols = document.querySelectorAll('.temp-unit-symbol');
  unitSymbols.forEach(el => el.textContent = unit === 'fahrenheit' ? '°F' : '°C');

  elements.heroFeelsLike.textContent = formatTemp(current.apparent_temperature, unit);
  
  if (daily.temperature_2m_max && daily.temperature_2m_max.length > 0) {
    elements.heroTempHigh.textContent = formatTemp(daily.temperature_2m_max[0], unit);
    elements.heroTempLow.textContent = formatTemp(daily.temperature_2m_min[0], unit);
  }

  // Condition icon & text
  elements.heroConditionIcon.innerHTML = weatherDetail.icon;
  elements.heroConditionText.textContent = weatherDetail.description;

  // Favorite button
  elements.favoriteBtn.classList.toggle('active', isFavorited);
  elements.favoriteBtn.setAttribute('aria-pressed', isFavorited.toString());
  elements.favoriteBtn.title = isFavorited ? 'Remove from favorites' : 'Add to favorites';

  // Last updated
  elements.heroLastUpdated.textContent = `Updated: ${new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}`;

  // Apply Theme to entire dashboard
  setWeatherTheme(weatherDetail.category, weatherDetail.isDay);
}

/**
 * Updates UI with Highlight Metrics Cards
 */
export function renderHighlights(weatherData) {
  const current = weatherData.current;
  const hourly = weatherData.hourly;
  const daily = weatherData.daily;
  const unit = weatherData.unit;
  const windUnit = weatherData.windUnit;
  const precipUnit = weatherData.precipUnit;

  // 1. Humidity & Dew Point
  elements.metricHumidity.textContent = `${Math.round(current.relative_humidity_2m)}%`;
  elements.metricHumidityStatus.textContent = getHumidityStatus(current.relative_humidity_2m);

  // 2. Wind
  elements.metricWind.textContent = `${Math.round(current.wind_speed_10m)} ${windUnit}`;
  elements.metricWindGusts.textContent = `Gusts: ${Math.round(current.wind_gusts_10m || 0)} ${windUnit}`;
  const windDegrees = current.wind_direction_10m || 0;
  const windCompass = getWindDirection(windDegrees);
  elements.metricWindCompass.style.transform = `rotate(${windDegrees}deg)`;
  elements.metricWindDirectionText.textContent = `${windCompass} (${windDegrees}°)`;

  // 3. UV Index
  const uvVal = typeof current.uv_index === 'number' ? current.uv_index : (daily.uv_index_max ? daily.uv_index_max[0] : 0);
  const uvInfo = getUvInfo(uvVal);
  elements.metricUv.textContent = uvVal.toFixed(1);
  elements.metricUvBadge.textContent = uvInfo.level;
  elements.metricUvBadge.className = `badge ${uvInfo.badgeClass}`;
  elements.metricUvDesc.textContent = uvInfo.desc;

  // 4. Pressure
  const pressureVal = Math.round(current.surface_pressure || 1013);
  elements.metricPressure.textContent = `${pressureVal} hPa`;
  elements.metricPressureStatus.textContent = getPressureStatus(pressureVal);

  // 5. Visibility (from hourly closest)
  const currentHourIdx = new Date().getHours();
  const visibilityMeters = (hourly.visibility && hourly.visibility[currentHourIdx]) ? hourly.visibility[currentHourIdx] : 10000;
  const visibilityKm = (visibilityMeters / 1000).toFixed(1);
  const visibilityDisplay = unit === 'fahrenheit' ? `${(visibilityKm * 0.621371).toFixed(1)} mi` : `${visibilityKm} km`;
  elements.metricVisibility.textContent = visibilityDisplay;
  elements.metricVisibilityStatus.textContent = getVisibilityStatus(visibilityMeters);

  // 6. Precipitation
  const precipTotal = (daily.precipitation_sum && daily.precipitation_sum[0]) ? daily.precipitation_sum[0] : 0;
  const precipProb = (daily.precipitation_probability_max && daily.precipitation_probability_max[0]) ? daily.precipitation_probability_max[0] : 0;
  elements.metricPrecipitation.textContent = `${precipTotal} ${precipUnit}`;
  elements.metricPrecipProb.textContent = `${precipProb}% chance of rain today`;

  // 7. Sunrise & Sunset
  if (daily.sunrise && daily.sunrise[0] && daily.sunset && daily.sunset[0]) {
    const sunriseStr = daily.sunrise[0];
    const sunsetStr = daily.sunset[0];
    elements.metricSunrise.textContent = formatTimeOnly(sunriseStr);
    elements.metricSunset.textContent = formatTimeOnly(sunsetStr);

    const { progress, isDaytime } = getDaylightProgress(sunriseStr, sunsetStr);
    elements.sunProgressFill.style.width = `${progress}%`;
    elements.sunProgressIcon.style.left = `${progress}%`;
    elements.sunProgressIcon.textContent = isDaytime ? '☀️' : '🌙';
  }

  // 8. Cloud Cover
  const cloudCover = current.cloud_cover !== undefined ? current.cloud_cover : 0;
  elements.metricCloudCover.textContent = `${Math.round(cloudCover)}%`;
  elements.metricCloudStatus.textContent = getCloudStatus(cloudCover);
}

/**
 * Renders 24-Hour Forecast cards in the carousel
 */
export function renderHourlyForecast(hourlyData, unit = 'celsius', currentTime = null) {
  if (!elements.hourlyCarousel || !hourlyData || !hourlyData.time) return;

  elements.hourlyCarousel.innerHTML = '';

  const times = hourlyData.time || [];
  let startIndex = 0;

  if (currentTime) {
    const currentPrefix = currentTime.slice(0, 13);
    const foundIndex = times.findIndex(t => t.startsWith(currentPrefix));
    if (foundIndex >= 0) {
      startIndex = foundIndex;
    }
  } else {
    const now = new Date();
    const currentIsoPrefix = now.toISOString().slice(0, 13);
    const foundIndex = times.findIndex(t => t.startsWith(currentIsoPrefix));
    if (foundIndex >= 0) {
      startIndex = foundIndex;
    }
  }

  const next24 = times.slice(startIndex, startIndex + 24);

  const fragment = document.createDocumentFragment();

  next24.forEach((isoTime, i) => {
    const dataIdx = startIndex + i;
    const itemDate = new Date(isoTime);
    const isFirst = i === 0;
    const timeLabel = isFirst ? 'Now' : itemDate.toLocaleTimeString([], { hour: 'numeric', hour12: true });

    const temp = hourlyData.temperature_2m[dataIdx];
    const code = hourlyData.weather_code[dataIdx];
    const isDay = hourlyData.is_day[dataIdx];
    const precipProb = hourlyData.precipitation_probability ? hourlyData.precipitation_probability[dataIdx] : 0;
    const windSpeed = hourlyData.wind_speed_10m ? Math.round(hourlyData.wind_speed_10m[dataIdx]) : 0;

    const weather = getWeatherDetails(code, isDay);

    const card = document.createElement('div');
    card.className = `hourly-card ${isFirst ? 'active-hour' : ''}`;
    card.innerHTML = `
      <span class="hour-time">${timeLabel}</span>
      <div class="hour-icon" title="${weather.description}">
        ${weather.icon}
      </div>
      <span class="hour-temp">${formatTemp(temp, unit)}</span>
      <div class="hour-meta">
        ${precipProb > 0 ? `<span class="hour-precip"><svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"/></svg>${precipProb}%</span>` : '<span class="hour-precip zero">0%</span>'}
        <span class="hour-wind">${windSpeed}</span>
      </div>
    `;

    fragment.appendChild(card);
  });

  elements.hourlyCarousel.appendChild(fragment);
}

/**
 * Renders 7-Day Forecast Cards
 */
export function renderDailyForecast(dailyData, unit = 'celsius') {
  if (!elements.dailyForecastList || !dailyData || !dailyData.time) return;

  elements.dailyForecastList.innerHTML = '';

  const times = dailyData.time || [];
  const maxTemps = dailyData.temperature_2m_max || [];
  const minTemps = dailyData.temperature_2m_min || [];
  const codes = dailyData.weather_code || [];
  const precipProbs = dailyData.precipitation_probability_max || [];

  // Calculate global min and max for range bar scaling across the week
  const weekMin = Math.min(...minTemps);
  const weekMax = Math.max(...maxTemps);
  const tempRange = Math.max(1, weekMax - weekMin);

  const fragment = document.createDocumentFragment();

  times.slice(0, 7).forEach((isoDate, idx) => {
    const date = new Date(isoDate + 'T00:00:00');
    const isToday = idx === 0;
    const isTomorrow = idx === 1;

    let dayName = isToday ? 'Today' : isTomorrow ? 'Tomorrow' : date.toLocaleDateString('en-US', { weekday: 'short' });
    const formattedDate = date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });

    const maxTemp = maxTemps[idx];
    const minTemp = minTemps[idx];
    const code = codes[idx];
    const precipProb = precipProbs[idx] || 0;

    const weather = getWeatherDetails(code, 1);

    // Calculate percent positions for the visual temp bar
    const leftPercent = Math.round(((minTemp - weekMin) / tempRange) * 100);
    const rightPercent = Math.round(((weekMax - maxTemp) / tempRange) * 100);
    const barWidth = Math.max(8, 100 - leftPercent - rightPercent);

    const row = document.createElement('div');
    row.className = `daily-row ${isToday ? 'is-today' : ''}`;
    row.innerHTML = `
      <div class="daily-day-col">
        <span class="day-title">${dayName}</span>
        <span class="day-subtitle">${formattedDate}</span>
      </div>

      <div class="daily-condition-col">
        <div class="daily-icon" title="${weather.description}">
          ${weather.icon}
        </div>
        <span class="daily-desc">${weather.description}</span>
      </div>

      <div class="daily-precip-col">
        ${precipProb > 15 ? `<span class="daily-rain-badge">💧 ${precipProb}%</span>` : '<span class="daily-rain-empty">--</span>'}
      </div>

      <div class="daily-temp-col">
        <span class="temp-min">${Math.round(minTemp)}°</span>
        <div class="temp-bar-track">
          <div class="temp-bar-fill" style="margin-left: ${leftPercent}%; width: ${barWidth}%;"></div>
        </div>
        <span class="temp-max">${Math.round(maxTemp)}°</span>
      </div>
    `;

    fragment.appendChild(row);
  });

  elements.dailyForecastList.appendChild(fragment);
}

/**
 * Renders quick access chips for popular cities & favorites
 */
export function renderQuickChips(popularCities, favorites, onSelect) {
  if (!elements.quickChipsContainer) return;

  elements.quickChipsContainer.innerHTML = '';
  const fragment = document.createDocumentFragment();

  // Add Favorites if any
  if (favorites && favorites.length > 0) {
    const favLabel = document.createElement('span');
    favLabel.className = 'chips-section-label';
    favLabel.textContent = '★ Favorites:';
    fragment.appendChild(favLabel);

    favorites.forEach(city => {
      const chip = document.createElement('button');
      chip.type = 'button';
      chip.className = 'city-chip chip-favorite';
      chip.innerHTML = `<span>★</span> ${city.name}`;
      chip.addEventListener('click', () => onSelect(city));
      fragment.appendChild(chip);
    });
  }

  // Popular Cities
  const popLabel = document.createElement('span');
  popLabel.className = 'chips-section-label';
  popLabel.textContent = 'Popular:';
  fragment.appendChild(popLabel);

  popularCities.forEach(city => {
    const chip = document.createElement('button');
    chip.type = 'button';
    chip.className = 'city-chip';
    chip.textContent = city.name;
    chip.addEventListener('click', () => onSelect(city));
    fragment.appendChild(chip);
  });

  elements.quickChipsContainer.appendChild(fragment);
}

/**
 * Renders search history tags
 */
export function renderSearchHistory(history, onSelect, onRemove, onClear) {
  if (!elements.recentHistoryContainer) return;

  elements.recentHistoryContainer.innerHTML = '';

  if (!history || history.length === 0) {
    elements.recentHistoryContainer.style.display = 'none';
    return;
  }

  elements.recentHistoryContainer.style.display = 'flex';
  const label = document.createElement('span');
  label.className = 'history-label';
  label.textContent = 'Recent Searches:';
  elements.recentHistoryContainer.appendChild(label);

  history.forEach(loc => {
    const tag = document.createElement('div');
    tag.className = 'history-tag';
    tag.innerHTML = `
      <span class="history-name" role="button" tabindex="0">${loc.name}</span>
      <button type="button" class="history-del-btn" title="Remove" aria-label="Remove ${loc.name}">×</button>
    `;

    tag.querySelector('.history-name').addEventListener('click', () => onSelect(loc));
    tag.querySelector('.history-del-btn').addEventListener('click', (e) => {
      e.stopPropagation();
      onRemove(loc.latitude, loc.longitude);
    });

    elements.recentHistoryContainer.appendChild(tag);
  });

  const clearBtn = document.createElement('button');
  clearBtn.type = 'button';
  clearBtn.className = 'history-clear-btn';
  clearBtn.textContent = 'Clear All';
  clearBtn.addEventListener('click', onClear);
  elements.recentHistoryContainer.appendChild(clearBtn);
}

/**
 * Renders autocomplete suggestions dropdown
 */
export function renderSearchSuggestions(results, onSelect) {
  if (!elements.searchSuggestions) return;

  elements.searchSuggestions.innerHTML = '';

  if (!results || results.length === 0) {
    elements.searchSuggestions.classList.remove('open');
    return;
  }

  const fragment = document.createDocumentFragment();

  results.forEach((loc, index) => {
    const item = document.createElement('div');
    item.className = 'suggestion-item';
    item.tabIndex = 0;
    item.dataset.index = index;

    const sub = [loc.admin1, loc.country].filter(Boolean).join(', ');
    const flag = getFlagEmoji(loc.countryCode);

    item.innerHTML = `
      <div class="suggestion-icon"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg></div>
      <div class="suggestion-content">
        <div class="suggestion-name">${loc.name} <span class="suggestion-flag">${flag}</span></div>
        <div class="suggestion-sub">${sub}</div>
      </div>
    `;

    item.addEventListener('click', () => {
      onSelect(loc);
      closeSearchSuggestions();
    });

    fragment.appendChild(item);
  });

  elements.searchSuggestions.appendChild(fragment);
  elements.searchSuggestions.classList.add('open');
}

/**
 * Close suggestions dropdown
 */
export function closeSearchSuggestions() {
  if (elements.searchSuggestions) {
    elements.searchSuggestions.classList.remove('open');
    elements.searchSuggestions.innerHTML = '';
  }
}

/**
 * Displays an animated Toast message
 */
export function showToast(message, type = 'info', duration = 4000) {
  if (!elements.toastContainer) return;

  const toast = document.createElement('div');
  toast.className = `toast toast-${type} anim-slide-in`;

  const icons = {
    info: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>',
    success: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>',
    warning: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>',
    error: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>'
  };

  toast.innerHTML = `
    <div class="toast-icon">${icons[type] || icons.info}</div>
    <div class="toast-message">${message}</div>
    <button class="toast-close-btn" aria-label="Close">×</button>
  `;

  toast.querySelector('.toast-close-btn').addEventListener('click', () => {
    toast.remove();
  });

  elements.toastContainer.appendChild(toast);

  setTimeout(() => {
    toast.classList.add('anim-fade-out');
    setTimeout(() => toast.remove(), 400);
  }, duration);
}

/**
 * Toggle Loading Skeleton vs Content
 */
export function setLoadingState(isLoading) {
  if (isLoading) {
    elements.skeletonLoader.classList.remove('hidden');
    elements.dashboardContent.classList.add('loading-fade');
    elements.refreshBtn.classList.add('is-spinning');
  } else {
    elements.skeletonLoader.classList.add('hidden');
    elements.dashboardContent.classList.remove('loading-fade');
    elements.refreshBtn.classList.remove('is-spinning');
  }
}

/**
 * Show friendly error state
 */
export function showErrorBanner(message, onRetry = null) {
  if (!elements.errorBanner) return;

  elements.errorMessage.textContent = message || 'An unexpected error occurred while loading weather data.';
  elements.errorBanner.classList.remove('hidden');

  if (onRetry) {
    elements.errorRetryBtn.style.display = 'inline-flex';
    elements.errorRetryBtn.onclick = () => {
      hideErrorBanner();
      onRetry();
    };
  } else {
    elements.errorRetryBtn.style.display = 'none';
  }
}

/**
 * Hide error banner
 */
export function hideErrorBanner() {
  if (elements.errorBanner) {
    elements.errorBanner.classList.add('hidden');
  }
}

/**
 * Changes dynamic weather theme variables on the document body
 */
export function setWeatherTheme(category = 'clear-day', isDay = true) {
  const body = document.body;
  const themeClasses = ['theme-clear-day', 'theme-clear-night', 'theme-cloudy-day', 'theme-cloudy-night', 'theme-overcast', 'theme-rain', 'theme-snow', 'theme-storm', 'theme-fog'];

  themeClasses.forEach(cls => body.classList.remove(cls));

  const selectedTheme = !isDay ? (category.includes('night') ? `theme-${category}` : 'theme-clear-night') : `theme-${category}`;
  body.classList.add(selectedTheme);
}

/**
 * Convert 2-letter country code to flag emoji
 */
function getFlagEmoji(countryCode) {
  if (!countryCode || countryCode.length !== 2) return '🌐';
  const codePoints = countryCode
    .toUpperCase()
    .split('')
    .map(char => 127397 + char.charCodeAt(0));
  return String.fromCodePoint(...codePoints);
}
