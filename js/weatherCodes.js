/**
 * WMO Weather Interpretation Codes (WW) mapping
 * Maps Open-Meteo weather codes to human-readable descriptions,
 * condition categories, and SVG icons (day & night variations).
 */

export const WEATHER_CODES = {
  0: {
    description: 'Clear Sky',
    dayCategory: 'clear-day',
    nightCategory: 'clear-night',
    dayIcon: `<svg viewBox="0 0 64 64" fill="none" class="weather-svg" xmlns="http://www.w3.org/2000/svg">
      <circle cx="32" cy="32" r="14" fill="url(#sun-grad)" />
      <g stroke="url(#sun-rays)" stroke-width="3" stroke-linecap="round" class="anim-spin-slow">
        <line x1="32" y1="6" x2="32" y2="12" />
        <line x1="32" y1="52" x2="32" y2="58" />
        <line x1="6" y1="32" x2="12" y2="32" />
        <line x1="52" y1="32" x2="58" y2="32" />
        <line x1="13.6" y1="13.6" x2="17.9" y2="17.9" />
        <line x1="46.1" y1="46.1" x2="50.4" y2="50.4" />
        <line x1="13.6" y1="50.4" x2="17.9" y2="46.1" />
        <line x1="46.1" y1="17.9" x2="50.4" y2="13.6" />
      </g>
      <defs>
        <radialGradient id="sun-grad" cx="0.3" cy="0.3" r="0.7">
          <stop offset="0%" stop-color="#FFF066" />
          <stop offset="100%" stop-color="#FF9500" />
        </radialGradient>
        <linearGradient id="sun-rays" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#FFD60A" />
          <stop offset="100%" stop-color="#FF9F0A" />
        </linearGradient>
      </defs>
    </svg>`,
    nightIcon: `<svg viewBox="0 0 64 64" fill="none" class="weather-svg" xmlns="http://www.w3.org/2000/svg">
      <path d="M42 16C32.06 16 24 24.06 24 34C24 40.54 27.5 46.26 32.72 49.38C30.28 50.42 27.58 51 24.75 51C13.29 51 4 41.71 4 30.25C4 18.79 13.29 9.5 24.75 9.5C31.57 9.5 37.6 12.8 41.34 17.88C41.56 17.25 41.78 16.62 42 16Z" fill="url(#moon-grad)" transform="translate(8, 4)"/>
      <circle cx="48" cy="20" r="1.5" fill="#FFF" opacity="0.8" class="anim-pulse" />
      <circle cx="20" cy="18" r="1" fill="#FFF" opacity="0.6" class="anim-pulse" />
      <circle cx="44" cy="46" r="1.2" fill="#FFF" opacity="0.7" class="anim-pulse" />
      <defs>
        <linearGradient id="moon-grad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#F4F7FB" />
          <stop offset="100%" stop-color="#93A5CF" />
        </linearGradient>
      </defs>
    </svg>`
  },
  1: {
    description: 'Mainly Clear',
    dayCategory: 'clear-day',
    nightCategory: 'clear-night',
    dayIcon: `<svg viewBox="0 0 64 64" fill="none" class="weather-svg" xmlns="http://www.w3.org/2000/svg">
      <circle cx="26" cy="26" r="11" fill="url(#mc-sun-grad)" />
      <path d="M46 44H22C17.58 44 14 40.42 14 36C14 31.86 17.14 28.45 21.18 28.05C22.68 22.38 27.84 18 34 18C41.73 18 48 24.27 48 32C48 32.5 47.96 33 47.9 33.5C50.25 34.48 52 36.79 52 39.5C52 42.54 49.54 45 46.5 45H46V44Z" fill="url(#mc-cloud-grad)" filter="drop-shadow(0 4px 6px rgba(0,0,0,0.15))"/>
      <defs>
        <radialGradient id="mc-sun-grad" cx="0.3" cy="0.3" r="0.7">
          <stop offset="0%" stop-color="#FFF38A" />
          <stop offset="100%" stop-color="#FF9E0B" />
        </radialGradient>
        <linearGradient id="mc-cloud-grad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#FFFFFF" />
          <stop offset="100%" stop-color="#CFD8DC" />
        </linearGradient>
      </defs>
    </svg>`,
    nightIcon: `<svg viewBox="0 0 64 64" fill="none" class="weather-svg" xmlns="http://www.w3.org/2000/svg">
      <path d="M30 14C23.37 14 18 19.37 18 26C18 30.36 20.33 34.17 23.81 36.25C22.18 36.94 20.38 37.33 18.5 37.33C10.86 37.33 4.67 31.14 4.67 23.5C4.67 15.86 10.86 9.67 18.5 9.67C23.05 9.67 27.07 11.87 29.56 15.25C29.7 14.83 29.85 14.41 30 14Z" fill="url(#mc-night-moon)" transform="translate(6, 2)"/>
      <path d="M46 44H22C17.58 44 14 40.42 14 36C14 31.86 17.14 28.45 21.18 28.05C22.68 22.38 27.84 18 34 18C41.73 18 48 24.27 48 32C48 32.5 47.96 33 47.9 33.5C50.25 34.48 52 36.79 52 39.5C52 42.54 49.54 45 46.5 45H46V44Z" fill="url(#mc-night-cloud)" filter="drop-shadow(0 4px 6px rgba(0,0,0,0.25))"/>
      <defs>
        <linearGradient id="mc-night-moon" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#E2E8F0" />
          <stop offset="100%" stop-color="#94A3B8" />
        </linearGradient>
        <linearGradient id="mc-night-cloud" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#475569" />
          <stop offset="100%" stop-color="#1E293B" />
        </linearGradient>
      </defs>
    </svg>`
  },
  2: {
    description: 'Partly Cloudy',
    dayCategory: 'cloudy-day',
    nightCategory: 'cloudy-night',
    dayIcon: `<svg viewBox="0 0 64 64" fill="none" class="weather-svg" xmlns="http://www.w3.org/2000/svg">
      <circle cx="24" cy="22" r="10" fill="url(#pc-sun-grad)" />
      <path d="M48 46H20C15.58 46 12 42.42 12 38C12 33.86 15.14 30.45 19.18 30.05C20.68 24.38 25.84 20 32 20C39.73 20 46 26.27 46 34C46 34.5 45.96 35 45.9 35.5C48.25 36.48 50 38.79 50 41.5C50 44.54 47.54 47 44.5 47H48V46Z" fill="url(#pc-cloud-grad)" filter="drop-shadow(0 4px 8px rgba(0,0,0,0.15))"/>
      <defs>
        <radialGradient id="pc-sun-grad" cx="0.3" cy="0.3" r="0.7">
          <stop offset="0%" stop-color="#FFF38A" />
          <stop offset="100%" stop-color="#FF9E0B" />
        </radialGradient>
        <linearGradient id="pc-cloud-grad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#FFFFFF" />
          <stop offset="100%" stop-color="#B0BEC5" />
        </linearGradient>
      </defs>
    </svg>`,
    nightIcon: `<svg viewBox="0 0 64 64" fill="none" class="weather-svg" xmlns="http://www.w3.org/2000/svg">
      <path d="M28 14C21.37 14 16 19.37 16 26C16 30.36 18.33 34.17 21.81 36.25C20.18 36.94 18.38 37.33 16.5 37.33C8.86 37.33 2.67 31.14 2.67 23.5C2.67 15.86 8.86 9.67 16.5 9.67C21.05 9.67 25.07 11.87 27.56 15.25C27.7 14.83 27.85 14.41 28 14Z" fill="url(#pc-night-moon)" transform="translate(6, 2)"/>
      <path d="M48 46H20C15.58 46 12 42.42 12 38C12 33.86 15.14 30.45 19.18 30.05C20.68 24.38 25.84 20 32 20C39.73 20 46 26.27 46 34C46 34.5 45.96 35 45.9 35.5C48.25 36.48 50 38.79 50 41.5C50 44.54 47.54 47 44.5 47H48V46Z" fill="url(#pc-night-cloud)" filter="drop-shadow(0 4px 8px rgba(0,0,0,0.25))"/>
      <defs>
        <linearGradient id="pc-night-moon" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#E2E8F0" />
          <stop offset="100%" stop-color="#94A3B8" />
        </linearGradient>
        <linearGradient id="pc-night-cloud" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#64748B" />
          <stop offset="100%" stop-color="#334155" />
        </linearGradient>
      </defs>
    </svg>`
  },
  3: {
    description: 'Overcast',
    dayCategory: 'overcast',
    nightCategory: 'overcast',
    dayIcon: `<svg viewBox="0 0 64 64" fill="none" class="weather-svg" xmlns="http://www.w3.org/2000/svg">
      <path d="M50 42H20C15.58 42 12 38.42 12 34C12 29.86 15.14 26.45 19.18 26.05C20.68 20.38 25.84 16 32 16C39.73 16 46 22.27 46 30C46 30.5 45.96 31 45.9 31.5C48.25 32.48 50 34.79 50 37.5C50 40.54 47.54 43 44.5 43H50V42Z" fill="url(#overcast-1)" opacity="0.7" transform="translate(-4, -6) scale(0.9)"/>
      <path d="M52 48H18C13.58 48 10 44.42 10 40C10 35.86 13.14 32.45 17.18 32.05C18.68 26.38 23.84 22 30 22C37.73 22 44 28.27 44 36C44 36.5 43.96 37 43.9 37.5C46.25 38.48 48 40.79 48 43.5C48 46.54 45.54 49 42.5 49H52V48Z" fill="url(#overcast-2)" filter="drop-shadow(0 6px 10px rgba(0,0,0,0.2))"/>
      <defs>
        <linearGradient id="overcast-1" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#ECEFF1" />
          <stop offset="100%" stop-color="#90A4AE" />
        </linearGradient>
        <linearGradient id="overcast-2" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#CFD8DC" />
          <stop offset="100%" stop-color="#607D8B" />
        </linearGradient>
      </defs>
    </svg>`,
    nightIcon: `<svg viewBox="0 0 64 64" fill="none" class="weather-svg" xmlns="http://www.w3.org/2000/svg">
      <path d="M50 42H20C15.58 42 12 38.42 12 34C12 29.86 15.14 26.45 19.18 26.05C20.68 20.38 25.84 16 32 16C39.73 16 46 22.27 46 30C46 30.5 45.96 31 45.9 31.5C48.25 32.48 50 34.79 50 37.5C50 40.54 47.54 43 44.5 43H50V42Z" fill="url(#overcast-night-1)" opacity="0.6" transform="translate(-4, -6) scale(0.9)"/>
      <path d="M52 48H18C13.58 48 10 44.42 10 40C10 35.86 13.14 32.45 17.18 32.05C18.68 26.38 23.84 22 30 22C37.73 22 44 28.27 44 36C44 36.5 43.96 37 43.9 37.5C46.25 38.48 48 40.79 48 43.5C48 46.54 45.54 49 42.5 49H52V48Z" fill="url(#overcast-night-2)" filter="drop-shadow(0 6px 10px rgba(0,0,0,0.3))"/>
      <defs>
        <linearGradient id="overcast-night-1" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#475569" />
          <stop offset="100%" stop-color="#1E293B" />
        </linearGradient>
        <linearGradient id="overcast-night-2" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#334155" />
          <stop offset="100%" stop-color="#0F172A" />
        </linearGradient>
      </defs>
    </svg>`
  },
  45: {
    description: 'Fog',
    dayCategory: 'fog',
    nightCategory: 'fog',
    dayIcon: getFogIcon(),
    nightIcon: getFogIcon()
  },
  48: {
    description: 'Depositing Rime Fog',
    dayCategory: 'fog',
    nightCategory: 'fog',
    dayIcon: getFogIcon(),
    nightIcon: getFogIcon()
  },
  51: {
    description: 'Light Drizzle',
    dayCategory: 'rain',
    nightCategory: 'rain',
    dayIcon: getRainIcon(1, 'drizzle'),
    nightIcon: getRainIcon(1, 'drizzle')
  },
  53: {
    description: 'Moderate Drizzle',
    dayCategory: 'rain',
    nightCategory: 'rain',
    dayIcon: getRainIcon(2, 'drizzle'),
    nightIcon: getRainIcon(2, 'drizzle')
  },
  55: {
    description: 'Dense Drizzle',
    dayCategory: 'rain',
    nightCategory: 'rain',
    dayIcon: getRainIcon(3, 'drizzle'),
    nightIcon: getRainIcon(3, 'drizzle')
  },
  56: {
    description: 'Light Freezing Drizzle',
    dayCategory: 'snow',
    nightCategory: 'snow',
    dayIcon: getSnowIcon(1),
    nightIcon: getSnowIcon(1)
  },
  57: {
    description: 'Dense Freezing Drizzle',
    dayCategory: 'snow',
    nightCategory: 'snow',
    dayIcon: getSnowIcon(2),
    nightIcon: getSnowIcon(2)
  },
  61: {
    description: 'Slight Rain',
    dayCategory: 'rain',
    nightCategory: 'rain',
    dayIcon: getRainIcon(1),
    nightIcon: getRainIcon(1)
  },
  63: {
    description: 'Moderate Rain',
    dayCategory: 'rain',
    nightCategory: 'rain',
    dayIcon: getRainIcon(2),
    nightIcon: getRainIcon(2)
  },
  65: {
    description: 'Heavy Rain',
    dayCategory: 'rain',
    nightCategory: 'rain',
    dayIcon: getRainIcon(3),
    nightIcon: getRainIcon(3)
  },
  66: {
    description: 'Light Freezing Rain',
    dayCategory: 'snow',
    nightCategory: 'snow',
    dayIcon: getSnowIcon(1),
    nightIcon: getSnowIcon(1)
  },
  67: {
    description: 'Heavy Freezing Rain',
    dayCategory: 'snow',
    nightCategory: 'snow',
    dayIcon: getSnowIcon(3),
    nightIcon: getSnowIcon(3)
  },
  71: {
    description: 'Slight Snow Fall',
    dayCategory: 'snow',
    nightCategory: 'snow',
    dayIcon: getSnowIcon(1),
    nightIcon: getSnowIcon(1)
  },
  73: {
    description: 'Moderate Snow Fall',
    dayCategory: 'snow',
    nightCategory: 'snow',
    dayIcon: getSnowIcon(2),
    nightIcon: getSnowIcon(2)
  },
  75: {
    description: 'Heavy Snow Fall',
    dayCategory: 'snow',
    nightCategory: 'snow',
    dayIcon: getSnowIcon(3),
    nightIcon: getSnowIcon(3)
  },
  77: {
    description: 'Snow Grains',
    dayCategory: 'snow',
    nightCategory: 'snow',
    dayIcon: getSnowIcon(1),
    nightIcon: getSnowIcon(1)
  },
  80: {
    description: 'Slight Rain Showers',
    dayCategory: 'rain',
    nightCategory: 'rain',
    dayIcon: getRainIcon(1),
    nightIcon: getRainIcon(1)
  },
  81: {
    description: 'Moderate Rain Showers',
    dayCategory: 'rain',
    nightCategory: 'rain',
    dayIcon: getRainIcon(2),
    nightIcon: getRainIcon(2)
  },
  82: {
    description: 'Violent Rain Showers',
    dayCategory: 'rain',
    nightCategory: 'rain',
    dayIcon: getRainIcon(3),
    nightIcon: getRainIcon(3)
  },
  85: {
    description: 'Slight Snow Showers',
    dayCategory: 'snow',
    nightCategory: 'snow',
    dayIcon: getSnowIcon(1),
    nightIcon: getSnowIcon(1)
  },
  86: {
    description: 'Heavy Snow Showers',
    dayCategory: 'snow',
    nightCategory: 'snow',
    dayIcon: getSnowIcon(3),
    nightIcon: getSnowIcon(3)
  },
  95: {
    description: 'Thunderstorm',
    dayCategory: 'storm',
    nightCategory: 'storm',
    dayIcon: getStormIcon(),
    nightIcon: getStormIcon()
  },
  96: {
    description: 'Thunderstorm with Slight Hail',
    dayCategory: 'storm',
    nightCategory: 'storm',
    dayIcon: getStormIcon(true),
    nightIcon: getStormIcon(true)
  },
  97: {
    description: 'Thunderstorm with Hail',
    dayCategory: 'storm',
    nightCategory: 'storm',
    dayIcon: getStormIcon(true),
    nightIcon: getStormIcon(true)
  },
  99: {
    description: 'Thunderstorm with Heavy Hail',
    dayCategory: 'storm',
    nightCategory: 'storm',
    dayIcon: getStormIcon(true),
    nightIcon: getStormIcon(true)
  }
};

