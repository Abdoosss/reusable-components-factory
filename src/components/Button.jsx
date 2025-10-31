import { motion } from 'framer-motion';
import { useTheme } from '../context/ThemeContext';

const Button = ({ 
  children, 
  variant = 'primary', 
  size = 'md', 
  color, // Custom color override
  icon, 
  iconPosition = 'left', // left, right
  disabled = false, 
  loading = false,
  fullWidth = false,
  onClick,
  className = '',
  ...props 
}) => {
  const { theme } = useTheme();

  const sizeClasses = {
    xs: 'px-2 py-1 text-xs',
    sm: 'px-3 py-2 text-sm',
    md: 'px-4 py-2.5 text-base',
    lg: 'px-6 py-3 text-lg',
    xl: 'px-8 py-4 text-xl',
  };

  const baseClasses = `
    inline-flex items-center justify-center gap-2 font-medium rounded-xl 
    transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 
    focus:ring-offset-transparent transform hover:scale-105 active:scale-95
    ${sizeClasses[size]}
    ${fullWidth ? 'w-full' : ''}
  `;

  // Custom color or theme color
  const getVariantClasses = () => {
    if (color) {
      return {
        primary: `bg-${color}-600 hover:bg-${color}-700 text-white shadow-lg hover:shadow-xl`,
        secondary: `bg-${color}-100 hover:bg-${color}-200 text-${color}-800 border border-${color}-300`,
        outline: `border-2 border-${color}-500 text-${color}-500 hover:bg-${color}-500 hover:text-white bg-transparent`,
      };
    }
    
    return {
      primary: `${theme.colors.button.primary} text-white shadow-lg hover:shadow-xl`,
      secondary: `${theme.colors.button.secondary} text-white border backdrop-blur-sm`,
      outline: `border-2 ${theme.colors.button.outline} bg-transparent hover:shadow-lg`,
    };
  };

  const variantClasses = getVariantClasses();
  const disabledClasses = 'opacity-50 cursor-not-allowed hover:scale-100 active:scale-100';
  const loadingClasses = 'cursor-wait opacity-75';

  return (
    <motion.button
      className={`
        ${baseClasses}
        ${variantClasses[variant]}
        ${disabled ? disabledClasses : ''}
        ${loading ? loadingClasses : ''}
        ${className}
      `}
      onClick={disabled || loading ? undefined : onClick}
      disabled={disabled || loading}
      whileHover={disabled || loading ? {} : { scale: 1.05 }}
      whileTap={disabled || loading ? {} : { scale: 0.95 }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      {...props}
    >
      {loading && <span className="text-sm">Loading...</span>}
      {children}
    </motion.button>
  );
};

export default Button;