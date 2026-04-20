# GlobeGuide 🌍✈️

**GlobeGuide** is a state-of-the-art travel exploration and itinerary management platform. Built using a modern React-Vite stack, it provides travelers with real-time intelligence, interactive budgeting tools, and seamless planning capabilities.

---

## 🚀 Vision
GlobeGuide aims to be the only tool a traveler needs from the moment of inspiration to the final booking. By aggregating data from diverse APIs (RestCountries, Wikipedia, Open Exchange Rates), it delivers a unified, high-fidelity experience that simplifies the complexity of international travel.

---

## ✨ Key Features & Technical Implementation

### 1. 🔍 Global Destination Explorer
- **Capability**: Real-time search and discovery of over 200 countries.
- **Under the Hood**: Queries the [RestCountries API](https://restcountries.com/v3.1) to retrieve comprehensive metadata including population, capital, subregion, and official flags.
- **UX**: High-performance filtering and search with responsive `CountryCard` components.

### 2. 🏛️ Immersive Landmark Discovery
- **Capability**: Dynamic discovery of tourist spots near destination capitals with real photographic evidence.
- **Technical Logic**: 
  - Uses the **Wikipedia Action API** with a `geosearch` generator to find page IDs within a 10km radius of the capital's coordinates.
  - Fetches high-resolution thumbnails using the `pageimages` property (`prop=pageimages|info&pithumbsize=600`).
  - Renders in premium `glassmorphism` cards with hover-zoom and glow effects.

### 3. 💰 Intelligent Travel Cost Estimator
- **Logic**: Calculates estimated trip costs based on regional economic data.
- **Calculation Formula**: `Base Regional Multiplier * Style Multiplier * Days * Travelers`.
- **Regional Scales**: 
  - Western Europe/North America: 2.5x
  - South Asia/Africa: 0.6x
  - Oceania: 1.8x
  - (Managed in `src/utils/costEstimator.js`)

### 4. 💱 Real-Time Currency Converter
- **Capability**: Live USD-to-Local (and local-to-local) conversion.
- **Provider**: [Exchange Rate API (ER-API)](https://open.er-api.com/v6/latest/USD).
- **Automation**: Automatically detects the country's currency code and symbol from the country metadata and fetches the latest rates on the fly.

### 5. 🔐 Secure Interaction (Firebase Integration)
- **Authentication**: Email/Password and Google Sign-in via [Firebase Auth](https://firebase.google.com/docs/auth).
- **Persistence**: User itineraries and "booked" packages are stored in [Cloud Firestore](https://firebase.google.com/docs/firestore).
- **Schema**: `users/{userId}/destinations/{destinationId}` storing rich metadata about the trip.

---

## 🎨 Design Philosophy: "The Happening UI"
The application uses a custom-build UI kit centered on:
- **Glassmorphism**: Sophisticated `.glass` and `.glass-dark` classes with high-blur backdrops (`16px`) and subtle borders.
- **Dynamic Feedback**: `.hover-glow` and `.card-zoom` classes provide physical presence to digital elements.
- **Motion**: Custom `@keyframes float` and `animate-fade-in` for a smooth, high-end feel.
- **Typography**: Optimized Inter/System stack for maximum readability.

---

## 📂 Project Architecture

```text
GlobeGuide/
├── src/
│   ├── components/       # Atomic UI elements (Navbar, Cards, Spinners)
│   ├── context/          # Global State (Auth, AppData/Firestore)
│   ├── pages/            # View Controllers (Home, Explore, Dashboard, Details)
│   ├── services/         # Infrastructure (Firebase Config)
│   ├── utils/            # Business Logic (Cost Estimators, Intelligence Tips)
│   ├── index.css         # Global Styles & "Happening UI" Tokens
│   └── App.jsx           # Routing & Layout Root
├── .env                  # Environment Variables (Firebase Credentials)
└── vite.config.js        # Build Configuration
```

### Notable Modules:
- **`CountryDetails.jsx`**: A complex view that orchestrates 3 separate API calls (Country, Exchange, Wikipedia) and integrates the Cost Estimator and Booking logic.
- **`AppDataContext.jsx`**: Decouples UI from data persistence, handling all Firestore operations and syncing.
- **`travelIntelligence.js`**: Provides curated "Insiders Tips" (Visa, Best Time to Visit) for every major global subregion.

---

## 🛠️ Setup & Installation

### 1. Prerequisites
- Node.js (v16+)
- A Firebase Project (Auth and Firestore enabled)

### 2. Installation
```bash
git clone <repository-url>
cd GlobeGuide
npm install
```

### 3. Environment Config
Create a `.env` in the root:
```env
VITE_FIREBASE_API_KEY=xxx
VITE_FIREBASE_AUTH_DOMAIN=xxx
VITE_FIREBASE_PROJECT_ID=xxx
VITE_FIREBASE_STORAGE_BUCKET=xxx
VITE_FIREBASE_MESSAGING_SENDER_ID=xxx
VITE_FIREBASE_APP_ID=xxx
```

### 4. Run Development
```bash
npm run dev
```

---

## 📜 Professional Note
GlobeGuide is designed to demonstrate best practices in **Frontend Engineering**, **API Orchestration**, and **Modern UI Design**. It is fully responsive and optimized for production environments.