/**
 * Returns SVG for Foggy weather
 */
function getFogIcon() {
  return `<svg viewBox="0 0 64 64" fill="none" class="weather-svg" xmlns="http://www.w3.org/2000/svg">
    <path d="M46 32H18C14.69 32 12 29.31 12 26C12 22.9 14.35 20.34 17.38 20.04C18.51 15.79 22.38 12.5 27 12.5C32.8 12.5 37.5 17.2 37.5 23C37.5 23.38 37.47 23.75 37.42 24.12C39.19 24.86 40.5 26.59 40.5 28.62C40.5 30.9 38.65 32.75 36.38 32.75H46V32Z" fill="url(#fog-cloud)" opacity="0.8"/>
    <line x1="12" y1="38" x2="52" y2="38" stroke="url(#fog-line)" stroke-width="3.5" stroke-linecap="round" class="anim-float-x"/>
    <line x1="16" y1="45" x2="48" y2="45" stroke="url(#fog-line)" stroke-width="3.5" stroke-linecap="round" class="anim-float-x-rev"/>
    <line x1="20" y1="52" x2="44" y2="52" stroke="url(#fog-line)" stroke-width="3.5" stroke-linecap="round" class="anim-float-x"/>
    <defs>
      <linearGradient id="fog-cloud" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#ECEFF1" />
        <stop offset="100%" stop-color="#B0BEC5" />
      </linearGradient>
      <linearGradient id="fog-line" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="#90A4AE" stop-opacity="0.3"/>
        <stop offset="50%" stop-color="#CFD8DC" stop-opacity="0.9"/>
        <stop offset="100%" stop-color="#90A4AE" stop-opacity="0.3"/>
      </linearGradient>
    </defs>
  </svg>`;
}

