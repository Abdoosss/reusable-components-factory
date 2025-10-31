# 🚀 Quick Start Guide

## Basic Usage

### 1. Import Components

```jsx
// Individual imports
import Button from './components/Button';
import Input from './components/Input';
import Card from './components/Card';
import Modal from './components/Modal';
import Toast from './components/Toast';

// Or bulk import
import { Button, Input, Card, Modal, Toast } from './components';
```

### 2. Setup Theme Provider

```jsx
import { ThemeProvider } from './context/ThemeContext';

function App() {
  return (
    <ThemeProvider>
      <YourApp />
    </ThemeProvider>
  );
}
```

### 3. Use Components

```jsx
import { useState } from 'react';
import { useTheme } from './context/ThemeContext';
import { Button, Input, Card, Modal } from './components';

function MyComponent() {
  const { theme, switchTheme } = useTheme();
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <div>
      {/* Theme Switcher */}
      <Button onClick={() => switchTheme('crimson')}>
        Switch to Crimson Theme
      </Button>

      {/* Form */}
      <Card title="User Registration">
        <Input
          label="Username"
          placeholder="Enter username"
          icon={<span>👤</span>}
          required
        />
        <Input
          label="Email"
          type="email"
          placeholder="your@email.com"
          icon={<span>📧</span>}
        />
        <Button variant="primary" onClick={() => setModalOpen(true)}>
          Register
        </Button>
      </Card>

      {/* Modal */}
      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title="Registration Complete"
      >
        <p>Welcome to our platform!</p>
      </Modal>
    </div>
  );
}
```

## Component Props Reference

### Button
```jsx
<Button
  variant="primary"    // primary | secondary | outline
  size="md"           // sm | md | lg
  icon={<Icon />}     // React element
  disabled={false}    // boolean
  onClick={handler}   // function
  className=""        // string
>
  Button Text
</Button>
```

### Input
```jsx
<Input
  label="Field Label"     // string
  placeholder="..."       // string
  type="text"            // text | email | password | etc.
  required={false}       // boolean
  disabled={false}       // boolean
  error="Error message"  // string
  success="Success msg"  // string
  icon={<Icon />}        // React element
  value={value}          // string
  onChange={handler}     // function
/>
```

### Card
```jsx
<Card
  title="Card Title"     // string
  image="/path/img.jpg"  // string (optional)
  hoverable={true}       // boolean
  className=""           // string
>
  Card content here
</Card>
```

### Modal
```jsx
<Modal
  open={isOpen}          // boolean
  onClose={handler}      // function
  title="Modal Title"    // string
  size="md"             // sm | md | lg | xl
  className=""          // string
>
  Modal content
</Modal>
```

### Toast
```jsx
<Toast
  type="success"        // success | error | warning | info
  message="Toast text"  // string
  onClose={handler}     // function
  duration={3000}       // number (ms) or 0 for persistent
  position="top-right"  // top-right | top-left | bottom-right | etc.
/>
```

## Theme Customization

### Available Themes
- `royal` - Royal Blue Elegance
- `crimson` - Crimson Inferno  
- `mystic` - Mystic Purple Dream

### Switch Themes Programmatically
```jsx
const { switchTheme } = useTheme();

// Switch to different theme
switchTheme('crimson');
switchTheme('mystic');
switchTheme('royal');
```

### Access Current Theme
```jsx
const { theme, currentTheme } = useTheme();

console.log(currentTheme); // 'royal', 'crimson', or 'mystic'
console.log(theme.primary); // Current theme's primary color
```

## Animation Customization

All components use Framer Motion. You can customize animations by passing motion props:

```jsx
<Button
  whileHover={{ scale: 1.1 }}
  whileTap={{ scale: 0.9 }}
  transition={{ duration: 0.2 }}
>
  Custom Animation
</Button>
```

## Styling Customization

Components accept `className` prop for additional styling:

```jsx
<Card className="my-custom-class shadow-2xl">
  Custom styled card
</Card>
```

Use Tailwind classes or custom CSS to override default styles.

## Best Practices

1. **Always wrap your app with ThemeProvider**
2. **Use the useTheme hook to access theme data**
3. **Prefer semantic variants over custom styling**
4. **Test components in all three themes**
5. **Use consistent spacing with Tailwind classes**
6. **Leverage the built-in animations rather than overriding**

## Common Patterns

### Form with Validation
```jsx
const [formData, setFormData] = useState({});
const [errors, setErrors] = useState({});

<Card title="Contact Form">
  <Input
    label="Name"
    value={formData.name}
    onChange={(e) => setFormData({...formData, name: e.target.value})}
    error={errors.name}
    required
  />
  <Button variant="primary" onClick={handleSubmit}>
    Submit
  </Button>
</Card>
```

### Toast Notifications
```jsx
const [toasts, setToasts] = useState([]);

const addToast = (type, message) => {
  const id = Date.now();
  setToasts(prev => [...prev, { id, type, message }]);
};

const removeToast = (id) => {
  setToasts(prev => prev.filter(toast => toast.id !== id));
};

// Render toasts
{toasts.map(toast => (
  <Toast key={toast.id} {...toast} onClose={() => removeToast(toast.id)} />
))}
```

### Responsive Layout
```jsx
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
  <Card title="Card 1">Content</Card>
  <Card title="Card 2">Content</Card>
  <Card title="Card 3">Content</Card>
</div>
```