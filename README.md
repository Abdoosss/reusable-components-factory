# 🏭 Reusable Components Factory - Fantasy UI Edition

A stunning, reusable UI components library with vibrant fantasy-themed color palettes and smooth animations built with React, Tailwind CSS, and Framer Motion.

![Fantasy UI Components](https://img.shields.io/badge/React-19.1.1-blue) ![Tailwind CSS](https://img.shields.io/badge/TailwindCSS-Latest-38B2AC) ![Framer Motion](https://img.shields.io/badge/Framer%20Motion-Latest-FF0055)

## ✨ Features

- 🎨 **Three Gorgeous Fantasy Themes** - Royal Blue Elegance, Crimson Inferno, and Mystic Purple Dream
- 🚀 **Smooth Animations** - Powered by Framer Motion for buttery 60fps interactions
- 🔧 **Fully Reusable** - Drop-in components that work across different projects
- 🎯 **Theme-Aware** - All components automatically adapt to the active color palette
- 📱 **Responsive Design** - Works beautifully on all screen sizes
- ♿ **Accessible** - Built with accessibility best practices

## 🎨 Color Themes

### 🪄 Royal Blue Elegance
- **Primary:** Deep Navy (#0A192F)
- **Accent:** Indigo 800 (#1E3A8A)  
- **Highlight:** Sky Blue (#38BDF8)
- **Text:** Soft White (#F8FAFC)
- **Mood:** Professional, trustworthy, elegant

### 🔥 Crimson Inferno
- **Primary:** Dark Maroon (#2B0A0A)
- **Accent:** Red 800 (#991B1B)
- **Highlight:** Pinkish Red (#F43F5E)
- **Text:** Rose White (#FFF1F2)
- **Mood:** Bold, passionate, energetic

### 🌌 Mystic Purple Dream
- **Primary:** Midnight Violet (#1E1B4B)
- **Accent:** Deep Purple (#6D28D9)
- **Highlight:** Soft Lavender (#C084FC)
- **Text:** Lilac White (#FDF4FF)
- **Mood:** Creative, mystical, innovative

## 🧱 Components

### 🔘 Button
```jsx
import Button from './components/Button';

<Button 
  variant="primary" // primary | secondary | outline
  size="md"        // sm | md | lg
  icon={<Icon />}  // Optional icon
  disabled={false}
  onClick={handleClick}
>
  Click Me
</Button>
```

**Props:**
- `variant`: Button style variant
- `size`: Button size
- `icon`: Optional icon element
- `disabled`: Disable button interaction
- `onClick`: Click handler function

### ✏️ Input Field
```jsx
import Input from './components/Input';

<Input
  label="Username"
  placeholder="Enter username"
  type="text"
  required={true}
  error="Error message"
  success="Success message"
  icon={<Icon />}
  value={value}
  onChange={handleChange}
/>
```

**Props:**
- `label`: Input field label
- `placeholder`: Placeholder text
- `type`: Input type (text, email, password, etc.)
- `required`: Mark field as required
- `error`: Error message to display
- `success`: Success message to display
- `icon`: Optional icon inside input
- `disabled`: Disable input interaction

### 💳 Card
```jsx
import Card from './components/Card';

<Card 
  title="Card Title"
  image="/path/to/image.jpg"
  hoverable={true}
>
  <p>Card content goes here</p>
</Card>
```

**Props:**
- `title`: Card title
- `image`: Optional header image
- `hoverable`: Enable hover animations
- `children`: Card content

### 🪟 Modal
```jsx
import Modal from './components/Modal';

<Modal
  open={isOpen}
  onClose={handleClose}
  title="Modal Title"
  size="md" // sm | md | lg | xl
>
  <p>Modal content</p>
</Modal>
```

**Props:**
- `open`: Control modal visibility
- `onClose`: Close handler function
- `title`: Modal title
- `size`: Modal size
- `children`: Modal content

### ⚠️ Toast / Alert
```jsx
import Toast, { ToastContainer } from './components/Toast';

// Add toast to state
const addToast = (type, message) => {
  const id = Date.now();
  setToasts(prev => [...prev, { id, type, message }]);
};

// Render container
<ToastContainer toasts={toasts} removeToast={removeToast} />
```

**Toast Types:**
- `success`: Green success message
- `error`: Red error message  
- `warning`: Yellow warning message
- `info`: Theme-colored info message

## 🚀 Installation & Setup

```bash
# Clone the repository
git clone <repository-url>
cd reusable-components-factory

# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

## 🎯 Theme Switching

The theme switcher is located in the top-right corner of the demo. Click it to cycle through the three fantasy themes:

1. **Royal Blue Elegance** - Professional and trustworthy
2. **Crimson Inferno** - Bold and energetic  
3. **Mystic Purple Dream** - Creative and mystical

Themes are managed through React Context and automatically update all components in real-time with smooth transitions.

## 🏗️ Project Structure

```
src/
├── components/
│   ├── Button.jsx      # Interactive button component
│   ├── Input.jsx       # Form input with validation
│   ├── Card.jsx        # Content card with animations
│   ├── Modal.jsx       # Modal dialog component
│   └── Toast.jsx       # Toast notification system
├── context/
│   └── ThemeContext.jsx # Theme management context
├── App.jsx             # Main application component
├── main.jsx           # Application entry point
└── index.css          # Global styles and theme variables
```

## 💡 Reusable Components Factory Concept

Each component in this library is designed as a **flexible, theme-aware element** that adapts to color palettes dynamically using props and React Context. This approach enables:

- **Rapid Development** - Drop components into any project instantly
- **Consistent UI** - Unified design language across applications  
- **Easy Theming** - Switch entire app appearance with one state change
- **Maintainable Code** - Centralized styling and behavior logic
- **Scalable Architecture** - Add new themes and components effortlessly

The "Factory" concept means you can manufacture beautiful UIs by combining these pre-built, tested components rather than building from scratch every time.

## 🎨 Customization

### Adding New Themes

1. Add your theme to `src/context/ThemeContext.jsx`:

```jsx
export const themes = {
  // ... existing themes
  ocean: {
    name: 'Ocean Depths',
    primary: '#0F172A',
    accent: '#0EA5E9', 
    highlight: '#38BDF8',
    text: '#F1F5F9',
    gradient: 'from-slate-900 via-sky-900 to-blue-800',
    shadow: 'shadow-sky-500/20',
    glow: 'shadow-sky-400/50',
  },
};
```

2. Add corresponding CSS variables in `src/index.css`:

```css
[data-theme="ocean"] {
  --theme-primary: #0F172A;
  --theme-accent: #0EA5E9;
  --theme-highlight: #38BDF8;
  --theme-text: #F1F5F9;
}
```

### Creating New Components

Follow the established patterns:
- Use `useTheme()` hook for theme access
- Implement Framer Motion animations
- Support common props (className, disabled, etc.)
- Include proper TypeScript/PropTypes definitions

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-component`)
3. Commit your changes (`git commit -m 'Add amazing component'`)
4. Push to the branch (`git push origin feature/amazing-component`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🌟 Acknowledgments

- **React** - UI library foundation
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Animation library
- **Vite** - Build tool and development server

---

**Built with ❤️ for the developer community**

*Transform your UI development with reusable, beautiful, and animated components!* ✨