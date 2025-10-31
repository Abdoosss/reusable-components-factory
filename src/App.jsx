import { useState } from 'react';
import { motion } from 'framer-motion';
import { ThemeProvider, useTheme, themes } from './context/ThemeContext';
import Button from './components/Button';
import Input from './components/Input';
import Card from './components/Card';
import Modal from './components/Modal';
import Toast from './components/Toast';

// Theme Switcher Component
const ThemeSwitcher = () => {
  const { currentTheme, switchTheme, theme } = useTheme();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative">
      <Button
        variant="secondary"
        size="sm"
        onClick={() => setIsOpen(!isOpen)}
        className="relative z-50"
      >
        <span className="w-3 h-3 rounded-full bg-gradient-to-r from-blue-400 to-purple-400 mr-2"></span>
        {theme.name}
        <span className={`ml-2 transition-transform text-sm ${isOpen ? 'rotate-180' : ''}`}>
          ▼
        </span>
      </Button>

      {isOpen && (
        <>
          {/* Backdrop */}
          <div 
            className="fixed inset-0 z-40" 
            onClick={() => setIsOpen(false)}
          />
          
          {/* Dropdown */}
          <motion.div
            className="absolute top-full mt-2 right-0 w-64 backdrop-blur-sm bg-white/10 border border-white/20 rounded-xl p-2 z-50"
            initial={{ opacity: 0, y: -10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.95 }}
          >
            {Object.entries(themes).map(([key, themeOption]) => (
              <button
                key={key}
                onClick={() => {
                  switchTheme(key);
                  setIsOpen(false);
                }}
                className={`
                  w-full flex items-center gap-3 p-3 rounded-lg transition-all duration-200
                  ${currentTheme === key ? 'bg-white/20' : 'hover:bg-white/10'}
                  text-left
                `}
              >
                <div 
                  className="w-4 h-4 rounded-full bg-gradient-to-r"
                  style={{
                    background: key === 'royal' ? 'linear-gradient(135deg, #3b82f6, #0ea5e9)' :
                               key === 'crimson' ? 'linear-gradient(135deg, #dc2626, #f43f5e)' :
                               'linear-gradient(135deg, #9333ea, #a855f7)'
                  }}
                />
                <div>
                  <div className="text-sm font-medium text-white">
                    {themeOption.name}
                  </div>
                  <div className="text-xs text-white/60">
                    {key === 'royal' && 'Professional & Elegant'}
                    {key === 'crimson' && 'Bold & Energetic'}
                    {key === 'mystic' && 'Creative & Mystical'}
                  </div>
                </div>
              </button>
            ))}
          </motion.div>
        </>
      )}
    </div>
  );
};

