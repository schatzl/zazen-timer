# Zazen Timer

A simple meditation timer for Zazen practice with support for multiple rounds and Kinhin (walking meditation).

## Features

- Configurable Zazen and Kinhin durations
- Multiple rounds with preparation and return times
- Traditional acoustic signals (Han and Gong)
- Custom sound support (mp3, m4a, wav, aac)
- Bilingual (German / English)
- Works offline (PWA)
- Installable on iOS and Android

## Development

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Deployment to GitHub Pages

1. Create a new repository on GitHub named `zen-timer-pwa`

2. Push this project:
```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/schatzl/zen-timer-pwa.git
git push -u origin main
```

3. Build the project:
```bash
npm run build
```

4. Deploy to GitHub Pages:
```bash
# Option A: Manual
# Copy contents of dist/ to gh-pages branch

# Option B: Using gh-pages package
npm install -D gh-pages
npx gh-pages -d dist
```

5. Enable GitHub Pages in repository settings:
   - Go to Settings → Pages
   - Source: Deploy from a branch
   - Branch: gh-pages / root

The app will be available at: `https://schatzl.github.io/zen-timer-pwa/`

## PWA Installation

### iOS (Safari)
1. Open the app URL in Safari
2. Tap the Share button
3. Select "Add to Home Screen"

### Android (Chrome)
1. Open the app URL in Chrome
2. Tap the menu (three dots)
3. Select "Add to Home screen"

## License

BSD 2-Clause License – Markus Schatzl (code@schatzl.studio)