/**
 * Returns SVG for Rain & Drizzle
 */
function getRainIcon(intensity = 1, type = 'rain') {
  const drops = intensity === 1 
    ? `<line x1="24" y1="46" x2="20" y2="54" stroke="#38BDF8" stroke-width="2.5" stroke-linecap="round" class="anim-rain-1"/>
       <line x1="36" y1="46" x2="32" y2="54" stroke="#38BDF8" stroke-width="2.5" stroke-linecap="round" class="anim-rain-2"/>`
    : intensity === 2
    ? `<line x1="20" y1="46" x2="16" y2="54" stroke="#38BDF8" stroke-width="2.5" stroke-linecap="round" class="anim-rain-1"/>
       <line x1="30" y1="46" x2="26" y2="54" stroke="#38BDF8" stroke-width="2.5" stroke-linecap="round" class="anim-rain-2"/>
       <line x1="40" y1="46" x2="36" y2="54" stroke="#38BDF8" stroke-width="2.5" stroke-linecap="round" class="anim-rain-3"/>`
    : `<line x1="18" y1="44" x2="13" y2="56" stroke="#0284C7" stroke-width="3" stroke-linecap="round" class="anim-rain-1"/>
       <line x1="28" y1="44" x2="23" y2="56" stroke="#0284C7" stroke-width="3" stroke-linecap="round" class="anim-rain-2"/>
       <line x1="38" y1="44" x2="33" y2="56" stroke="#0284C7" stroke-width="3" stroke-linecap="round" class="anim-rain-3"/>
       <line x1="48" y1="44" x2="43" y2="56" stroke="#0284C7" stroke-width="3" stroke-linecap="round" class="anim-rain-1"/>`;

  return `<svg viewBox="0 0 64 64" fill="none" class="weather-svg" xmlns="http://www.w3.org/2000/svg">
    <path d="M48 40H18C13.58 40 10 36.42 10 32C10 27.86 13.14 24.45 17.18 24.05C18.68 18.38 23.84 14 30 14C37.73 14 44 20.27 44 28C44 28.5 43.96 29 43.9 29.5C46.25 30.48 48 32.79 48 35.5C48 38.54 45.54 41 42.5 41H48V40Z" fill="url(#rain-cloud-grad)" filter="drop-shadow(0 4px 6px rgba(0,0,0,0.2))"/>
    ${drops}
    <defs>
      <linearGradient id="rain-cloud-grad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#94A3B8" />
        <stop offset="100%" stop-color="#475569" />
      </linearGradient>
    </defs>
  </svg>`;
}

