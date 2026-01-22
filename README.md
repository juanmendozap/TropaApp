# TROPA Fitness App

A React Native mobile application for TROPA fitness center clients, designed for the LATAM market with full Spanish localization.

## Features

### Exercise Catalog
- **Resistance Band Exercises** - Upper body, lower body, and core workouts
- **Boxing Drills** - Punches, combinations, and footwork
- **Muscle Visualization** - Interactive body map showing primary and secondary muscles worked
- **Educational Content** - Learn why each muscle group matters

### Meal Plans
- **Goal-Based Filtering** - Muscle gain, fat loss, or maintenance
- **Nutrition Education** - Tips and facts about healthy eating
- **Detailed Recipes** - Ingredients, preparation steps, and macro breakdown
- **Daily Nutrition Summary** - Track calories, protein, carbs, and fats

### Community Chat
- **Group Chat** - Connect with fellow TROPA members
- **Real-time Messaging** - Powered by Firebase Realtime Database
- **Demo Mode** - Test the app without Firebase configuration

### Localization
- **Spanish (Default)** - Full translation for LATAM market
- **English** - Alternative language option
- **Time-based Greetings** - Buenos días, Buenas tardes, Buenas noches

## Tech Stack

- **Frontend:** React Native with Expo
- **Language:** TypeScript
- **Navigation:** React Navigation v6
- **UI Library:** React Native Paper (Material Design)
- **Backend:** Firebase
  - Firebase Auth (authentication)
  - Firestore (exercises, meals, user data)
  - Realtime Database (group chat)
- **State Management:** React Context

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn
- Expo CLI

### Installation

```bash
# Clone the repository
git clone https://github.com/juanmendozap/TropaApp.git
cd TropaApp

# Install dependencies
npm install

# Start the development server
npx expo start
```

### Running the App

- **Web:** Press `w` or run `npx expo start --web`
- **iOS Simulator:** Press `i` (macOS only)
- **Android Emulator:** Press `a`
- **Physical Device:** Scan QR code with Expo Go app

## Project Structure

```
TropaApp/
├── src/
│   ├── components/       # Reusable UI components
│   │   ├── MuscleMap.tsx
│   │   ├── ExerciseCard.tsx
│   │   ├── MealCard.tsx
│   │   └── ChatBubble.tsx
│   ├── screens/          # App screens
│   │   ├── auth/
│   │   ├── exercises/
│   │   ├── meals/
│   │   └── community/
│   ├── context/          # React Context providers
│   ├── services/         # Firebase services
│   ├── i18n/             # Internationalization
│   ├── data/             # Static data (exercises, meals)
│   ├── types/            # TypeScript interfaces
│   └── utils/            # Helper functions
├── assets/               # Images and fonts
├── App.tsx               # Main entry point
└── package.json
```

## Demo Mode

The app includes a demo mode for testing without Firebase configuration. Demo mode is enabled by default and includes:

- Sample user account
- 22 exercises (resistance bands + boxing)
- 15 meal plans
- Pre-populated chat messages

To use with real Firebase, update the configuration in `src/services/firebase.ts` and set `DEMO_MODE = false` in `src/context/AuthContext.tsx`.

## Screenshots

| Home | Exercises | Meals | Community |
|------|-----------|-------|-----------|
| Spanish greeting with quick stats | Filter by category and difficulty | Goal-based meal filtering | Real-time group chat |

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is proprietary software for TROPA Fitness Center.

## Contact

TROPA Fitness - [@tropafitness](https://instagram.com/tropafitness)

---

Built with React Native and Expo
