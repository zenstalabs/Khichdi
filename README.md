# 🍲 Khichdi - AI-Powered Cooking Assistant

Discover, share, and cook smarter with AI.

## 📱 About

Khichdi is a cross-platform mobile application for iOS and Android that revolutionizes the cooking experience with AI-powered features. Whether you're a home cook or a professional chef, Khichdi helps you discover recipes, track nutrition, manage shopping lists, and even monetize your culinary creations.

## ✨ Features

### 🔍 Discover Curated Recipes
- Explore a wide library of AI-recommended recipes
- Personalized recommendations based on taste, diet, skill level, and cooking time
- Advanced search and filtering options
- Beautiful recipe cards with ratings and nutritional information

### 📊 Track Nutrition
- View detailed calorie counts, macros, and health information for every recipe
- AI-powered portion adjustment
- Smart suggestions for healthier alternatives
- Track your daily nutrition goals

### 🛒 Smart Shopping Lists
- Automatically generate shopping lists from selected recipes
- Compare ingredient prices across stores
- Optimize your shopping trip with route planning
- Future integration with delivery services for direct ordering

### 👨‍🍳 Create, Share & Monetize Recipes
- Upload your own recipes to share with the community
- Offer premium recipes via subscription
- Build a following and earn from your creations
- Share cooking tips and connect with other food enthusiasts

### 🤖 AI-Powered Assistance
- Intelligent ingredient substitution suggestions
- Step-by-step cooking guidance
- Time-saving tips and tricks
- Personalized recipe recommendations

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Expo CLI
- iOS Simulator (for Mac) or Android Emulator

### Installation

1. **Clone or navigate to the project directory:**
   ```bash
   cd Khichdi
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm start
   ```

4. **Run on your device:**
   - **iOS:** Press `i` in the terminal or run `npm run ios`
   - **Android:** Press `a` in the terminal or run `npm run android`
   - **Web:** Press `w` in the terminal or run `npm run web`

### Using Expo Go App

1. Install Expo Go on your mobile device:
   - [iOS App Store](https://apps.apple.com/app/expo-go/id982107779)
   - [Google Play Store](https://play.google.com/store/apps/details?id=host.exp.exponent)

2. Scan the QR code displayed in the terminal with:
   - iOS: Camera app
   - Android: Expo Go app

## 📱 Screens

- **Authentication**
  - Login (Email/Password, Google, Facebook)
  - Register (Simple signup with optional fields)

- **Main App**
  - Home/Discover (Browse and search recipes)
  - Recipe Detail (View full recipe with nutrition, ingredients, and instructions)
  - Shopping List (Manage ingredients with price comparison)
  - Profile (View stats, manage content, settings)
  - Create Recipe (Upload and monetize your recipes)

## 🎨 Design

- **Primary Color:** `#EECC60` (Warm golden yellow)
- **Design Philosophy:** Simple, clean, and user-friendly
- **UI/UX:** Modern mobile-first design with intuitive navigation

## 🛠 Tech Stack

- **Framework:** React Native with Expo
- **Language:** TypeScript
- **Navigation:** React Navigation (Stack & Bottom Tabs)
- **Icons:** Expo Vector Icons (Ionicons)
- **State Management:** React Hooks (useState)

## 📂 Project Structure

```
Khichdi/
├── App.tsx                 # Main app component with navigation
├── app.json               # Expo configuration
├── package.json           # Dependencies
├── tsconfig.json          # TypeScript configuration
├── babel.config.js        # Babel configuration
└── src/
    └── screens/
        ├── auth/
        │   ├── LoginScreen.tsx
        │   └── RegisterScreen.tsx
        ├── HomeScreen.tsx
        ├── RecipeDetailScreen.tsx
        ├── ShoppingListScreen.tsx
        ├── ProfileScreen.tsx
        └── CreateRecipeScreen.tsx
```

## 🔐 Authentication

The app supports multiple authentication methods:
- **Email/Password:** Traditional login with username or email
- **Google OAuth:** Quick signup with Google account
- **Facebook OAuth:** Quick signup with Facebook account

*Note: Social authentication requires additional configuration with Firebase or similar backend service.*

## 🚧 Future Enhancements

- [ ] Backend integration with Firebase/Supabase
- [ ] Real-time AI recipe recommendations
- [ ] Integration with grocery delivery services
- [ ] Voice-guided cooking mode
- [ ] Recipe video uploads
- [ ] Social features (comments, likes, follows)
- [ ] Advanced nutrition tracking with meal planning
- [ ] Multi-language support
- [ ] Dark mode

## 📄 License

This project is licensed under the MIT License.

## 👨‍💻 Development

### Available Scripts

- `npm start` - Start the Expo development server
- `npm run android` - Run on Android emulator/device
- `npm run ios` - Run on iOS simulator/device
- `npm run web` - Run in web browser

### Building for Production

To create a production build:

```bash
# For Android
expo build:android

# For iOS
expo build:ios
```

For more information, visit the [Expo documentation](https://docs.expo.dev/).

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📧 Support

For support, email support@khichdi.app or join our community forum.

---

Made with ❤️ for food lovers everywhere

