/**
 * Main Entry Point - Application Bootstrap
 * 
 * This file serves as the entry point for the Player Card React application.
 * It's responsible for bootstrapping the React application and mounting it
 * to the DOM element with id 'root'.
 * 
 * Key Features:
 * - Uses React 18+ createRoot API for concurrent features
 * - Imports global CSS styles for consistent theming
 * - Wraps the app in StrictMode for development debugging
 * - Mounts the main App component to the DOM
 * 
 * React 18 Features:
 * - createRoot: New API replacing ReactDOM.render for better performance
 * - StrictMode: Development-only wrapper that helps identify potential problems
 * - Concurrent rendering: Enables React to interrupt and resume rendering
 * 
 * File Structure:
 * - main.jsx: Application entry point and React initialization
 * - App.jsx: Main application component
 * - index.css: Global CSS styles and theming
 */

import { StrictMode } from 'react' // Import StrictMode for development debugging
import { createRoot } from 'react-dom/client' // Import createRoot from React 18+ API
import './index.css' // Import global CSS styles for consistent theming
import App from './App.jsx' // Import the main App component

// Create and render the React application
// createRoot is the new React 18+ API that replaces ReactDOM.render
// It provides better performance and enables concurrent features
createRoot(document.getElementById('root')).render(
  // StrictMode is a development-only wrapper that helps identify potential problems
  // It activates additional checks and warnings for:
  // - Identifying components with unsafe lifecycles
  // - Warning about legacy string ref API usage
  // - Warning about deprecated findDOMNode usage
  // - Detecting unexpected side effects
  // - Detecting legacy context API
  <StrictMode>
    {/* Render the main App component which contains the entire application */}
    <App />
  </StrictMode>,
)
