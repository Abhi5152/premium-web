// --- Chart.js Configuration & Gradient Builders ---
let roiChartInstance = null;
let liveOpsChartInstance = null;

// Helper to generate CSS HSL gradients inside canvas contexts
function createGradient(ctx, chartArea, colorStart, colorEnd) {
  if (!chartArea) return null;
  const gradient = ctx.createLinearGradient(0, chartArea.bottom, 0, chartArea.top);
  gradient.addColorStop(0, colorStart);
  gradient.addColorStop(1, colorEnd);
  return gradient;
}

// 1. Initialize ROI Calculator Output Chart
function initROIChart() {
  const ctxEl = document.getElementById('roi-bar-chart');
  if (!ctxEl) return;

  const ctx = ctxEl.getContext('2d');
  
  roiChartInstance = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: ['Manual Operations', 'NexusAI Automated'],
      datasets: [{
        label: 'Annualized Expenditures ($)',
        data: [140400, 21060], // Starting values matching app.js defaults
        backgroundColor: [
          'rgba(245, 158, 11, 0.45)', // Amber transparent
          'rgba(0, 245, 245, 0.55)'   // Teal transparent
        ],
        borderColor: [
          '#f59e0b',
          '#00f5f5'
        ],
        borderWidth: 2,
        borderRadius: 6,
        barPercentage: 0.6
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false },
        tooltip: {
          backgroundColor: '#0d0d17',
          titleFont: { family: 'Outfit', size: 13 },
          bodyFont: { family: 'Inter', size: 12 },
          borderColor: 'rgba(255, 255, 255, 0.08)',
          borderWidth: 1,
          callbacks: {
            label: function(context) {
              return ` Cost: $${context.raw.toLocaleString()}`;
            }
          }
        }
      },
      scales: {
        x: {
          grid: { display: false },
          ticks: { color: '#94a3b8', font: { family: 'Inter', size: 11 } }
        },
        y: {
          grid: { color: 'rgba(255,255,255,0.03)' },
          ticks: { 
            color: '#94a3b8', 
            font: { family: 'Inter', size: 10 },
            callback: function(val) {
              return '$' + (val / 1000) + 'k';
            }
          }
        }
      }
    }
  });
}

// Global hook to dynamically update the ROI Chart
window.updateROIChart = function(hoursSaved, costSavings) {
  if (!roiChartInstance) return;

  const manualCost = costSavings;
  // NexusAI license fee starts at $18,000 + 15% manual process operational cost remaining (compute/cloud overhead)
  const nexusCost = 18000 + (manualCost * 0.12);

  roiChartInstance.data.datasets[0].data = [
    Math.round(manualCost),
    Math.round(nexusCost)
  ];
  roiChartInstance.update();
};

// 2. Initialize Real-Time Ops Performance Line Chart
function initLiveOpsChart() {
  const ctxEl = document.getElementById('live-ops-chart');
  if (!ctxEl) return;

  const ctx = ctxEl.getContext('2d');
  
  // Set default initial data points
  const initialLabels = Array.from({length: 12}, (_, i) => `${i*2}s ago`).reverse();
  const initialData = [84, 89, 81, 95, 92, 104, 110, 98, 102, 115, 122, 120];

  liveOpsChartInstance = new Chart(ctx, {
    type: 'line',
    data: {
      labels: initialLabels,
      datasets: [{
        label: 'Platform Load',
        data: initialData,
        borderWidth: 3,
        borderColor: '#00f5f5',
        shadowBlur: 10,
        shadowColor: 'rgba(0, 245, 245, 0.4)',
        tension: 0.4,
        fill: true,
        backgroundColor: function(context) {
          const chart = context.chart;
          const {ctx, chartArea} = chart;
          return createGradient(ctx, chartArea, 'rgba(110, 68, 255, 0.01)', 'rgba(0, 245, 245, 0.15)');
        },
        pointRadius: 2,
        pointHoverRadius: 6,
        pointBackgroundColor: '#00f5f5',
        pointBorderColor: '#06060c'
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false },
        tooltip: {
          backgroundColor: '#0d0d17',
          borderColor: 'rgba(255,255,255,0.08)',
          borderWidth: 1,
          titleFont: { family: 'Outfit', size: 12 },
          bodyFont: { family: 'Inter', size: 11 }
        }
      },
      scales: {
        x: {
          grid: { display: false },
          ticks: { color: '#94a3b8', font: { family: 'Inter', size: 10 } }
        },
        y: {
          min: 40,
          max: 180,
          grid: { color: 'rgba(255,255,255,0.03)' },
          ticks: { color: '#94a3b8', font: { family: 'Inter', size: 10 } }
        }
      }
    }
  });

  // Start real-time feed simulation
  setInterval(() => {
    if (!liveOpsChartInstance) return;

    // Shift labels
    const labels = liveOpsChartInstance.data.labels;
    labels.shift();
    labels.push('0s ago');
    // Shift timestamps text labels
    for(let i=0; i<labels.length - 1; i++) {
      labels[i] = `${(labels.length - 1 - i) * 2}s ago`;
    }

    // Shift datasets values with random walk
    const data = liveOpsChartInstance.data.datasets[0].data;
    const currentVal = data[data.length - 1];
    const delta = (Math.random() - 0.5) * 16;
    const newVal = Math.max(Math.min(Math.round(currentVal + delta), 160), 50);
    
    data.shift();
    data.push(newVal);

    liveOpsChartInstance.update('none'); // Update smoothly without default reset animations
  }, 2000);
}

// Trigger inits on content load
document.addEventListener('DOMContentLoaded', () => {
  initROIChart();
  initLiveOpsChart();
});