/**
 * Returns SVG for Snow
 */
function getSnowIcon(intensity = 1) {
  return `<svg viewBox="0 0 64 64" fill="none" class="weather-svg" xmlns="http://www.w3.org/2000/svg">
    <path d="M48 38H18C13.58 38 10 34.42 10 30C10 25.86 13.14 22.45 17.18 22.05C18.68 16.38 23.84 12 30 12C37.73 12 44 18.27 44 26C44 26.5 43.96 27 43.9 27.5C46.25 28.48 48 30.79 48 33.5C48 36.54 45.54 39 42.5 39H48V38Z" fill="url(#snow-cloud-grad)" filter="drop-shadow(0 4px 6px rgba(0,0,0,0.15))"/>
    <g fill="#E0F2FE" class="anim-snow">
      <circle cx="20" cy="46" r="2.5" />
      <circle cx="32" cy="48" r="2.5" />
      <circle cx="44" cy="46" r="2.5" />
      <circle cx="26" cy="55" r="2" />
      <circle cx="38" cy="55" r="2" />
    </g>
    <defs>
      <linearGradient id="snow-cloud-grad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#E2E8F0" />
        <stop offset="100%" stop-color="#94A3B8" />
      </linearGradient>
    </defs>
  </svg>`;
}

/**
 * Returns SVG for Thunderstorm
 */
