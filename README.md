# Raksha Connect

![Raksha Connect](https://img.shields.io/badge/status-active-success.svg)
![License](https://img.shields.io/badge/license-MIT-blue.svg)

## Overview

**Raksha Connect** is an innovative real-time emergency response platform designed for communities during natural disasters and crises. It leverages advanced AI-powered search (Elastic hybrid search + Google Cloud Vertex AI models) to help users rapidly find accurate, location-aware information about shelters, evacuation routes, medical services, and critical resources, aggregating live data from government APIs, social media, news feeds, and community reports.

## Purpose

In times of crisis, every second counts. Raksha Connect empowers residents to:

- **Find shelters** with filters for pet-friendly options, medical support, and capacity
- **Locate evacuation routes** with real-time updates
- **Access live alerts** from government agencies, social media, and news sources
- **Report community observations** to help others stay informed
- **Trigger SOS actions** quickly via a floating emergency button

## Tech Stack

- **React.js** (v19+) with **TypeScript**
- **Vite** for fast builds and HMR
- **Tailwind CSS v4** for modern, responsive styling
- **React Router** for client-side navigation
- **Context API** for global state management
- **Accessibility-first design** with semantic HTML, ARIA labels, and keyboard navigation

## Features

✅ **Landing page** describing Raksha Connect's mission and benefits  
✅ **Home dashboard** with map, alerts, and hero section  
✅ **Shelter Locator** with filters (pet-friendly, medical, capacity)  
✅ **Evacuation Routes** page with route map placeholder  
✅ **Alerts Dashboard** for real-time warnings and info  
✅ **Community Reporting** form for user-submitted observations  
✅ **SOS Quick Button** (floating, keyboard-accessible via Cmd/Ctrl+S)  
✅ **Responsive UI** (mobile-first)  
✅ **Accessibility fundamentals** (skip links, semantic landmarks, color contrast)

## Project Structure

```
Raksha-Connect/
├── public/             # Static assets
├── src/
│   ├── assets/         # Images, icons
│   ├── components/     # Reusable UI components
│   │   ├── NavBar.tsx
│   │   ├── Footer.tsx
│   │   └── SOSButton.tsx
│   ├── context/        # Global state (AppContext)
│   │   └── AppContext.tsx
│   ├── pages/          # Route pages
│   │   ├── Landing.tsx
│   │   ├── Home.tsx
│   │   ├── ShelterLocator.tsx
│   │   ├── EvacuationRoutes.tsx
│   │   ├── AlertsDashboard.tsx
│   │   └── CommunityReporting.tsx
│   ├── App.tsx         # Main app with routing
│   ├── main.tsx        # App entry point
│   └── index.css       # Global styles (Tailwind import)
├── package.json
├── vite.config.ts
├── tsconfig.json
├── tailwind.config.js  # Tailwind config (auto-generated)
├── README.md
└── LICENSE
```

## Installation

1. **Clone the repository:**

   ```bash
   git clone https://github.com/yatinkalra22/Raksha-Connect.git
   cd Raksha-Connect
   ```

2. **Install dependencies:**

   ```bash
   npm install
   ```

3. **Start the development server:**

   ```bash
   npm run dev
   ```

4. Open [http://localhost:5173](http://localhost:5173) in your browser.

## Available Scripts

- **`npm run dev`** – Start the Vite dev server with hot module replacement
- **`npm run build`** – Compile TypeScript and build for production
- **`npm run preview`** – Preview the production build locally
- **`npm run lint`** – Run ESLint for code quality

## Accessibility

Raksha Connect is built with accessibility in mind:

- **Skip to main content** link for keyboard users
- **Semantic HTML** landmarks (`<nav>`, `<main>`, `<footer>`)
- **ARIA labels** for interactive elements
- **Keyboard navigation** (Tab, Enter, Space)
- **SOS button** accessible via keyboard shortcut (Cmd/Ctrl+S)
- **Color contrast** meeting WCAG AA standards

## User Persona

**Target Users:** Residents seeking rapid, accurate information during emergencies.

**Design Principles:**
- Clarity and speed
- Accessibility-first
- Mobile-responsive
- Urgent, actionable information (alerts, maps)

## Roadmap

- [ ] Integrate backend APIs for live data (shelters, routes, alerts)
- [ ] Add Elastic hybrid search + Google Cloud Vertex AI
- [ ] Implement real-time WebSocket for live alerts
- [ ] Add user authentication and profiles
- [ ] Deploy to production (Vercel/Netlify)

## Contributing

Contributions are welcome! Please open an issue or submit a pull request.

## License

This project is licensed under the [MIT License](LICENSE).

## Contact

For questions or feedback, please reach out via [GitHub Issues](https://github.com/yatinkalra22/Raksha-Connect/issues).

---

**Built with ❤️ for communities to respond faster in emergencies.**
