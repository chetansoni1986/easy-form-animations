'use client';

import React, { forwardRef } from 'react';
import { motion } from 'framer-motion';
import clsx from 'clsx';
import { AnimatedButtonProps } from '../types';
import { useButtonAnimation } from '../hooks/useButtonAnimation';
import { buttonVariants } from '../animations/variants';

const AnimatedButton = forwardRef<HTMLButtonElement, AnimatedButtonProps>(
  ({ 
    children, 
    variant = 'primary', 
    size = 'md', 
    loading = false,
    disabled = false,
    config = {},
    className,
    onClick,
    ...props 
  }, ref) => {
    const { 
      setLoading, 
      getAnimationState, 
      getButtonProps 
    } = useButtonAnimation(config);

    React.useEffect(() => {
      setLoading(loading);
    }, [loading, setLoading]);

    const baseStyles = 'relative inline-flex items-center justify-center font-medium rounded-md focus:outline-none focus:ring-2 focus:ring-offset-2 transition-colors duration-200';
    
    const variantStyles = {
      primary: 'bg-blue-600 text-white hover:bg-blue-700 focus:ring-blue-500',
      secondary: 'bg-gray-600 text-white hover:bg-gray-700 focus:ring-gray-500',
      outline: 'border-2 border-blue-600 text-blue-600 hover:bg-blue-50 focus:ring-blue-500',
      ghost: 'text-blue-600 hover:bg-blue-50 focus:ring-blue-500',
    };

    const sizeStyles = {
      sm: 'px-3 py-1.5 text-sm',
      md: 'px-4 py-2 text-base',
      lg: 'px-6 py-3 text-lg',
    };

    const animationState = getAnimationState();
    const buttonProps = getButtonProps();

    const customVariants = {
      ...buttonVariants,
      hover: {
        ...buttonVariants.hover,
        scale: config.hoverScale || 1.02,
      },
      tap: {
        ...buttonVariants.tap,
        scale: config.tapScale || 0.98,
      },
    };

    // Filter out Framer Motion specific props to prevent DOM warnings  
    const restProps = (({ onDrag, onDragStart, onDragEnd, onAnimationStart, onAnimationEnd, onAnimationIteration, ...rest }) => rest)(props);
    
    return (
      <motion.button
        ref={ref}
        className={clsx(
          baseStyles,
          variantStyles[variant],
          sizeStyles[size],
          {
            'opacity-60 cursor-not-allowed': disabled || loading,
            'cursor-pointer': !disabled && !loading,
          },
          className
        )}
        variants={customVariants}
        initial="idle"
        animate={animationState}
        whileHover={disabled || loading ? "idle" : "hover"}
        whileTap={disabled || loading ? "idle" : "tap"}
        disabled={disabled || loading}
        onClick={onClick}
        {...buttonProps}
        {...restProps}
        style={{
          ...restProps.style,
          ...(config.glowColor && {
            boxShadow: `0 0 20px ${config.glowColor}20`,
          }),
        }}
      >
        {loading ? (
          <motion.div
            className="flex items-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.2 }}
          >
            <svg
              className="animate-spin -ml-1 mr-2 h-4 w-4"
              fill="none"
              viewBox="0 0 24 24"
            >
              <circle
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
                className="opacity-25"
              />
              <path
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                className="opacity-75"
              />
            </svg>
            Loading...
          </motion.div>
        ) : (
          children
        )}
        
        {config.rippleEffect && (
          <motion.div
            className="absolute inset-0 rounded-md overflow-hidden"
            initial={{ scale: 0, opacity: 0.5 }}
            whileTap={{ scale: 1, opacity: 0 }}
            transition={{ duration: 0.4 }}
            style={{
              background: `radial-gradient(circle, ${config.glowColor || 'rgba(255,255,255,0.3)'} 0%, transparent 70%)`,
              pointerEvents: 'none',
            }}
          />
        )}
      </motion.button>
    );
  }
);

AnimatedButton.displayName = 'AnimatedButton';

export { AnimatedButton };