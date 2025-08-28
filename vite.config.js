/**
 * Vite Configuration File
 * 
 * This file configures Vite, the modern build tool and development server
 * for the Player Card React application. Vite provides extremely fast
 * development experience with instant hot module replacement (HMR).
 * 
 * Vite Features:
 * - Lightning-fast dev server startup
 * - Instant hot module replacement (HMR)
 * - Out-of-the-box TypeScript support
 * - Optimized production builds
 * - Native ES modules in development
 * - CSS pre-processor support
 * 
 * Build Tool Benefits:
 * - Uses SWC compiler for faster React compilation
 * - ESBuild for lightning-fast bundling
 * - Rollup for production builds
 * - Automatic dependency pre-bundling
 * 
 * Configuration Options:
 * - plugins: Array of Vite plugins to use
 * - react(): SWC-based React plugin for optimal performance
 * - Additional options can be added for custom build behavior
 */

import { defineConfig } from 'vite' // Import Vite configuration function
import react from '@vitejs/plugin-react-swc' // Import SWC-based React plugin

// Vite configuration object
// defineConfig provides TypeScript intellisense and validation
// https://vite.dev/config/ - Official Vite configuration documentation
export default defineConfig({
  // Plugins array - Vite plugins extend functionality
  plugins: [
    // React plugin with SWC compiler for faster React compilation
    // SWC is written in Rust and provides near-instant compilation
    // This plugin handles JSX transformation and React refresh
    react()
  ],
  
  // Additional configuration options can be added here:
  // - server: Development server options
  // - build: Production build options
  // - resolve: Module resolution options
  // - css: CSS processing options
  // - optimizeDeps: Dependency optimization options
})
