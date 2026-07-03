/*
  app.js - City Builder Simulation
  -------------------------------------------------
  This script is shared between index.html and simulation.html.
  It detects the current page and initializes the appropriate UI.
  All external resource loading (images, remote data) is wrapped in
  try/catch blocks that replace any on‑screen loading indicator
  (an element with id="loading") with an error message if something
  goes wrong.
*/

(() => {
  // Utility: replace loading indicator with a message
  function showError(message) {
    const loadingDiv = document.getElementById('loading');
    if (loadingDiv) {
      loadingDiv.textContent = `Error: ${message}`;
      loadingDiv.style.color = 'red';
    } else {
      console.error('Loading element not found:', message);
    }
  }

  // Utility: load an image and return a Promise
  function loadImage(src) {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = () => reject(new Error(`Failed to load image: ${src}`));
      img.src = src;
    });
  }

  // Utility: fetch JSON from a remote endpoint (demo purpose)
  async function fetchJSON(url) {
    try {
      const response = await fetch(url);
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      return await response.json();
    } catch (err) {
      throw new Error(`Failed to fetch ${url}: ${err.message}`);
    }
  }

  // -----------------------------------------------------------------
  // Index Page Logic
  // -----------------------------------------------------------------
  function initIndexPage() {
    const startBtn = document.getElementById('startBtn');
    if (startBtn) {
      startBtn.addEventListener('click', () => {
        window.location.href = 'simulation.html';
      });
    }
    // Hide loading indicator once the page is ready
    const loadingDiv = document.getElementById('loading');
    if (loadingDiv) loadingDiv.style.display = 'none';
  }

  // -----------------------------------------------------------------
  // Simulation Page Logic
  // -----------------------------------------------------------------
  async function initSimulationPage() {
    const canvas = document.getElementById('cityCanvas');
    if (!canvas) {
      showError('Canvas element (cityCanvas) not found.');
      return;
    }
    const ctx = canvas.getContext('2d');

    // Resize canvas to fill the viewport (minus any UI)
    function resizeCanvas() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight - 100; // reserve space for controls
    }
    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();

    // Simulation parameters
    const cols = 20;
    const rows = 20;
    const tileSize = 32;
    const grid = Array.from({ length: rows }, () => Array(cols).fill(0)); // 0: empty

    // Building types
    const BUILDINGS = {
      EMPTY: 0,
      HOUSE: 1,
      FACTORY: 2,
    };

    // Store loaded images
    const images = {};

    // Load building sprites (using placeholder URLs; replace with your own if needed)
    const spriteSources = {
      house: 'https://i.imgur.com/7k5X0Jb.png',    // generic house icon
      factory: 'https://i.imgur.com/8XzVtGq.png', // generic factory icon
    };

    try {
      const [houseImg, factoryImg] = await Promise.all([
        loadImage(spriteSources.house),
        loadImage(spriteSources.factory),
      ]);
      images[BUILDINGS.HOUSE] = houseImg;
      images[BUILDINGS.FACTORY] = factoryImg;
    } catch (err) {
      showError(err.message);
      return;
    }

    // Optional: fetch remote city data (demonstrates error handling)
    // If you don't have an actual endpoint, you can comment this out.
    // Example URL: 'https://example.com/api/city-initial-state'
    // (The fetch is wrapped in its own try/catch to avoid breaking the simulation.)
    try {
      const remoteData = await fetchJSON('https://jsonplaceholder.typicode.com/todos/1');
      console.log('Remote data loaded (demo):', remoteData);
    } catch (err) {
      // Non‑critical; just log but don't block the simulation.
      console.warn(err.message);
    }

    // UI Controls
    const addHouseBtn = document.getElementById('addHouseBtn');
    const addFactoryBtn = document.getElementById('addFactoryBtn');
    const pauseBtn = document.getElementById('pauseBtn');

    let simulationRunning = true;
    let simulationTick = 0;

    function placeBuilding(type) {
      // Find first empty tile (simple algorithm)
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          if (grid[r][c] === BUILDINGS.EMPTY) {
            grid[r][c] = type;
            return;
          }
        }
      }
      console.warn('No empty space left to place building.');
    }

    if (addHouseBtn) {
      addHouseBtn.addEventListener('click', () => placeBuilding(BUILDINGS.HOUSE));
    }
    if (addFactoryBtn) {
      addFactoryBtn.addEventListener('click', () => placeBuilding(BUILDINGS.FACTORY));
    }
    if (pauseBtn) {
      pauseBtn.addEventListener('click', () => {
        simulationRunning = !simulationRunning;
        pauseBtn.textContent = simulationRunning ? 'Pause' : 'Resume';
      });
    }

    // Simulation update (e.g., population growth, resource consumption)
    function updateSimulation() {
      // Example: every 200 ticks, convert a house into a factory (as demo)
      if (simulationTick % 200 === 0 && simulationTick !== 0) {
        // Find a house to upgrade
        for (let r = 0; r < rows; r++) {
          for (let c = 0; c < cols; c++) {
            if (grid[r][c] === BUILDINGS.HOUSE) {
              grid[r][c] = BUILDINGS.FACTORY;
              return;
            }
          }
        }
      }
    }

    // Rendering
    function drawGrid() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      // Draw background grid
      ctx.strokeStyle = '#ccc';
      for (let r = 0; r <= rows; r++) {
        ctx.beginPath();
        ctx.moveTo(0, r * tileSize);
        ctx.lineTo(cols * tileSize, r * tileSize);
        ctx.stroke();
      }
      for (let c = 0; c <= cols; c++) {
        ctx.beginPath();
        ctx.moveTo(c * tileSize, 0);
        ctx.lineTo(c * tileSize, rows * tileSize);
        ctx.stroke();
      }

      // Draw buildings
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const type = grid[r][c];
          if (type !== BUILDINGS.EMPTY && images[type]) {
            ctx.drawImage(
              images[type],
              c * tileSize,
              r * tileSize,
              tileSize,
              tileSize
            );
          }
        }
      }
    }

    // Main loop
    function loop() {
      if (simulationRunning) {
        updateSimulation();
        simulationTick++;
      }
      drawGrid();
      requestAnimationFrame(loop);
    }

    // Hide loading indicator now that everything is ready
    const loadingDiv = document.getElementById('loading');
    if (loadingDiv) loadingDiv.style.display = 'none';

    // Kick off the simulation
    requestAnimationFrame(loop);
  }

  // -----------------------------------------------------------------
  // Entry Point
  // -----------------------------------------------------------------
  document.addEventListener('DOMContentLoaded', () => {
    const path = window.location.pathname;
    if (path.endsWith('simulation.html')) {
      initSimulationPage();
    } else {
      // Default to index page behavior
      initIndexPage();
    }
  });
})();