# Animated Resume Website

An interactive, animated personal resume website with cursor-reactive rotating symbols and smooth transitions.

## Features

- 🎯 **Cursor-Reactive Icons** - Icons rotate to follow your cursor position
- ✨ **Smooth Animations** - Powered by GSAP and Framer Motion
- 🎨 **Modern Design** - Beautiful gradient backgrounds and glassmorphism effects
- 📱 **Responsive Layout** - Works on all device sizes
- 🚀 **Fast Performance** - Built with Vite and optimized animations
- 💫 **Interactive UI** - Hover effects, scale animations, and dynamic content

## Tech Stack

- **React** - UI framework
- **Vite** - Build tool and dev server
- **GSAP** - Advanced animation library
- **Framer Motion** - React animation library
- **TailwindCSS** - Utility-first CSS framework
- **Lucide React** - Beautiful icon library

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

The site will open at `http://localhost:3000`

### Build for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## Customization

### Update Your Information

Edit the `sections` array in `src/App.jsx` to customize:
- Section names
- Icons
- Colors
- Content (title, description, details)

### Change Colors

Modify the color scheme in:
- `tailwind.config.js` - Theme colors
- `src/App.jsx` - Individual section colors

### Add More Sections

Add new objects to the `sections` array with:
```javascript
{
  id: 'unique-id',
  name: 'Section Name',
  icon: IconComponent,
  color: '#hexcolor',
  content: {
    title: 'Title',
    description: 'Description',
    details: ['Detail 1', 'Detail 2', ...]
  }
}
```

## Animation Features

- **Rotation** - Icons rotate to face cursor position using `Math.atan2`
- **Proximity Scale** - Icons scale up when cursor is nearby
- **Glow Effect** - Dynamic glow based on cursor distance
- **Smooth Transitions** - GSAP handles all rotation and scale animations
- **Content Transitions** - Framer Motion animates content changes with 3D effects

## Browser Support

Works on all modern browsers that support:
- CSS Grid
- CSS Custom Properties
- ES6+ JavaScript
- requestAnimationFrame

## License

MIT License - Feel free to use this for your own portfolio!

## Credits

Created with ❤️ using modern web technologies
