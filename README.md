# ☀️ Sunday Morning Matcha - Cafe Finder

A warm, cozy café finder with a Pinterest-aesthetic design featuring soft tones, interactive animations, and delightful micro-interactions.

## ✨ Features

### Design Aesthetic
- **Color Palette**: Beige, oat, sage, and muted terracotta tones
- **Polaroid-style Cards**: Rounded corners with soft shadows
- **Paper Texture Overlay**: Subtle grain effect for warmth
- **Typography**: Clean handwritten headlines with soft rounded body text

### Interactive Elements
- 🎭 **Swipeable Cards**: Tinder-style interface with drag-to-swipe
- 🎊 **Confetti Animation**: Cinnamon-powder-like dots when saving cafés
- 💖 **Heart Explosion**: Coffee beans burst when you save a favorite
- 📳 **Haptic Vibration**: Visual vibration effect on interactions
- 🎯 **Parallax Effect**: Subtle 3D movement following mouse
- 💡 **Hover Tooltips**: Shows review count on rating hover
- ☕ **Loading Animation**: Coffee cup filling progress indicator

### Vibe Check Tags
Each café shows floating tags like:
- ✨ good lighting
- ✨ cozy nooks
- ✨ plant paradise
- ✨ aesthetic vibes

### Recipe Book
Your saved cafés appear in a beautiful grid layout styled like a recipe book with:
- Polaroid-style cards
- Hover animations
- All café details preserved

## 🚀 Getting Started

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

### First Run

1. Open the app in your browser (usually `http://localhost:5173`)
2. Click "Start Browsing ✨" to begin
3. The app will show demo cafés with beautiful mock data

### How to Use

1. **Browse Cafés**: View cafés one at a time with photos, ratings, and vibes
2. **Swipe Right** (or click ❤️): Save cafés you love
3. **Swipe Left** (or click ✕): Skip cafés
4. **View Saved**: Click the book icon to see your saved cafés
5. **Refresh**: Click the refresh icon to reload cafés

## 🎨 Design Details

### Color System
- **Oat**: `#faf9f7` → `#c2b199` (warm neutrals)
- **Sage**: `#f7f8f6` → `#7f8f77` (soft greens)
- **Terracotta**: `#faf5f3` → `#b87565` (muted warm clay)

### Animations
- Floating elements with staggered delays
- Smooth card transitions with physics-based drag
- Confetti particles with radial spread
- Coffee bean explosions on save
- Progress indicators with custom timing

### Typography Hierarchy
- **Headlines**: Pacifico (handwritten style)
- **Body**: Nunito (soft rounded)
- **Labels**: Arial uppercase (clean technical)

## 🛠️ Tech Stack

- **React 18**: Modern hooks-based architecture
- **Vite**: Lightning-fast dev server and build tool
- **Tailwind CSS**: Utility-first styling with custom theme
- **Lucide React**: Beautiful icon library
- **CSS Animations**: Custom keyframes for smooth effects

## 📦 Project Structure

```
Cafe-Finder/
├── src/
│   ├── App.jsx          # Main component with all features
│   ├── main.jsx         # React entry point
│   └── index.css        # Global styles + animations
├── index.html           # HTML template
├── package.json         # Dependencies
├── tailwind.config.js   # Custom theme configuration
├── vite.config.js       # Vite configuration
└── README.md           # This file
```

## 🎯 Key Components

### Confetti Component
Renders cinnamon-powder-like dots that spread radially when you save a café.

### LoadingCup Component  
Animated coffee cup that fills up as a loading indicator.

### HeartExplosion Component
Coffee beans that burst outward when saving favorites.

### VibeTag Component
Floating aesthetic badges showing café characteristics.

### RatingTooltip Component
Hover effect showing review count on ratings.

## 🌟 Customization

### Adding Real Café Data

Replace the mock data in the `fetchCafes` function with Google Places API calls:

```javascript
const fetchCafes = async (lat, lng) => {
  const response = await fetch(
    `https://maps.googleapis.com/maps/api/place/nearbysearch/json?location=${lat},${lng}&radius=1500&type=cafe&key=${apiKey}`
  );
  const data = await response.json();
  setCafes(data.results);
};
```

### Adjusting Colors

Edit [tailwind.config.js](tailwind.config.js) to customize the color palette:

```javascript
colors: {
  oat: { /* your custom shades */ },
  sage: { /* your custom shades */ },
  terracotta: { /* your custom shades */ },
}
```

### Modifying Animations

Edit [src/index.css](src/index.css) to adjust animation timings:

```css
@keyframes yourAnimation {
  /* custom keyframes */
}
```

## 📱 Responsive Design

The app is fully responsive and works beautifully on:
- 📱 Mobile devices (320px+)
- 📱 Tablets (768px+)
- 💻 Laptops (1024px+)
- 🖥️ Desktops (1440px+)

## 🐛 Troubleshooting

### Styles not loading?
```bash
npm install -D tailwindcss postcss autoprefixer
```

### Icons not showing?
```bash
npm install lucide-react
```

### Animations choppy?
Enable hardware acceleration in your browser settings.

## 📄 License

This project is open source and available under the MIT License.

## 🙏 Credits

- Design inspiration: Pinterest aesthetic culture
- Icons: Lucide React
- Fonts: Google Fonts (Nunito, Pacifico)
- Images: Unsplash (sample images)

---

Made with ☕ and ✨

Enjoy finding your perfect cozy corner!