function getStormIcon(withHail = false) {
  return `<svg viewBox="0 0 64 64" fill="none" class="weather-svg" xmlns="http://www.w3.org/2000/svg">
    <path d="M48 36H18C13.58 36 10 32.42 10 28C10 23.86 13.14 20.45 17.18 20.05C18.68 14.38 23.84 10 30 10C37.73 10 44 16.27 44 24C44 24.5 43.96 25 43.9 25.5C46.25 26.48 48 28.79 48 31.5C48 34.54 45.54 37 42.5 37H48V36Z" fill="url(#storm-cloud-grad)" filter="drop-shadow(0 4px 8px rgba(0,0,0,0.3))"/>
    <polygon points="32,36 24,47 31,47 27,58 40,44 33,44" fill="url(#bolt-grad)" class="anim-flash"/>
    ${withHail ? '<circle cx="20" cy="52" r="2" fill="#E2E8F0"/><circle cx="44" cy="52" r="2" fill="#E2E8F0"/>' : ''}
    <defs>
      <linearGradient id="storm-cloud-grad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#475569" />
        <stop offset="100%" stop-color="#1E293B" />
      </linearGradient>
      <linearGradient id="bolt-grad" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#FACC15" />
        <stop offset="100%" stop-color="#F59E0B" />
      </linearGradient>
    </defs>
  </svg>`;
}

/**
 * Helper to get weather info by code and is_day flag
 * @param {number} code WMO weather code
 * @param {number} isDay 1 for day, 0 for night
 * @returns {{description: string, category: string, icon: string, isDay: boolean}}
 */
export function getWeatherDetails(code, isDay = 1) {
  const weather = WEATHER_CODES[code] || {
    description: 'Unknown',
    dayCategory: 'clear-day',
    nightCategory: 'clear-night',
    dayIcon: WEATHER_CODES[0].dayIcon,
    nightIcon: WEATHER_CODES[0].nightIcon
  };

  const isDaytime = Boolean(isDay);
  return {
    description: weather.description,
    category: isDaytime ? weather.dayCategory : weather.nightCategory,
    icon: isDaytime ? weather.dayIcon : weather.nightIcon,
    isDay: isDaytime
  };
}
