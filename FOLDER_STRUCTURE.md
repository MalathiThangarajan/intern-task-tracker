# Task Tracker (React + Vite) — Folder Structure Notes

## Root Folders
* **node_modules/**: Stores all downloaded third-party packages and libraries (like React) that the app needs to run. Never edit files inside this folder manually.
* **public/**: Holds static assets (like favicons or logos) that are served directly as-is without being processed by Vite.
* **src/**: The main source folder where all your React components, styles, and application logic live.

## Root Configuration Files
* **index.html**: The single main HTML entry page loaded by the browser. Vite injects your React app into the `<div id="root"></div>` element inside this file.
* **package.json**: The project's manifest file. It lists installed dependencies (like `react` and `vite`) and defines terminal commands like `npm run dev`.
* **package-lock.json**: Records the exact versions of every installed package so anyone else running `npm install` gets the exact same setup.
* **vite.config.js**: Configures Vite, telling it how to bundle your code and use the React plugin during development and builds.
* **.gitignore**: Lists files and folders (such as `node_modules/` and `dist/`) that Git should ignore and not push to GitHub.
* **.oxlintrc.json**: Sets code quality rules (used by the `oxlint` linter in newer Vite templates; older templates use `eslint.config.js` for the same job) to catch common JavaScript and React bugs while you code.

## Files Inside `src/`
* **main.jsx**: The JavaScript entry point that connects React to `index.html` and renders the main `<App />` component onto the screen.
* **App.jsx**: The primary UI component where you build your Task Tracker interface, state, and features.
* **App.css**: Contains styles specifically meant for the `App.jsx` component.
* **index.css**: Contains global CSS styles that apply across the entire web application.
* **assets/**: A subfolder inside `src/` for images or icons that get imported directly into React components.
