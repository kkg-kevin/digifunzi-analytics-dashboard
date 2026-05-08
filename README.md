# Analytics Dashboard

A high-performance, Single Page Application (SPA) built with React and Vite, designed to provide comprehensive data visualization and business intelligence insights.

## 🚀 Overview

This project is a modern analytics dashboard that leverages the latest web technologies to provide a seamless user experience. It focuses on data clarity, interactive visualizations, and efficient state management.

## ✨ Key Features

*   **Interactive Visualizations:** Utilizing Recharts for dynamic, responsive, and customizable charts.
*   **Global State Management:** Powered by Redux Toolkit for predictable state updates across the entire application.
*   **Efficient Data Fetching:** Implements RTK Query for optimized API interactions, including automated caching, polling, and invalidation.
*   **Responsive Design:** Styled with Bootstrap and custom SCSS to ensure the dashboard looks great on desktops, tablets, and mobile devices.
*   **Fast Development:** Built on Vite for near-instant Hot Module Replacement (HMR) and optimized production builds.

## 🛠️ Technology Stack

### Core Frameworks
*   **React:** For building a component-based, declarative user interface.
*   **Vite:** A next-generation frontend tool that provides a lightning-fast development environment.

### State & Data
*   **Redux Toolkit (RTK):** The official, opinionated toolset for efficient Redux development.
*   **RTK Query:** A powerful data fetching and caching tool built on top of Redux Toolkit.

### Visualization & UI
*   **Recharts:** A composable charting library built on React components.
*   **Bootstrap:** For a robust, mobile-first CSS framework.
*   **Sass/SCSS:** For advanced styling and modular CSS organization.

### Quality Assurance
*   **ESLint:** Configured with modern flat-config standards to ensure code quality and consistency (including React Hooks and Refresh plugins).

## 📂 Project Structure

*   `src/`: Contains the React source code, components, and logic.
*   `vite.config.js`: Configuration for the Vite build tool.
*   `eslint.config.js`: Modern ESLint configuration for code linting.
*   `node_modules/`: Project dependencies (managed by npm/yarn).

## 🏁 Getting Started

### Prerequisites

Ensure you have Node.js installed on your machine (LTS version recommended).

### Installation

1.  Clone the repository:
    ```bash
    git clone <repository-url>
    ```
2.  Navigate to the project directory:
    ```bash
    cd analytics-dashboard-main
    ```
3.  Install dependencies:
    ```bash
    npm install
    ```

### Available Scripts

*   **`npm run dev`**: Runs the app in development mode at `http://localhost:5173`.
*   **`npm run build`**: Builds the application for production to the `dist` folder.
*   **`npm run lint`**: Runs ESLint to check for code quality issues.
*   **`npm run preview`**: Locally previews the production build.

