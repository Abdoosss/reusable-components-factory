import { motion, AnimatePresence } from 'framer-motion';
import { useEffect } from 'react';

const Modal = ({
  // Control props
  open,
  onClose,
  
  // Content props
  title,
  subtitle,
  children,
  
  // Layout props
  size = 'md', // xs, sm, md, lg, xl, full
  centered = true,
  scrollable = true,
  
  // Behavior props
  closeOnBackdrop = true,
  closeOnEscape = true,
  showCloseButton = true,
  
  // Custom elements
  header,
  footer,
  
  // Style props
  className = '',
  headerClassName = '',
  bodyClassName = '',
  footerClassName = '',
  backdropClassName = '',
  
  // Animation props
  animationType = 'scale', // scale, slide, fade
  
  ...props
}) => {
  useEffect(() => {
    if (open) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [open]);

  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape' && open && closeOnEscape) {
        onClose();
      }
    };

    if (closeOnEscape) {
      document.addEventListener('keydown', handleEscape);
      return () => document.removeEventListener('keydown', handleEscape);
    }
  }, [open, onClose, closeOnEscape]);

  const sizeClasses = {
    xs: 'max-w-xs',
    sm: 'max-w-md',
    md: 'max-w-lg',
    lg: 'max-w-2xl',
    xl: 'max-w-4xl',
    '2xl': 'max-w-6xl',
    full: 'max-w-full mx-4',
  };

  const animationVariants = {
    scale: {
      initial: { opacity: 0, scale: 0.9, y: 20 },
      animate: { opacity: 1, scale: 1, y: 0 },
      exit: { opacity: 0, scale: 0.9, y: 20 },
    },
    slide: {
      initial: { opacity: 0, y: -50 },
      animate: { opacity: 1, y: 0 },
      exit: { opacity: 0, y: -50 },
    },
    fade: {
      initial: { opacity: 0 },
      animate: { opacity: 1 },
      exit: { opacity: 0 },
    },
  };

  return (
    <AnimatePresence>
      {open && (
        <div className={`fixed inset-0 z-[9998] flex ${centered ? 'items-center justify-center' : 'justify-center pt-20'} p-4`}>
          {/* Backdrop */}
          <motion.div
            className={`absolute inset-0 bg-black/50 backdrop-blur-sm ${backdropClassName}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={closeOnBackdrop ? onClose : undefined}
          />
          
          {/* Modal */}
          <motion.div
            className={`
              relative w-full ${sizeClasses[size]} 
              ${scrollable ? 'max-h-[90vh] overflow-hidden' : ''}
              bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl
              border border-white/20 rounded-2xl shadow-2xl
              ${className}
            `}
            {...animationVariants[animationType]}
            transition={{ duration: 0.3, type: "spring", damping: 25, stiffness: 300 }}
            onClick={(e) => e.stopPropagation()}
            {...props}
          >
            {/* Custom Header or Default Header */}
            {header || (title || subtitle) ? (
              <div className={`flex items-center justify-between p-6 border-b border-white/10 ${headerClassName}`}>
                <div>
                  {title && (
                    <h2 className="text-2xl font-bold text-white">
                      {title}
                    </h2>
                  )}
                  {subtitle && (
                    <p className="text-white/70 mt-1">
                      {subtitle}
                    </p>
                  )}
                </div>
                
                {showCloseButton && (
                  <button
                    onClick={onClose}
                    className="px-3 py-1 rounded-lg text-white hover:bg-white/10 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-white/50 text-sm"
                  >
                    Close
                  </button>
                )}
              </div>
            ) : header}
            
            {/* Content */}
            <div className={`p-6 ${scrollable ? 'overflow-y-auto max-h-[calc(90vh-8rem)]' : ''} ${bodyClassName}`}>
              {children}
            </div>
            
            {/* Footer */}
            {footer && (
              <div className={`p-6 border-t border-white/10 ${footerClassName}`}>
                {footer}
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default Modal;