# 🚀 Quick Start Guide

Get Khichdi up and running in 5 minutes!

## Step 1: Install Dependencies

```bash
cd ~/Desktop/Khichdi
npm install
```

This will install all required packages including React Native, Expo, and navigation libraries.

## Step 2: Start the Development Server

```bash
npm start
```

This will start the Expo development server and display a QR code.

## Step 3: Run the App

### Option A: Using Expo Go (Recommended for Testing)

1. Install **Expo Go** on your phone:
   - [iOS App Store](https://apps.apple.com/app/expo-go/id982107779)
   - [Google Play Store](https://play.google.com/store/apps/details?id=host.exp.exponent)

2. Scan the QR code from the terminal:
   - **iOS:** Use the Camera app
   - **Android:** Use the Expo Go app

### Option B: Using Emulator/Simulator

**iOS (Mac only):**
```bash
npm run ios
```

**Android:**
```bash
npm run android
```

**Web:**
```bash
npm run web
```

## Step 4: Test the App

1. You'll start at the **Login Screen**
2. Navigate to **Register** to create an account
3. Try the **Google** or **Facebook** login buttons (note: requires backend setup)
4. Or use manual registration with:
   - First Name (required)
   - Last Name (optional)
   - Username (required)
   - Password (required)

## 🎨 App Features to Explore

### 1. **Discover Tab**
- Browse curated recipes
- Search for specific dishes
- Filter by category (Indian, Asian, Italian, etc.)
- View AI recommendations
- Click on any recipe to see details

### 2. **Recipe Details**
- View full recipe with ingredients
- Check nutrition facts (calories, protein, carbs, fat)
- Adjust servings (nutrition auto-updates!)
- Add ingredients to shopping list
- See AI-powered substitution suggestions

### 3. **Shopping List Tab**
- View all ingredients from recipes
- Check off items as you shop
- Compare prices across stores (AI feature)
- Optimize shopping route
- Add custom items

### 4. **Profile Tab**
- View your stats and created recipes
- Access premium features
- Manage dietary preferences
- Check earnings from published recipes
- Update settings

### 5. **Create Recipe (FAB Button)**
- Click the **+** button on the home screen
- Add recipe details, ingredients, and steps
- Set difficulty and category
- Toggle premium monetization
- Publish to share with community

## 🛠 Troubleshooting

### Dependencies not installing?
```bash
# Clear npm cache
npm cache clean --force
rm -rf node_modules package-lock.json
npm install
```

### App not loading?
```bash
# Restart the development server
npm start --clear
```

### TypeScript errors?
The app uses TypeScript for better code quality. Run after installation:
```bash
npm start
```

### Module not found errors?
Make sure you're in the correct directory:
```bash
cd ~/Desktop/Khichdi
```

## 📱 Next Steps

1. **Customize the Design:** Update colors in each screen file (search for `PRIMARY_COLOR`)
2. **Add Real Data:** Connect to a backend API (Firebase, Supabase, etc.)
3. **Implement Auth:** Set up Google/Facebook OAuth
4. **Add Images:** Replace emoji placeholders with real food images
5. **Deploy:** Build for iOS and Android app stores

## 🔗 Useful Links

- [Expo Documentation](https://docs.expo.dev/)
- [React Navigation Docs](https://reactnavigation.org/)
- [React Native Docs](https://reactnative.dev/)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)

## 💡 Pro Tips

- Use **CMD/CTRL + M** in the app to open the developer menu
- Shake your physical device to open the developer menu
- Enable **Fast Refresh** for instant code updates
- Use **Expo Go** for quick testing without building

---

**Ready to cook up something amazing? Happy coding! 🍲**

