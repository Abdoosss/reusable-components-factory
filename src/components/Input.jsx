import { motion } from 'framer-motion';
import { useState } from 'react';
import { useTheme } from '../context/ThemeContext';

const Input = ({
  label,
  placeholder,
  type = 'text',
  required = false,
  error,
  success,
  disabled = false,
  readOnly = false,
  icon,
  iconPosition = 'left', // left, right
  value,
  onChange,
  onFocus,
  onBlur,
  helperText,
  maxLength,
  minLength,
  pattern,
  autoComplete,
  autoFocus = false,
  size = 'md', // sm, md, lg
  fullWidth = true,
  className = '',
  ...props
}) => {
  const [isFocused, setIsFocused] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const { theme } = useTheme();

  const sizeClasses = {
    sm: 'px-3 py-2 text-sm',
    md: 'px-4 py-3 text-base',
    lg: 'px-5 py-4 text-lg',
  };

  const inputClasses = `
    ${fullWidth ? 'w-full' : ''} rounded-xl border-2 transition-all duration-300
    bg-white/5 backdrop-blur-sm text-white placeholder-white/50
    focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-transparent
    ${sizeClasses[size]}
    ${error ? 'border-red-400 focus:border-red-400 focus:ring-red-400' : 
      success ? 'border-green-400 focus:border-green-400 focus:ring-green-400' :
      `border-white/20 focus:border-${theme.colors.highlight} focus:ring-${theme.colors.highlight}`}
    ${disabled ? 'opacity-50 cursor-not-allowed' : ''}
    ${readOnly ? 'bg-white/2 cursor-default' : ''}
    ${icon && iconPosition === 'left' ? 'pl-12' : ''}
    ${icon && iconPosition === 'right' ? 'pr-12' : ''}
    ${type === 'password' ? 'pr-12' : ''}
    ${className}
  `;

  const handleFocus = (e) => {
    setIsFocused(true);
    onFocus?.(e);
  };

  const handleBlur = (e) => {
    setIsFocused(false);
    onBlur?.(e);
  };

  return (
    <motion.div
      className="space-y-2"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      {label && (
        <label className="block text-sm font-medium text-white">
          {label}
          {required && <span className="text-red-400 ml-1">*</span>}
        </label>
      )}
      
      <div className="relative">
        {/* Left Icon */}
        {icon && iconPosition === 'left' && (
          <div className="absolute left-4 top-1/2 transform -translate-y-1/2 text-white/50">
            {icon}
          </div>
        )}
        
        {/* Input Field */}
        <input
          type={type === 'password' && showPassword ? 'text' : type}
          placeholder={placeholder}
          required={required}
          disabled={disabled}
          readOnly={readOnly}
          value={value}
          onChange={onChange}
          onFocus={handleFocus}
          onBlur={handleBlur}
          maxLength={maxLength}
          minLength={minLength}
          pattern={pattern}
          autoComplete={autoComplete}
          autoFocus={autoFocus}
          className={inputClasses}
          {...props}
        />
        
        {/* Right Icon */}
        {icon && iconPosition === 'right' && (
          <div className="absolute right-4 top-1/2 transform -translate-y-1/2 text-white/50">
            {icon}
          </div>
        )}
        
        {/* Password Toggle */}
        {type === 'password' && (
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-4 top-1/2 transform -translate-y-1/2 text-white/50 hover:text-white transition-colors text-sm"
          >
            {showPassword ? 'Hide' : 'Show'}
          </button>
        )}
        
        {/* Focus Ring */}
        {isFocused && (
          <motion.div
            className={`absolute inset-0 rounded-xl border-2 pointer-events-none border-${theme.colors.highlight} shadow-lg`}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.2 }}
          />
        )}
      </div>
      
      {/* Helper Text */}
      {helperText && !error && !success && (
        <p className="text-white/60 text-sm">
          {helperText}
        </p>
      )}
      
      {/* Error Message */}
      {error && (
        <motion.p
          className="text-red-400 text-sm"
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3 }}
        >
          {error}
        </motion.p>
      )}
      
      {/* Success Message */}
      {success && (
        <motion.p
          className="text-green-400 text-sm"
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3 }}
        >
          {success}
        </motion.p>
      )}
      
      {/* Character Count */}
      {maxLength && value && (
        <p className="text-white/40 text-xs text-right">
          {value.length}/{maxLength}
        </p>
      )}
    </motion.div>
  );
};

export default Input;