/**
 * Main App Component
 * 
 * This is the root component of the Player Card application that serves as the
 * entry point and main container for the entire application.
 * 
 * The App component is responsible for:
 * - Importing and applying global CSS styles
 * - Importing Bootstrap CSS framework for responsive design
 * - Rendering the main PlayersList component
 * - Setting up the overall application structure
 * 
 * Application Architecture:
 * - Uses a simple, flat component hierarchy for easy maintenance
 * - App → PlayersList → Player (individual player cards)
 * - Bootstrap CSS provides responsive grid system and component styling
 * - Clean separation of concerns with minimal logic in the root component
 * 
 * Styling Strategy:
 * - App.css: Custom application-specific styles
 * - Bootstrap CSS: Framework for responsive design and component styling
 * - Component-level styling: Inline styles for specific component needs
 */

import './App.css' // Import custom application styles
import 'bootstrap/dist/css/bootstrap.min.css'; // Import Bootstrap CSS framework for responsive design
import PlayersList from './components/PlayersList'; // Import the main players list component

function App() {
  return (
    // React Fragment (<>) used to avoid adding extra DOM nodes
    // This is a common pattern when you need to return multiple elements
    // without wrapping them in a parent container
    <>
      {/* Render the PlayersList component which will display all player cards */}
      {/* This component handles the data fetching and rendering of individual Player components */}
      <PlayersList/>
    </>
  )
}

export default App
