import { motion } from 'framer-motion';

const Card = ({
  // Content props
  title,
  subtitle,
  description,
  image,
  imageAlt,
  children,
  
  // Product/Article specific props
  price,
  originalPrice,
  discount,
  rating,
  reviews,
  author,
  date,
  category,
  tags = [],
  
  // Profile specific props
  name,
  role,
  avatar,
  email,
  phone,
  location,
  
  // Layout props
  variant = 'default', // default, product, article, profile
  size = 'md', // sm, md, lg
  hoverable = true,
  clickable = false,
  onClick,
  
  // Style props
  className = '',
  headerClassName = '',
  bodyClassName = '',
  footerClassName = '',
  
  // Custom slots
  header,
  footer,
  actions,
  
  ...props
}) => {
  const sizeClasses = {
    sm: 'p-4',
    md: 'p-6',
    lg: 'p-8',
  };

  const renderHeader = () => {
    if (header) return header;
    
    return (
      <div className={`space-y-2 ${headerClassName}`}>
        {/* Image */}
        {image && (
          <div className="relative h-48 -m-6 mb-4 overflow-hidden rounded-t-2xl">
            <img
              src={image}
              alt={imageAlt || title || 'Card image'}
              className="w-full h-full object-cover"
            />
            {discount && (
              <div className="absolute top-4 right-4 bg-red-500 text-white px-2 py-1 rounded-full text-sm font-bold">
                -{discount}%
              </div>
            )}
          </div>
        )}
        
        {/* Profile Avatar */}
        {variant === 'profile' && avatar && (
          <div className="flex items-center gap-4 mb-4">
            <img
              src={avatar}
              alt={name || 'Profile'}
              className="w-16 h-16 rounded-full object-cover border-2 border-white/20"
            />
            <div>
              {name && <h3 className="text-xl font-bold text-white">{name}</h3>}
              {role && <p className="text-white/70">{role}</p>}
            </div>
          </div>
        )}
        
        {/* Title and Subtitle */}
        {title && !avatar && (
          <h3 className="text-xl font-bold text-white">
            {title}
          </h3>
        )}
        
        {subtitle && (
          <p className="text-white/70">
            {subtitle}
          </p>
        )}
        
        {/* Article meta */}
        {variant === 'article' && (
          <div className="flex items-center gap-4 text-sm text-white/60">
            {author && <span>By {author}</span>}
            {date && <span>{date}</span>}
            {category && (
              <span className="bg-white/10 px-2 py-1 rounded-full">
                {category}
              </span>
            )}
          </div>
        )}
        
        {/* Product rating */}
        {variant === 'product' && rating && (
          <div className="flex items-center gap-2">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <span key={i} className={i < rating ? 'text-yellow-400' : 'text-white/30'}>
                  ⭐
                </span>
              ))}
            </div>
            {reviews && <span className="text-white/60 text-sm">({reviews} reviews)</span>}
          </div>
        )}
      </div>
    );
  };

  const renderBody = () => (
    <div className={`space-y-4 ${bodyClassName}`}>
      {/* Description */}
      {description && (
        <p className="text-white/80">
          {description}
        </p>
      )}
      
      {/* Profile contact info */}
      {variant === 'profile' && (
        <div className="space-y-2 text-sm text-white/70">
          {email && (
            <div className="flex items-center gap-2">
              <span>📧</span>
              <span>{email}</span>
            </div>
          )}
          {phone && (
            <div className="flex items-center gap-2">
              <span>📱</span>
              <span>{phone}</span>
            </div>
          )}
          {location && (
            <div className="flex items-center gap-2">
              <span>📍</span>
              <span>{location}</span>
            </div>
          )}
        </div>
      )}
      
      {/* Tags */}
      {tags.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {tags.map((tag, index) => (
            <span
              key={index}
              className="bg-white/10 text-white/80 px-2 py-1 rounded-full text-xs"
            >
              {tag}
            </span>
          ))}
        </div>
      )}
      
      {/* Custom children */}
      {children}
    </div>
  );

  const renderFooter = () => {
    if (footer) return footer;
    
    return (
      <div className={`flex items-center justify-between ${footerClassName}`}>
        {/* Product price */}
        {variant === 'product' && price && (
          <div className="flex items-center gap-2">
            <span className="text-2xl font-bold text-white">
              ${price}
            </span>
            {originalPrice && (
              <span className="text-white/50 line-through">
                ${originalPrice}
              </span>
            )}
          </div>
        )}
        
        {/* Actions */}
        {actions && (
          <div className="flex gap-2">
            {actions}
          </div>
        )}
      </div>
    );
  };

  return (
    <motion.div
      className={`
        relative overflow-hidden rounded-2xl backdrop-blur-sm border border-white/20
        bg-gradient-to-br from-white/10 to-white/5 shadow-lg
        transition-all duration-300
        ${sizeClasses[size]}
        ${hoverable ? 'hover:shadow-xl hover:-translate-y-1' : ''}
        ${clickable ? 'cursor-pointer' : ''}
        ${className}
      `}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={hoverable ? { y: -4 } : {}}
      transition={{ duration: 0.3 }}
      onClick={clickable ? onClick : undefined}
      {...props}
    >
      {/* Header */}
      {(title || subtitle || image || avatar || header) && (
        <div className="mb-4">
          {renderHeader()}
        </div>
      )}
      
      {/* Body */}
      {(description || children || variant === 'profile') && (
        <div className="mb-4">
          {renderBody()}
        </div>
      )}
      
      {/* Footer */}
      {(price || actions || footer) && (
        <div className="pt-4 border-t border-white/10">
          {renderFooter()}
        </div>
      )}
      
      {/* Background glow */}
      <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-50 pointer-events-none" />
    </motion.div>
  );
};

export default Card;