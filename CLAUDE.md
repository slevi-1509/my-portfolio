# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a React web application bootstrapped with Create React App (CRA). The project uses React 19.2.0 and is configured with standard CRA tooling including webpack, Babel, and Jest.

## Development Commands

### Running the Development Server
```bash
npm start
```
Starts the development server on http://localhost:3000 with hot reloading enabled.

### Building for Production
```bash
npm run build
```
Creates an optimized production build in the `build/` directory with minified code and hashed filenames.

### Running Tests
```bash
npm test
```
Launches Jest test runner in interactive watch mode.

To run tests without watch mode:
```bash
npm test -- --watchAll=false
```

To run a single test file:
```bash
npm test -- path/to/test-file
```

## Project Structure

```
src/
├── App.js              # Main application component
├── App.css             # App component styles
├── App.test.js         # App component tests
├── index.js            # Application entry point, renders App into DOM
├── index.css           # Global styles
├── reportWebVitals.js  # Performance monitoring utility
└── setupTests.js       # Jest configuration for testing-library
```

## Architecture Notes

- **Entry Point**: `src/index.js` creates a React root using `ReactDOM.createRoot()` and renders the `App` component wrapped in `React.StrictMode`
- **Testing Setup**: Testing library is configured in `setupTests.js` with `@testing-library/jest-dom` matchers
- **Performance Monitoring**: Web Vitals are tracked via `reportWebVitals.js`

## Configuration

This project uses Create React App's internal configuration (not ejected). Build tools, webpack, Babel, and ESLint configurations are managed by `react-scripts`.

ESLint extends `react-app` and `react-app/jest` configurations (defined in package.json).
