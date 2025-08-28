/**
 * ESLint Configuration File
 * 
 * This file configures ESLint, the JavaScript linting utility that helps
 * maintain code quality and consistency across the Player Card application.
 * ESLint identifies and reports on patterns in JavaScript/JSX code that
 * could be problematic or don't follow best practices.
 * 
 * ESLint Benefits:
 * - Catches common programming errors early
 * - Enforces consistent coding style
 * - Identifies potential bugs and code smells
 * - Improves code maintainability and readability
 * - Integrates with modern development tools
 * 
 * Configuration Features:
 * - Modern flat config format (ESLint 9+)
 * - React-specific rules for JSX and Hooks
 * - Browser environment globals
 * - Custom rule configurations
 * - File pattern matching for different file types
 * 
 * Linting Rules:
 * - JavaScript recommended rules for best practices
 * - React Hooks rules for proper Hook usage
 * - React Refresh rules for Vite development
 * - Custom variable naming conventions
 */

import js from '@eslint/js' // Import JavaScript recommended ESLint configuration
import globals from 'globals' // Import browser environment globals
import reactHooks from 'eslint-plugin-react-hooks' // Import React Hooks linting rules
import reactRefresh from 'eslint-plugin-react-refresh' // Import React Refresh linting rules
import { defineConfig, globalIgnores } from 'eslint/config' // Import ESLint configuration utilities

// ESLint configuration using the modern flat config format
// This replaces the legacy .eslintrc.* configuration files
export default defineConfig([
  // Global ignores - files and directories to exclude from linting
  globalIgnores(['dist']), // Ignore the dist/build directory
  
  // Main configuration object for JavaScript and JSX files
  {
    // File patterns to apply this configuration to
    // Matches all .js and .jsx files in the project
    files: ['**/*.{js,jsx}'],
    
    // Extend from recommended configurations
    extends: [
      js.configs.recommended, // JavaScript recommended rules
      reactHooks.configs['recommended-latest'], // Latest React Hooks rules
      reactRefresh.configs.vite, // React Refresh rules for Vite
    ],
    
    // Language-specific options for JavaScript/JSX
    languageOptions: {
      ecmaVersion: 2020, // Target ECMAScript 2020 features
      globals: globals.browser, // Include browser environment globals (window, document, etc.)
      parserOptions: {
        ecmaVersion: 'latest', // Use latest ECMAScript features
        ecmaFeatures: { jsx: true }, // Enable JSX syntax support
        sourceType: 'module', // Use ES modules syntax
      },
    },
    
    // Custom rule configurations
    rules: {
      // Custom rule for unused variables
      // Allows variables starting with uppercase letters or underscores (constants, etc.)
      'no-unused-vars': ['error', { varsIgnorePattern: '^[A-Z_]' }],
    },
  },
])

// Additional ESLint features that can be configured:
// - plugins: Custom ESLint plugins for specific frameworks/libraries
// - overrides: Different rules for specific file patterns
// - settings: Shared settings for plugins
// - ignorePatterns: Additional ignore patterns
// - reportUnusedDisableDirectives: Report disabled rule directives
