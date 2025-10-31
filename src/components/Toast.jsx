import { motion, AnimatePresence } from 'framer-motion';
import { useEffect, useState } from 'react';

const Toast = ({
  // Content props
  type = 'info', // success, error, warning, info
  title,
  message,
  description,
  
  // Behavior props
  duration = 3000, // 0 for persistent
  onClose,
  onClick,
  
  // Display props
  showIcon = true,
  showCloseButton = true,
  showProgressBar = true,
  
  // Custom props
  icon,
  actions,
  
  // Style props
  size = 'md', // sm, md, lg
  variant = 'filled', // filled, outlined, minimal
  position = 'top-right',
  className = '',
}) => {
  const [isVisible, setIsVisible] = useState(true);
  const [progress, setProgress] = useState(100);

  useEffect(() => {
    if (duration > 0) {
      // Progress bar animation
      const progressInterval = setInterval(() => {
        setProgress(prev => {
          const newProgress = prev - (100 / (duration / 100));
          return newProgress <= 0 ? 0 : newProgress;
        });
      }, 100);

      // Auto dismiss
      const timer = setTimeout(() => {
        setIsVisible(false);
        setTimeout(onClose, 300);
      }, duration);

      return () => {
        clearInterval(progressInterval);
        clearTimeout(timer);
      };
    }
  }, [duration, onClose]);

  const typeConfig = {
    success: {
      bgColor: variant === 'filled' ? 'bg-green-500/20' : variant === 'outlined' ? 'bg-green-500/5' : 'bg-white/5',
      borderColor: 'border-green-400/50',
      textColor: 'text-green-100',
      progressColor: 'bg-green-400',
      iconBg: 'bg-green-500/20',
    },
    error: {
      bgColor: variant === 'filled' ? 'bg-red-500/20' : variant === 'outlined' ? 'bg-red-500/5' : 'bg-white/5',
      borderColor: 'border-red-400/50',
      textColor: 'text-red-100',
      progressColor: 'bg-red-400',
      iconBg: 'bg-red-500/20',
    },
    warning: {
      bgColor: variant === 'filled' ? 'bg-yellow-500/20' : variant === 'outlined' ? 'bg-yellow-500/5' : 'bg-white/5',
      borderColor: 'border-yellow-400/50',
      textColor: 'text-yellow-100',
      progressColor: 'bg-yellow-400',
      iconBg: 'bg-yellow-500/20',
    },
    info: {
      bgColor: variant === 'filled' ? 'bg-blue-500/20' : variant === 'outlined' ? 'bg-blue-500/5' : 'bg-white/5',
      borderColor: 'border-blue-400/50',
      textColor: 'text-blue-100',
      progressColor: 'bg-blue-400',
      iconBg: 'bg-blue-500/20',
    },
  };

  const sizeConfig = {
    sm: {
      container: 'p-3 max-w-xs',
      icon: 'text-sm',
      title: 'text-sm font-medium',
      message: 'text-xs',
      closeButton: 'w-3 h-3',
    },
    md: {
      container: 'p-4 max-w-sm',
      icon: 'text-lg',
      title: 'text-base font-medium',
      message: 'text-sm',
      closeButton: 'w-4 h-4',
    },
    lg: {
      container: 'p-5 max-w-md',
      icon: 'text-xl',
      title: 'text-lg font-medium',
      message: 'text-base',
      closeButton: 'w-5 h-5',
    },
  };

  const config = typeConfig[type];
  const sizes = sizeConfig[size];

  const handleClose = () => {
    setIsVisible(false);
    setTimeout(onClose, 300);
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          className={`
            relative flex items-start gap-3 rounded-xl backdrop-blur-sm border
            ${config.bgColor} ${config.borderColor} shadow-lg
            ${sizes.container} pointer-events-auto cursor-pointer
            ${className}
          `}
          initial={{ opacity: 0, x: 300, scale: 0.8 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          exit={{ opacity: 0, x: 300, scale: 0.8 }}
          transition={{ type: "spring", damping: 25, stiffness: 300 }}
          onClick={onClick}
        >
          {/* Type Indicator */}
          {showIcon && (
            <div className={`flex-shrink-0 w-3 h-3 rounded-full ${config.progressColor}`}>
            </div>
          )}
          
          {/* Content */}
          <div className="flex-1 min-w-0">
            {title && (
              <h4 className={`${sizes.title} ${config.textColor} mb-1`}>
                {title}
              </h4>
            )}
            
            <p className={`${sizes.message} ${config.textColor} ${title ? 'opacity-90' : ''}`}>
              {message}
            </p>
            
            {description && (
              <p className={`${sizes.message} ${config.textColor} opacity-75 mt-1`}>
                {description}
              </p>
            )}
            
            {/* Actions */}
            {actions && (
              <div className="flex gap-2 mt-3">
                {actions}
              </div>
            )}
          </div>
          
          {/* Close button */}
          {showCloseButton && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                handleClose();
              }}
              className="flex-shrink-0 text-white/70 hover:text-white transition-colors duration-200 px-2 py-1 text-xs rounded"
            >
              Close
            </button>
          )}
          
          {/* Progress bar */}
          {showProgressBar && duration > 0 && (
            <div className="absolute bottom-0 left-0 right-0 h-1 bg-white/10 rounded-b-xl overflow-hidden">
              <motion.div
                className={`h-full ${config.progressColor}`}
                style={{ width: `${progress}%` }}
                transition={{ duration: 0.1 }}
              />
            </div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
};

// Alert component (same as Toast but with different default styling)
export const Alert = (props) => (
  <Toast
    {...props}
    duration={0} // Persistent by default
    showProgressBar={false}
    variant="outlined"
  />
);

export default Toast;