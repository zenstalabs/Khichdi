# 🚀 How to Run Khichdi App

## ✅ Installation Complete!

Dependencies are installed. You're ready to run!

## Start the App

```bash
cd ~/Desktop/Khichdi
npm start
```

## What Happens Next?

After running `npm start`, you'll see:
- A QR code in your terminal
- A message saying "Metro waiting on..."
- Options to press `i`, `a`, or `w`

## Run on Your Device

### 📱 **Option 1: Your Phone (Recommended)**

1. **Install Expo Go:**
   - iPhone: [Download from App Store](https://apps.apple.com/app/expo-go/id982107779)
   - Android: [Download from Play Store](https://play.google.com/store/apps/details?id=host.exp.exponent)

2. **Scan the QR Code:**
   - Open Expo Go app
   - Tap "Scan QR Code"
   - Point camera at the QR code in your terminal
   - App will load on your phone!

### 💻 **Option 2: iOS Simulator (Mac Only)**

After `npm start`, press `i` in the terminal

### 🤖 **Option 3: Android Emulator**

After `npm start`, press `a` in the terminal

### 🌐 **Option 4: Web Browser**

After `npm start`, press `w` in the terminal

## Quick Commands

```bash
# Start the app
npm start

# Start on iOS simulator
npm run ios

# Start on Android emulator
npm run android

# Start in web browser
npm run web

# Restart with cache cleared
npm start -- --clear
```

## What You'll See in the App

1. **Login/Register Screen** (Start here)
2. **Discover Tab** - Browse recipes
3. **Shopping List Tab** - Manage ingredients
4. **Profile Tab** - View your profile
5. **+ Button** - Create new recipes

## Tips

- Press `r` in terminal to reload the app
- Shake your phone to open developer menu
- Changes to code will auto-refresh (Fast Refresh)

## Troubleshooting

**Port already in use?**
```bash
killall node
npm start
```

**App won't load?**
```bash
npm start -- --clear
```

**Need to reinstall?**
```bash
rm -rf node_modules
npm install
npm start
```

---

**You're all set! Run `npm start` and enjoy your app! 🍲**

