# 🍰 Kurtos Journey Page

A beautiful, interactive journey page for Kurtos (chimney cakes) built with React and TailwindCSS. This project tells the story of Kurtos from airline years to becoming a beloved bakery in Islamabad.

## ✨ Features

- **Interactive Storytelling**: Scroll through the complete Kurtos journey
- **Beautiful Animations**: Smooth parallax effects and scroll-triggered animations
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile
- **Custom Branding**: Uses Kurtos color palette and Paisley Cupcake font
- **Video Integration**: Background videos for immersive experience
- **Modern UI**: Glass-morphism effects and elegant styling

## 🎯 Sections

1. **Hero Section** - Introduction with chimney cake baking video
2. **Airline Years** - Story of working with Emirates Airlines
3. **The Discovery** - Finding Kurtos on European street corners
4. **First Bite** - The moment that sparked the dream
5. **Bringing It Home** - Launching in Islamabad
6. **Brand Today** - Current Kurtos bakery with final CTA

## 🚀 Quick Start

### Prerequisites

Make sure you have the following installed:
- **Node.js** (version 14 or higher)
- **npm** (comes with Node.js)

### Installation

1. **Clone or download this project**
   ```bash
   git clone <repository-url>
   cd Kurtos
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```
   
   **Alternative**: If you prefer using requirements.txt:
   ```bash
   # Install dependencies from requirements.txt
   npm install $(cat requirements.txt | grep -v '^#' | grep -v '^$' | tr '\n' ' ')
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

4. **Open your browser**
   - Go to `http://localhost:3000`
   - You should see the Kurtos Journey Page!

## 📦 Dependencies

### Core Dependencies
The project uses the following main dependencies:

- **React 18.2.0** - UI library for building the interface
- **React DOM 18.2.0** - React rendering for web browsers
- **React Scripts 5.0.1** - Build tools and development server
- **TailwindCSS 3.3.0** - Utility-first CSS framework
- **Autoprefixer 10.4.14** - CSS vendor prefixing
- **PostCSS 8.4.24** - CSS processing tool

### Development Dependencies
- **Testing Library** - For component testing
- **Web Vitals** - Performance monitoring

### Requirements File
A `requirements.txt` file is included that lists all dependencies with their versions. This is useful for:
- **Version Control**: Ensuring consistent dependency versions
- **Team Collaboration**: All developers use the same package versions
- **Deployment**: Easy setup on different environments
- **Documentation**: Clear overview of what the project needs

## 📁 Project Structure

```
Kurtos/
├── public/                          # Static assets
│   ├── chimney_cake.mp4            # Hero section video
│   ├── european_street_corner.mp4  # Discovery section video
│   ├── man eating cake.mp4         # First Bite section video
│   ├── bringing it home (2).mp4    # Bringing Home section video
│   ├── paper-plane-stock-animation-96646-854x480.gif  # Airline Years GIF
│   ├── kurtos                      # Brand Today section image
│   ├── Paisley Cupcake.ttf         # Custom font
│   └── index.html                  # Main HTML file
├── src/
│   ├── components/                 # React components
│   │   ├── HeroSection.js         # Hero section
│   │   ├── AirlineYears.js        # Airline years story
│   │   ├── Discovery.js           # European discovery
│   │   ├── FirstBite.js           # First bite moment
│   │   ├── BringingHome.js        # Islamabad launch
│   │   └── BrandToday.js          # Current brand
│   ├── App.js                     # Main app component
│   ├── index.js                   # App entry point
│   └── index.css                  # Global styles
├── package.json                   # Project dependencies
├── requirements.txt               # Dependencies list
├── tailwind.config.js            # TailwindCSS configuration
└── README.md                     # This file
```

## 🎨 Customization

### Colors
The project uses a custom Kurtos color palette defined in `tailwind.config.js`:
- **Kurtos**: Warm golds and browns
- **Warm**: Cream and beige tones
- **Cocoa**: Rich brown shades

### Fonts
- **Paisley Cupcake**: Custom script font for headings
- **Georgia**: Serif font for body text

### Replacing Media Files
To replace videos or images:

1. **Videos**: Replace files in `public/` folder
   - `chimney_cake.mp4` - Hero background
   - `european_street_corner.mp4` - Discovery background
   - `man eating cake.mp4` - First Bite section
   - `bringing it home (2).mp4` - Bringing Home background

2. **Images**: Replace files in `public/` folder
   - `kurtos` - Brand Today section image
   - `paper-plane-stock-animation-96646-854x480.gif` - Airline Years animation

3. **Update references** in the corresponding component files

### Modifying Content
Edit text content in the component files:
- `src/components/HeroSection.js` - Hero text and CTA
- `src/components/AirlineYears.js` - Airline story
- `src/components/Discovery.js` - European discovery story
- `src/components/FirstBite.js` - First bite story
- `src/components/BringingHome.js` - Islamabad launch story
- `src/components/BrandToday.js` - Current brand story and contact info

## 🛠️ Available Scripts

- `npm start` - Runs the app in development mode
- `npm test` - Launches the test runner
- `npm run build` - Builds the app for production
- `npm run eject` - Ejects from Create React App (not recommended)

## 📱 Responsive Design

The page is fully responsive and works on:
- **Desktop**: Full experience with all animations
- **Tablet**: Optimized layout for medium screens
- **Mobile**: Touch-friendly design with simplified animations

## 🎭 Animations

- **Parallax Scrolling**: Background elements move at different speeds
- **Scroll-triggered**: Animations activate as you scroll
- **Floating Elements**: Subtle floating animations
- **Glass Effects**: Modern glass-morphism styling

## 🔧 Troubleshooting

### Common Issues

1. **Port 3000 already in use**
   ```bash
   # Kill the process using port 3000
   lsof -ti:3000 | xargs kill -9
   # Or use a different port
   PORT=3001 npm start
   ```

2. **Videos not loading**
   - Check file names match exactly (including spaces)
   - Ensure video files are in the `public/` folder
   - Check browser console for errors

3. **Font not loading**
   - Verify `Paisley Cupcake.ttf` is in the `public/` folder
   - Check the font path in `public/index.html`

4. **Styling issues**
   - Run `npm install` to ensure all dependencies are installed
   - Clear browser cache and restart development server

5. **Dependency issues**
   - Check `requirements.txt` for correct versions
   - Delete `node_modules` and `package-lock.json`, then run `npm install`
   - Ensure Node.js version is 14 or higher

### Performance Tips

- **Optimize videos**: Compress large video files for faster loading
- **Image optimization**: Use WebP format for better compression
- **Lazy loading**: Consider implementing lazy loading for videos

## 📞 Contact Information

**Kurtos Bakery**
- **Location**: Shop #5, Mosaic District, I-8 Markaz, Islamabad
- **Phone**: 0317 5818580

## 📄 License

This project is created for Kurtos Bakery. All rights reserved.

## 🤝 Contributing

1. Fork the project
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📝 Changelog

### Version 1.0.0
- Initial release
- Complete journey page with 6 sections
- Responsive design
- Video integration
- Custom branding

---

**Made with ❤️ for Kurtos Bakery** 