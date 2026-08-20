/**
 * Charts Module
 * Renders interactive 24-hour temperature and precipitation charts using Chart.js.
 */

let hourlyChartInstance = null;

/**
 * Creates or updates the 24-hour forecast chart
 * @param {HTMLCanvasElement} canvas 
 * @param {Object} hourlyData Raw Open-Meteo hourly object
 * @param {'celsius'|'fahrenheit'} unit 
 * @param {string} themeCategory Current weather category for adaptive gradient
 */
export function renderHourlyChart(canvas, hourlyData, unit = 'celsius', themeCategory = 'clear-day', currentTime = null) {
  if (!canvas || !hourlyData || !hourlyData.time || !window.Chart) {
    return;
  }

  // Destroy previous instance to prevent canvas reuse errors
  if (hourlyChartInstance) {
    hourlyChartInstance.destroy();
    hourlyChartInstance = null;
  }

  const ctx = canvas.getContext('2d');

  // Extract next 24 hours starting from current local hour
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

  const next24Times = times.slice(startIndex, startIndex + 24);
  const next24Temps = (hourlyData.temperature_2m || []).slice(startIndex, startIndex + 24);
  const next24Precip = (hourlyData.precipitation_probability || []).slice(startIndex, startIndex + 24);

  const labels = next24Times.map((isoTime, idx) => {
    if (idx === 0) return 'Now';
    const date = new Date(isoTime);
    return date.toLocaleTimeString([], { hour: 'numeric', hour12: true });
  });

  const tempSymbol = unit === 'fahrenheit' ? '°F' : '°C';

  // Create gradient fill based on theme
  const gradient = ctx.createLinearGradient(0, 0, 0, canvas.clientHeight || 200);
  if (themeCategory.includes('rain') || themeCategory.includes('storm')) {
    gradient.addColorStop(0, 'rgba(56, 189, 248, 0.45)');
    gradient.addColorStop(1, 'rgba(56, 189, 248, 0.0)');
  } else if (themeCategory.includes('snow')) {
    gradient.addColorStop(0, 'rgba(224, 242, 254, 0.5)');
    gradient.addColorStop(1, 'rgba(224, 242, 254, 0.0)');
  } else if (themeCategory.includes('night')) {
    gradient.addColorStop(0, 'rgba(129, 140, 248, 0.4)');
    gradient.addColorStop(1, 'rgba(129, 140, 248, 0.0)');
  } else {
    gradient.addColorStop(0, 'rgba(245, 158, 11, 0.45)');
    gradient.addColorStop(1, 'rgba(245, 158, 11, 0.0)');
  }

  const minTemp = Math.floor(Math.min(...next24Temps) - 2);
  const maxTemp = Math.ceil(Math.max(...next24Temps) + 2);

  hourlyChartInstance = new window.Chart(ctx, {
    type: 'line',
    data: {
      labels: labels,
      datasets: [
        {
          label: `Temperature (${tempSymbol})`,
          data: next24Temps,
          borderColor: themeCategory.includes('rain') ? '#38BDF8' : '#F59E0B',
          borderWidth: 3,
          pointBackgroundColor: '#FFFFFF',
          pointBorderColor: themeCategory.includes('rain') ? '#0284C7' : '#D97706',
          pointBorderWidth: 2,
          pointRadius: 3,
          pointHoverRadius: 6,
          pointHoverBackgroundColor: '#FFFFFF',
          pointHoverBorderWidth: 3,
          fill: true,
          backgroundColor: gradient,
          tension: 0.35,
          yAxisID: 'y'
        },
        {
          type: 'bar',
          label: 'Rain Probability (%)',
          data: next24Precip,
          backgroundColor: 'rgba(59, 130, 246, 0.25)',
          hoverBackgroundColor: 'rgba(59, 130, 246, 0.5)',
          borderRadius: 4,
          borderSkipped: false,
          yAxisID: 'yPrecip',
          barPercentage: 0.4
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      interaction: {
        mode: 'index',
        intersect: false
      },
      plugins: {
        legend: {
          display: true,
          position: 'top',
          align: 'end',
          labels: {
            color: 'rgba(255, 255, 255, 0.8)',
            font: { family: "'Outfit', 'Inter', sans-serif", size: 12 },
            boxWidth: 12,
            boxHeight: 12,
            usePointStyle: true,
            pointStyle: 'circle'
          }
        },
        tooltip: {
          backgroundColor: 'rgba(15, 23, 42, 0.9)',
          titleColor: '#FFFFFF',
          bodyColor: '#E2E8F0',
          borderColor: 'rgba(255, 255, 255, 0.15)',
          borderWidth: 1,
          padding: 10,
          cornerRadius: 8,
          titleFont: { family: "'Outfit', sans-serif", size: 13, weight: '600' },
          bodyFont: { family: "'Outfit', sans-serif", size: 12 },
          callbacks: {
            label: function (context) {
              if (context.datasetIndex === 0) {
                return ` Temp: ${Math.round(context.raw)}${tempSymbol}`;
              } else {
                return ` Rain Chance: ${context.raw}%`;
              }
            }
          }
        }
      },
      scales: {
        x: {
          grid: {
            color: 'rgba(255, 255, 255, 0.06)',
            drawTicks: false
          },
          ticks: {
            color: 'rgba(255, 255, 255, 0.65)',
            font: { family: "'Outfit', sans-serif", size: 11 },
            maxRotation: 0,
            autoSkip: true,
            maxTicksLimit: 8
          }
        },
        y: {
          position: 'left',
          min: minTemp,
          max: maxTemp,
          grid: {
            color: 'rgba(255, 255, 255, 0.08)'
          },
          ticks: {
            color: 'rgba(255, 255, 255, 0.65)',
            font: { family: "'Outfit', sans-serif", size: 11 },
            callback: value => `${value}°`
          }
        },
        yPrecip: {
          position: 'right',
          min: 0,
          max: 100,
          grid: {
            drawOnChartArea: false
          },
          ticks: {
            color: 'rgba(59, 130, 246, 0.65)',
            font: { family: "'Outfit', sans-serif", size: 11 },
            callback: value => `${value}%`,
            stepSize: 25
          }
        }
      }
    }
  });
}

/**
 * Destroy existing chart instance if any
 */
export function destroyChart() {
  if (hourlyChartInstance) {
    hourlyChartInstance.destroy();
    hourlyChartInstance = null;
  }
}
