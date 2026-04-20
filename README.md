# GlobeGuide 🌍✈️

GlobeGuide is a production-ready travel exploration and planning web application. Designed to offer a premium, highly dynamic user experience, GlobeGuide provides rich international travel intelligence encompassing real-time weather, live currency conversion, interactive cost estimation, and curated tourist packages.

## ✨ Key Features

- **🗺️ Comprehensive Country Explorer**: Search globally and dive deep into any country's facts. Leverages the RestCountries API to pull extensive geographic and demographic data.
- **🏛️ Intelligent Landmark Discovery**: Automatically discovers popular landmarks near a country's capital relying on the Wikipedia GeoSearch API. Presents them in beautiful, image-rich glassmorphism cards.
- **💰 Dynamic Travel Cost Estimator**: An interactive tool that calculates approximate budgets based on customizable travel styles (Budget, Standard, Luxury), duration, and scaling dynamically to regional economic multipliers.
- **💱 Live Currency Converter**: Converts your base currency directly into the country's local currency in real-time utilizing live exchange rate fetching APIs.
- **✈️ Curated Travel Packages**: Presents tailored travel package configurations with options to "Book" directly alongside your itinerary. 
- **🔐 Secure User Authentication**: Full integration with Firebase Authentication (Email/Password & Google Sign-In) keeping user data protected.
- **💾 Interactive User Dashboard**: Users can save destinations, confirm travel bookings, and review their customized itineraries utilizing Firebase Cloud Firestore.
- **🎨 Premium 'Happening' Design**: The UI is built to wow. It utilizes custom Tailwind CSS configurations, dynamic gradients, smooth drop shadows, float keyframes, and crisp glassmorphism design parameters to deliver a state-of-the-art visual experience.

## 🛠️ Technology Stack

- **Frontend Framework**: [React 18](https://react.dev/) + [Vite](https://vitejs.dev/)
- **Styling**: Vanilla CSS & [Tailwind CSS v4](https://tailwindcss.com/)
- **Routing**: `react-router-dom`
- **Backend & Database**: Firebase (Auth, Firestore)
- **Data Integrations**: 
  - RestCountries API (Country Data)
  - Wikipedia GeoSearch & PageImages API (Landmarks/Images)
  - Open Exchange Rates (ER-API) (Currency Conversion)

## 🚀 Getting Started

### Prerequisites
- Node.js (v16+)
- A Firebase project setup with Authentication and Firestore enabled.

### Installation

1. **Clone the repository** (if applicable) or navigate to the project root:
   ```bash
   cd GlobeGuide
   ```

2. **Install Dependencies**:
   ```bash
   npm install
   ```

3. **Environment Setup**:
   Create a `.env` file in the root directory and add your Firebase configuration variables (and Weather API key if applicable):
   ```env
   VITE_FIREBASE_API_KEY="your_api_key"
   VITE_FIREBASE_AUTH_DOMAIN="your_auth_domain"
   VITE_FIREBASE_PROJECT_ID="your_project_id"
   VITE_FIREBASE_STORAGE_BUCKET="your_storage_bucket"
   VITE_FIREBASE_MESSAGING_SENDER_ID="your_sender_id"
   VITE_FIREBASE_APP_ID="your_app_id"
   ```

4. **Start the Development Server**:
   ```bash
   npm run dev
   ```

5. **Open in Browser**:
   Navigate to `http://localhost:5173` (or the port specified by Vite) to explore GlobeGuide!

## 📂 Project Structure Highlights

- `/src/pages/`: Contains main page components like `Home`, `CountryDetails`, `Dashboard`, and `Login`.
- `/src/components/`: Reusable, modular UI components (`DestinationCard`, `CountryCard`, `Spinner`, etc.)
- `/src/context/`: Global state management for User Authentication (`AuthContext`) and App Data (`AppDataContext`).
- `/src/utils/`: Custom utility logic governing smart cost estimates (`costEstimator.js`) and country-specific travel intelligence tips (`travelIntelligence.js`).
- `/src/index.css`: Global CSS configurations holding the "Happening" UI custom classes, animations, and Tailwind imports.

---
*Created carefully to ensure the smoothest travel planning experience possible.*
