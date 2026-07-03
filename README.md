# city-builder-0703

## Overview
**city-builder-0703** is a lightweight, multi‑page web application that lets users explore a simple city simulation.  
- **`index.html`** – Landing page with an introduction and navigation to the simulation.  
- **`simulation.html`** – The interactive canvas where the city grows, roads are built, and basic stats are displayed.  
- **`style.css`** – All visual styling for both pages, responsive layout, and UI components.  
- **`app.js`** – Core JavaScript handling UI interactions, the simulation engine, and graceful loading of external resources.  
- **`README.md`** – This documentation.

The app runs completely in the browser – no server or build step is required.

## Features
- Dynamic city grid that expands as you place buildings and roads.  
- Real‑time statistics (population, resource production, traffic flow).  
- Simple UI controls (add building, add road, pause/resume).  
- Responsive design that works on desktop and tablet browsers.  
- Robust error handling for all external resources (CDN scripts, fonts, APIs). If a resource fails to load, the loading spinner is replaced with a clear error message so the page never hangs silently.

## Quick Start

1. **Clone or download** the repository.  
2. Open **`index.html`** in any modern browser (Chrome, Firefox, Edge, Safari). No additional setup is required.  

   *Tip:* For best results, serve the folder through a local web server (e.g., `python -m http.server 8000`) to avoid any CORS restrictions when loading external assets.

3. Click **“Start Simulation”** to navigate to **`simulation.html`** and begin building your city.

## File Structure

```
city-builder-0703/
│
├─ index.html        # Home page with navigation
├─ simulation.html   # Main interactive simulation page
├─ style.css         # Shared stylesheet for both pages
├─ app.js            # JavaScript engine and UI logic
└─ README.md         # Documentation (this file)
```

## Development Notes

### External Resources
The app loads the following external assets via CDN:

| Resource | Purpose | CDN URL |
|----------|---------|---------|
| **Three.js** (optional 3D support) | Rendering engine (fallback to 2‑D canvas) | `https://cdnjs.cloudflare.com/ajax/libs/three.js/r152/three.min.js` |
| **Google Fonts – Roboto** | UI typography | `https://fonts.googleapis.com/css2?family=Roboto:wght@400;500;700&display=swap` |
| **Iconify** (for UI icons) | SVG icons | `https://code.iconify.design/2/2.2.1/iconify.min.js` |

All these resources are loaded inside **`app.js`** using `fetch` or dynamic `<script>` insertion wrapped in `try … catch`. If a load fails, the script swaps any visible loading indicator with a user‑friendly error message indicating which resource could not be retrieved.

### Adding New Features
1. **Edit HTML** – Add new sections or controls in `simulation.html`.  
2. **Style** – Extend or override rules in `style.css`.  
3. **Logic** – Implement new behaviors in `app.js`. Keep any async loads wrapped in error handling as demonstrated for existing CDNs.

### Testing
- Open the pages in the latest versions of Chrome, Firefox, and Edge.  
- Verify that the loading spinner disappears after assets are fetched.  
- Simulate a failed CDN load by editing the URL in `app.js` to an invalid address; you should see an error message displayed in place of the spinner.

## Contributing
Contributions are welcome! Please follow these steps:

1. Fork the repository.  
2. Create a feature branch (`git checkout -b feature/awesome-addon`).  
3. Make your changes, ensuring that any new external resources are loaded with the same error‑handling pattern used in `app.js`.  
4. Test locally and commit (`git commit -m "Add awesome addon"`).  
5. Open a Pull Request with a clear description of the improvement.

## License
This project is released under the **MIT License**. See the LICENSE file (if added) for full terms.