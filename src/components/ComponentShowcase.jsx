import { useState } from 'react';
import { motion } from 'framer-motion';
import { useTheme } from '../context/ThemeContext';
import Button from './Button';
import Input from './Input';
import Card from './Card';
import Modal from './Modal';
import Toast from './Toast';

const ComponentShowcase = () => {
  const { theme } = useTheme();
  const [activeComponent, setActiveComponent] = useState('button');
  
  const components = {
    button: {
      title: '🔘 Button Component',
      description: 'Interactive buttons with multiple variants, sizes, and animations',
      demo: <ButtonDemo />,
      code: `<Button 
  variant="primary" 
  size="md"
  icon={<span>🚀</span>}
  onClick={handleClick}
>
  Click Me
</Button>`
    },
    input: {
      title: '✏️ Input Component', 
      description: 'Form inputs with validation, icons, and smooth focus animations',
      demo: <InputDemo />,
      code: `<Input
  label="Username"
  placeholder="Enter username"
  icon={<span>👤</span>}
  required
  error="This field is required"
/>`
    },
    card: {
      title: '💳 Card Component',
      description: 'Content cards with hover effects and gradient backgrounds',
      demo: <CardDemo />,
      code: `<Card 
  title="Amazing Card"
  hoverable={true}
>
  <p>Your content here</p>
</Card>`
    },
    modal: {
      title: '🪟 Modal Component',
      description: 'Animated modal dialogs with backdrop blur and theme awareness',
      demo: <ModalDemo />,
      code: `<Modal
  open={isOpen}
  onClose={handleClose}
  title="Modal Title"
  size="md"
>
  <p>Modal content</p>
</Modal>`
    },
    toast: {
      title: '⚠️ Toast Component',
      description: 'Notification toasts with auto-dismiss and slide animations',
      demo: <ToastDemo />,
      code: `<Toast
  type="success"
  message="Operation completed!"
  onClose={handleClose}
  duration={3000}
/>`
    }
  };

  return (
    <div className="space-y-6">
      {/* Component Navigation */}
      <div className="flex flex-wrap gap-2">
        {Object.entries(components).map(([key, component]) => (
          <Button
            key={key}
            variant={activeComponent === key ? 'primary' : 'outline'}
            size="sm"
            onClick={() => setActiveComponent(key)}
          >
            {component.title.split(' ')[0]} {component.title.split(' ')[1]}
          </Button>
        ))}
      </div>

      {/* Active Component Display */}
      <motion.div
        key={activeComponent}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        <Card title={components[activeComponent].title}>
          <div className="space-y-6">
            <p className={`text-[${theme.text}]/80`}>
              {components[activeComponent].description}
            </p>
            
            {/* Live Demo */}
            <div className="space-y-4">
              <h4 className={`text-lg font-semibold text-[${theme.text}]`}>
                Live Demo
              </h4>
              <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                {components[activeComponent].demo}
              </div>
            </div>
            
            {/* Code Example */}
            <div className="space-y-4">
              <h4 className={`text-lg font-semibold text-[${theme.text}]`}>
                Code Example
              </h4>
              <pre className="p-4 rounded-xl bg-black/20 border border-white/10 overflow-x-auto">
                <code className={`text-sm text-[${theme.highlight}]`}>
                  {components[activeComponent].code}
                </code>
              </pre>
            </div>
          </div>
        </Card>
      </motion.div>
    </div>
  );
};

// Individual component demos
const ButtonDemo = () => (
  <div className="space-y-4">
    <div className="flex flex-wrap gap-3">
      <Button variant="primary">Primary</Button>
      <Button variant="secondary">Secondary</Button>
      <Button variant="outline">Outline</Button>
    </div>
    <div className="flex flex-wrap gap-3">
      <Button size="sm">Small</Button>
      <Button size="md">Medium</Button>
      <Button size="lg">Large</Button>
    </div>
    <div className="flex flex-wrap gap-3">
      <Button icon={<span>🚀</span>}>With Icon</Button>
      <Button disabled>Disabled</Button>
    </div>
  </div>
);

const InputDemo = () => (
  <div className="space-y-4 max-w-md">
    <Input label="Username" placeholder="Enter username" icon={<span>👤</span>} />
    <Input label="Email" type="email" placeholder="your@email.com" icon={<span>📧</span>} />
    <Input label="Password" type="password" placeholder="••••••••" icon={<span>🔒</span>} />
    <Input label="Error State" error="This field is required" />
    <Input label="Success State" success="Looks good!" />
  </div>
);

const CardDemo = () => (
  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
    <Card title="Simple Card">
      <p className="text-white/80">This is a basic card with just a title and content.</p>
    </Card>
    <Card title="Hoverable Card" hoverable>
      <p className="text-white/80">This card has hover animations enabled.</p>
    </Card>
  </div>
);

const ModalDemo = () => {
  const [isOpen, setIsOpen] = useState(false);
  
  return (
    <>
      <Button onClick={() => setIsOpen(true)}>Open Modal</Button>
      <Modal
        open={isOpen}
        onClose={() => setIsOpen(false)}
        title="Demo Modal"
      >
        <p className="text-white/80 mb-4">
          This is a demo modal with smooth animations and backdrop blur.
        </p>
        <Button onClick={() => setIsOpen(false)}>Close Modal</Button>
      </Modal>
    </>
  );
};

const ToastDemo = () => {
  const [toasts, setToasts] = useState([]);
  
  const addToast = (type, message) => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, type, message }]);
  };
  
  const removeToast = (id) => {
    setToasts(prev => prev.filter(toast => toast.id !== id));
  };
  
  return (
    <>
      <div className="flex flex-wrap gap-3">
        <Button size="sm" onClick={() => addToast('success', 'Success message!')}>
          Success Toast
        </Button>
        <Button size="sm" onClick={() => addToast('error', 'Error occurred!')}>
          Error Toast
        </Button>
        <Button size="sm" onClick={() => addToast('warning', 'Warning message!')}>
          Warning Toast
        </Button>
        <Button size="sm" onClick={() => addToast('info', 'Info message!')}>
          Info Toast
        </Button>
      </div>
      
      {toasts.map((toast) => (
        <Toast
          key={toast.id}
          {...toast}
          onClose={() => removeToast(toast.id)}
          position="bottom-right"
        />
      ))}
    </>
  );
};

export default ComponentShowcase;