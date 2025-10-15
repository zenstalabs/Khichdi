# 🔧 Troubleshooting Khichdi App

## Current Issue: Can't Open the App

### Quick Fixes (Try These in Order)

#### Fix 1: Clear Cache and Restart ✅ (Just Did This)
```bash
cd ~/Desktop/Khichdi
npx expo start --clear
```

#### Fix 2: Open in Web Browser (Easiest to Test)
After the server starts, try opening in your browser:

**Option A: Press `w` in the terminal**

**Option B: Visit this URL:**
```
http://localhost:8081
```

#### Fix 3: Increase File Limit (macOS Specific)
```bash
ulimit -n 10000
cd ~/Desktop/Khichdi
npm start
```

#### Fix 4: Use Tunnel Mode
If local network isn't working:
```bash
npx expo start --tunnel
```
This creates a public URL you can access from anywhere.

#### Fix 5: Complete Reset
```bash
cd ~/Desktop/Khichdi

# Stop all processes
pkill -f expo
pkill -f node

# Clear everything
rm -rf node_modules package-lock.json
rm -rf .expo
npm cache clean --force

# Reinstall
npm install

# Start fresh
npm start
```

---

## How to Access the App

### Method 1: 📱 Mobile Phone (Expo Go)

1. **Install Expo Go:**
   - iPhone: https://apps.apple.com/app/expo-go/id982107779
   - Android: https://play.google.com/store/apps/details?id=host.exp.exponent

2. **Scan QR Code:**
   - Look for the QR code in your terminal
   - Open Expo Go → Tap "Scan QR Code"
   - Point camera at the terminal QR code

3. **If QR Code doesn't work:**
   - In Expo Go, tap "Enter URL manually"
   - Type: `exp://10.2.80.18:8081`
   - Or use tunnel mode: `npx expo start --tunnel`

### Method 2: 🌐 Web Browser

1. **After starting the server, press `w` in terminal**

2. **Or visit:** http://localhost:8081

3. **The app will open in your browser** (some features may be limited)

### Method 3: 💻 iOS Simulator (Mac Only)

1. **Install Xcode from App Store** (if not installed)

2. **After server starts, press `i` in terminal**

3. **Simulator will launch automatically**

### Method 4: 🤖 Android Emulator

1. **Install Android Studio** (if not installed)

2. **Create an Android Virtual Device (AVD)**

3. **Start the emulator**

4. **Press `a` in terminal**

---

## Common Errors and Solutions

### Error: "EMFILE: too many open files"
**Solution:** Install Watchman (already done!)
```bash
brew install watchman
```

Then restart:
```bash
npm start
```

### Error: "Metro Bundler has encountered an error"
**Solution:** Clear cache
```bash
npx expo start --clear
```

### Error: "Unable to resolve module"
**Solution:** Reinstall dependencies
```bash
rm -rf node_modules
npm install
npm start
```

### Error: "Port 8081 already in use"
**Solution:** Kill the process
```bash
killall node
npm start
```

Or use a different port:
```bash
npx expo start --port 8082
```

### Can't Scan QR Code
**Solutions:**
1. Use tunnel mode: `npx expo start --tunnel`
2. Enter URL manually in Expo Go app
3. Make sure phone and computer are on same WiFi

### App Not Loading on Phone
**Solutions:**
1. Check if phone and computer are on same WiFi
2. Disable VPN if active
3. Use tunnel mode: `npx expo start --tunnel`
4. Restart Expo Go app
5. Restart your phone

---

## Still Having Issues?

### Method A: Try Web First
The web version is easiest to test:
```bash
cd ~/Desktop/Khichdi
npm start
# Wait for server, then press 'w'
```

### Method B: Use Tunnel (Works Anywhere)
```bash
npx expo start --tunnel
```
- Creates a public URL
- Works even if not on same network
- Slower but more reliable

### Method C: Check What's Running
```bash
# See if anything is blocking the port
lsof -i :8081

# Kill all Node processes
killall node

# Restart
npm start
```

---

## Verification Steps

After the server starts, you should see:

✅ QR Code displayed in terminal  
✅ "Metro waiting on exp://..."  
✅ Menu with keyboard shortcuts (a, i, w, etc.)  
✅ No error messages  

If you see errors instead:
1. Copy the full error message
2. Try the relevant solution above
3. Or do a complete reset (Fix 5)

---

## Quick Command Reference

```bash
# Start normally
npm start

# Start with cleared cache
npx expo start --clear

# Start with tunnel (public URL)
npx expo start --tunnel

# Open web
npm start
# Then press: w

# Open iOS simulator
npm start
# Then press: i

# Open Android emulator
npm start
# Then press: a

# Stop the server
# Press: Ctrl+C

# Reload app
# Press: r

# Show all commands
# Press: ?
```

---

## Alternative: Test Without Expo Go

If Expo Go isn't working, try the web version:

1. Start the server: `npm start`
2. Press `w` for web
3. Browser opens at http://localhost:8081
4. App loads (may have limited features but proves it works)

---

**Need more help?** Check the terminal output for specific error messages and match them with the solutions above.