// Demo Content Component
const DemoContent = () => {
  const [modalOpen, setModalOpen] = useState(false);
  const [toasts, setToasts] = useState([]);
  const [inputValue, setInputValue] = useState('');
  const [inputError, setInputError] = useState('');

  const addToast = (type, message) => {
    const id = Date.now();
    const newToast = { id, type, message };
    setToasts(prev => [...prev, newToast]);
  };

  const removeToast = (id) => {
    setToasts(prev => prev.filter(toast => toast.id !== id));
  };

  const handleInputChange = (e) => {
    const value = e.target.value;
    setInputValue(value);
    
    if (value.length > 0 && value.length < 3) {
      setInputError('Must be at least 3 characters');
    } else {
      setInputError('');
    }
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center space-y-4">
        <h1 className="text-5xl font-bold text-white mb-2">
          Reusable Components Factory
        </h1>
        <p className="text-xl text-white/80">
          Fantasy UI Edition - Beautiful, Animated, Theme-Aware Components
        </p>
        <div className="w-24 h-1 bg-gradient-to-r from-white/50 to-white/80 mx-auto rounded-full" />
      </div>

      {/* Buttons Section */}
      <Card title="Interactive Buttons">
        <div className="space-y-6">
          {/* Basic Variants */}
          <div>
            <h4 className="text-white/80 mb-3">Basic Variants</h4>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Button 
                variant="primary" 
                size="lg"
                onClick={() => addToast('success', 'Primary button clicked!')}
              >
                Primary Large
              </Button>
              <Button 
                variant="secondary" 
                size="md"
                onClick={() => addToast('info', 'Secondary button clicked!')}
              >
                Secondary Medium
              </Button>
              <Button 
                variant="outline" 
                size="sm"
                onClick={() => addToast('warning', 'Outline button clicked!')}
              >
                Outline Small
              </Button>
            </div>
          </div>
          
          {/* With Icons and States */}
          <div>
            <h4 className="text-white/80 mb-3">Icons & States</h4>
            <div className="flex flex-wrap gap-4">
              <Button 
                variant="primary"
                onClick={() => addToast('success', 'Action completed!')}
              >
                Action Button
              </Button>
              <Button 
                variant="secondary"
                onClick={() => addToast('info', 'Secondary action!')}
              >
                Secondary Action
              </Button>
              <Button 
                variant="outline"
                loading={true}
                onClick={() => {}}
              >
                Loading...
              </Button>
              <Button 
                variant="primary"
                disabled
              >
                Disabled
              </Button>
            </div>
          </div>
          
          {/* Sizes */}
          <div>
            <h4 className="text-white/80 mb-3">Sizes</h4>
            <div className="flex flex-wrap items-center gap-4">
              <Button size="xs" variant="outline">Extra Small</Button>
              <Button size="sm" variant="outline">Small</Button>
              <Button size="md" variant="outline">Medium</Button>
              <Button size="lg" variant="outline">Large</Button>
              <Button size="xl" variant="outline">Extra Large</Button>
            </div>
          </div>
          
          {/* Full Width */}
          <div>
            <h4 className="text-white/80 mb-3">Full Width</h4>
            <Button 
              variant="primary"
              fullWidth
              onClick={() => addToast('success', 'Full width button clicked!')}
            >
              Full Width Button
            </Button>
          </div>
        </div>
      </Card>

      {/* Input Fields Section */}
      <Card title="Input Fields">
        <div className="space-y-6">
          {/* Basic Inputs */}
          <div>
            <h4 className="text-white/80 mb-3">Basic Inputs</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input
                label="Username"
                placeholder="Enter your username"
                value={inputValue}
                onChange={handleInputChange}
                error={inputError}
                required
                helperText="Username must be at least 3 characters"
              />
              <Input
                label="Email"
                type="email"
                placeholder="your@email.com"
                success={inputValue.includes('@') ? 'Valid email format' : ''}
              />
            </div>
          </div>
          
          {/* Password with Toggle */}
          <div>
            <h4 className="text-white/80 mb-3">Password Field</h4>
            <Input
              label="Password"
              type="password"
              placeholder="Enter secure password"
              helperText="Password will be hidden automatically"
              maxLength={20}
            />
          </div>
          
          {/* Different Sizes */}
          <div>
            <h4 className="text-white/80 mb-3">Sizes</h4>
            <div className="space-y-3">
              <Input
                size="sm"
                placeholder="Small input"
              />
              <Input
                size="md"
                placeholder="Medium input (default)"
              />
              <Input
                size="lg"
                placeholder="Large input"
              />
            </div>
          </div>
          
          {/* States */}
          <div>
            <h4 className="text-white/80 mb-3">States</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input
                label="Disabled Input"
                placeholder="This is disabled"
                disabled
                value="Cannot edit this"
              />
              <Input
                label="Read Only"
                placeholder="Read only field"
                readOnly
                value="Read only value"
              />
            </div>
          </div>
        </div>
      </Card>

      {/* Cards Section */}
      <div className="space-y-6">
        <h2 className="text-2xl font-bold text-white">Card Variants</h2>
        
        {/* Basic Cards */}
        <div>
          <h4 className="text-white/80 mb-3">Basic Cards</h4>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card title="Design System">
              <p className="text-white/80 mb-4">
                Beautiful, consistent components with smooth animations and theme support.
              </p>
              <Button 
                variant="outline" 
                size="sm"
                onClick={() => addToast('info', 'Design system activated!')}
              >
                Learn More
              </Button>
            </Card>
            
            <Card title="Performance">
              <p className="text-white/80 mb-4">
                Optimized with Framer Motion for buttery smooth 60fps animations.
              </p>
              <Button 
                variant="primary" 
                size="sm"
                onClick={() => addToast('success', 'Performance optimized!')}
              >
                Benchmark
              </Button>
            </Card>
            
            <Card title="Reusable">
              <p className="text-white/80 mb-4">
                Drop-in components that work across different projects and themes.
              </p>
              <Button 
                variant="secondary" 
                size="sm"
                onClick={() => addToast('info', 'Components ready to use!')}
              >
                Get Started
              </Button>
            </Card>
          </div>
        </div>
        
        {/* Product Card */}
        <div>
          <h4 className="text-white/80 mb-3">Product Card</h4>
          <div className="max-w-sm">
            <Card
              variant="product"
              title="Fantasy UI Kit"
              description="Complete set of beautiful, animated components for modern web applications."
              price="49.99"
              originalPrice="79.99"
              discount="37"
              rating={5}
              reviews={128}
              tags={['React', 'Tailwind', 'Framer Motion']}
              actions={
                <Button size="sm" variant="primary" fullWidth>
                  Add to Cart
                </Button>
              }
            />
          </div>
        </div>
        
        {/* Profile Card */}
        <div>
          <h4 className="text-white/80 mb-3">Profile Card</h4>
          <div className="max-w-sm">
            <Card
              variant="profile"
              name="Alex Johnson"
              role="Senior UI/UX Designer"
              avatar="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face"
              email="alex@example.com"
              phone="+1 (555) 123-4567"
              location="San Francisco, CA"
              tags={['Design', 'Figma', 'React']}
              actions={
                <div className="flex gap-2">
                  <Button size="sm" variant="primary">Connect</Button>
                  <Button size="sm" variant="outline">Message</Button>
                </div>
              }
            />
          </div>
        </div>
        
        {/* Article Card */}
        <div>
          <h4 className="text-white/80 mb-3">Article Card</h4>
          <div className="max-w-md">
            <Card
              variant="article"
              title="Building Modern UI Components"
              subtitle="A comprehensive guide to creating reusable components"
              description="Learn how to build beautiful, accessible, and performant UI components using modern web technologies."
              author="Sarah Chen"
              date="Dec 15, 2024"
              category="Tutorial"
              tags={['React', 'Components', 'Design System']}
              actions={
                <Button size="sm" variant="outline">
                  Read More
                </Button>
              }
            />
          </div>
        </div>
      </div>

      {/* Modal Section */}
      <Card title="Modal Dialog">
        <div className="space-y-4">
          <p className="text-white/80">
            Animated modal with backdrop blur and theme-aware styling.
          </p>
          <Button 
            variant="primary"
            onClick={() => setModalOpen(true)}
          >
            Open Modal
          </Button>
        </div>
      </Card>

      {/* Toast Section */}
      <Card title="Toast Notifications">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <Button 
            variant="outline" 
            size="sm"
            onClick={() => addToast('success', 'Operation completed successfully!')}
          >
            Success
          </Button>
          <Button 
            variant="outline" 
            size="sm"
            onClick={() => addToast('error', 'Something went wrong!')}
          >
            Error
          </Button>
          <Button 
            variant="outline" 
            size="sm"
            onClick={() => addToast('warning', 'Please check your input!')}
          >
            Warning
          </Button>
          <Button 
            variant="outline" 
            size="sm"
            onClick={() => addToast('info', 'Here is some helpful information!')}
          >
            Info
          </Button>
        </div>
      </Card>

      {/* Modal Component */}
      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title="Fantasy Modal"
        size="md"
      >
        <div className="space-y-4">
          <p className="text-white/80">
            This is a beautiful modal dialog with smooth animations, backdrop blur, 
            and theme-aware styling. It supports different sizes and can contain any content.
          </p>
          
          <div className="space-y-3">
            <Input
              label="Modal Input"
              placeholder="Type something magical..."
            />
            
            <div className="flex gap-3 justify-end">
              <Button 
                variant="secondary"
                onClick={() => setModalOpen(false)}
              >
                Cancel
              </Button>
              <Button 
                variant="primary"
                onClick={() => {
                  addToast('success', 'Modal action completed!');
                  setModalOpen(false);
                }}
              >
                Confirm
              </Button>
            </div>
          </div>
        </div>
      </Modal>

      {/* Toast Container */}
      <div className="fixed top-4 right-4 z-[9999] space-y-2 pointer-events-none">
        {toasts.map((toast) => (
          <Toast
            key={toast.id}
            {...toast}
            onClose={() => removeToast(toast.id)}
          />
        ))}
      </div>
    </div>
  );
};

// Main App Component
function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
}

const AppContent = () => {
  const { theme } = useTheme();

  return (
    <div className={`min-h-screen bg-gradient-to-br ${theme.colors.primary} transition-all duration-700`}>
      {/* Animated background particles */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        {[...Array(15)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 rounded-full bg-white/10"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -100, 0],
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      {/* Header */}
      <header className="relative z-40 p-6">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-white/20 to-white/10 flex items-center justify-center backdrop-blur-sm">
              <span className="text-white text-xl font-bold">CF</span>
            </div>
            <div>
              <h1 className="text-xl font-bold text-white">
                Components Factory
              </h1>
              <p className="text-sm text-white/60">Fantasy UI Edition</p>
            </div>
          </div>
          
          <ThemeSwitcher />
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-30 max-w-7xl mx-auto px-6 pb-12">
        <div className="backdrop-blur-xl bg-white/5 rounded-3xl p-8 border border-white/10 shadow-2xl">
          <DemoContent />
        </div>
      </main>
    </div>
  );
};

export default App;