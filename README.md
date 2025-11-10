# MIT-ADT Campus Navigator

A real-time GPS-based navigation system for MIT-ADT University campus. This application helps students, faculty, and visitors find their way around the campus with interactive maps and turn-by-turn directions.

## Features

- 🗺️ Interactive Campus Map
- 📍 Real-time GPS Location Tracking
- 🔍 Search Functionality for Campus Locations
- 🎯 Turn-by-turn Navigation
- 📱 Responsive Design (Mobile & Desktop)
- 🏢 Comprehensive Location Database
- ⚡ Fast and Efficient Routing

## Technologies Used

- **Frontend Framework**: React + TypeScript
- **Build Tool**: Vite
- **UI Components**: shadcn/ui
- **Styling**: Tailwind CSS
- **Maps**: Leaflet + OpenStreetMap
- **Navigation**: Leaflet Routing Machine
- **State Management**: React Hooks

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or bun

### Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd wayfinder-spotter
   ```

2. Install dependencies:
   ```bash
   npm install
   # or
   bun install
   ```

3. Start the development server:
   ```bash
   npm run dev
   # or
   bun dev
   ```

4. Open http://localhost:5173 to view it in the browser.

## Project Structure

```
src/
├── components/       # Reusable React components
│   ├── ui/          # UI component library
│   ├── CampusMap    # Main map component
│   ├── Navigation   # Navigation bar
│   └── SearchBar    # Location search
├── data/            # Static data and types
├── hooks/           # Custom React hooks
├── lib/             # Utility functions
├── pages/           # Page components
└── styles/          # Global styles
```

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.
