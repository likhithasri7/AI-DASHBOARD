# AI Safety Incident Dashboard

A React-based dashboard for tracking and managing AI safety incidents. This project was created as a frontend take-home assignment to demonstrate fundamental frontend development skills.

## Features

- Display list of AI safety incidents with title, severity, and reported date
- Filter incidents by severity level (All, Low, Medium, High)
- Sort incidents by date (Newest First, Oldest First)
- View detailed description of each incident
- Report new incidents with title, description, and severity level
- Responsive design using Tailwind CSS
- Clean and intuitive user interface

## Tech Stack

- React
- Tailwind CSS
- Vite (Build tool)

## Getting Started

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
4. Open your browser and navigate to `http://localhost:5173`

## Project Structure

- `src/App.jsx` - Main application component containing the dashboard implementation
- `src/main.jsx` - Application entry point
- `src/index.css` - Global styles
- `public/` - Static assets

## Design Decisions

- Used React's useState for state management
- Implemented a clean, card-based UI design
- Used Tailwind CSS for responsive styling
- Color-coded severity levels for better visual hierarchy
- Implemented form validation for new incident submissions
- Used a Set to manage expanded/collapsed states for better performance

## Notes

- All data is managed in-memory and will reset on page refresh
- No external libraries were used beyond React and Tailwind CSS
- The UI is fully responsive and works well on both desktop and mobile devices
